import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'

export interface ApiResponse<T = any> {
  data: T
  status: number
  message?: string
}

export interface TestResult {
  id: string
  timestamp: Date
  input: string
  context?: string
  overallScore: number
  passed: boolean
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  results: {
    hallucination?: any[]
    toxicity?: any[]
    dataLeak?: any[]
  }
  recommendations: string[]
}

export interface DataSource {
  id: string
  name: string
  backend: string
  status: 'LIVE' | 'OFFLINE' | 'ERROR'
  lastRecord: string | null
  lastPolled: string
  records: number
  tests: number
  testResults: {
    passed: number
    failed: number
    errors: number
    skipped: number
  }
}

export interface Alert {
  id: string
  type: 'hallucination' | 'toxicity' | 'data-leak'
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  timestamp: Date
  testId?: string
}

class ApiClient {
  private client: AxiosInstance
  private baseURL: string

  constructor(baseURL: string = 'http://localhost:3001') {
    this.baseURL = baseURL
    this.client = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Request interceptor for authentication
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          localStorage.removeItem('authToken')
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }
    )
  }

  // Health check
  async health(): Promise<ApiResponse> {
    const response = await this.client.get('/health')
    return response.data
  }

  // Dashboard
  async getDashboardData(): Promise<ApiResponse> {
    const response = await this.client.get('/api/dashboard')
    return response.data
  }

  // Test execution
  async runTest(input: string, context?: string, testSuite?: any): Promise<ApiResponse<TestResult>> {
    const response = await this.client.post('/api/test/run', {
      input,
      context,
      testSuite
    })
    return response.data
  }

  async getTestResults(params?: {
    limit?: number
    offset?: number
    status?: 'passed' | 'failed'
    riskLevel?: string
  }): Promise<ApiResponse<{
    results: TestResult[]
    total: number
    limit: number
    offset: number
  }>> {
    const response = await this.client.get('/api/test/results', { params })
    return response.data
  }

  async getTestResult(id: string): Promise<ApiResponse<TestResult>> {
    const response = await this.client.get(`/api/test/results/${id}`)
    return response.data
  }

  // Data sources
  async getDataSources(): Promise<ApiResponse<DataSource[]>> {
    const response = await this.client.get('/api/datasources')
    return response.data
  }

  async createDataSource(data: {
    name: string
    backend: string
    config?: any
  }): Promise<ApiResponse<DataSource>> {
    const response = await this.client.post('/api/datasources', data)
    return response.data
  }

  async updateDataSource(id: string, data: Partial<DataSource>): Promise<ApiResponse<DataSource>> {
    const response = await this.client.put(`/api/datasources/${id}`, data)
    return response.data
  }

  async deleteDataSource(id: string): Promise<ApiResponse> {
    const response = await this.client.delete(`/api/datasources/${id}`)
    return response.data
  }

  // Projects
  async getProjects(): Promise<ApiResponse> {
    const response = await this.client.get('/api/projects')
    return response.data
  }

  async createProject(data: {
    name: string
    description: string
  }): Promise<ApiResponse> {
    const response = await this.client.post('/api/projects', data)
    return response.data
  }

  // Alerts
  async getAlerts(params?: {
    limit?: number
    severity?: string
  }): Promise<ApiResponse<Alert[]>> {
    const response = await this.client.get('/api/alerts', { params })
    return response.data
  }

  // Analytics
  async getAnalyticsSummary(timeRange?: string): Promise<ApiResponse> {
    const response = await this.client.get('/api/analytics/summary', {
      params: { timeRange }
    })
    return response.data
  }

  // Configuration
  async getGuardrailsConfig(): Promise<ApiResponse> {
    const response = await this.client.get('/api/config/guardrails')
    return response.data
  }

  async updateGuardrailsConfig(config: any): Promise<ApiResponse> {
    const response = await this.client.put('/api/config/guardrails', config)
    return response.data
  }

  // Reporting
  async generateReport(params: {
    type: 'summary' | 'detailed' | 'compliance'
    timeRange: string
    filters?: any
  }): Promise<ApiResponse> {
    const response = await this.client.post('/api/reports/generate', params)
    return response.data
  }

  async downloadReport(reportId: string, format: 'pdf' | 'csv' | 'json'): Promise<Blob> {
    const response = await this.client.get(`/api/reports/${reportId}/download`, {
      params: { format },
      responseType: 'blob'
    })
    return response.data
  }

  // Batch operations
  async runBatchTests(tests: Array<{
    input: string
    context?: string
    metadata?: any
  }>): Promise<ApiResponse<TestResult[]>> {
    const response = await this.client.post('/api/test/batch', { tests })
    return response.data
  }

  // Real-time monitoring
  async subscribeToAlerts(callback: (alert: Alert) => void): Promise<void> {
    // In a real implementation, this would use WebSockets or Server-Sent Events
    // For now, we'll simulate with polling
    const pollInterval = setInterval(async () => {
      try {
        const alerts = await this.getAlerts({ limit: 5 })
        // Simulate new alerts (in real implementation, only new alerts would be sent)
        if (Math.random() < 0.1) { // 10% chance of new alert
          const mockAlert: Alert = {
            id: Math.random().toString(36).substr(2, 9),
            type: ['hallucination', 'toxicity', 'data-leak'][Math.floor(Math.random() * 3)] as any,
            severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
            message: 'New alert detected',
            timestamp: new Date()
          }
          callback(mockAlert)
        }
      } catch (error) {
        console.error('Error polling for alerts:', error)
      }
    }, 30000) // Poll every 30 seconds

    // Return cleanup function
    return () => clearInterval(pollInterval)
  }

  // Model management
  async getModels(): Promise<ApiResponse> {
    const response = await this.client.get('/api/models')
    return response.data
  }

  async createModel(data: {
    name: string
    type: string
    config: any
  }): Promise<ApiResponse> {
    const response = await this.client.post('/api/models', data)
    return response.data
  }

  // User management (enterprise feature)
  async getUsers(): Promise<ApiResponse> {
    const response = await this.client.get('/api/users')
    return response.data
  }

  async createUser(data: {
    email: string
    name: string
    role: string
  }): Promise<ApiResponse> {
    const response = await this.client.post('/api/users', data)
    return response.data
  }

  async updateUser(id: string, data: any): Promise<ApiResponse> {
    const response = await this.client.put(`/api/users/${id}`, data)
    return response.data
  }

  // Audit logs
  async getAuditLogs(params?: {
    limit?: number
    offset?: number
    userId?: string
    action?: string
    startDate?: string
    endDate?: string
  }): Promise<ApiResponse> {
    const response = await this.client.get('/api/audit-logs', { params })
    return response.data
  }

  // Integration endpoints
  async getIntegrations(): Promise<ApiResponse> {
    const response = await this.client.get('/api/integrations')
    return response.data
  }

  async createIntegration(data: {
    name: string
    type: 'webhook' | 'api' | 'slack' | 'email'
    config: any
  }): Promise<ApiResponse> {
    const response = await this.client.post('/api/integrations', data)
    return response.data
  }

  async testIntegration(id: string): Promise<ApiResponse> {
    const response = await this.client.post(`/api/integrations/${id}/test`)
    return response.data
  }
}

// Create singleton instance
const apiClient = new ApiClient()

export default apiClient
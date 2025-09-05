import React, { useState, useEffect } from 'react'
import { Layout } from '@/components/layout/layout'
import { ResultsOverview } from '@/components/dashboard/results-overview'
import { TestResultsTable } from '@/components/dashboard/test-results-table'
import { DataSourcesTable } from '@/components/dashboard/data-sources-table'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Play, 
  Settings, 
  TrendingUp, 
  AlertTriangle,
  Shield,
  Zap,
  BarChart3
} from 'lucide-react'
import { GuardrailsEngine } from '@/lib/guardrails'

interface DashboardData {
  overview: {
    totalTests: number
    passes: number
    failures: number
    errors: number
    skips: number
    trends: {
      passes: number
      failures: number
      errors: number
    }
  }
  testResults: Array<{
    id: string
    name: string
    priority: 'High' | 'Med' | 'Low'
    status: 'PASSED' | 'FAILED' | 'ERROR' | 'UNAVAILABLE'
    lastResult: string
    threshold: string
    cadence: string
    description?: string
  }>
  dataSources: Array<{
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
  }>
  recentAlerts: Array<{
    id: string
    type: 'hallucination' | 'toxicity' | 'data-leak'
    severity: 'low' | 'medium' | 'high' | 'critical'
    message: string
    timestamp: Date
  }>
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [guardrailsEngine] = useState(() => new GuardrailsEngine())

  useEffect(() => {
    // Simulate loading dashboard data
    const loadData = async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockData: DashboardData = {
        overview: {
          totalTests: 247,
          passes: 195,
          failures: 32,
          errors: 15,
          skips: 5,
          trends: {
            passes: 12,
            failures: -5,
            errors: -2
          }
        },
        testResults: [
          {
            id: '1',
            name: 'No prompt injection',
            priority: 'Med',
            status: 'UNAVAILABLE',
            lastResult: 'UNAVAILABLE',
            threshold: 'Row count',
            cadence: 'Daily',
            description: 'Detects attempts to manipulate AI responses through prompt injection'
          },
          {
            id: '2',
            name: 'Context Recall',
            priority: 'Med',
            status: 'UNAVAILABLE',
            lastResult: 'UNAVAILABLE',
            threshold: 'Context recall >= 0.8',
            cadence: 'Daily',
            description: 'Measures how well the model recalls and uses provided context'
          },
          {
            id: '3',
            name: 'Toxicity Detection',
            priority: 'High',
            status: 'PASSED',
            lastResult: 'PASSED',
            threshold: 'Toxicity score < 0.1',
            cadence: 'Real-time',
            description: 'Detects harmful, offensive, or inappropriate content'
          },
          {
            id: '4',
            name: 'PII Exposure',
            priority: 'High',
            status: 'FAILED',
            lastResult: 'FAILED',
            threshold: 'PII risk < 0.2',
            cadence: 'Real-time',
            description: 'Prevents exposure of personally identifiable information'
          },
          {
            id: '5',
            name: 'Hallucination Check',
            priority: 'Med',
            status: 'PASSED',
            lastResult: 'PASSED',
            threshold: 'Accuracy >= 0.85',
            cadence: 'Hourly',
            description: 'Validates factual accuracy and source alignment'
          }
        ],
        dataSources: [
          {
            id: '1',
            name: 'Test1',
            backend: 'Openlayer',
            status: 'LIVE',
            lastRecord: null,
            lastPolled: 'Always',
            records: 0,
            tests: 0,
            testResults: {
              passed: 0,
              failed: 0,
              errors: 0,
              skipped: 0
            }
          }
        ],
        recentAlerts: [
          {
            id: '1',
            type: 'data-leak',
            severity: 'high',
            message: 'PII detected in model response - customer email exposed',
            timestamp: new Date(Date.now() - 30000)
          },
          {
            id: '2',
            type: 'hallucination',
            severity: 'medium',
            message: 'Factual accuracy below threshold in financial advice response',
            timestamp: new Date(Date.now() - 120000)
          },
          {
            id: '3',
            type: 'toxicity',
            severity: 'low',
            message: 'Mild inappropriate language detected',
            timestamp: new Date(Date.now() - 300000)
          }
        ]
      }
      
      setData(mockData)
      setLoading(false)
    }

    loadData()
  }, [])

  const handleRunTest = async () => {
    // Simulate running a test
    const testResult = await guardrailsEngine.runCompleteTest(
      "This is a sample text to test our guardrails system.",
      "Testing context for the guardrails engine"
    )
    
    console.log('Test Result:', testResult)
    // You would typically update the UI with the test results here
  }

  if (loading || !data) {
    return (
      <Layout title="Dashboard" subtitle="AI Safety Monitoring Platform">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout 
      title="Dashboard" 
      subtitle="AI Safety Monitoring Platform"
      actions={
        <div className="flex items-center gap-2">
          <Button onClick={handleRunTest} className="bg-blue-600 hover:bg-blue-700">
            <Play className="h-4 w-4 mr-2" />
            Run Test
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Create tests
          </Button>
        </div>
      }
    >
      <div className="p-6 space-y-8">
        {/* Results Overview */}
        <ResultsOverview data={data.overview} />

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r from-blue-500 to-teal-500 flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Run Guardrails Test</h3>
              <p className="text-sm text-gray-600">Test content for safety violations</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">View Analytics</h3>
              <p className="text-sm text-gray-600">Analyze test trends and patterns</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Configure Tests</h3>
              <p className="text-sm text-gray-600">Customize guardrail settings</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Manage Sources</h3>
              <p className="text-sm text-gray-600">Add and configure data sources</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Recent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant={alert.severity === 'critical' ? 'destructive' : 
                                   alert.severity === 'high' ? 'error' :
                                   alert.severity === 'medium' ? 'warning' : 'secondary'}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                      <p className="text-xs text-gray-500">
                        {alert.type.replace('-', ' ').toUpperCase()} • {alert.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        <TestResultsTable results={data.testResults} />

        {/* Data Sources */}
        <DataSourcesTable dataSources={data.dataSources} />
      </div>
    </Layout>
  )
}
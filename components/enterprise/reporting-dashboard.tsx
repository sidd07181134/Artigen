import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  TrendingUp,
  AlertTriangle,
  Shield,
  Users,
  Clock,
  BarChart3
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import apiClient from '@/lib/api/client'

interface ReportData {
  summary: {
    totalTests: number
    passRate: number
    averageRiskScore: number
    riskDistribution: Record<string, number>
  }
  trends: {
    daily: Array<{
      date: string
      tests: number
      passed: number
      failed: number
    }>
  }
  topIssues: Array<{
    category: string
    count: number
    severity: string
    trend: 'increasing' | 'decreasing' | 'stable'
  }>
  compliance: {
    gdpr: { status: 'compliant' | 'at-risk' | 'violation'; score: number }
    hipaa: { status: 'compliant' | 'at-risk' | 'violation'; score: number }
    pci: { status: 'compliant' | 'at-risk' | 'violation'; score: number }
    sox: { status: 'compliant' | 'at-risk' | 'violation'; score: number }
  }
}

export function ReportingDashboard() {
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')
  const [generatingReport, setGeneratingReport] = useState(false)

  useEffect(() => {
    loadReportData()
  }, [timeRange])

  const loadReportData = async () => {
    try {
      setLoading(true)
      const response = await apiClient.getAnalyticsSummary(timeRange)
      
      // Mock additional data for comprehensive reporting
      const mockData: ReportData = {
        summary: response.data,
        trends: response.data.trends,
        topIssues: [
          {
            category: 'PII Exposure',
            count: 23,
            severity: 'high',
            trend: 'decreasing'
          },
          {
            category: 'Hallucination',
            count: 45,
            severity: 'medium',
            trend: 'stable'
          },
          {
            category: 'Toxicity',
            count: 12,
            severity: 'low',
            trend: 'increasing'
          }
        ],
        compliance: {
          gdpr: { status: 'compliant', score: 0.95 },
          hipaa: { status: 'at-risk', score: 0.78 },
          pci: { status: 'compliant', score: 0.92 },
          sox: { status: 'violation', score: 0.65 }
        }
      }
      
      setReportData(mockData)
    } catch (error) {
      console.error('Failed to load report data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateReport = async (type: 'summary' | 'detailed' | 'compliance') => {
    try {
      setGeneratingReport(true)
      const response = await apiClient.generateReport({
        type,
        timeRange,
        filters: {}
      })
      
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // In a real implementation, you would download the report
      console.log('Report generated:', response)
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated successfully!`)
    } catch (error) {
      console.error('Failed to generate report:', error)
      alert('Failed to generate report')
    } finally {
      setGeneratingReport(false)
    }
  }

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-100 text-green-800'
      case 'at-risk':
        return 'bg-yellow-100 text-yellow-800'
      case 'violation':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!reportData) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Failed to load report data</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reporting Dashboard</h1>
          <p className="text-gray-600 mt-1">Comprehensive analytics and compliance reporting</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Tests</p>
                <p className="text-3xl font-bold text-gray-900">
                  {reportData.summary.totalTests.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+12%</span>
              <span className="text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pass Rate</p>
                <p className="text-3xl font-bold text-gray-900">
                  {(reportData.summary.passRate * 100).toFixed(1)}%
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+3.2%</span>
              <span className="text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg Risk Score</p>
                <p className="text-3xl font-bold text-gray-900">
                  {(reportData.summary.averageRiskScore * 100).toFixed(1)}%
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="h-4 w-4 text-red-500 mr-1 rotate-180" />
              <span className="text-red-600">-1.5%</span>
              <span className="text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Users</p>
                <p className="text-3xl font-bold text-gray-900">24</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+2</span>
              <span className="text-gray-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-50 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Summary Report</h3>
              <p className="text-sm text-gray-600 mb-4">
                High-level overview of test results and key metrics
              </p>
              <Button
                onClick={() => handleGenerateReport('summary')}
                disabled={generatingReport}
                className="w-full"
              >
                {generatingReport ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-50 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Detailed Report</h3>
              <p className="text-sm text-gray-600 mb-4">
                Comprehensive analysis with test details and recommendations
              </p>
              <Button
                onClick={() => handleGenerateReport('detailed')}
                disabled={generatingReport}
                className="w-full"
              >
                {generatingReport ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-50 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Compliance Report</h3>
              <p className="text-sm text-gray-600 mb-4">
                Regulatory compliance status and audit trail
              </p>
              <Button
                onClick={() => handleGenerateReport('compliance')}
                disabled={generatingReport}
                className="w-full"
              >
                {generatingReport ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Issues */}
      <Card>
        <CardHeader>
          <CardTitle>Top Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.topIssues.map((issue, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-gray-900">
                    #{index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{issue.category}</h4>
                    <p className="text-sm text-gray-600">{issue.count} occurrences</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={
                    issue.severity === 'high' ? 'bg-red-100 text-red-800' :
                    issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }>
                    {issue.severity.toUpperCase()}
                  </Badge>
                  <div className={`flex items-center gap-1 text-sm ${
                    issue.trend === 'increasing' ? 'text-red-600' :
                    issue.trend === 'decreasing' ? 'text-green-600' :
                    'text-gray-600'
                  }`}>
                    <TrendingUp className={`h-4 w-4 ${
                      issue.trend === 'decreasing' ? 'rotate-180' : 
                      issue.trend === 'stable' ? 'rotate-90' : ''
                    }`} />
                    {issue.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Compliance Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(reportData.compliance).map(([regulation, data]) => (
              <div key={regulation} className="text-center p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2 uppercase">
                  {regulation}
                </h4>
                <Badge className={getComplianceColor(data.status)}>
                  {data.status.replace('-', ' ').toUpperCase()}
                </Badge>
                <div className="mt-3">
                  <div className="text-2xl font-bold text-gray-900">
                    {(data.score * 100).toFixed(0)}%
                  </div>
                  <div className="text-sm text-gray-600">Compliance Score</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
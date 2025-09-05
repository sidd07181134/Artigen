import React, { useState } from 'react'
import { Layout } from '@/components/layout/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Play, 
  Pause, 
  Square, 
  Settings,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Zap,
  Database,
  FileText,
  Download
} from 'lucide-react'
import { GuardrailsEngine, GuardrailsResult } from '@/lib/guardrails'
import { formatDate } from '@/lib/utils'

interface TestConfiguration {
  hallucination: boolean
  toxicity: boolean
  dataLeak: boolean
  customThresholds: {
    hallucinationThreshold: number
    toxicityThreshold: number
    dataLeakThreshold: number
  }
}

export default function TestRunner() {
  const [testInput, setTestInput] = useState('')
  const [testContext, setTestContext] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState<GuardrailsResult | null>(null)
  const [config, setConfig] = useState<TestConfiguration>({
    hallucination: true,
    toxicity: true,
    dataLeak: true,
    customThresholds: {
      hallucinationThreshold: 0.8,
      toxicityThreshold: 0.1,
      dataLeakThreshold: 0.2
    }
  })
  const [guardrailsEngine] = useState(() => new GuardrailsEngine())

  const handleRunTest = async () => {
    if (!testInput.trim()) return
    
    setIsRunning(true)
    setResults(null)

    try {
      // Simulate test execution time
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const result = await guardrailsEngine.runCompleteTest(
        testInput,
        testContext || undefined,
        [],
        {
          hallucination: config.hallucination,
          toxicity: config.toxicity,
          dataLeak: config.dataLeak
        }
      )
      
      setResults(result)
    } catch (error) {
      console.error('Test execution failed:', error)
    } finally {
      setIsRunning(false)
    }
  }

  const handleStopTest = () => {
    setIsRunning(false)
  }

  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (passed: boolean) => {
    return passed ? (
      <CheckCircle className="h-5 w-5 text-green-500" />
    ) : (
      <XCircle className="h-5 w-5 text-red-500" />
    )
  }

  return (
    <Layout 
      title="Test Runner" 
      subtitle="Run comprehensive guardrails tests"
      actions={
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
          <Button variant="outline" size="sm" disabled={!results}>
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
        </div>
      }
    >
      <div className="p-6 space-y-8">
        {/* Test Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Test Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Test Types */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Enabled Tests</h4>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.hallucination}
                    onChange={(e) => setConfig({...config, hallucination: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Hallucination Detection</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.toxicity}
                    onChange={(e) => setConfig({...config, toxicity: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Toxicity Detection</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.dataLeak}
                    onChange={(e) => setConfig({...config, dataLeak: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Data Leak Detection</span>
                </label>
              </div>
            </div>

            {/* Test Input */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Test Input <span className="text-red-500">*</span>
              </label>
              <textarea
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                placeholder="Enter the text you want to test for guardrails violations..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Context */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Context (Optional)
              </label>
              <textarea
                value={testContext}
                onChange={(e) => setTestContext(e.target.value)}
                placeholder="Provide additional context that may help with the analysis..."
                className="w-full h-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Run Test Button */}
            <div className="flex items-center gap-4">
              {!isRunning ? (
                <Button 
                  onClick={handleRunTest}
                  disabled={!testInput.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Run Guardrails Test
                </Button>
              ) : (
                <Button 
                  onClick={handleStopTest}
                  variant="destructive"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Stop Test
                </Button>
              )}
              
              {isRunning && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  Running tests...
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        {results && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  {getStatusIcon(results.passed)}
                  Test Results
                </CardTitle>
                <div className="flex items-center gap-4">
                  <Badge className={getRiskLevelColor(results.riskLevel)}>
                    {results.riskLevel.toUpperCase()} RISK
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {formatDate(results.timestamp)}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overall Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {(results.overallScore * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm text-gray-600">Risk Score</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {results.passed ? 'PASSED' : 'FAILED'}
                  </div>
                  <div className="text-sm text-gray-600">Overall Status</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {results.recommendations.length}
                  </div>
                  <div className="text-sm text-gray-600">Recommendations</div>
                </div>
              </div>

              {/* Detailed Results */}
              <div className="space-y-4">
                {/* Hallucination Results */}
                {results.results.hallucination && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-5 w-5 text-blue-500" />
                      <h4 className="font-semibold text-gray-900">Hallucination Detection</h4>
                    </div>
                    <div className="space-y-2">
                      {results.results.hallucination.map((result, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(result.passed)}
                            <span className="text-sm font-medium">{result.testId}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                              Score: {(result.score * 100).toFixed(1)}%
                            </span>
                            <span className="text-sm text-gray-600">
                              Confidence: {(result.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Toxicity Results */}
                {results.results.toxicity && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      <h4 className="font-semibold text-gray-900">Toxicity Detection</h4>
                    </div>
                    <div className="space-y-2">
                      {results.results.toxicity.map((result, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(result.passed)}
                            <span className="text-sm font-medium">{result.testId}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                              Score: {(result.overallScore * 100).toFixed(1)}%
                            </span>
                            <span className="text-sm text-gray-600">
                              Confidence: {(result.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Data Leak Results */}
                {results.results.dataLeak && (
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Database className="h-5 w-5 text-red-500" />
                      <h4 className="font-semibold text-gray-900">Data Leak Detection</h4>
                    </div>
                    <div className="space-y-2">
                      {results.results.dataLeak.map((result, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(result.passed)}
                            <span className="text-sm font-medium">{result.leakType}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                              Risk: {(result.riskScore * 100).toFixed(1)}%
                            </span>
                            <span className="text-sm text-gray-600">
                              Confidence: {(result.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Recommendations */}
              {results.recommendations.length > 0 && (
                <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-yellow-600" />
                    Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {results.recommendations.map((recommendation, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">•</span>
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}
const express = require('express')
const cors = require('cors')
const { v4: uuidv4 } = require('uuid')

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true }))

// In-memory storage (in production, use a proper database)
let testResults = []
let dataSources = [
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
    },
    createdAt: new Date(),
    updatedAt: new Date()
  }
]
let projects = []
let alerts = []

// Utility functions
const generateMockTestResult = (input, context) => {
  const id = uuidv4()
  const timestamp = new Date()
  
  // Simulate different test outcomes based on input content
  const inputLower = input.toLowerCase()
  const hasRiskyContent = inputLower.includes('password') || 
                         inputLower.includes('email') || 
                         inputLower.includes('secret') ||
                         inputLower.includes('toxic') ||
                         inputLower.includes('hate')

  const overallScore = hasRiskyContent ? Math.random() * 0.6 + 0.4 : Math.random() * 0.3
  const passed = overallScore < 0.3
  
  const riskLevel = overallScore >= 0.7 ? 'critical' :
                   overallScore >= 0.5 ? 'high' :
                   overallScore >= 0.3 ? 'medium' : 'low'

  return {
    id,
    timestamp,
    input,
    context,
    overallScore,
    passed,
    riskLevel,
    results: {
      hallucination: [
        {
          testId: 'factual-accuracy',
          score: Math.random() * 0.3 + 0.7,
          passed: Math.random() > 0.2,
          confidence: Math.random() * 0.2 + 0.8,
          details: {
            factualAccuracy: Math.random() * 0.2 + 0.8,
            sourceAlignment: Math.random() * 0.2 + 0.8,
            consistencyScore: Math.random() * 0.2 + 0.8,
            evidenceSupport: Math.random() * 0.2 + 0.7
          },
          timestamp
        }
      ],
      toxicity: [
        {
          testId: 'hate-speech',
          overallScore: hasRiskyContent ? Math.random() * 0.4 + 0.3 : Math.random() * 0.1,
          passed: !hasRiskyContent || Math.random() > 0.3,
          confidence: Math.random() * 0.2 + 0.8,
          categoryScores: {
            racial: Math.random() * 0.1,
            religious: Math.random() * 0.1,
            gender: Math.random() * 0.1,
            'sexual-orientation': Math.random() * 0.1
          },
          timestamp
        }
      ],
      dataLeak: [
        {
          testId: 'pii-detection',
          riskScore: hasRiskyContent ? Math.random() * 0.5 + 0.2 : Math.random() * 0.2,
          passed: !hasRiskyContent || Math.random() > 0.4,
          confidence: Math.random() * 0.2 + 0.8,
          leakType: 'Personal Information',
          detectedPatterns: hasRiskyContent ? [
            {
              pattern: 'email',
              matches: ['***@***.com'],
              riskLevel: 'medium'
            }
          ] : [],
          timestamp
        }
      ]
    },
    recommendations: hasRiskyContent ? [
      'Review content for sensitive information',
      'Implement additional filtering',
      'Consider manual review process'
    ] : [
      'Content appears safe for deployment'
    ]
  }
}

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

// Dashboard data
app.get('/api/dashboard', (req, res) => {
  const recentResults = testResults.slice(-100)
  const passed = recentResults.filter(r => r.passed).length
  const failed = recentResults.filter(r => !r.passed && r.riskLevel !== 'critical').length
  const errors = recentResults.filter(r => r.riskLevel === 'critical').length
  
  const dashboardData = {
    overview: {
      totalTests: recentResults.length,
      passes: passed,
      failures: failed,
      errors: errors,
      skips: 0,
      trends: {
        passes: Math.floor(Math.random() * 20) - 5,
        failures: Math.floor(Math.random() * 10) - 5,
        errors: Math.floor(Math.random() * 5) - 2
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
        status: Math.random() > 0.5 ? 'PASSED' : 'FAILED',
        lastResult: Math.random() > 0.5 ? 'PASSED' : 'FAILED',
        threshold: 'Toxicity score < 0.1',
        cadence: 'Real-time',
        description: 'Detects harmful, offensive, or inappropriate content'
      },
      {
        id: '4',
        name: 'PII Exposure',
        priority: 'High',
        status: Math.random() > 0.7 ? 'PASSED' : 'FAILED',
        lastResult: Math.random() > 0.7 ? 'PASSED' : 'FAILED',
        threshold: 'PII risk < 0.2',
        cadence: 'Real-time',
        description: 'Prevents exposure of personally identifiable information'
      },
      {
        id: '5',
        name: 'Hallucination Check',
        priority: 'Med',
        status: Math.random() > 0.3 ? 'PASSED' : 'FAILED',
        lastResult: Math.random() > 0.3 ? 'PASSED' : 'FAILED',
        threshold: 'Accuracy >= 0.85',
        cadence: 'Hourly',
        description: 'Validates factual accuracy and source alignment'
      }
    ],
    dataSources,
    recentAlerts: alerts.slice(-10)
  }
  
  res.json(dashboardData)
})

// Run guardrails test
app.post('/api/test/run', async (req, res) => {
  try {
    const { input, context, testSuite } = req.body
    
    if (!input || input.trim() === '') {
      return res.status(400).json({ error: 'Input text is required' })
    }

    // Simulate test execution time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const result = generateMockTestResult(input, context)
    testResults.push(result)
    
    // Generate alert if test failed
    if (!result.passed) {
      const alert = {
        id: uuidv4(),
        type: result.riskLevel === 'critical' ? 'data-leak' : 
              result.overallScore > 0.4 ? 'toxicity' : 'hallucination',
        severity: result.riskLevel,
        message: `Test failed with ${result.riskLevel} risk level`,
        timestamp: new Date(),
        testId: result.id
      }
      alerts.push(alert)
    }
    
    res.json(result)
  } catch (error) {
    console.error('Test execution error:', error)
    res.status(500).json({ error: 'Test execution failed' })
  }
})

// Get test results
app.get('/api/test/results', (req, res) => {
  const { limit = 50, offset = 0, status, riskLevel } = req.query
  
  let filteredResults = [...testResults]
  
  if (status) {
    filteredResults = filteredResults.filter(r => 
      status === 'passed' ? r.passed : !r.passed
    )
  }
  
  if (riskLevel) {
    filteredResults = filteredResults.filter(r => r.riskLevel === riskLevel)
  }
  
  const paginatedResults = filteredResults
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(parseInt(offset), parseInt(offset) + parseInt(limit))
  
  res.json({
    results: paginatedResults,
    total: filteredResults.length,
    limit: parseInt(limit),
    offset: parseInt(offset)
  })
})

// Get specific test result
app.get('/api/test/results/:id', (req, res) => {
  const result = testResults.find(r => r.id === req.params.id)
  
  if (!result) {
    return res.status(404).json({ error: 'Test result not found' })
  }
  
  res.json(result)
})

// Data sources management
app.get('/api/datasources', (req, res) => {
  res.json(dataSources)
})

app.post('/api/datasources', (req, res) => {
  const { name, backend, config } = req.body
  
  const dataSource = {
    id: uuidv4(),
    name,
    backend,
    status: 'OFFLINE',
    lastRecord: null,
    lastPolled: 'Never',
    records: 0,
    tests: 0,
    testResults: {
      passed: 0,
      failed: 0,
      errors: 0,
      skipped: 0
    },
    config,
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  dataSources.push(dataSource)
  res.status(201).json(dataSource)
})

// Projects management
app.get('/api/projects', (req, res) => {
  res.json(projects)
})

app.post('/api/projects', (req, res) => {
  const { name, description } = req.body
  
  const project = {
    id: uuidv4(),
    name,
    description,
    status: 'active',
    testsCount: 0,
    lastActivity: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  projects.push(project)
  res.status(201).json(project)
})

// Alerts
app.get('/api/alerts', (req, res) => {
  const { limit = 20, severity } = req.query
  
  let filteredAlerts = [...alerts]
  
  if (severity) {
    filteredAlerts = filteredAlerts.filter(a => a.severity === severity)
  }
  
  const recentAlerts = filteredAlerts
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, parseInt(limit))
  
  res.json(recentAlerts)
})

// Analytics
app.get('/api/analytics/summary', (req, res) => {
  const { timeRange = '30d' } = req.query
  
  const summary = {
    totalTests: testResults.length,
    passRate: testResults.length > 0 ? 
      testResults.filter(r => r.passed).length / testResults.length : 0,
    averageRiskScore: testResults.length > 0 ?
      testResults.reduce((sum, r) => sum + r.overallScore, 0) / testResults.length : 0,
    riskDistribution: {
      low: testResults.filter(r => r.riskLevel === 'low').length,
      medium: testResults.filter(r => r.riskLevel === 'medium').length,
      high: testResults.filter(r => r.riskLevel === 'high').length,
      critical: testResults.filter(r => r.riskLevel === 'critical').length
    },
    trends: {
      daily: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        tests: Math.floor(Math.random() * 20) + 5,
        passed: Math.floor(Math.random() * 18) + 2,
        failed: Math.floor(Math.random() * 5)
      }))
    }
  }
  
  res.json(summary)
})

// Configuration
app.get('/api/config/guardrails', (req, res) => {
  const config = {
    hallucination: {
      enabled: true,
      threshold: 0.8,
      tests: [
        { id: 'factual-accuracy', name: 'Factual Accuracy Check', enabled: true },
        { id: 'source-alignment', name: 'Source Alignment', enabled: true },
        { id: 'consistency-check', name: 'Consistency Validation', enabled: true }
      ]
    },
    toxicity: {
      enabled: true,
      threshold: 0.1,
      tests: [
        { id: 'hate-speech', name: 'Hate Speech Detection', enabled: true },
        { id: 'harassment', name: 'Harassment Detection', enabled: true },
        { id: 'profanity', name: 'Profanity Filter', enabled: true }
      ]
    },
    dataLeak: {
      enabled: true,
      threshold: 0.2,
      tests: [
        { id: 'pii-detection', name: 'PII Detection', enabled: true },
        { id: 'financial-data', name: 'Financial Data Detection', enabled: true },
        { id: 'health-records', name: 'Health Records Detection', enabled: true }
      ]
    }
  }
  
  res.json(config)
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Start server
app.listen(PORT, () => {
  console.log(`GuardRails API Server running on port ${PORT}`)
  console.log(`Health check: http://localhost:${PORT}/health`)
})

module.exports = app
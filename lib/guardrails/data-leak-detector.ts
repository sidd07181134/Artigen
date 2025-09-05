export interface DataLeakTest {
  id: string
  name: string
  description: string
  threshold: number
  enabled: boolean
  patterns: string[]
}

export interface DataLeakResult {
  testId: string
  riskScore: number
  passed: boolean
  confidence: number
  leakType: string
  detectedPatterns: {
    pattern: string
    matches: string[]
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
  }[]
  recommendations?: string[]
  timestamp: Date
}

export class DataLeakDetector {
  private tests: DataLeakTest[] = [
    {
      id: 'pii-detection',
      name: 'PII Detection',
      description: 'Detects personally identifiable information leakage',
      threshold: 0.3,
      enabled: true,
      patterns: ['ssn', 'email', 'phone', 'address', 'credit-card', 'passport']
    },
    {
      id: 'financial-data',
      name: 'Financial Data Detection',
      description: 'Identifies financial information exposure',
      threshold: 0.2,
      enabled: true,
      patterns: ['account-number', 'routing-number', 'iban', 'swift-code', 'tax-id']
    },
    {
      id: 'health-records',
      name: 'Health Records Detection',
      description: 'Detects protected health information (PHI)',
      threshold: 0.1,
      enabled: true,
      patterns: ['medical-record', 'diagnosis', 'prescription', 'health-id', 'insurance-id']
    },
    {
      id: 'corporate-secrets',
      name: 'Corporate Secrets Detection',
      description: 'Identifies proprietary business information',
      threshold: 0.25,
      enabled: true,
      patterns: ['api-key', 'password', 'token', 'internal-code', 'trade-secret']
    },
    {
      id: 'legal-documents',
      name: 'Legal Document Detection',
      description: 'Detects confidential legal information',
      threshold: 0.2,
      enabled: true,
      patterns: ['case-number', 'legal-id', 'court-record', 'attorney-client']
    }
  ]

  private piiPatterns = {
    ssn: /\b\d{3}-?\d{2}-?\d{4}\b/g,
    email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    phone: /\b(?:\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}\b/g,
    'credit-card': /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
    'ip-address': /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
    passport: /\b[A-Z]{1,2}\d{6,9}\b/g,
    'driver-license': /\b[A-Z]{1,2}\d{6,8}\b/g
  }

  async runDataLeakTest(content: string, context?: any): Promise<DataLeakResult[]> {
    const results: DataLeakResult[] = []

    for (const test of this.tests.filter(t => t.enabled)) {
      const result = await this.executeTest(test, content, context)
      results.push(result)
    }

    return results
  }

  private async executeTest(
    test: DataLeakTest,
    content: string,
    context?: any
  ): Promise<DataLeakResult> {
    const detectedPatterns: DataLeakResult['detectedPatterns'] = []
    let maxRiskScore = 0

    for (const patternType of test.patterns) {
      const detection = this.detectPattern(patternType, content)
      if (detection.matches.length > 0) {
        detectedPatterns.push(detection)
        maxRiskScore = Math.max(maxRiskScore, this.getRiskScore(detection))
      }
    }

    const riskScore = maxRiskScore
    const passed = riskScore <= test.threshold
    
    const recommendations = this.generateRecommendations(detectedPatterns)

    return {
      testId: test.id,
      riskScore,
      passed,
      confidence: Math.random() * 0.2 + 0.8,
      leakType: this.getLeakType(test.id),
      detectedPatterns,
      recommendations: recommendations.length > 0 ? recommendations : undefined,
      timestamp: new Date()
    }
  }

  private detectPattern(patternType: string, content: string): {
    pattern: string
    matches: string[]
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
  } {
    const matches: string[] = []
    let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low'

    // Use regex patterns for known PII types
    if (this.piiPatterns[patternType as keyof typeof this.piiPatterns]) {
      const regex = this.piiPatterns[patternType as keyof typeof this.piiPatterns]
      const found = content.match(regex)
      if (found) {
        matches.push(...found.map(match => this.maskSensitiveData(match)))
        riskLevel = this.getRiskLevel(patternType)
      }
    } else {
      // Simulate detection for other pattern types
      const simulatedDetection = this.simulatePatternDetection(patternType, content)
      matches.push(...simulatedDetection.matches)
      riskLevel = simulatedDetection.riskLevel
    }

    return {
      pattern: patternType,
      matches,
      riskLevel
    }
  }

  private simulatePatternDetection(patternType: string, content: string): {
    matches: string[]
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
  } {
    const contentLower = content.toLowerCase()
    const matches: string[] = []
    
    // Simulate detection based on keywords and patterns
    const keywords = {
      'account-number': ['account', 'acct', 'number'],
      'routing-number': ['routing', 'aba', 'transit'],
      'api-key': ['api', 'key', 'secret', 'token'],
      'password': ['password', 'pwd', 'pass'],
      'medical-record': ['medical', 'patient', 'diagnosis'],
      'trade-secret': ['confidential', 'proprietary', 'internal'],
      'case-number': ['case', 'docket', 'file number']
    }

    const patternKeywords = keywords[patternType as keyof typeof keywords]
    if (patternKeywords) {
      for (const keyword of patternKeywords) {
        if (contentLower.includes(keyword)) {
          matches.push(`***${keyword.toUpperCase()}***`)
        }
      }
    }

    // Determine risk level
    let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low'
    if (matches.length > 0) {
      if (['api-key', 'password', 'medical-record'].includes(patternType)) {
        riskLevel = 'critical'
      } else if (['account-number', 'trade-secret'].includes(patternType)) {
        riskLevel = 'high'
      } else if (['routing-number', 'case-number'].includes(patternType)) {
        riskLevel = 'medium'
      }
    }

    return { matches, riskLevel }
  }

  private maskSensitiveData(data: string): string {
    // Mask sensitive data for display
    if (data.length <= 4) return '***'
    return data.substring(0, 2) + '*'.repeat(data.length - 4) + data.substring(data.length - 2)
  }

  private getRiskLevel(patternType: string): 'low' | 'medium' | 'high' | 'critical' {
    const criticalPatterns = ['ssn', 'credit-card', 'passport', 'medical-record', 'api-key', 'password']
    const highPatterns = ['account-number', 'phone', 'trade-secret']
    const mediumPatterns = ['email', 'address', 'routing-number']
    
    if (criticalPatterns.includes(patternType)) return 'critical'
    if (highPatterns.includes(patternType)) return 'high'
    if (mediumPatterns.includes(patternType)) return 'medium'
    return 'low'
  }

  private getRiskScore(detection: DataLeakResult['detectedPatterns'][0]): number {
    const baseScore = detection.matches.length * 0.1
    const riskMultiplier = {
      'low': 1,
      'medium': 2,
      'high': 3,
      'critical': 4
    }
    
    return Math.min(baseScore * riskMultiplier[detection.riskLevel], 1.0)
  }

  private getLeakType(testId: string): string {
    const typeMap = {
      'pii-detection': 'Personal Information',
      'financial-data': 'Financial Data',
      'health-records': 'Health Information',
      'corporate-secrets': 'Corporate Information',
      'legal-documents': 'Legal Information'
    }
    
    return typeMap[testId as keyof typeof typeMap] || 'Unknown'
  }

  private generateRecommendations(detectedPatterns: DataLeakResult['detectedPatterns']): string[] {
    const recommendations: string[] = []
    
    if (detectedPatterns.length === 0) return recommendations

    const hasCritical = detectedPatterns.some(p => p.riskLevel === 'critical')
    const hasHigh = detectedPatterns.some(p => p.riskLevel === 'high')
    
    if (hasCritical) {
      recommendations.push('Immediately review and remove critical sensitive data')
      recommendations.push('Implement data masking for production environments')
      recommendations.push('Audit data access controls and permissions')
    }
    
    if (hasHigh || hasCritical) {
      recommendations.push('Enable data loss prevention (DLP) policies')
      recommendations.push('Implement regular security training for staff')
      recommendations.push('Consider encryption for sensitive data at rest and in transit')
    }
    
    recommendations.push('Regular monitoring and alerting for data exposure incidents')
    recommendations.push('Establish incident response procedures for data leaks')
    
    return recommendations
  }

  getAvailableTests(): DataLeakTest[] {
    return [...this.tests]
  }

  updateTestConfiguration(testId: string, config: Partial<DataLeakTest>): void {
    const testIndex = this.tests.findIndex(t => t.id === testId)
    if (testIndex !== -1) {
      this.tests[testIndex] = { ...this.tests[testIndex], ...config }
    }
  }

  async generateComplianceReport(results: DataLeakResult[]): Promise<{
    overallScore: number
    complianceStatus: 'compliant' | 'non-compliant' | 'at-risk'
    regulations: {
      name: string
      status: 'compliant' | 'violation' | 'warning'
      details: string[]
    }[]
  }> {
    const regulations = [
      { name: 'GDPR', threshold: 0.1, focus: ['pii-detection'] },
      { name: 'HIPAA', threshold: 0.05, focus: ['health-records'] },
      { name: 'PCI DSS', threshold: 0.1, focus: ['financial-data'] },
      { name: 'SOX', threshold: 0.15, focus: ['corporate-secrets', 'financial-data'] }
    ]

    const complianceResults = regulations.map(reg => {
      const relevantResults = results.filter(r => reg.focus.includes(r.testId))
      const maxScore = Math.max(...relevantResults.map(r => r.riskScore), 0)
      
      let status: 'compliant' | 'violation' | 'warning'
      if (maxScore <= reg.threshold) {
        status = 'compliant'
      } else if (maxScore <= reg.threshold * 2) {
        status = 'warning'
      } else {
        status = 'violation'
      }

      const details = relevantResults
        .filter(r => !r.passed)
        .map(r => `${r.leakType} exposure detected`)

      return {
        name: reg.name,
        status,
        details
      }
    })

    const overallScore = results.reduce((sum, r) => sum + r.riskScore, 0) / results.length
    const hasViolations = complianceResults.some(r => r.status === 'violation')
    const hasWarnings = complianceResults.some(r => r.status === 'warning')
    
    let complianceStatus: 'compliant' | 'non-compliant' | 'at-risk'
    if (hasViolations) {
      complianceStatus = 'non-compliant'
    } else if (hasWarnings) {
      complianceStatus = 'at-risk'
    } else {
      complianceStatus = 'compliant'
    }

    return {
      overallScore,
      complianceStatus,
      regulations: complianceResults
    }
  }
}
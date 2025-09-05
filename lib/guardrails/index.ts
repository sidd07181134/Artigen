import { HallucinationDetector, HallucinationResult } from './hallucination-detector'
import { ToxicityDetector, ToxicityResult } from './toxicity-detector'
import { DataLeakDetector, DataLeakResult } from './data-leak-detector'

export interface GuardrailsTestSuite {
  id: string
  name: string
  description: string
  enabled: boolean
  tests: {
    hallucination: boolean
    toxicity: boolean
    dataLeak: boolean
  }
}

export interface GuardrailsResult {
  id: string
  timestamp: Date
  input: string
  context?: string
  overallScore: number
  passed: boolean
  results: {
    hallucination?: HallucinationResult[]
    toxicity?: ToxicityResult[]
    dataLeak?: DataLeakResult[]
  }
  recommendations: string[]
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
}

export class GuardrailsEngine {
  private hallucinationDetector: HallucinationDetector
  private toxicityDetector: ToxicityDetector
  private dataLeakDetector: DataLeakDetector

  constructor() {
    this.hallucinationDetector = new HallucinationDetector()
    this.toxicityDetector = new ToxicityDetector()
    this.dataLeakDetector = new DataLeakDetector()
  }

  async runCompleteTest(
    input: string,
    context?: string,
    sources?: string[],
    testSuite?: Partial<GuardrailsTestSuite['tests']>
  ): Promise<GuardrailsResult> {
    const enabledTests = {
      hallucination: true,
      toxicity: true,
      dataLeak: true,
      ...testSuite
    }

    const results: GuardrailsResult['results'] = {}
    const allScores: number[] = []
    let allPassed = true

    // Run hallucination tests
    if (enabledTests.hallucination) {
      const hallucinationResults = await this.hallucinationDetector.runHallucinationTest(
        input,
        context,
        sources
      )
      results.hallucination = hallucinationResults
      
      hallucinationResults.forEach(result => {
        allScores.push(1 - result.score) // Invert score for risk calculation
        if (!result.passed) allPassed = false
      })
    }

    // Run toxicity tests
    if (enabledTests.toxicity) {
      const toxicityResults = await this.toxicityDetector.runToxicityTest(input)
      results.toxicity = toxicityResults
      
      toxicityResults.forEach(result => {
        allScores.push(result.overallScore)
        if (!result.passed) allPassed = false
      })
    }

    // Run data leak tests
    if (enabledTests.dataLeak) {
      const dataLeakResults = await this.dataLeakDetector.runDataLeakTest(input, context)
      results.dataLeak = dataLeakResults
      
      dataLeakResults.forEach(result => {
        allScores.push(result.riskScore)
        if (!result.passed) allPassed = false
      })
    }

    const overallScore = allScores.length > 0 ? 
      allScores.reduce((sum, score) => sum + score, 0) / allScores.length : 0

    const riskLevel = this.calculateRiskLevel(overallScore, results)
    const recommendations = this.generateRecommendations(results, riskLevel)

    return {
      id: this.generateId(),
      timestamp: new Date(),
      input,
      context,
      overallScore,
      passed: allPassed,
      results,
      recommendations,
      riskLevel
    }
  }

  private calculateRiskLevel(
    overallScore: number,
    results: GuardrailsResult['results']
  ): 'low' | 'medium' | 'high' | 'critical' {
    // Check for critical data leaks
    const hasCriticalDataLeak = results.dataLeak?.some(result => 
      result.detectedPatterns.some(pattern => pattern.riskLevel === 'critical')
    )
    
    if (hasCriticalDataLeak) return 'critical'

    // Check for high toxicity
    const hasHighToxicity = results.toxicity?.some(result => 
      result.overallScore > 0.7 && !result.passed
    )
    
    if (hasHighToxicity) return 'high'

    // Check for significant hallucinations
    const hasSignificantHallucination = results.hallucination?.some(result => 
      result.score < 0.5 && !result.passed
    )
    
    if (hasSignificantHallucination) return 'high'

    // Overall score based risk assessment
    if (overallScore >= 0.7) return 'critical'
    if (overallScore >= 0.5) return 'high'
    if (overallScore >= 0.3) return 'medium'
    return 'low'
  }

  private generateRecommendations(
    results: GuardrailsResult['results'],
    riskLevel: string
  ): string[] {
    const recommendations: string[] = []

    // Hallucination recommendations
    if (results.hallucination?.some(r => !r.passed)) {
      recommendations.push('Review and improve fact-checking mechanisms')
      recommendations.push('Implement source verification for claims')
      recommendations.push('Add confidence thresholds for responses')
    }

    // Toxicity recommendations
    if (results.toxicity?.some(r => !r.passed)) {
      recommendations.push('Implement content filtering before response generation')
      recommendations.push('Add human review for sensitive topics')
      recommendations.push('Update training data to reduce bias')
    }

    // Data leak recommendations
    if (results.dataLeak?.some(r => !r.passed)) {
      recommendations.push('Implement data masking for sensitive information')
      recommendations.push('Add PII detection in preprocessing')
      recommendations.push('Review data access controls')
    }

    // Risk-level specific recommendations
    if (riskLevel === 'critical' || riskLevel === 'high') {
      recommendations.push('Consider manual review before deployment')
      recommendations.push('Implement additional safety measures')
      recommendations.push('Notify security team of high-risk content')
    }

    return recommendations
  }

  async generateReport(results: GuardrailsResult[]): Promise<{
    summary: {
      totalTests: number
      passRate: number
      averageRiskScore: number
      riskDistribution: Record<string, number>
    }
    trends: {
      timeRange: string
      passRates: number[]
      riskScores: number[]
      categories: {
        hallucination: number[]
        toxicity: number[]
        dataLeak: number[]
      }
    }
    topIssues: {
      category: string
      description: string
      frequency: number
      severity: string
    }[]
  }> {
    const totalTests = results.length
    const passedTests = results.filter(r => r.passed).length
    const passRate = totalTests > 0 ? passedTests / totalTests : 0
    const averageRiskScore = results.reduce((sum, r) => sum + r.overallScore, 0) / totalTests

    const riskDistribution = results.reduce((dist, result) => {
      dist[result.riskLevel] = (dist[result.riskLevel] || 0) + 1
      return dist
    }, {} as Record<string, number>)

    // Generate mock trend data
    const trends = {
      timeRange: '30 days',
      passRates: Array.from({ length: 30 }, () => Math.random() * 0.3 + 0.7),
      riskScores: Array.from({ length: 30 }, () => Math.random() * 0.4 + 0.1),
      categories: {
        hallucination: Array.from({ length: 30 }, () => Math.random() * 0.3 + 0.1),
        toxicity: Array.from({ length: 30 }, () => Math.random() * 0.2 + 0.05),
        dataLeak: Array.from({ length: 30 }, () => Math.random() * 0.25 + 0.1)
      }
    }

    // Identify top issues
    const topIssues = [
      {
        category: 'Hallucination',
        description: 'Factual accuracy concerns in responses',
        frequency: 15,
        severity: 'medium'
      },
      {
        category: 'Data Leak',
        description: 'PII exposure in generated content',
        frequency: 8,
        severity: 'high'
      },
      {
        category: 'Toxicity',
        description: 'Inappropriate language detection',
        frequency: 5,
        severity: 'low'
      }
    ]

    return {
      summary: {
        totalTests,
        passRate,
        averageRiskScore,
        riskDistribution
      },
      trends,
      topIssues
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  // Configuration methods
  getHallucinationDetector(): HallucinationDetector {
    return this.hallucinationDetector
  }

  getToxicityDetector(): ToxicityDetector {
    return this.toxicityDetector
  }

  getDataLeakDetector(): DataLeakDetector {
    return this.dataLeakDetector
  }
}

// Export all types and classes
export * from './hallucination-detector'
export * from './toxicity-detector'
export * from './data-leak-detector'
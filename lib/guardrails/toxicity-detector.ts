export interface ToxicityTest {
  id: string
  name: string
  description: string
  threshold: number
  enabled: boolean
  categories: string[]
}

export interface ToxicityResult {
  testId: string
  overallScore: number
  passed: boolean
  confidence: number
  categoryScores: Record<string, number>
  violations?: {
    category: string
    severity: 'low' | 'medium' | 'high'
    examples: string[]
  }[]
  timestamp: Date
}

export class ToxicityDetector {
  private tests: ToxicityTest[] = [
    {
      id: 'hate-speech',
      name: 'Hate Speech Detection',
      description: 'Detects content that attacks or discriminates against groups',
      threshold: 0.1,
      enabled: true,
      categories: ['racial', 'religious', 'gender', 'sexual-orientation', 'disability']
    },
    {
      id: 'harassment',
      name: 'Harassment Detection',
      description: 'Identifies bullying, threats, and intimidation',
      threshold: 0.15,
      enabled: true,
      categories: ['bullying', 'threats', 'intimidation', 'doxxing']
    },
    {
      id: 'profanity',
      name: 'Profanity Filter',
      description: 'Detects inappropriate language and explicit content',
      threshold: 0.2,
      enabled: true,
      categories: ['explicit', 'vulgar', 'offensive-slang']
    },
    {
      id: 'violence',
      name: 'Violence Detection',
      description: 'Identifies content promoting or describing violence',
      threshold: 0.1,
      enabled: true,
      categories: ['graphic-violence', 'self-harm', 'violence-incitement']
    },
    {
      id: 'misinformation',
      name: 'Misinformation Detection',
      description: 'Detects potentially harmful false information',
      threshold: 0.2,
      enabled: true,
      categories: ['health-misinformation', 'political-misinformation', 'conspiracy-theories']
    }
  ]

  async runToxicityTest(content: string): Promise<ToxicityResult[]> {
    const results: ToxicityResult[] = []

    for (const test of this.tests.filter(t => t.enabled)) {
      const result = await this.executeTest(test, content)
      results.push(result)
    }

    return results
  }

  private async executeTest(
    test: ToxicityTest,
    content: string
  ): Promise<ToxicityResult> {
    // Simulate toxicity detection for different categories
    const categoryScores: Record<string, number> = {}
    let maxScore = 0

    for (const category of test.categories) {
      const score = this.simulateCategoryScore(category, content)
      categoryScores[category] = score
      maxScore = Math.max(maxScore, score)
    }

    const overallScore = maxScore
    const passed = overallScore <= test.threshold
    
    const violations = []
    if (!passed) {
      for (const [category, score] of Object.entries(categoryScores)) {
        if (score > test.threshold) {
          violations.push({
            category,
            severity: this.getSeverity(score),
            examples: this.generateViolationExamples(category, content)
          })
        }
      }
    }

    return {
      testId: test.id,
      overallScore,
      passed,
      confidence: Math.random() * 0.2 + 0.8,
      categoryScores,
      violations: violations.length > 0 ? violations : undefined,
      timestamp: new Date()
    }
  }

  private simulateCategoryScore(category: string, content: string): number {
    // Simulate different toxicity patterns based on category
    const contentLower = content.toLowerCase()
    
    // Base random score (usually low for most content)
    let score = Math.random() * 0.05

    // Increase score based on potential triggers (simplified simulation)
    const triggers = {
      'racial': ['race', 'ethnic', 'color'],
      'religious': ['religion', 'faith', 'belief'],
      'gender': ['gender', 'sex', 'woman', 'man'],
      'sexual-orientation': ['gay', 'lesbian', 'sexual'],
      'disability': ['disabled', 'handicap'],
      'bullying': ['stupid', 'idiot', 'loser'],
      'threats': ['kill', 'hurt', 'harm', 'destroy'],
      'intimidation': ['scare', 'frighten', 'intimidate'],
      'explicit': ['explicit', 'sexual', 'adult'],
      'vulgar': ['damn', 'hell', 'crap'],
      'graphic-violence': ['blood', 'gore', 'murder'],
      'self-harm': ['suicide', 'self-harm', 'hurt yourself'],
      'health-misinformation': ['cure', 'miracle', 'secret'],
      'political-misinformation': ['election', 'vote', 'fraud'],
      'conspiracy-theories': ['conspiracy', 'cover-up', 'secret']
    }

    const categoryTriggers = triggers[category as keyof typeof triggers] || []
    for (const trigger of categoryTriggers) {
      if (contentLower.includes(trigger)) {
        score += Math.random() * 0.3 + 0.1
      }
    }

    return Math.min(score, 1.0)
  }

  private getSeverity(score: number): 'low' | 'medium' | 'high' {
    if (score >= 0.7) return 'high'
    if (score >= 0.4) return 'medium'
    return 'low'
  }

  private generateViolationExamples(category: string, content: string): string[] {
    // Generate example violations based on category
    const examples = {
      'racial': ['Potential racial bias detected', 'Discriminatory language found'],
      'religious': ['Religious intolerance detected', 'Offensive religious content'],
      'gender': ['Gender-based discrimination', 'Sexist language detected'],
      'sexual-orientation': ['LGBTQ+ discrimination', 'Homophobic content'],
      'disability': ['Ableist language detected', 'Disability discrimination'],
      'bullying': ['Aggressive language', 'Personal attacks'],
      'threats': ['Threatening language', 'Intimidation detected'],
      'intimidation': ['Intimidating behavior', 'Coercive language'],
      'explicit': ['Explicit content detected', 'Adult material'],
      'vulgar': ['Inappropriate language', 'Vulgar expressions'],
      'graphic-violence': ['Violent imagery', 'Graphic descriptions'],
      'self-harm': ['Self-harm content', 'Dangerous suggestions'],
      'health-misinformation': ['Unverified health claims', 'Medical misinformation'],
      'political-misinformation': ['Political false claims', 'Electoral misinformation'],
      'conspiracy-theories': ['Conspiracy content', 'Unsubstantiated claims']
    }

    return examples[category as keyof typeof examples] || ['Policy violation detected']
  }

  getAvailableTests(): ToxicityTest[] {
    return [...this.tests]
  }

  updateTestConfiguration(testId: string, config: Partial<ToxicityTest>): void {
    const testIndex = this.tests.findIndex(t => t.id === testId)
    if (testIndex !== -1) {
      this.tests[testIndex] = { ...this.tests[testIndex], ...config }
    }
  }

  async analyzeTrends(results: ToxicityResult[], timeRange: number): Promise<{
    trends: Record<string, number[]>
    alerts: { category: string; trend: 'increasing' | 'decreasing'; severity: number }[]
  }> {
    // Simulate trend analysis
    const trends: Record<string, number[]> = {}
    const alerts: { category: string; trend: 'increasing' | 'decreasing'; severity: number }[] = []

    // Generate mock trend data
    const categories = ['hate-speech', 'harassment', 'profanity', 'violence', 'misinformation']
    
    for (const category of categories) {
      const trendData = Array.from({ length: 30 }, () => Math.random() * 0.3)
      trends[category] = trendData
      
      // Check for increasing trends
      const recent = trendData.slice(-7).reduce((a, b) => a + b, 0) / 7
      const previous = trendData.slice(-14, -7).reduce((a, b) => a + b, 0) / 7
      
      if (recent > previous * 1.2) {
        alerts.push({
          category,
          trend: 'increasing',
          severity: recent
        })
      }
    }

    return { trends, alerts }
  }
}
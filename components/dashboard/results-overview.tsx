import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

interface ResultsOverviewProps {
  data: {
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
}

export function ResultsOverview({ data }: ResultsOverviewProps) {
  const metrics = [
    {
      title: 'Total tests',
      value: data.totalTests,
      icon: CheckCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      trend: null
    },
    {
      title: 'Passes',
      value: data.passes,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      trend: data.trends.passes
    },
    {
      title: 'Failures',
      value: data.failures,
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      trend: data.trends.failures
    },
    {
      title: 'Errors',
      value: data.errors,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      trend: data.trends.errors
    },
    {
      title: 'Skips',
      value: data.skips,
      icon: Clock,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      trend: null
    }
  ]

  const getTrendIcon = (trend: number | null) => {
    if (trend === null) return null
    if (trend > 0) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (trend < 0) return <TrendingDown className="h-4 w-4 text-red-500" />
    return null
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {metrics.map((metric) => (
        <Card key={metric.title} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
              {metric.trend !== null && (
                <div className="flex items-center gap-1">
                  {getTrendIcon(metric.trend)}
                  <span className={`text-sm font-medium ${
                    metric.trend > 0 ? 'text-green-600' : 
                    metric.trend < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {Math.abs(metric.trend)}%
                  </span>
                </div>
              )}
            </div>
            <div className="mt-4">
              <div className="text-3xl font-bold text-gray-900">
                {metric.value.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {metric.title}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
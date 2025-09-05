import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Database, 
  MoreHorizontal, 
  ExternalLink,
  Plus,
  Circle
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface DataSource {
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

interface DataSourcesTableProps {
  dataSources: DataSource[]
}

export function DataSourcesTable({ dataSources }: DataSourcesTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LIVE':
        return 'text-green-600'
      case 'OFFLINE':
        return 'text-gray-600'
      case 'ERROR':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'LIVE':
        return <Badge className="bg-green-100 text-green-800">LIVE</Badge>
      case 'OFFLINE':
        return <Badge variant="secondary">OFFLINE</Badge>
      case 'ERROR':
        return <Badge variant="destructive">ERROR</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Data sources</CardTitle>
        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create a data source
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data source
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data backend
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last record
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last polled
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Records
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tests
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Test results
                </th>
                <th className="text-right py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dataSources.map((source) => (
                <tr key={source.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Circle className={`h-2 w-2 fill-current ${getStatusColor(source.status)}`} />
                        {getStatusBadge(source.status)}
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        {source.name}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{source.backend}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">
                      {source.lastRecord || 'NULL'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">
                      {source.lastPolled}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">
                      {source.records.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">
                      {source.tests}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Circle className="h-2 w-2 fill-current text-green-600" />
                        <span className="text-sm text-gray-900">{source.testResults.passed}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Circle className="h-2 w-2 fill-current text-red-600" />
                        <span className="text-sm text-gray-900">{source.testResults.failed}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Circle className="h-2 w-2 fill-current text-yellow-600" />
                        <span className="text-sm text-gray-900">{source.testResults.errors}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Circle className="h-2 w-2 fill-current text-gray-600" />
                        <span className="text-sm text-gray-900">{source.testResults.skipped}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
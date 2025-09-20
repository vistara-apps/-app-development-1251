import React, { useState } from 'react'
import { Download, FileText, BarChart3, Users, Target, Calendar, Filter } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Reports() {
  const [dateRange, setDateRange] = useState('last-30-days')
  const [reportType, setReportType] = useState('all')

  const reportTemplates = [
    {
      id: 'market-analysis',
      title: 'Market Analysis Report',
      description: 'Comprehensive market segmentation and competitive analysis',
      icon: Target,
      type: 'analysis'
    },
    {
      id: 'growth-summary',
      title: 'Growth Summary',
      description: 'Overview of growth metrics and experiment results',
      icon: BarChart3,
      type: 'growth'
    },
    {
      id: 'experiment-results',
      title: 'Experiment Results',
      description: 'Detailed analysis of completed experiments',
      icon: Users,
      type: 'experiments'
    },
    {
      id: 'investor-deck',
      title: 'Investor Pitch Deck',
      description: 'Ready-to-use pitch deck with key metrics and insights',
      icon: FileText,
      type: 'pitch'
    }
  ]

  const recentReports = [
    {
      name: 'Q4 Growth Analysis',
      type: 'Growth Summary',
      generated: '2 days ago',
      size: '2.4 MB'
    },
    {
      name: 'Market Segmentation Report',
      type: 'Market Analysis',
      generated: '1 week ago',
      size: '1.8 MB'
    },
    {
      name: 'Experiment Results - Landing Page',
      type: 'Experiment Results',
      generated: '2 weeks ago',
      size: '1.2 MB'
    }
  ]

  const dateRangeOptions = [
    { value: 'last-7-days', label: 'Last 7 days' },
    { value: 'last-30-days', label: 'Last 30 days' },
    { value: 'last-90-days', label: 'Last 90 days' },
    { value: 'custom', label: 'Custom range' }
  ]

  const reportTypeOptions = [
    { value: 'all', label: 'All Reports' },
    { value: 'analysis', label: 'Analysis' },
    { value: 'growth', label: 'Growth' },
    { value: 'experiments', label: 'Experiments' },
    { value: 'pitch', label: 'Pitch Decks' }
  ]

  const filteredTemplates = reportType === 'all' 
    ? reportTemplates 
    : reportTemplates.filter(template => template.type === reportType)

  const handleGenerateReport = (templateId) => {
    console.log(`Generating report: ${templateId}`)
    // In real app, this would trigger report generation
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Reports & Exports</h1>
          <p className="text-text-secondary mt-1">
            Generate professional reports and pitch decks from your data
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-text-secondary" />
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="bg-bg border border-gray-700 rounded-md px-3 py-2 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {reportTypeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <Calendar className="w-5 h-5 text-text-secondary" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-bg border border-gray-700 rounded-md px-3 py-2 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {dateRangeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="text-sm text-text-secondary">
              {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Templates */}
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Report Templates
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTemplates.map((template) => {
                  const Icon = template.icon
                  return (
                    <div
                      key={template.id}
                      className="border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-all duration-250"
                    >
                      <div className="flex items-start space-x-3 mb-4">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-text-primary">
                            {template.title}
                          </h3>
                          <p className="text-text-secondary text-sm mt-1">
                            {template.description}
                          </p>
                        </div>
                      </div>
                      
                      <Button
                        variant="accent"
                        size="sm"
                        className="w-full"
                        onClick={() => handleGenerateReport(template.id)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Generate Report
                      </Button>
                    </div>
                  )
                })}
              </div>
              
              {filteredTemplates.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    No templates found
                  </h3>
                  <p className="text-text-secondary">
                    No report templates match your current filters.
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Recent Reports */}
          <div>
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Recent Reports
              </h2>
              
              {recentReports.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                  <p className="text-text-secondary text-sm">
                    No reports generated yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentReports.map((report, index) => (
                    <div
                      key={index}
                      className="border border-gray-700 rounded-lg p-3 hover:border-gray-600 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary text-sm">
                          {report.name}
                        </h4>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-text-secondary text-xs mb-1">
                        {report.type}
                      </p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>{report.generated}</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => handleGenerateReport('one-pager')}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate One-Pager
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => handleGenerateReport('growth-summary')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Weekly Growth Report
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => handleGenerateReport('investor-deck')}
                >
                  <Target className="w-4 h-4 mr-2" />
                  Investor Deck
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
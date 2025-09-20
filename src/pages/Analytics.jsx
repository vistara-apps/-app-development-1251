import React from 'react'
import { BarChart3, TrendingUp, Users, Target, ArrowUp, ArrowDown } from 'lucide-react'
import Card from '../components/ui/Card'

export default function Analytics() {
  const metrics = [
    {
      name: 'Total Revenue',
      value: '$24,560',
      change: '+12.5%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'Active Users',
      value: '1,234',
      change: '+8.2%',
      changeType: 'positive',
      icon: Users
    },
    {
      name: 'Conversion Rate',
      value: '12.4%',
      change: '-2.1%',
      changeType: 'negative',
      icon: Target
    },
    {
      name: 'Experiments Success',
      value: '67%',
      change: '+15.3%',
      changeType: 'positive',
      icon: BarChart3
    }
  ]

  const recentActivity = [
    {
      title: 'Landing Page A/B Test completed',
      description: 'Variant B showed 18% improvement in conversion rate',
      timestamp: '2 hours ago',
      type: 'success'
    },
    {
      title: 'New segment identified',
      description: 'AI analysis found potential in enterprise customers',
      timestamp: '4 hours ago',
      type: 'info'
    },
    {
      title: 'Email campaign experiment started',
      description: 'Testing personalized subject lines',
      timestamp: '6 hours ago',
      type: 'neutral'
    }
  ]

  const topSegments = [
    { name: 'Small Business Owners', users: 456, conversion: '14.2%', growth: '+8%' },
    { name: 'Freelancers', users: 234, conversion: '11.8%', growth: '+12%' },
    { name: 'Enterprise', users: 123, conversion: '9.4%', growth: '+5%' },
    { name: 'Startups', users: 189, conversion: '16.1%', growth: '+18%' }
  ]

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Analytics Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Track your growth metrics and experiment performance
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon
            const isPositive = metric.changeType === 'positive'
            
            return (
              <Card key={metric.name} className="hover:border-gray-600 transition-all duration-250">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">{metric.name}</p>
                    <p className="text-2xl font-bold text-text-primary mt-1">
                      {metric.value}
                    </p>
                    <div className="flex items-center mt-2">
                      {isPositive ? (
                        <ArrowUp className="w-3 h-3 text-accent mr-1" />
                      ) : (
                        <ArrowDown className="w-3 h-3 text-red-400 mr-1" />
                      )}
                      <span className={`text-sm ${isPositive ? 'text-accent' : 'text-red-400'}`}>
                        {metric.change}
                      </span>
                      <span className="text-text-secondary text-sm ml-1">vs last month</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    isPositive ? 'bg-accent/20' : 'bg-red-500/20'
                  }`}>
                    <Icon className={`w-6 h-6 ${isPositive ? 'text-accent' : 'text-red-400'}`} />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Placeholder */}
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Growth Trends
              </h2>
              <div className="h-80 bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-text-secondary">Chart visualization would go here</p>
                  <p className="text-text-secondary text-sm">Revenue, Users, Experiments over time</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="border-l-4 border-primary pl-4">
                    <h4 className="font-medium text-text-primary text-sm">
                      {activity.title}
                    </h4>
                    <p className="text-text-secondary text-xs mt-1">
                      {activity.description}
                    </p>
                    <p className="text-text-secondary text-xs mt-2">
                      {activity.timestamp}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Top Performing Segments */}
        <div className="mt-8">
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-6">
              Top Performing Segments
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left text-text-secondary text-sm font-medium py-3">Segment</th>
                    <th className="text-left text-text-secondary text-sm font-medium py-3">Users</th>
                    <th className="text-left text-text-secondary text-sm font-medium py-3">Conversion</th>
                    <th className="text-left text-text-secondary text-sm font-medium py-3">Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {topSegments.map((segment, index) => (
                    <tr key={index} className="border-b border-gray-700/50">
                      <td className="py-4 text-text-primary font-medium">{segment.name}</td>
                      <td className="py-4 text-text-secondary">{segment.users}</td>
                      <td className="py-4 text-text-secondary">{segment.conversion}</td>
                      <td className="py-4">
                        <span className="text-accent font-medium">{segment.growth}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
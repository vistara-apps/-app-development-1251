import React, { useState } from 'react'
import { 
  Plus, 
  Beaker, 
  Play, 
  Pause, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Filter
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import CreateExperimentModal from '../components/experiments/CreateExperimentModal'

export default function Experiments() {
  const { experiments, projects } = useApp()
  const [showCreateExperiment, setShowCreateExperiment] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')

  const statusOptions = [
    { value: 'all', label: 'All Experiments' },
    { value: 'planning', label: 'Planning' },
    { value: 'running', label: 'Running' },
    { value: 'completed', label: 'Completed' },
    { value: 'paused', label: 'Paused' }
  ]

  const filteredExperiments = statusFilter === 'all' 
    ? experiments 
    : experiments.filter(e => e.status === statusFilter)

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return <Play className="w-4 h-4" />
      case 'completed':
        return <CheckCircle className="w-4 h-4" />
      case 'paused':
        return <Pause className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'running':
        return 'bg-accent/20 text-accent'
      case 'completed':
        return 'bg-green-500/20 text-green-400'
      case 'paused':
        return 'bg-yellow-500/20 text-yellow-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getPriorityColor = (score) => {
    if (score >= 80) return 'text-red-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-green-400'
  }

  const stats = [
    {
      name: 'Total Experiments',
      value: experiments.length,
      icon: Beaker
    },
    {
      name: 'Running',
      value: experiments.filter(e => e.status === 'running').length,
      icon: Play
    },
    {
      name: 'Completed',
      value: experiments.filter(e => e.status === 'completed').length,
      icon: CheckCircle
    },
    {
      name: 'Avg Priority',
      value: experiments.length > 0 
        ? Math.round(experiments.reduce((acc, e) => acc + e.priorityScore, 0) / experiments.length)
        : 0,
      icon: TrendingUp
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">
                Growth Experiments
              </h1>
              <p className="text-text-secondary mt-1">
                Plan, track, and analyze your growth experiments
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button
                variant="accent"
                onClick={() => setShowCreateExperiment(true)}
                className="w-full sm:w-auto"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Experiment
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.name}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">{stat.name}</p>
                    <p className="text-2xl font-bold text-text-primary mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-text-secondary" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-bg border border-gray-700 rounded-md px-3 py-1 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4 sm:mt-0 text-sm text-text-secondary">
              {filteredExperiments.length} experiment{filteredExperiments.length !== 1 ? 's' : ''}
            </div>
          </div>
        </Card>

        {/* Experiments List */}
        {filteredExperiments.length === 0 ? (
          <Card className="text-center py-12">
            <Beaker className="w-16 h-16 text-gray-600 mx-auto mb-6" />
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              No experiments found
            </h2>
            <p className="text-text-secondary mb-6">
              {statusFilter === 'all' 
                ? 'Create your first experiment to start testing growth hypotheses.'
                : `No experiments with status "${statusFilter}".`
              }
            </p>
            <Button
              variant="accent"
              onClick={() => setShowCreateExperiment(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Experiment
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredExperiments.map((experiment) => {
              const project = projects.find(p => p.projectId === experiment.projectId)
              
              return (
                <Card key={experiment.experimentId} className="hover:border-gray-600 transition-all duration-250">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-text-primary">
                            {experiment.name}
                          </h3>
                          {project && (
                            <p className="text-text-secondary text-sm">
                              Project: {project.name}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(experiment.status)}`}>
                            {getStatusIcon(experiment.status)}
                            <span className="ml-1 capitalize">{experiment.status}</span>
                          </span>
                          <span className={`text-sm font-medium ${getPriorityColor(experiment.priorityScore)}`}>
                            {experiment.priorityScore}/100
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-text-secondary mb-3">
                        {experiment.description}
                      </p>
                      
                      <div className="mb-3">
                        <p className="text-sm font-medium text-text-primary mb-1">Hypothesis:</p>
                        <p className="text-sm text-text-secondary italic">
                          "{experiment.hypothesis}"
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {experiment.metrics?.map((metric, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-xs text-text-secondary">
                        {experiment.startDate && (
                          <span>
                            Started: {new Date(experiment.startDate).toLocaleDateString()}
                          </span>
                        )}
                        {experiment.endDate && (
                          <span>
                            {experiment.status === 'completed' ? 'Ended' : 'Ends'}: {new Date(experiment.endDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                      {experiment.status === 'planning' && (
                        <Button variant="accent" size="sm">
                          <Play className="w-3 h-3 mr-1" />
                          Start
                        </Button>
                      )}
                      {experiment.status === 'running' && (
                        <Button variant="secondary" size="sm">
                          <Pause className="w-3 h-3 mr-1" />
                          Pause
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      <CreateExperimentModal
        isOpen={showCreateExperiment}
        onClose={() => setShowCreateExperiment(false)}
      />
    </div>
  )
}
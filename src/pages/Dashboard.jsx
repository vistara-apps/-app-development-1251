import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, BarChart3, Users, Target, Beaker, TrendingUp, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import CreateProjectModal from '../components/projects/CreateProjectModal'

export default function Dashboard() {
  const { projects, experiments, user } = useApp()
  const [showCreateProject, setShowCreateProject] = useState(false)

  const stats = [
    {
      name: 'Active Projects',
      value: projects.length,
      icon: BarChart3,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Market Segments',
      value: projects.reduce((acc, p) => acc + (p.segments?.length || 0), 0),
      icon: Target,
      change: '+8%',
      changeType: 'positive'
    },
    {
      name: 'Running Experiments',
      value: experiments.filter(e => e.status === 'running').length,
      icon: Beaker,
      change: '+2%',
      changeType: 'positive'
    },
    {
      name: 'Conversion Rate',
      value: '12.4%',
      icon: TrendingUp,
      change: '+4.1%',
      changeType: 'positive'
    }
  ]

  const recentExperiments = experiments.slice(0, 3)

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">
                Welcome back, {user?.name}
              </h1>
              <p className="text-text-secondary mt-1">
                Here's what's happening with your projects today.
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button
                variant="accent"
                onClick={() => setShowCreateProject(true)}
                className="w-full sm:w-auto"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.name} className="hover:border-gray-600 transition-all duration-250">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">{stat.name}</p>
                    <p className="text-2xl font-bold text-text-primary mt-1">
                      {stat.value}
                    </p>
                    <p className={`text-sm mt-1 ${
                      stat.changeType === 'positive' ? 'text-accent' : 'text-red-400'
                    }`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">
                  Your Projects
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCreateProject(true)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Project
                </Button>
              </div>

              {projects.length === 0 ? (
                <div className="text-center py-8">
                  <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    No projects yet
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Create your first project to start analyzing markets and developing strategies.
                  </p>
                  <Button
                    variant="accent"
                    onClick={() => setShowCreateProject(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Project
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <Link
                      key={project.projectId}
                      to={`/project/${project.projectId}`}
                      className="block group"
                    >
                      <div className="border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-all duration-250 group-hover:bg-gray-800/20">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-text-primary group-hover:text-primary transition-colors">
                              {project.name}
                            </h3>
                            <p className="text-text-secondary text-sm mt-1 line-clamp-2">
                              {project.description}
                            </p>
                            <div className="flex items-center space-x-4 mt-3 text-xs text-text-secondary">
                              <span>{project.segments?.length || 0} segments</span>
                              <span>{project.competitors?.length || 0} competitors</span>
                              <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Recent Experiments
              </h2>

              {recentExperiments.length === 0 ? (
                <div className="text-center py-8">
                  <Beaker className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                  <p className="text-text-secondary text-sm">
                    No experiments yet. Start by creating a project.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentExperiments.map((experiment) => (
                    <div
                      key={experiment.experimentId}
                      className="border border-gray-700 rounded-lg p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary text-sm">
                          {experiment.name}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          experiment.status === 'running' 
                            ? 'bg-accent/20 text-accent'
                            : experiment.status === 'completed'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-gray-600/20 text-gray-400'
                        }`}>
                          {experiment.status}
                        </span>
                      </div>
                      <p className="text-text-secondary text-xs line-clamp-2">
                        {experiment.description}
                      </p>
                      <div className="mt-2 text-xs text-text-secondary">
                        Priority: {experiment.priorityScore}/100
                      </div>
                    </div>
                  ))}
                  
                  <Link to="/experiments">
                    <Button variant="ghost" size="sm" className="w-full">
                      View All Experiments
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </Link>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      <CreateProjectModal
        isOpen={showCreateProject}
        onClose={() => setShowCreateProject(false)}
      />
    </div>
  )
}
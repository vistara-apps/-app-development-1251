import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { 
  Target, 
  Users, 
  TrendingUp, 
  Brain, 
  Play, 
  Download,
  Plus,
  BarChart3,
  Lightbulb
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import Modal from '../components/ui/Modal'

export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, currentProject, dispatch, generateMarketAnalysis, loading } = useApp()
  const [showAnalysisModal, setShowAnalysisModal] = useState(false)
  const [analysisData, setAnalysisData] = useState('')

  useEffect(() => {
    const project = projects.find(p => p.projectId === id)
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project })
  }, [id, projects, dispatch])

  if (!currentProject) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const handleRunAnalysis = async () => {
    try {
      await generateMarketAnalysis(currentProject.projectId, analysisData)
      setShowAnalysisModal(false)
      setAnalysisData('')
    } catch (error) {
      console.error('Analysis failed:', error)
    }
  }

  const hasAnalysis = currentProject.segments?.length > 0 || currentProject.competitors?.length > 0

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">
                {currentProject.name}
              </h1>
              <p className="text-text-secondary mt-1">
                {currentProject.description}
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowAnalysisModal(true)}
                disabled={loading}
              >
                <Brain className="w-4 h-4 mr-2" />
                {hasAnalysis ? 'Re-run' : 'Run'} AI Analysis
              </Button>
              <Button variant="accent" disabled={!hasAnalysis}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {!hasAnalysis ? (
          /* Getting Started */
          <Card className="text-center py-12">
            <Brain className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Ready to analyze your market?
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto mb-8">
              Our AI will analyze your project and generate comprehensive market segments, 
              competitor landscape, and strategic recommendations. This usually takes 1-2 minutes.
            </p>
            <Button
              variant="accent"
              size="lg"
              onClick={() => setShowAnalysisModal(true)}
              disabled={loading}
              loading={loading}
            >
              <Play className="w-5 h-5 mr-2" />
              Start AI Analysis
            </Button>
          </Card>
        ) : (
          /* Analysis Results */
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-text-secondary text-sm">Market Segments</p>
                    <p className="text-2xl font-bold text-text-primary">
                      {currentProject.segments?.length || 0}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-text-secondary text-sm">Competitors</p>
                    <p className="text-2xl font-bold text-text-primary">
                      {currentProject.competitors?.length || 0}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-text-secondary text-sm">Market Score</p>
                    <p className="text-2xl font-bold text-text-primary">8.4/10</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Market Segments */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Market Segments
                </h2>
                <Button variant="ghost" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Segment
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentProject.segments?.map((segment) => (
                  <div key={segment.segmentId} className="border border-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold text-text-primary mb-2">
                      {segment.name}
                    </h3>
                    <p className="text-text-secondary text-sm mb-3">
                      {segment.description}
                    </p>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs font-medium text-text-secondary">Characteristics:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {segment.characteristics?.map((char, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                            >
                              {char}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-xs text-text-secondary">
                        <strong>Size:</strong> {segment.sizeEstimate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Competitors */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Competitive Landscape
                </h2>
                <Button variant="ghost" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Competitor
                </Button>
              </div>
              
              <div className="space-y-4">
                {currentProject.competitors?.map((competitor) => (
                  <div
                    key={competitor.competitorId}
                    className="border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-text-primary">
                            {competitor.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            competitor.marketPosition === 'Market Leader'
                              ? 'bg-red-500/20 text-red-400'
                              : competitor.marketPosition === 'Niche Player'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}>
                            {competitor.marketPosition}
                          </span>
                        </div>
                        <p className="text-text-secondary text-sm mb-2">
                          {competitor.description}
                        </p>
                        <a
                          href={`https://${competitor.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-sm hover:underline"
                        >
                          {competitor.website}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* AI Insights */}
            <Card>
              <h2 className="text-xl font-semibold text-text-primary flex items-center mb-6">
                <Lightbulb className="w-5 h-5 mr-2" />
                AI Strategic Insights
              </h2>
              
              <div className="space-y-4">
                <div className="border border-gray-700 rounded-lg p-4 bg-accent/5">
                  <h4 className="font-semibold text-accent mb-2">Market Opportunity</h4>
                  <p className="text-text-secondary text-sm">
                    Based on the analysis, there's a significant opportunity in the "Small Business Owners" 
                    segment with limited competition. Consider focusing your initial GTM strategy here.
                  </p>
                </div>
                
                <div className="border border-gray-700 rounded-lg p-4 bg-orange-500/5">
                  <h4 className="font-semibold text-orange-500 mb-2">Competitive Positioning</h4>
                  <p className="text-text-secondary text-sm">
                    Your main competitors focus on larger enterprises. Positioning as the "simple, 
                    affordable solution for SMBs" could be a strong differentiator.
                  </p>
                </div>
                
                <div className="border border-gray-700 rounded-lg p-4 bg-blue-500/5">
                  <h4 className="font-semibold text-blue-500 mb-2">Next Steps</h4>
                  <p className="text-text-secondary text-sm">
                    Create targeted experiments for the SMB segment, develop pricing strategies 
                    that undercut enterprise solutions, and focus on ease-of-use as a key differentiator.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Analysis Modal */}
      <Modal
        isOpen={showAnalysisModal}
        onClose={() => setShowAnalysisModal(false)}
        title="Run AI Market Analysis"
        size="md"
      >
        <div className="space-y-6">
          <div>
            <p className="text-text-secondary mb-4">
              Provide additional context about your company to improve the analysis quality:
            </p>
            <textarea
              value={analysisData}
              onChange={(e) => setAnalysisData(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="e.g., We're a B2B SaaS targeting small businesses, with a focus on simplicity and affordability. Our main value prop is reducing manual work by 80%..."
            />
          </div>

          <div className="bg-bg-surface rounded-lg p-4">
            <h4 className="font-medium text-text-primary mb-2">What the AI will analyze:</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Market size and segmentation opportunities</li>
              <li>• Competitive landscape and positioning</li>
              <li>• Strategic recommendations and insights</li>
              <li>• Potential growth experiment ideas</li>
            </ul>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              variant="ghost"
              onClick={() => setShowAnalysisModal(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="accent"
              onClick={handleRunAnalysis}
              loading={loading}
            >
              <Brain className="w-4 h-4 mr-2" />
              Run Analysis
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
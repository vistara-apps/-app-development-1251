import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function CreateExperimentModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    projectId: '',
    name: '',
    description: '',
    hypothesis: '',
    metrics: '',
    priorityScore: 50,
    startDate: '',
    endDate: ''
  })
  const { projects, createExperiment, loading } = useApp()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const experimentData = {
        ...formData,
        metrics: formData.metrics.split(',').map(m => m.trim()).filter(Boolean),
        priorityScore: parseInt(formData.priorityScore)
      }
      await createExperiment(experimentData)
      setFormData({
        projectId: '',
        name: '',
        description: '',
        hypothesis: '',
        metrics: '',
        priorityScore: 50,
        startDate: '',
        endDate: ''
      })
      onClose()
    } catch (error) {
      console.error('Failed to create experiment:', error)
    }
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Experiment"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label htmlFor="projectId" className="block text-sm font-medium text-text-primary mb-2">
              Project *
            </label>
            <select
              id="projectId"
              name="projectId"
              required
              value={formData.projectId}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            >
              <option value="">Select a project</option>
              {projects.map(project => (
                <option key={project.projectId} value={project.projectId}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
              Experiment Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="e.g., Landing Page A/B Test"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="Describe what you're testing and why..."
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="hypothesis" className="block text-sm font-medium text-text-primary mb-2">
              Hypothesis *
            </label>
            <textarea
              id="hypothesis"
              name="hypothesis"
              required
              rows={2}
              value={formData.hypothesis}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="e.g., By changing the CTA color to green, we will increase conversion rate by 15%"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="metrics" className="block text-sm font-medium text-text-primary mb-2">
              Metrics to Track *
            </label>
            <input
              type="text"
              id="metrics"
              name="metrics"
              required
              value={formData.metrics}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="e.g., Conversion Rate, Click-through Rate, Time on Page (comma-separated)"
            />
          </div>

          <div>
            <label htmlFor="priorityScore" className="block text-sm font-medium text-text-primary mb-2">
              Priority Score (0-100)
            </label>
            <input
              type="number"
              id="priorityScore"
              name="priorityScore"
              min="0"
              max="100"
              value={formData.priorityScore}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-text-primary mb-2">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="endDate" className="block text-sm font-medium text-text-primary mb-2">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="accent"
            loading={loading}
            disabled={!formData.projectId || !formData.name || !formData.description || !formData.hypothesis || !formData.metrics}
          >
            Create Experiment
          </Button>
        </div>
      </form>
    </Modal>
  )
}
import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  projects: [],
  currentProject: null,
  experiments: [],
  isAuthenticated: false,
  loading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload }
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload }
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId ? action.payload : p
        ),
        currentProject: state.currentProject?.projectId === action.payload.projectId 
          ? action.payload : state.currentProject
      }
    case 'SET_EXPERIMENTS':
      return { ...state, experiments: action.payload }
    case 'ADD_EXPERIMENT':
      return { ...state, experiments: [...state.experiments, action.payload] }
    case 'UPDATE_EXPERIMENT':
      return {
        ...state,
        experiments: state.experiments.map(e =>
          e.experimentId === action.payload.experimentId ? action.payload : e
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Mock authentication - in real app would integrate with auth service
  useEffect(() => {
    const mockUser = {
      userId: '1',
      email: 'user@example.com',
      name: 'Demo User',
      planType: 'pro',
      createdAt: new Date().toISOString()
    }
    dispatch({ type: 'SET_USER', payload: mockUser })
    
    // Load mock data
    loadMockData()
  }, [])

  const loadMockData = () => {
    const mockProjects = [
      {
        projectId: '1',
        userId: '1',
        name: 'E-commerce Platform',
        description: 'AI-powered e-commerce solution for SMBs',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
        segments: [
          {
            segmentId: '1',
            projectId: '1',
            name: 'Small Business Owners',
            description: 'Entrepreneurs with 1-50 employees looking for digital transformation',
            characteristics: ['Tech-savvy', 'Budget-conscious', 'Growth-focused'],
            sizeEstimate: '2.5M businesses'
          },
          {
            segmentId: '2',
            projectId: '1',
            name: 'Local Retailers',
            description: 'Traditional brick-and-mortar stores expanding online',
            characteristics: ['Established customer base', 'Limited tech resources', 'Local focus'],
            sizeEstimate: '800K businesses'
          }
        ],
        competitors: [
          {
            competitorId: '1',
            projectId: '1',
            name: 'Shopify',
            website: 'shopify.com',
            description: 'Leading e-commerce platform with comprehensive features',
            marketPosition: 'Market Leader'
          },
          {
            competitorId: '2',
            projectId: '1',
            name: 'WooCommerce',
            website: 'woocommerce.com',
            description: 'WordPress-based e-commerce solution',
            marketPosition: 'Open Source Leader'
          }
        ]
      }
    ]

    const mockExperiments = [
      {
        experimentId: '1',
        projectId: '1',
        name: 'Landing Page A/B Test',
        description: 'Test two different value propositions on the main landing page',
        hypothesis: 'Emphasizing cost savings will increase conversion rates by 15%',
        metrics: ['Conversion Rate', 'Click-through Rate', 'Time on Page'],
        status: 'running',
        priorityScore: 85,
        startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        experimentId: '2',
        projectId: '1',
        name: 'Email Onboarding Sequence',
        description: 'Optimize the welcome email series for new users',
        hypothesis: 'Personalized onboarding emails will improve user activation by 25%',
        metrics: ['Email Open Rate', 'Feature Adoption', 'User Activation'],
        status: 'completed',
        priorityScore: 92,
        startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    dispatch({ type: 'SET_PROJECTS', payload: mockProjects })
    dispatch({ type: 'SET_EXPERIMENTS', payload: mockExperiments })
  }

  const createProject = async (projectData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newProject = {
        projectId: Date.now().toString(),
        userId: state.user.userId,
        ...projectData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        segments: [],
        competitors: []
      }
      
      dispatch({ type: 'ADD_PROJECT', payload: newProject })
      dispatch({ type: 'SET_LOADING', payload: false })
      return newProject
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }

  const generateMarketAnalysis = async (projectId, companyData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockSegments = [
        {
          segmentId: Date.now().toString(),
          projectId,
          name: 'Early Adopters',
          description: 'Tech-savvy users who embrace new solutions quickly',
          characteristics: ['High income', 'Tech-forward', 'Willing to pay premium'],
          sizeEstimate: '1.2M users'
        },
        {
          segmentId: (Date.now() + 1).toString(),
          projectId,
          name: 'Cost-Conscious Buyers',
          description: 'Price-sensitive customers looking for value',
          characteristics: ['Budget-focused', 'Research-heavy', 'Comparison shoppers'],
          sizeEstimate: '3.8M users'
        }
      ]

      const mockCompetitors = [
        {
          competitorId: Date.now().toString(),
          projectId,
          name: 'Market Leader Co',
          website: 'marketleader.com',
          description: 'Established player with broad market presence',
          marketPosition: 'Market Leader'
        },
        {
          competitorId: (Date.now() + 1).toString(),
          projectId,
          name: 'Niche Specialist',
          website: 'nichespec.com',
          description: 'Focused solution for specific use cases',
          marketPosition: 'Niche Player'
        }
      ]

      const updatedProject = state.projects.find(p => p.projectId === projectId)
      if (updatedProject) {
        const newProject = {
          ...updatedProject,
          segments: mockSegments,
          competitors: mockCompetitors,
          updatedAt: new Date().toISOString()
        }
        dispatch({ type: 'UPDATE_PROJECT', payload: newProject })
      }

      dispatch({ type: 'SET_LOADING', payload: false })
      return { segments: mockSegments, competitors: mockCompetitors }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }

  const createExperiment = async (experimentData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const newExperiment = {
        experimentId: Date.now().toString(),
        ...experimentData,
        status: 'planning',
        createdAt: new Date().toISOString()
      }
      
      dispatch({ type: 'ADD_EXPERIMENT', payload: newExperiment })
      dispatch({ type: 'SET_LOADING', payload: false })
      return newExperiment
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }

  const value = {
    ...state,
    dispatch,
    createProject,
    generateMarketAnalysis,
    createExperiment
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
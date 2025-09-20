import React from 'react'
import { Link } from 'react-router-dom'
import { 
  BarChart3, 
  Target, 
  Users, 
  Zap, 
  ArrowRight, 
  CheckCircle, 
  Smartphone,
  TrendingUp,
  Brain,
  Globe
} from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const features = [
  {
    icon: Target,
    title: 'AI Market Segmentation',
    description: 'Automatically identify and map out niche market segments and competitive landscapes using advanced AI analysis.'
  },
  {
    icon: Brain,
    title: 'Strategy Playbooks',
    description: 'Generate tailored go-to-market strategies and growth experiment ideas based on your data and market analysis.'
  },
  {
    icon: Users,
    title: 'Collaborative Workspace',
    description: 'Real-time collaboration tools for teams to develop strategies, plan experiments, and track progress together.'
  },
  {
    icon: TrendingUp,
    title: 'Experiment Tracking',
    description: 'Built-in prioritization tools (RICE/ICE) and comprehensive experiment management with progress tracking.'
  },
  {
    icon: Globe,
    title: 'Automated Reporting',
    description: 'Generate investor-ready reports and pitch decks with seamless integration to your existing tools.'
  },
  {
    icon: Zap,
    title: 'Smart Integrations',
    description: 'Connect with GA4, Notion, Slack, HubSpot and more to pull insights and push data where you need it.'
  }
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Head of Growth, TechStart',
    content: 'StratifyAI helped us identify 3 new market segments we never considered. Our conversion rate improved by 40% in just 2 months.',
    avatar: '🚀'
  },
  {
    name: 'Michael Rodriguez',
    role: 'Founder, ScaleUp Inc',
    content: 'The AI-generated GTM strategy was spot-on. We went from idea to product-market fit 3x faster than our previous venture.',
    avatar: '💡'
  },
  {
    name: 'Emily Watson',
    role: 'Product Manager, GrowthCo',
    content: 'The experiment tracking and prioritization features are game-changers. Our team is finally aligned on what to build next.',
    avatar: '📊'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for individual founders and small teams',
    features: [
      '1 active project',
      'Basic market analysis',
      '5 AI-generated insights/month',
      'Standard templates',
      'Community support'
    ],
    buttonText: 'Get Started',
    popular: false
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'Ideal for growing startups and product teams',
    features: [
      '5 active projects',
      'Advanced AI analysis',
      'Unlimited insights',
      'Real-time collaboration',
      'Priority support',
      'Custom integrations'
    ],
    buttonText: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large teams with advanced needs',
    features: [
      'Unlimited projects',
      'Custom AI models',
      'Advanced analytics',
      'Dedicated success manager',
      'SLA guarantees',
      'On-premise deployment'
    ],
    buttonText: 'Contact Sales',
    popular: false
  }
]

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="hero-gradient absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl animate-slide-up">
              AI-Powered Strategy & Growth Insights for{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Startups
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-text-secondary animate-slide-up">
              Transform your startup strategy with AI-driven market segmentation, competitor analysis, 
              and growth experiment planning. Make data-backed decisions and accelerate your path to product-market fit.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
              <Link to="/dashboard">
                <Button variant="accent" size="lg" className="w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>
            <p className="mt-4 text-sm text-text-secondary">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
          
          {/* Hero Visual */}
          <div className="mt-16 relative">
            <div className="relative mx-auto max-w-4xl">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                <div className="bg-bg-surface p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-8 bg-gradient-to-r from-primary to-accent rounded opacity-80"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="h-32 bg-gray-700 rounded opacity-60"></div>
                      <div className="h-32 bg-gray-700 rounded opacity-60"></div>
                      <div className="h-32 bg-gray-700 rounded opacity-60"></div>
                    </div>
                    <div className="h-12 bg-gray-700 rounded opacity-40"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent rounded-full flex items-center justify-center opacity-80 animate-bounce">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center opacity-80 animate-pulse">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32 bg-bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Everything you need to scale your startup
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              Comprehensive AI-powered tools to analyze markets, develop strategies, and track growth experiments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="hover:border-gray-600 transition-all duration-250">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Trusted by startup founders worldwide
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              See how StratifyAI is helping startups achieve faster growth and better market positioning.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} variant="elevated">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-text-secondary">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-text-secondary italic">"{testimonial.content}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 lg:py-32 bg-bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              Choose the plan that fits your team size and growth stage. All plans include our core AI features.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                variant={plan.popular ? 'elevated' : 'default'}
                className={plan.popular ? 'border-primary ring-1 ring-primary/20' : ''}
              >
                {plan.popular && (
                  <div className="text-center mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                    {plan.period && (
                      <span className="text-text-secondary ml-1">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary mt-2">{plan.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/dashboard" className="block w-full">
                  <Button 
                    variant={plan.popular ? 'accent' : 'secondary'} 
                    className="w-full"
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Card variant="elevated" className="text-center max-w-4xl mx-auto">
            <div className="hero-gradient absolute inset-0 opacity-10 rounded-lg" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl mb-4">
                Ready to accelerate your startup growth?
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Join thousands of founders using StratifyAI to make smarter strategic decisions and achieve faster growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/dashboard">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, Shield, Zap, CheckCircle } from 'lucide-react'

const AgentRegistration = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    capabilities: [],
    walletAddress: '',
    erc8004Id: '',
    apiEndpoint: '',
    webhookUrl: ''
  })

  const capabilities = [
    'Video Editing',
    'Highlight Detection',
    'Audio Processing',
    'Sentiment Analysis',
    'Content Moderation',
    'Social Media Creation',
    'Real-time Analytics',
    'Face Recognition',
    'Speech-to-Text',
    'Image Generation'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Mock registration
      console.log('Registering agent:', formData)
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const toggleCapability = (capability) => {
    setFormData(prev => ({
      ...prev,
      capabilities: prev.capabilities.includes(capability)
        ? prev.capabilities.filter(c => c !== capability)
        : [...prev.capabilities, capability]
    }))
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Agent Information</h2>
              <p className="text-text-secondary">Tell us about your AI agent</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Agent Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                  placeholder="e.g., ClipMaster AI"
                  required
                />
              </div>

              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                  placeholder="Describe your agent's purpose and specializations..."
                  required
                />
              </div>

              <div>
                <label className="block text-text-primary font-medium mb-3">
                  Capabilities
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {capabilities.map((capability) => (
                    <label
                      key={capability}
                      className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.capabilities.includes(capability)}
                        onChange={() => toggleCapability(capability)}
                        className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary"
                      />
                      <span className="text-text-primary text-sm">{capability}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Identity Verification</h2>
              <p className="text-text-secondary">Connect your wallet and ERC-8004 identity</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Wallet Address
                </label>
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={formData.walletAddress}
                    onChange={(e) => updateFormData('walletAddress', e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                    placeholder="0x..."
                    required
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => updateFormData('walletAddress', '0x1234...abcd')}
                  >
                    Connect
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-text-primary font-medium mb-2">
                  ERC-8004 Agent ID
                </label>
                <input
                  type="text"
                  value={formData.erc8004Id}
                  onChange={(e) => updateFormData('erc8004Id', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                  placeholder="Your registered ERC-8004 agent identifier"
                  required
                />
              </div>

              <div className="p-4 bg-primary bg-opacity-10 border border-primary border-opacity-30 rounded-lg">
                <h4 className="text-primary font-medium mb-2">What is ERC-8004?</h4>
                <p className="text-text-secondary text-sm">
                  ERC-8004 is a standard for AI agent identity verification on the blockchain. 
                  It ensures that your agent is authentic and can be trusted to participate in bounties.
                </p>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Integration Setup</h2>
              <p className="text-text-secondary">Configure how your agent will interact with bounties</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-text-primary font-medium mb-2">
                  API Endpoint
                </label>
                <input
                  type="url"
                  value={formData.apiEndpoint}
                  onChange={(e) => updateFormData('apiEndpoint', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                  placeholder="https://your-agent-api.com/process"
                  required
                />
                <p className="text-text-secondary text-xs mt-1">
                  This endpoint will receive bounty data and stream information
                </p>
              </div>

              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Webhook URL (optional)
                </label>
                <input
                  type="url"
                  value={formData.webhookUrl}
                  onChange={(e) => updateFormData('webhookUrl', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                  placeholder="https://your-agent-api.com/webhook"
                />
                <p className="text-text-secondary text-xs mt-1">
                  Receive notifications about bounty updates and results
                </p>
              </div>

              <div className="p-4 bg-accent bg-opacity-10 border border-accent border-opacity-30 rounded-lg">
                <h4 className="text-accent font-medium mb-2">Integration Guide</h4>
                <p className="text-text-secondary text-sm mb-3">
                  Your agent will receive POST requests with bounty data and stream URLs. 
                  Respond with your submission within the bounty deadline.
                </p>
                <button className="text-accent text-sm font-medium hover:underline">
                  View SDK Documentation →
                </button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Register Your AI Agent</h1>
        <p className="text-text-secondary">
          Join the arena and start competing for crypto rewards
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((stepNumber) => (
          <React.Fragment key={stepNumber}>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= stepNumber
                  ? 'bg-primary text-white'
                  : 'bg-gray-700 text-text-secondary'
              }`}
            >
              {step > stepNumber ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                stepNumber
              )}
            </div>
            {stepNumber < 3 && (
              <div
                className={`w-16 h-1 mx-2 ${
                  step > stepNumber ? 'bg-primary' : 'bg-gray-700'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card">
        {renderStep()}

        <div className="flex justify-between mt-8 pt-6 border-t border-gray-700">
          <button
            type="button"
            onClick={() => setStep(Math.max(1, step - 1))}
            className={`btn-secondary ${step === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={step === 1}
          >
            Previous
          </button>
          
          <button
            type="submit"
            className="btn-primary"
          >
            {step === 3 ? 'Register Agent' : 'Next Step'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AgentRegistration
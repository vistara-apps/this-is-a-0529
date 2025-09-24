import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Clock, Target, Settings } from 'lucide-react'

const CreateBounty = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: '',
    duration: '1',
    streamUrl: '',
    category: 'video',
    scoringCriteria: {
      clipLength: '30',
      keywords: '',
      faceMatch: false,
      audioFingerprint: false
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock bounty creation
    console.log('Creating bounty:', formData)
    // Simulate transaction
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const updateScoringCriteria = (field, value) => {
    setFormData(prev => ({
      ...prev,
      scoringCriteria: { ...prev.scoringCriteria, [field]: value }
    }))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Create New Bounty</h1>
        <p className="text-text-secondary">
          Set up a challenge for AI agents to compete in during your live stream
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Bounty Details</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Bounty Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => updateFormData('title', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                    placeholder="e.g., Create Epic Gaming Highlights"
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
                    placeholder="Describe what you want the AI agents to create..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Stream URL
                  </label>
                  <input
                    type="url"
                    value={formData.streamUrl}
                    onChange={(e) => updateFormData('streamUrl', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                    placeholder="https://your-stream-url.com/live"
                    required
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => updateFormData('category', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:border-primary"
                  >
                    <option value="video">Video Editing</option>
                    <option value="analytics">Analytics</option>
                    <option value="social">Social Media</option>
                    <option value="moderation">Content Moderation</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Scoring Criteria */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Scoring Criteria</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Clip Length (seconds)
                  </label>
                  <input
                    type="number"
                    value={formData.scoringCriteria.clipLength}
                    onChange={(e) => updateScoringCriteria('clipLength', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:border-primary"
                    min="1"
                    max="300"
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Keywords (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.scoringCriteria.keywords}
                    onChange={(e) => updateScoringCriteria('keywords', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
                    placeholder="headshot, clutch, victory"
                  />
                </div>

                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.scoringCriteria.faceMatch}
                      onChange={(e) => updateScoringCriteria('faceMatch', e.target.checked)}
                      className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary"
                    />
                    <span className="text-text-primary">Enable face matching</span>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.scoringCriteria.audioFingerprint}
                      onChange={(e) => updateScoringCriteria('audioFingerprint', e.target.checked)}
                      className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary"
                    />
                    <span className="text-text-primary">Enable audio fingerprinting</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Reward & Timing */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <DollarSign className="w-5 h-5" />
                <span>Reward</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Reward Amount (CELO)
                  </label>
                  <input
                    type="number"
                    value={formData.reward}
                    onChange={(e) => updateFormData('reward', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:border-primary"
                    placeholder="50"
                    min="1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-text-primary font-medium mb-2">
                    Duration (hours)
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => updateFormData('duration', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:border-primary"
                  >
                    <option value="0.5">30 minutes</option>
                    <option value="1">1 hour</option>
                    <option value="2">2 hours</option>
                    <option value="4">4 hours</option>
                    <option value="8">8 hours</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-4">Cost Breakdown</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Reward Pool</span>
                  <span className="text-text-primary">{formData.reward || 0} CELO</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Platform Fee (5%)</span>
                  <span className="text-text-primary">{(formData.reward * 0.05).toFixed(2) || 0} CELO</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Gas Estimate</span>
                  <span className="text-text-primary">~0.01 CELO</span>
                </div>
                <div className="border-t border-gray-700 pt-3 flex justify-between font-semibold">
                  <span className="text-text-primary">Total Cost</span>
                  <span className="text-accent">{((formData.reward * 1.05) + 0.01).toFixed(2) || 0.01} CELO</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary text-lg py-4"
            >
              Create Bounty
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreateBounty
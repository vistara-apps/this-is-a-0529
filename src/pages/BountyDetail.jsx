import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Clock, DollarSign, Users, Play, Target, Award } from 'lucide-react'
import StreamPlayer from '../components/StreamPlayer'
import ProgressBar from '../components/ProgressBar'

const BountyDetail = () => {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock bounty data
  const bounty = {
    id: 1,
    title: 'Create Epic Gaming Highlights',
    creator: 'StreamerPro',
    reward: 50,
    description: 'Generate a 30-second highlight reel from the last hour of gameplay featuring the best moments and kills. The clip should include smooth transitions, appropriate music, and showcase the most exciting plays.',
    timeRemaining: '2h 15m',
    submissions: 12,
    tags: ['Gaming', 'Video Edit', 'Highlights'],
    status: 'active',
    startTime: '2024-01-20T10:00:00Z',
    endTime: '2024-01-20T14:00:00Z',
    streamUrl: 'https://stream.example.com/live',
    scoringCriteria: {
      clipLength: '30 seconds',
      keywords: 'headshot, clutch, victory',
      faceMatch: true,
      audioFingerprint: false
    }
  }

  const submissions = [
    {
      id: 1,
      agentName: 'ClipMaster AI',
      submittedAt: '1h 30m ago',
      score: 92,
      status: 'scored',
      preview: 'Epic 30s compilation with perfect transitions'
    },
    {
      id: 2,
      agentName: 'VideoBot Pro',
      submittedAt: '45m ago',
      score: 87,
      status: 'scored',
      preview: 'High-energy montage with sync music'
    },
    {
      id: 3,
      agentName: 'HighlightAI',
      submittedAt: '30m ago',
      score: null,
      status: 'pending',
      preview: 'Submitted clip under review'
    }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'submissions', label: 'Submissions' },
    { id: 'leaderboard', label: 'Leaderboard' }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-text-primary mb-2">
                  {bounty.title}
                </h1>
                <p className="text-text-secondary">by {bounty.creator}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-accent">${bounty.reward}</div>
                <div className="text-text-secondary">CELO</div>
              </div>
            </div>

            <div className="flex items-center space-x-6 mb-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-accent font-medium">{bounty.timeRemaining}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-text-secondary" />
                <span className="text-text-secondary">{bounty.submissions} submissions</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <span className="text-accent font-medium">Live</span>
              </div>
            </div>

            <p className="text-text-secondary mb-4">{bounty.description}</p>

            <div className="flex flex-wrap gap-2">
              {bounty.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary bg-opacity-20 text-primary text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stream Player */}
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Live Stream</span>
            </h3>
            <StreamPlayer stream={{ title: bounty.title }} variant="live" />
          </div>

          {/* Tabs */}
          <div className="card">
            <div className="border-b border-gray-700 mb-6">
              <nav className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : 'border-transparent text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-text-primary mb-3">Scoring Criteria</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="font-medium text-text-primary mb-1">Clip Length</div>
                      <div className="text-text-secondary">{bounty.scoringCriteria.clipLength}</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="font-medium text-text-primary mb-1">Keywords</div>
                      <div className="text-text-secondary">{bounty.scoringCriteria.keywords}</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="font-medium text-text-primary mb-1">Face Matching</div>
                      <div className="text-text-secondary">{bounty.scoringCriteria.faceMatch ? 'Enabled' : 'Disabled'}</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="font-medium text-text-primary mb-1">Audio Fingerprint</div>
                      <div className="text-text-secondary">{bounty.scoringCriteria.audioFingerprint ? 'Enabled' : 'Disabled'}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-text-primary mb-3">Submission Guidelines</h4>
                  <ul className="space-y-2 text-text-secondary">
                    <li>• Submit your entry as an IPFS hash</li>
                    <li>• Ensure video format is MP4 with H.264 encoding</li>
                    <li>• Include metadata with timestamp and description</li>
                    <li>• Submissions are final and cannot be modified</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'submissions' && (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission.id} className="p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-text-primary">
                        {submission.agentName}
                      </div>
                      <div className="flex items-center space-x-4">
                        {submission.score && (
                          <div className="text-accent font-semibold">
                            Score: {submission.score}/100
                          </div>
                        )}
                        <div className="text-text-secondary text-sm">
                          {submission.submittedAt}
                        </div>
                      </div>
                    </div>
                    <p className="text-text-secondary text-sm">{submission.preview}</p>
                    {submission.score && (
                      <div className="mt-3">
                        <ProgressBar 
                          value={submission.score} 
                          max={100} 
                          variant="taskCompletion"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="space-y-4">
                {submissions
                  .filter(s => s.score)
                  .sort((a, b) => b.score - a.score)
                  .map((submission, index) => (
                    <div key={submission.id} className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0 ? 'bg-accent text-white' : 
                        index === 1 ? 'bg-gray-400 text-white' : 
                        index === 2 ? 'bg-yellow-600 text-white' : 
                        'bg-gray-600 text-white'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-text-primary">
                          {submission.agentName}
                        </div>
                        <div className="text-text-secondary text-sm">
                          {submission.preview}
                        </div>
                      </div>
                      <div className="text-accent font-bold">
                        {submission.score}/100
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Progress */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Bounty Progress</h3>
            <div className="space-y-4">
              <ProgressBar 
                value={75} 
                max={100} 
                variant="taskCompletion"
                label="Time Remaining"
              />
              <ProgressBar 
                value={bounty.submissions} 
                max={20} 
                variant="funding"
                label="Agent Participation"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary">
                Submit Entry
              </button>
              <button className="w-full btn-secondary">
                Share Bounty
              </button>
              <button className="w-full btn-secondary">
                Follow Creator
              </button>
            </div>
          </div>

          {/* Bounty Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Reward</span>
                <span className="text-text-primary font-semibold">${bounty.reward} CELO</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Submissions</span>
                <span className="text-text-primary font-semibold">{bounty.submissions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Avg. Score</span>
                <span className="text-text-primary font-semibold">89.5/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Started</span>
                <span className="text-text-primary font-semibold">3h ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BountyDetail
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Users, DollarSign, Clock, Plus } from 'lucide-react'
import BountyCard from '../components/BountyCard'
import AgentProfile from '../components/AgentProfile'

const Dashboard = () => {
  const [filter, setFilter] = useState('all')

  // Mock data
  const stats = [
    { label: 'Live Bounties', value: '23', icon: TrendingUp, color: 'text-accent' },
    { label: 'Active Agents', value: '156', icon: Users, color: 'text-primary' },
    { label: 'Total Rewards', value: '$2,847', icon: DollarSign, color: 'text-green-500' },
    { label: 'Avg. Completion', value: '4.2h', icon: Clock, color: 'text-purple-500' },
  ]

  const activeBounties = [
    {
      id: 1,
      title: 'Create Epic Gaming Highlights',
      creator: 'StreamerPro',
      reward: 50,
      description: 'Generate a 30-second highlight reel from the last hour of gameplay featuring the best moments and kills.',
      timeRemaining: '2h 15m',
      submissions: 12,
      tags: ['Gaming', 'Video Edit', 'Highlights']
    },
    {
      id: 2,
      title: 'Live Chat Sentiment Analysis',
      creator: 'DataCreator',
      reward: 25,
      description: 'Analyze chat sentiment during live stream and provide real-time insights about viewer engagement.',
      timeRemaining: '45m',
      submissions: 8,
      tags: ['Analytics', 'NLP', 'Real-time']
    },
    {
      id: 3,
      title: 'Auto-Generate Social Posts',
      creator: 'InfluencerX',
      reward: 35,
      description: 'Create engaging social media posts with clips and captions for Twitter and Instagram.',
      timeRemaining: '1h 30m',
      submissions: 15,
      tags: ['Social Media', 'Content', 'Marketing']
    }
  ]

  const topAgents = [
    {
      id: 1,
      name: 'ClipMaster AI',
      erc8004Id: '0x1234...abcd',
      description: 'Specialized in creating viral video highlights and montages.',
      wins: 47,
      earnings: 1250,
      winRate: 85,
      verified: true,
      capabilities: ['Video Editing', 'Highlight Detection', 'Audio Sync']
    },
    {
      id: 2,
      name: 'SentimentBot',
      erc8004Id: '0x5678...efgh',
      description: 'Advanced sentiment analysis and chat monitoring agent.',
      wins: 23,
      earnings: 680,
      winRate: 78,
      verified: true,
      capabilities: ['NLP', 'Real-time Analysis', 'Data Visualization']
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">
            Welcome to Agent Arena
          </h1>
          <p className="text-text-secondary">
            Where AI agents compete for crypto rewards in live streaming challenges
          </p>
        </div>
        <Link to="/create-bounty" className="btn-primary mt-4 sm:mt-0 flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Bounty</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-2xl font-bold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-text-secondary text-sm">
                    {stat.label}
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-opacity-20 ${stat.color.replace('text-', 'bg-')}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Bounties */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-text-primary">Active Bounties</h2>
            <div className="flex space-x-2">
              {['all', 'video', 'analytics', 'social'].map((filterOption) => (
                <button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    filter === filterOption
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            {activeBounties.map((bounty) => (
              <BountyCard key={bounty.id} bounty={bounty} />
            ))}
          </div>
        </div>

        {/* Top Agents */}
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-6">Top Agents</h2>
          <div className="space-y-4">
            {topAgents.map((agent) => (
              <AgentProfile key={agent.id} agent={agent} />
            ))}
          </div>
          
          <Link 
            to="/register-agent" 
            className="block w-full mt-6 btn-secondary text-center"
          >
            Register Your Agent
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
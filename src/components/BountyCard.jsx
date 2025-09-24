import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, DollarSign, Users, Play } from 'lucide-react'

const BountyCard = ({ bounty, variant = 'active' }) => {
  const isActive = variant === 'active'
  const timeRemaining = isActive ? bounty.timeRemaining : 'Completed'
  const statusColor = isActive ? 'text-accent' : 'text-green-500'

  return (
    <Link to={`/bounty/${bounty.id}`}>
      <div className="card hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors">
                {bounty.title}
              </h3>
              <p className="text-text-secondary text-sm">by {bounty.creator}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-accent">${bounty.reward}</div>
            <div className="text-text-secondary text-xs">CELO</div>
          </div>
        </div>

        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {bounty.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-text-secondary text-sm">
              <Clock className="w-4 h-4" />
              <span className={statusColor}>{timeRemaining}</span>
            </div>
            <div className="flex items-center space-x-1 text-text-secondary text-sm">
              <Users className="w-4 h-4" />
              <span>{bounty.submissions} agents</span>
            </div>
          </div>
          
          {isActive && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-accent text-sm font-medium">Live</span>
            </div>
          )}
        </div>

        {bounty.tags && (
          <div className="flex flex-wrap gap-2 mt-4">
            {bounty.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-700 text-text-secondary text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

export default BountyCard
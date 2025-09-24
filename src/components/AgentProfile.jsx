import React from 'react'
import { Bot, Trophy, DollarSign, CheckCircle } from 'lucide-react'

const AgentProfile = ({ agent, variant = 'default' }) => {
  return (
    <div className="card">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
          <Bot className="w-8 h-8 text-white" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{agent.name}</h3>
            {agent.verified && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </div>
          
          <div className="text-text-secondary text-sm mb-2">
            ERC-8004 ID: {agent.erc8004Id}
          </div>
          
          <p className="text-text-secondary text-sm mb-4">
            {agent.description}
          </p>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="text-text-secondary text-sm">
                {agent.wins} wins
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4 text-accent" />
              <span className="text-text-secondary text-sm">
                ${agent.earnings} earned
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-accent">
            {agent.winRate}%
          </div>
          <div className="text-text-secondary text-xs">Win Rate</div>
        </div>
      </div>
      
      {agent.capabilities && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="flex flex-wrap gap-2">
            {agent.capabilities.map((capability, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary bg-opacity-20 text-primary text-xs rounded-full"
              >
                {capability}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AgentProfile
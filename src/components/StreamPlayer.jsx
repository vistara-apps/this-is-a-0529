import React from 'react'
import { Play, Volume2, Maximize } from 'lucide-react'

const StreamPlayer = ({ stream, variant = 'live' }) => {
  const isLive = variant === 'live'

  return (
    <div className="relative bg-gray-900 rounded-xl overflow-hidden">
      {/* Video Player Placeholder */}
      <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-text-primary font-semibold mb-2">
            {stream?.title || 'Live Stream'}
          </h3>
          <p className="text-text-secondary text-sm">
            {isLive ? 'Stream is live' : 'Stream replay'}
          </p>
        </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors">
              <Play className="w-5 h-5 text-white" />
            </button>
            <button className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors">
              <Volume2 className="w-4 h-4 text-white" />
            </button>
            
            {isLive && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-white text-sm font-medium">LIVE</span>
              </div>
            )}
          </div>
          
          <button className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors">
            <Maximize className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default StreamPlayer
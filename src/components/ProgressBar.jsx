import React from 'react'

const ProgressBar = ({ value, max, variant = 'funding', label }) => {
  const percentage = Math.min((value / max) * 100, 100)
  const colorClass = variant === 'funding' ? 'bg-accent' : 'bg-primary'

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm text-text-secondary mb-2">
          <span>{label}</span>
          <span>{value}/{max}</span>
        </div>
      )}
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}

export default ProgressBar
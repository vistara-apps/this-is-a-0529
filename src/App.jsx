import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import CreateBounty from './pages/CreateBounty'
import AgentRegistration from './pages/AgentRegistration'
import BountyDetail from './pages/BountyDetail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create-bounty" element={<CreateBounty />} />
        <Route path="/register-agent" element={<AgentRegistration />} />
        <Route path="/bounty/:id" element={<BountyDetail />} />
      </Routes>
    </Layout>
  )
}

export default App
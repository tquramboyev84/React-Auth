import React from 'react'
import { isAuntificated } from '../utils/Auth'
import { Navigate } from 'react-router-dom'
function PublicRute({children}) {
  return isAuntificated() ? children : <Navigate to="/login"/>
}

export default PublicRute

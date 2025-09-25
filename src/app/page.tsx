import React from 'react'
import { env } from '~/env'

export default function page() {
  return (
    <div className="text-xl bg-blue-400">
      Home page
      <br />
      {env.BETTER_AUTH_SECRET}
    
    </div>
  )
}

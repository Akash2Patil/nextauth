import React from 'react'

import { getServerSession } from 'next-auth'

const user = () => {
  const session = getServerSession()
  return (
    <>
    {JSON.stringify(session)}
    </>
  )
}

export default user
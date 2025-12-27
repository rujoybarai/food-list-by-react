import React from 'react'

export default function Container({children}) {
  return (
    <div className="container mt-5 border border-dark p-4  " id='container'>
      {children}
    </div>
  )
}

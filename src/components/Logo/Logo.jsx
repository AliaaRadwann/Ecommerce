import React from 'react'

export default function Logo() {
  return (
    <>
      <div className="d-flex align-items-center gap-2">
      <svg 
        width="35" height="35" viewBox="0 0 24 24" 
        fill="none" stroke="currentColor" strokeWidth="2" 
        strokeLinecap="round" strokeLinejoin="round" 
        className="text-dark"
      >
        <path d="M12 3a3 3 0 0 0-3 3v2" /> 
        <path d="M2 8h20L12 20Z" />        
        <path d="m12 8 0 12" opacity="0.3"/> 
      </svg>
      <div style={{ lineHeight: '1' }}>
        <h1 className="h5 m-0 fw-bold text-uppercase text-dark" style={{ letterSpacing: '2px' }}>
          Trendify
        </h1>
        <small className="text-muted" style={{ fontSize: '0.6rem', letterSpacing: '3px', display:'block' }}>
          FASHION STORE
        </small>
      </div>
    </div>
    </>
  )
}

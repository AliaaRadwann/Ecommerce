import React from 'react'
import { DNA } from 'react-loader-spinner'

export default function Loader({ height = "80", width = "80" }) {
  return (
    <div className='d-flex justify-content-center align-items-center'>
      <DNA
        visible={true}
        height={height} 
        width={width}
        ariaLabel="dna-loading"
        wrapperStyle={{}}
        wrapperClass="dna-wrapper"
      />
    </div>
  )
}

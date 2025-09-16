import React from 'react'
export default function SkeletonCard(){
  return (
    <div className="card">
      <div className="skeleton" />
      <div style={{height:12, width:'60%', marginTop:10, background:'#eee', borderRadius:6}} />
      <div style={{height:10, width:'40%', marginTop:6, background:'#eee', borderRadius:6}} />
    </div>
  )
}
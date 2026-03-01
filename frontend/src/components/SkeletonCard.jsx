import React from 'react'

export default function SkeletonCard(){
  return (
    <div className="card skeleton">
      <div className="s-img" />
      <div className="card-body">
        <div className="s-line s-title" />
        <div className="s-line s-desc" />
        <div className="s-line s-price" />
      </div>
    </div>
  )
}

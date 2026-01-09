import React from 'react'

export default function ImagePanel({ imageUrl }: { imageUrl: string | null }) {
  if (!imageUrl) return null
  return (
    <div style={{ marginTop: 20 }}>
      <img src={imageUrl} alt="Generated" style={{ maxWidth: '100%', height: 'auto' }} />
    </div>
  )
}

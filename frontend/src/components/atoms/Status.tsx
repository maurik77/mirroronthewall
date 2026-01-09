import React from 'react'

export default function Status({ status }: { status: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <strong>Status:</strong> {status}
    </div>
  )
}

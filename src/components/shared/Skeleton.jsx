export function PropertyCardSkeleton() {
  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
      <div className="skeleton" style={{ height: 200, width: '100%' }} />
      <div style={{ padding: 16 }}>
        <div className="skeleton" style={{ height: 20, width: '80%', marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 14, width: '50%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 14, width: '60%', marginBottom: 16 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div className="skeleton" style={{ height: 20, width: '30%' }} />
          <div className="skeleton" style={{ height: 36, width: '35%', borderRadius: 8 }} />
        </div>
      </div>
    </div>
  )
}

export function PropertyDetailSkeleton() {
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '100px 20px 40px' }}>
      <div className="skeleton" style={{ height: 400, borderRadius: 16, marginBottom: 24 }} />
      <div className="skeleton" style={{ height: 32, width: '60%', marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 18, width: '40%', marginBottom: 24 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
        <div>
          <div className="skeleton" style={{ height: 200, marginBottom: 16 }} />
          <div className="skeleton" style={{ height: 200 }} />
        </div>
        <div className="skeleton" style={{ height: 300, borderRadius: 16 }} />
      </div>
    </div>
  )
}

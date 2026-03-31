export default function GuidePanel({ steps, currentStep, guide, onClose }) {
  return (
    <div style={{
      width: 260, background: 'white', borderLeft: '1px solid #E5E7EB',
      display: 'flex', flexDirection: 'column', height: '100vh',
      flexShrink: 0, boxShadow: '-4px 0 12px rgba(0,0,0,.06)'
    }}>
      <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: '#111827' }}>Demo Guide</div>
          <div style={{ fontSize: 11, color: '#6B7280', marginTop: 1 }}>Step {currentStep} of {steps.length}</div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 16, lineHeight: 1 }}>✕</button>
      </div>

      {/* Progress */}
      <div style={{ padding: '10px 16px', borderBottom: '1px solid #F3F4F6' }}>
        <div style={{ display: 'flex', gap: 3 }}>
          {steps.map(s => (
            <div key={s.step} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: s.step <= currentStep ? '#E05C3A' : '#F3F4F6',
              transition: 'background 0.3s'
            }} />
          ))}
        </div>
      </div>

      {/* Steps list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
        {steps.map(s => (
          <div key={s.step} style={{
            padding: '10px 16px',
            background: s.step === currentStep ? '#FFF7F5' : 'transparent',
            borderLeft: s.step === currentStep ? '3px solid #E05C3A' : '3px solid transparent',
            transition: 'all 0.2s',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                background: s.step < currentStep ? '#22C55E' : s.step === currentStep ? '#E05C3A' : '#E5E7EB',
                color: 'white', fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: 1
              }}>
                {s.step < currentStep ? '✓' : s.step}
              </div>
              <div>
                <div style={{
                  fontWeight: s.step === currentStep ? 600 : 400,
                  color: s.step === currentStep ? '#111827' : s.step < currentStep ? '#6B7280' : '#9CA3AF',
                  fontSize: 12, lineHeight: '16px'
                }}>{s.title}</div>
                {s.step === currentStep && (
                  <div style={{ fontSize: 11.5, color: '#4B5563', marginTop: 4, lineHeight: '17px' }} className="animate-fade-in">
                    {s.desc}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '12px 16px', borderTop: '1px solid #F3F4F6' }}>
        <div style={{ background: '#FFF7F5', borderRadius: 8, padding: '10px 12px', fontSize: 11.5, color: '#6B7280', lineHeight: '16px' }}>
          <span style={{ color: '#E05C3A', fontWeight: 600 }}>Tip:</span> Elements with an orange glow are your next interaction point.
        </div>
      </div>
    </div>
  )
}

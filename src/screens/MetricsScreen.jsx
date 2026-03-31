import { useState } from 'react'
import { METRICS } from '../data'

const AGENT_TABS = ['Instructions', 'Variables', 'Tools', 'TTS Pronunciation', 'Prompts', 'Knowledge Base', 'Settings', 'Version History', 'Simulations', 'Metrics']

export default function MetricsScreen({ guideStep, advance }) {
  const [metrics, setMetrics] = useState(METRICS)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newQuestion, setNewQuestion] = useState('')

  const toggleMetric = (id) => {
    setMetrics(m => m.map(x => x.id === id ? { ...x, enabled: !x.enabled } : x))
  }

  const handleContinue = () => {
    if (guideStep === 1) advance(2, 'interactions')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'white' }}>
      {/* Agent top bar */}
      <div style={{ background: '#111827', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#9CA3AF', cursor: 'pointer', fontSize: 18 }}>←</span>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #F97316, #E05C3A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>IN</div>
          <div>
            <div style={{ color: 'white', fontWeight: 600, fontSize: 13 }}>Indiamart_TTSV3_Exp_SingleState_Prod1</div>
            <div style={{ color: '#6B7280', fontSize: 11, fontFamily: 'monospace' }}>Agent ID: Indiamart-T-dcf205eb-e9f5</div>
          </div>
          <span style={{ background: '#374151', color: '#9CA3AF', fontSize: 11, padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>[V235]</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: '#9CA3AF', fontSize: 12 }}>⟳ Last updated: 9h ago</span>
          <div style={{ display: 'flex' }}>
            {['P', 'S', 'S'].map((l, i) => (
              <div key={i} style={{ width: 26, height: 26, borderRadius: '50%', background: ['#6366F1', '#8B5CF6', '#EC4899'][i], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'white', fontWeight: 700, marginLeft: i > 0 ? -6 : 0, border: '2px solid #111827' }}>{l}</div>
            ))}
          </div>
          <button style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 6, padding: '7px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
            ✏ Start Editing
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ borderBottom: '1px solid #E5E7EB', padding: '0 20px', display: 'flex', gap: 0, background: 'white', flexShrink: 0, overflowX: 'auto' }}>
        {AGENT_TABS.map(tab => (
          <div key={tab} style={{
            padding: '11px 14px', fontSize: 12.5, fontWeight: tab === 'Metrics' ? 600 : 400,
            color: tab === 'Metrics' ? '#E05C3A' : '#6B7280',
            borderBottom: tab === 'Metrics' ? '2px solid #E05C3A' : '2px solid transparent',
            cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0
          }}>{tab}</div>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', maxWidth: 760 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Evaluation Metrics</div>
            <div style={{ fontSize: 13, color: '#6B7280', lineHeight: '20px', maxWidth: 520 }}>
              These questions are evaluated by the LLM judge for every simulation run. Define what "good" means for this agent — business outcomes, not generic LLM checks.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
            <button
              onClick={() => setShowAddModal(true)}
              style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 7, padding: '8px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              + Add Metric
            </button>
          </div>
        </div>

        {/* Auto-suggest banner */}
        <div className="animate-fade-in" style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 14px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 16 }}>✦</span>
          <div>
            <span style={{ fontSize: 12.5, color: '#15803D', fontWeight: 600 }}>Auto-suggested from your agent prompt</span>
            <span style={{ fontSize: 12, color: '#16A34A', marginLeft: 8 }}>5 metrics identified · Review and adjust as needed</span>
          </div>
        </div>

        {/* Metrics list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {metrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={guideStep === 1 && idx < 2 ? 'animate-fade-in' : ''}
              style={{
                background: '#FAFAFA',
                border: `1px solid ${metric.enabled ? '#E5E7EB' : '#F3F4F6'}`,
                borderRadius: 10,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                opacity: metric.enabled ? 1 : 0.5,
                transition: 'opacity 0.2s',
              }}
            >
              {/* Drag handle */}
              <div style={{ color: '#D1D5DB', fontSize: 14, marginTop: 2, cursor: 'grab', flexShrink: 0 }}>⋮⋮</div>

              {/* Number */}
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: metric.enabled ? '#FFF0EB' : '#F3F4F6', border: `1px solid ${metric.enabled ? '#FCA5A5' : '#E5E7EB'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: metric.enabled ? '#E05C3A' : '#9CA3AF', flexShrink: 0, marginTop: 1 }}>
                {idx + 1}
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{metric.name}</div>
                <div style={{ fontSize: 12.5, color: '#6B7280', lineHeight: '18px' }}>{metric.question}</div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                <span style={{ fontSize: 11, color: '#9CA3AF', cursor: 'pointer' }}>✏</span>
                {/* Toggle */}
                <div
                  onClick={() => toggleMetric(metric.id)}
                  style={{
                    width: 40, height: 22, borderRadius: 11, cursor: 'pointer',
                    background: metric.enabled ? '#E05C3A' : '#D1D5DB',
                    position: 'relative', transition: 'background 0.2s', flexShrink: 0
                  }}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: '50%', background: 'white',
                    position: 'absolute', top: 3, transition: 'left 0.2s',
                    left: metric.enabled ? 21 : 3, boxShadow: '0 1px 3px rgba(0,0,0,.2)'
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info note */}
        <div style={{ marginTop: 20, padding: '12px 16px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, fontSize: 12.5, color: '#92400E', lineHeight: '18px' }}>
          <strong>These are not generic LLM quality checks.</strong> Hallucination rate and looping detection don't capture whether the bot achieved its business goal. The metrics above are what actually matters for this use case.
        </div>

        {/* Continue button for demo */}
        {guideStep === 1 && (
          <div className="animate-slide-up" style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={handleContinue}
              className="pulse-guide"
              style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, padding: '10px 24px', cursor: 'pointer', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}
            >
              Next: Review a real call →
            </button>
          </div>
        )}
      </div>

      {/* Add metric modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: 480, boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>Add Evaluation Metric</div>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 18 }}>✕</button>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Metric Name</label>
              <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Decision-maker confirmed" style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 7, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Evaluation Question</label>
              <textarea value={newQuestion} onChange={e => setNewQuestion(e.target.value)} placeholder="e.g. Did the agent verify that the seller is the decision-maker before booking the appointment?" style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 7, padding: '9px 12px', fontSize: 13, resize: 'none', minHeight: 80, outline: 'none', lineHeight: '18px' }} />
            </div>
            <button
              onClick={() => {
                if (newName && newQuestion) {
                  setMetrics(m => [...m, { id: `m${Date.now()}`, name: newName, question: newQuestion, enabled: true }])
                  setNewName('')
                  setNewQuestion('')
                  setShowAddModal(false)
                }
              }}
              style={{ width: '100%', background: newName && newQuestion ? '#E05C3A' : '#F3F4F6', color: newName && newQuestion ? 'white' : '#9CA3AF', border: 'none', borderRadius: 8, padding: 12, cursor: newName && newQuestion ? 'pointer' : 'not-allowed', fontSize: 14, fontWeight: 700 }}
            >
              Add Metric
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

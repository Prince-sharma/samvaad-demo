import { useState } from 'react'
import { INTERACTIONS, BAD_INTERACTION_TRANSCRIPT, BAD_CALL_CLASSIFICATION } from '../data'

const AUTO_PROFILE = {
  name: 'Reluctant Seller',
  description: 'Seller shows sudden disinterest with a short dismissal ("interest nahi hai"). Expects the call to end immediately without engaging with any counter-offer.',
}

const EXISTING_PROFILES = [
  'Reluctant Seller',
  'Price-Focused Seller',
  'Human-Preferring Seller',
  'Cooperative Seller',
  'New / Confused Seller',
]

function Badge({ children, color = '#6B7280', bg }) {
  return (
    <span style={{
      background: bg || color + '18', color, border: `1px solid ${color}30`,
      borderRadius: 12, padding: '2px 8px', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap'
    }}>{children}</span>
  )
}

export default function InteractionsScreen({ guideStep, advance, newScenario, setNewScenario }) {
  const [selectedId, setSelectedId] = useState(null)
  const [annotationMode, setAnnotationMode] = useState(false)
  const [selectedTurnId, setSelectedTurnId] = useState(null)
  const [annotationText, setAnnotationText] = useState('')
  const [showSaveDrawer, setShowSaveDrawer] = useState(false)
  const [scenarioName, setScenarioName] = useState('')
  const [profileName, setProfileName] = useState(AUTO_PROFILE.name)
  const [profileDesc, setProfileDesc] = useState(AUTO_PROFILE.description)
  const [saved, setSaved] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)

  const handleRowClick = (id) => {
    setSelectedId(id)
    if (guideStep === 2) advance(3)
  }

  const startAnnotation = () => {
    setAnnotationMode(true)
    if (guideStep === 3) advance(4)
  }

  const handleTurnClick = (turn) => {
    if (!annotationMode || !turn.isBad) return
    setSelectedTurnId(turn.id)
    if (guideStep === 4) advance(5)
  }

  const handleContinue = () => {
    if (!annotationText.trim()) return
    setAnalyzing(true)
    setTimeout(() => {
      setAnalyzing(false)
      setScenarioName(`Reluctant Seller — "Nahi, interest nahi hai" — Mar 31`)
      setShowSaveDrawer(true)
      if (guideStep === 5) advance(6)
    }, 1400)
  }

  const handleSave = () => {
    setNewScenario({ profileId: 'cp1', profileName, isNew: true })
    setSaved(true)
    if (guideStep === 6) advance(7, 'simulations')
  }

  const selected = INTERACTIONS.find(i => i.id === selectedId)
  const transcript = selectedId === '20260331/demo-bad' ? BAD_INTERACTION_TRANSCRIPT : []

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'white' }}>
      {/* Top bar */}
      <div style={{ background: '#111827', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ color: '#9CA3AF', fontSize: 20, cursor: 'pointer' }}>☰</div>
          <div style={{ color: 'white', fontWeight: 600, fontSize: 14 }}>Agent Analytics</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['v2v', 'whatsapp'].map(t => (
            <span key={t} style={{ background: t === 'v2v' ? '#E05C3A' : '#374151', color: t === 'v2v' ? 'white' : '#9CA3AF', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>{t}</span>
          ))}
          <span style={{ background: '#374151', color: '#9CA3AF', borderRadius: 20, padding: '4px 12px', fontSize: 12, cursor: 'pointer' }}>All Agents ✕</span>
          <span style={{ color: '#6B7280', padding: '4px 8px', fontSize: 12 }}>▾</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #E5E7EB', padding: '0 20px', display: 'flex', gap: 24, background: 'white', flexShrink: 0 }}>
        {['Overview', 'Connectivity', 'Engagement', 'Campaign', 'Interactions', 'Unified View'].map(tab => (
          <div key={tab} style={{
            padding: '12px 0', fontSize: 13, fontWeight: tab === 'Interactions' ? 600 : 400,
            color: tab === 'Interactions' ? '#E05C3A' : '#6B7280',
            borderBottom: tab === 'Interactions' ? '2px solid #E05C3A' : '2px solid transparent',
            cursor: 'pointer', whiteSpace: 'nowrap'
          }}>{tab}</div>
        ))}
      </div>

      {/* Content */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Main table area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Toolbar */}
          <div style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #F3F4F6', flexShrink: 0 }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', border: '1px solid #E5E7EB', borderRadius: 6, background: 'white', cursor: 'pointer', fontSize: 12, color: '#374151' }}>
              ⚙ Add Filter
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6B7280' }}>
              <div style={{ width: 28, height: 16, background: '#E5E7EB', borderRadius: 8, position: 'relative' }}>
                <div style={{ width: 12, height: 12, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: 2 }} />
              </div>
              Showing live calls only
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F9FAFB' }}>
                  {['Interaction ID', 'Duration (s)', 'Start Time', 'Lang', 'Profile', 'Eval'].map(col => (
                    <th key={col} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11.5, color: '#6B7280', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E5E7EB' }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {INTERACTIONS.map(row => {
                  const isHighlighted = row.isBad && guideStep === 2
                  const isSelected = row.id === selectedId
                  return (
                    <tr
                      key={row.id}
                      onClick={() => handleRowClick(row.id)}
                      className={isHighlighted ? 'pulse-guide' : ''}
                      style={{
                        background: isSelected ? '#FFF7F5' : 'white',
                        borderBottom: '1px solid #F3F4F6',
                        cursor: 'pointer',
                        outline: isHighlighted ? '2px solid #E05C3A' : 'none',
                        outlineOffset: -2,
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = '#F9FAFB' }}
                      onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'white' }}
                    >
                      <td style={{ padding: '10px 12px', fontSize: 12, color: '#374151', fontFamily: 'monospace' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {row.isBad && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E05C3A', flexShrink: 0 }} />}
                          {row.id.replace('20260331/', '').substring(0, 14)}...
                        </div>
                      </td>
                      <td style={{ padding: '10px 12px', fontSize: 12, color: '#374151' }}>{row.duration}</td>
                      <td style={{ padding: '10px 12px', fontSize: 12, color: '#374151', whiteSpace: 'nowrap' }}>{row.startTime}</td>
                      <td style={{ padding: '10px 12px' }}><Badge color="#6B7280">{row.lang}</Badge></td>
                      <td style={{ padding: '8px 12px' }}>
                        {row.profile ? (
                          <span style={{ fontSize: 11, background: '#EEF2FF', color: '#4338CA', border: '1px solid #C7D2FE', borderRadius: 10, padding: '2px 7px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                            {row.profile}
                          </span>
                        ) : (
                          <span style={{ fontSize: 11, color: '#D1D5DB' }}>—</span>
                        )}
                      </td>
                      <td style={{ padding: '8px 12px' }}>
                        {row.evalTotal != null ? (
                          row.evalFail > 0 ? (
                            <span style={{ fontSize: 11, background: '#FEF2F2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: 10, padding: '2px 7px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                              ✗ {row.evalFail} failed
                            </span>
                          ) : (
                            <span style={{ fontSize: 11, background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0', borderRadius: 10, padding: '2px 7px', fontWeight: 600 }}>
                              ✓ Pass
                            </span>
                          )
                        ) : (
                          <span style={{ fontSize: 11, color: '#D1D5DB' }}>—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: 12, color: '#6B7280' }}>20 rows &nbsp;·&nbsp; Showing : 1 - 8 of 80690</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: '#6B7280' }}>
                ‹ Previous &nbsp; 1 &nbsp; Next ›
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        {selectedId && (
          <div className="animate-slide-right" style={{
            width: 440, borderLeft: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column',
            background: 'white', flexShrink: 0, overflow: 'hidden'
          }}>
            {/* Panel header */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #F3F4F6', flexShrink: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>Interaction Details</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {!annotationMode && !saved && selectedId === '20260331/demo-bad' && (
                    <button
                      onClick={startAnnotation}
                      className={guideStep === 3 ? 'pulse-guide' : ''}
                      style={{
                        background: '#E05C3A', color: 'white', border: 'none',
                        borderRadius: 6, padding: '6px 12px', cursor: 'pointer',
                        fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6,
                      }}
                    >
                      + Add to Simulations
                    </button>
                  )}
                  {annotationMode && !saved && (
                    <span style={{ fontSize: 11, background: '#FFF3EE', color: '#E05C3A', padding: '3px 8px', borderRadius: 12, fontWeight: 600 }}>
                      ✏ Annotation Mode
                    </span>
                  )}
                  {saved && (
                    <span style={{ fontSize: 11, background: '#DCFCE7', color: '#16A34A', padding: '3px 8px', borderRadius: 12, fontWeight: 600 }}>
                      ✓ Scenario saved
                    </span>
                  )}
                  <span style={{ color: '#9CA3AF', cursor: 'pointer', fontSize: 13 }}>🔗</span>
                  <span style={{ color: '#9CA3AF', cursor: 'pointer', fontSize: 13 }}>✕</span>
                </div>
              </div>
              <div style={{ fontSize: 11, color: '#9CA3AF', fontFamily: 'monospace' }}>{selectedId}</div>
              {annotationMode && !selectedTurnId && (
                <div className="animate-fade-in" style={{ marginTop: 8, background: '#FFF7F5', border: '1px solid #FED7C3', borderRadius: 6, padding: '6px 10px', fontSize: 11.5, color: '#C2410C' }}>
                  👆 Click on a bot turn to mark it as problematic
                </div>
              )}
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #F3F4F6', padding: '0 16px', flexShrink: 0 }}>
              {['Transcript', 'Overview'].map(t => (
                <div key={t} style={{
                  padding: '10px 0', marginRight: 20, fontSize: 12.5, cursor: 'pointer',
                  color: t === 'Transcript' ? '#E05C3A' : '#9CA3AF',
                  borderBottom: t === 'Transcript' ? '2px solid #E05C3A' : '2px solid transparent',
                  fontWeight: t === 'Transcript' ? 600 : 400
                }}>{t}</div>
              ))}
            </div>

            {/* Classification & Eval panel — shown for the demo call */}
            {selectedId === '20260331/demo-bad' && (
              <div className="animate-fade-in" style={{ borderBottom: '1px solid #F3F4F6', padding: '10px 16px', flexShrink: 0, background: '#FAFAFA' }}>
                {/* Classification */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#4338CA', background: '#EEF2FF', padding: '1px 6px', borderRadius: 6, border: '1px solid #C7D2FE' }}>AUTO-CLASSIFIED</span>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: '#111827' }}>{BAD_CALL_CLASSIFICATION.profile}</span>
                      <span style={{ fontSize: 11, color: '#6B7280' }}>{BAD_CALL_CLASSIFICATION.confidence}% confidence</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: '#6B7280', lineHeight: '16px' }}>{BAD_CALL_CLASSIFICATION.reason}</div>
                  </div>
                </div>
                {/* Metric results */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {BAD_CALL_CLASSIFICATION.metrics.map(m => (
                    <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, width: 36, flexShrink: 0, color: m.result === 'Pass' ? '#16A34A' : m.result === 'Fail' ? '#DC2626' : '#9CA3AF' }}>
                        {m.result === 'Pass' ? '✓' : m.result === 'Fail' ? '✗' : '—'} {m.result}
                      </span>
                      <span style={{ fontSize: 11.5, color: '#374151', flex: 1 }}>{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transcript */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
              {transcript.length === 0 && (
                <div style={{ textAlign: 'center', color: '#9CA3AF', padding: 40, fontSize: 12 }}>No transcript available</div>
              )}
              {transcript.map(turn => (
                <div key={turn.id} style={{ marginBottom: 12 }}>
                  {turn.role === 'user' ? (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <div style={{ background: '#F3F4F6', borderRadius: '12px 12px 4px 12px', padding: '8px 12px', maxWidth: '80%', fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
                        {turn.text}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div
                        className={`bot-turn ${turn.id === selectedTurnId ? 'selected' : ''} ${saved && turn.isBad ? 'annotated' : ''}`}
                        onClick={() => handleTurnClick(turn)}
                        style={{
                          padding: '8px 10px',
                          cursor: annotationMode && turn.isBad ? 'pointer' : 'default',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                          <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#E05C3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                            <span style={{ color: 'white', fontSize: 11, fontWeight: 700 }}>AI</span>
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 12.5, color: '#111827', lineHeight: '18px' }}>{turn.text}</div>
                            {turn.isBad && !annotationMode && !saved && (
                              <div style={{ fontSize: 11, color: '#E05C3A', marginTop: 4 }}>⚠ Possible issue</div>
                            )}
                            {turn.isBad && annotationMode && guideStep <= 4 && (
                              <div style={{ fontSize: 11, color: '#E05C3A', marginTop: 4, fontWeight: 600 }}>← Click to annotate this turn</div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Annotation input - shown below selected turn */}
                      {turn.id === selectedTurnId && !showSaveDrawer && (
                        <div className="animate-slide-up" style={{ marginTop: 8, marginLeft: 32, background: '#FFF7F5', border: '1px solid #FED7C3', borderRadius: 8, padding: 12 }}>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#C2410C', marginBottom: 6 }}>What should the agent have done here?</div>
                          <textarea
                            value={annotationText}
                            onChange={e => setAnnotationText(e.target.value)}
                            placeholder="e.g. When the seller said they're not interested, the agent should have used the standard rebuttal: 'Our Sales Manager will visit your shop personally and update your listing — no cost to you.'"
                            autoFocus
                            style={{
                              width: '100%', border: '1px solid #FCA5A5', borderRadius: 6,
                              padding: '8px 10px', fontSize: 12, color: '#374151',
                              resize: 'none', outline: 'none', minHeight: 80,
                              background: 'white', lineHeight: '17px'
                            }}
                          />
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                            <button onClick={() => { setAnnotationText(''); setSelectedTurnId(null) }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#9CA3AF' }}>Cancel</button>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button
                                onClick={() => {
                                  setAnnotationText('जब seller ने interest नहीं दिखाई, तो agent को rebuttal use करना चाहिए: "हमारे Sales Manager आपकी shop पर personally visit करेंगे और आपकी listing update करेंगे — कोई cost नहीं।"')
                                }}
                                style={{ background: '#F3F4F6', border: 'none', cursor: 'pointer', fontSize: 11.5, color: '#6B7280', padding: '5px 10px', borderRadius: 5 }}
                              >
                                Use example ↗
                              </button>
                              <button
                                onClick={handleContinue}
                                disabled={!annotationText.trim()}
                                style={{
                                  background: annotationText.trim() ? '#E05C3A' : '#F3F4F6',
                                  color: annotationText.trim() ? 'white' : '#9CA3AF',
                                  border: 'none', borderRadius: 6, padding: '6px 14px',
                                  cursor: annotationText.trim() ? 'pointer' : 'not-allowed',
                                  fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6
                                }}
                              >
                                {analyzing ? '⏳ Analyzing...' : 'Continue →'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Saved annotation display */}
                      {saved && turn.isBad && (
                        <div className="animate-fade-in" style={{ marginTop: 4, marginLeft: 32, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 6, padding: '6px 10px' }}>
                          <div style={{ fontSize: 11, color: '#16A34A', fontWeight: 600 }}>✓ Test case captured</div>
                          <div style={{ fontSize: 11, color: '#4B5563', marginTop: 2 }}>{annotationText.substring(0, 80)}...</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Audio player */}
            <div style={{ padding: '10px 16px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <button style={{ width: 28, height: 28, borderRadius: '50%', background: '#E05C3A', border: 'none', cursor: 'pointer', color: 'white', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>▶</button>
              <div style={{ flex: 1, height: 4, background: '#E5E7EB', borderRadius: 2 }}>
                <div style={{ width: '35%', height: '100%', background: '#E05C3A', borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 11, color: '#9CA3AF' }}>0:12 / 0:31</span>
            </div>
          </div>
        )}
      </div>

      {/* Save as Scenario drawer */}
      {showSaveDrawer && !saved && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)',
          display: 'flex', alignItems: 'flex-end', zIndex: 50
        }}>
          <div className="animate-slide-up" style={{
            background: 'white', borderRadius: '16px 16px 0 0', padding: '24px 24px 32px',
            width: '100%', maxWidth: 580, margin: '0 auto', boxShadow: '0 -8px 32px rgba(0,0,0,.15)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>Save Scenario</div>
              <button onClick={() => setShowSaveDrawer(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 18 }}>✕</button>
            </div>

            {/* Scenario name */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Scenario Name</label>
              <input
                value={scenarioName}
                onChange={e => setScenarioName(e.target.value)}
                style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            {/* Customer profile — auto-generated */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Customer Profile</label>
                <span style={{ fontSize: 11, background: '#F0FDF4', color: '#16A34A', padding: '2px 8px', borderRadius: 10, fontWeight: 500 }}>✦ AI generated</span>
              </div>

              <div style={{ border: '1.5px solid #E05C3A', borderRadius: 10, padding: '12px 14px', background: '#FFF7F5', marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <input
                      value={profileName}
                      onChange={e => setProfileName(e.target.value)}
                      style={{ fontWeight: 700, fontSize: 13.5, color: '#111827', background: 'transparent', border: 'none', outline: 'none', width: '100%', marginBottom: 4 }}
                    />
                    <textarea
                      value={profileDesc}
                      onChange={e => setProfileDesc(e.target.value)}
                      rows={2}
                      style={{ fontSize: 12, color: '#6B7280', background: 'transparent', border: 'none', outline: 'none', width: '100%', resize: 'none', lineHeight: '17px' }}
                    />
                  </div>
                  <span style={{ fontSize: 10, background: '#E05C3A', color: 'white', padding: '2px 7px', borderRadius: 8, fontWeight: 600, whiteSpace: 'nowrap', marginLeft: 8, marginTop: 2 }}>NEW PROFILE</span>
                </div>
              </div>

              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Or assign to existing profile:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {EXISTING_PROFILES.filter(p => p !== AUTO_PROFILE.name).map(p => (
                  <div
                    key={p}
                    style={{ padding: '4px 10px', borderRadius: 14, border: '1px solid #E5E7EB', fontSize: 11.5, color: '#6B7280', cursor: 'pointer', background: 'white' }}
                    onClick={() => { setProfileName(p); setProfileDesc('') }}
                  >{p}</div>
                ))}
              </div>
            </div>

            {/* Annotation summary */}
            <div style={{ marginBottom: 20, background: '#F9FAFB', borderRadius: 8, padding: '10px 12px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#E05C3A', marginTop: 1 }}>⚑</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 3 }}>1 turn annotated</div>
                <div style={{ fontSize: 11.5, color: '#6B7280', lineHeight: '17px' }}>{annotationText.substring(0, 90)}{annotationText.length > 90 ? '...' : ''}</div>
              </div>
            </div>

            <button
              onClick={handleSave}
              className={guideStep === 6 ? 'pulse-guide' : ''}
              style={{
                width: '100%', background: '#E05C3A', color: 'white', border: 'none',
                borderRadius: 8, padding: '12px', cursor: 'pointer', fontSize: 14, fontWeight: 700
              }}
            >
              Save Scenario
            </button>
          </div>
        </div>
      )}

      {/* Saved toast */}
      {saved && (
        <div className="animate-slide-up" style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          background: '#111827', color: 'white', borderRadius: 10, padding: '12px 20px',
          display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 24px rgba(0,0,0,.3)',
          fontSize: 13, zIndex: 60, whiteSpace: 'nowrap'
        }}>
          <span style={{ background: '#22C55E', width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>✓</span>
          Scenario added to: Reluctant Seller
          <button
            onClick={() => advance(7, 'simulations')}
            style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 6, padding: '4px 12px', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}
          >
            View profiles →
          </button>
        </div>
      )}
    </div>
  )
}

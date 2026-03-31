import { useState } from 'react'
import {
  PRODUCTION_SUMMARY, CLASSIFICATION_TREND, PROFILE_COVERAGE_TABLE,
  REVIEW_QUEUE, COMPETITOR_TRANSCRIPT, METRIC_RUN_RESULTS
} from '../data'

export default function ProductionInsightsScreen({ guideStep, advance }) {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [reviewDrawer, setReviewDrawer] = useState(null)
  const [newProfileAdded, setNewProfileAdded] = useState(false)
  const [resolvedIds, setResolvedIds] = useState([])

  const handleTabSwitch = (tab) => {
    setActiveTab(tab)
    if (tab === 'queue' && guideStep === 9) advance(10)
  }

  const queue = REVIEW_QUEUE.filter(r => !resolvedIds.includes(r.id))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: '#F9FAFB' }}>
      {/* Top bar */}
      <div style={{ background: '#111827', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ color: '#9CA3AF', fontSize: 20, cursor: 'pointer' }}>☰</div>
          <div>
            <div style={{ color: 'white', fontWeight: 600, fontSize: 14 }}>Evals</div>
            <div style={{ color: '#6B7280', fontSize: 11 }}>Production Insights</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 6, padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E' }} />
            <span style={{ color: '#D1D5DB', fontSize: 12 }}>Indiamart_TTSV3_Prod1</span>
            <span style={{ color: '#9CA3AF', fontSize: 11 }}>▾</span>
          </div>
          <button style={{ background: '#374151', color: '#D1D5DB', border: 'none', borderRadius: 6, padding: '6px 12px', cursor: 'pointer', fontSize: 12 }}>
            ⚙ Configure Sampling
          </button>
        </div>
      </div>

      {/* Sub-tab bar */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E7EB', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 0 }}>
          {[
            ['dashboard', 'Coverage Dashboard'],
            ['queue', `Review Queue (${queue.length})`],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => handleTabSwitch(key)}
              style={{
                padding: '12px 18px', border: 'none', background: 'transparent', cursor: 'pointer',
                fontSize: 13, fontWeight: activeTab === key ? 600 : 400,
                color: activeTab === key ? '#E05C3A' : '#6B7280',
                borderBottom: activeTab === key ? '2px solid #E05C3A' : '2px solid transparent',
                transition: 'all 0.15s',
              }}
            >{label}</button>
          ))}
        </div>
        {guideStep === 9 && (
          <button
            onClick={() => handleTabSwitch('queue')}
            className="pulse-guide"
            style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 7, padding: '6px 14px', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}
          >
            View Review Queue →
          </button>
        )}
      </div>

      {/* Coverage Dashboard */}
      {activeTab === 'dashboard' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
            <StatCard
              label="Calls sampled today"
              value={`${PRODUCTION_SUMMARY.sampledToday} / ${PRODUCTION_SUMMARY.sampleTarget}`}
              sub="of daily target"
              color="#6366F1"
            />
            <StatCard
              label="Auto-classified"
              value={`${PRODUCTION_SUMMARY.classificationRate}%`}
              sub={`${PRODUCTION_SUMMARY.autoClassifiedCount} calls · ↑ +6% vs last week`}
              color="#16A34A"
            />
            <StatCard
              label="Review Queue"
              value={`${queue.length} calls`}
              sub="need human attention"
              color="#D97706"
              highlight
            />
            <StatCard
              label="Top failing metric"
              value={PRODUCTION_SUMMARY.topFailingMetric}
              sub={`${PRODUCTION_SUMMARY.topFailingRate}% fail rate today`}
              color="#DC2626"
            />
          </div>

          {/* Trend chart + profile table side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 16, marginBottom: 24 }}>

            {/* Trend chart */}
            <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 10, padding: '16px 18px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Classification Rate Trend</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 16 }}>% of sampled calls auto-matched to a known profile</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 100 }}>
                {CLASSIFICATION_TREND.map((pt, i) => (
                  <div key={pt.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ fontSize: 11, fontWeight: i === CLASSIFICATION_TREND.length - 1 ? 700 : 400, color: i === CLASSIFICATION_TREND.length - 1 ? '#E05C3A' : '#374151' }}>
                      {pt.rate}%
                    </div>
                    <div style={{
                      width: '100%', borderRadius: '4px 4px 0 0',
                      background: i === CLASSIFICATION_TREND.length - 1 ? '#E05C3A' : '#C7D2FE',
                      height: `${(pt.rate / 100) * 72}px`,
                      transition: 'height 0.3s',
                      position: 'relative',
                    }}>
                      {pt.note && (
                        <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: '#6B7280', whiteSpace: 'nowrap' }}>
                          {pt.note}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 10.5, color: '#9CA3AF' }}>{pt.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, padding: '8px 10px', background: '#F0FDF4', borderRadius: 6, fontSize: 11.5, color: '#15803D' }}>
                ↑ At this rate, 90%+ classification in 2 more deploy cycles
              </div>
            </div>

            {/* Profile coverage table */}
            <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid #F3F4F6' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>Profile Coverage — Today</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Distribution of 483 sampled calls across customer profiles</div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Profile', 'Calls today', 'Share', 'Metric pass rate', 'Flagged'].map(h => (
                      <th key={h} style={{ padding: '8px 14px', textAlign: 'left', fontSize: 11.5, fontWeight: 600, color: '#6B7280' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PROFILE_COVERAGE_TABLE.map((row, i) => {
                    const isUnclassified = row.name === 'Unclassified'
                    return (
                      <tr key={row.name} style={{ borderBottom: '1px solid #F3F4F6', background: isUnclassified ? '#FFFBEB' : i % 2 === 0 ? 'white' : '#FAFAFA' }}>
                        <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: isUnclassified ? 600 : 500, color: isUnclassified ? '#92400E' : '#111827' }}>
                          {isUnclassified && <span style={{ fontSize: 11 }}>⚠ </span>}{row.name}
                        </td>
                        <td style={{ padding: '10px 14px', fontSize: 13, color: '#374151', fontWeight: 500 }}>{row.matched}</td>
                        <td style={{ padding: '10px 14px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <div style={{ width: 48, height: 5, background: '#F3F4F6', borderRadius: 3 }}>
                              <div style={{ height: '100%', background: isUnclassified ? '#FCD34D' : '#6366F1', borderRadius: 3, width: `${row.pct * 4}px` }} />
                            </div>
                            <span style={{ fontSize: 12, color: '#6B7280' }}>{row.pct}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '10px 14px' }}>
                          {row.passRate != null ? (
                            <span style={{ fontSize: 12.5, fontWeight: 600, color: row.passRate >= 80 ? '#16A34A' : row.passRate >= 60 ? '#D97706' : '#DC2626' }}>
                              {row.passRate}%
                            </span>
                          ) : (
                            <span style={{ fontSize: 12, color: '#9CA3AF' }}>—</span>
                          )}
                        </td>
                        <td style={{ padding: '10px 14px' }}>
                          {row.flagged > 0 ? (
                            <span style={{ fontSize: 12, fontWeight: 600, color: '#D97706' }}>{row.flagged}</span>
                          ) : (
                            <span style={{ fontSize: 12, color: '#9CA3AF' }}>—</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compounding note */}
          <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 10, padding: '14px 18px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Human Review Load — Reducing Over Time</div>
            <div style={{ display: 'flex', gap: 0, overflowX: 'auto' }}>
              {[
                { cycle: 'v115', flagged: 201, time: '~3–4 hrs' },
                { cycle: 'v116', flagged: 155, time: '~2.5 hrs' },
                { cycle: 'v117', flagged: 112, time: '~1.5 hrs' },
                { cycle: 'v118', flagged: 78, time: '~45 min' },
                { cycle: 'v119', flagged: queue.length, time: '~20 min', isToday: true },
              ].map((row, i) => (
                <div key={row.cycle} style={{ flex: 1, textAlign: 'center', padding: '8px 4px', borderRight: '1px solid #F3F4F6', background: row.isToday ? '#FFF7F5' : 'transparent' }}>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 4 }}>{row.cycle}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: row.isToday ? '#E05C3A' : '#374151' }}>{row.flagged}</div>
                  <div style={{ fontSize: 10.5, color: '#6B7280' }}>flagged</div>
                  <div style={{ fontSize: 11, color: row.isToday ? '#E05C3A' : '#9CA3AF', marginTop: 2, fontWeight: row.isToday ? 600 : 400 }}>{row.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Review Queue */}
      {activeTab === 'queue' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>

          {newProfileAdded && (
            <div className="animate-fade-in" style={{ marginBottom: 14, background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#15803D' }}>
              <span>✓</span>
              <strong>New profile added: Competitor-Aware Seller</strong>
              <span style={{ color: '#6B7280', fontWeight: 400 }}>· Scenario saved · Will be included in next simulation run</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>Review Queue</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{queue.length} calls need attention · Sorted by priority</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#DC2626', display: 'inline-block' }} />Metrics failed
              </span>
              <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#D97706', display: 'inline-block' }} />Unclassifiable
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {queue.map((item, idx) => {
              const isMetricsFailed = item.flagReason === 'metrics_failed'
              const isDemo = item.isDemo
              return (
                <div
                  key={item.id}
                  style={{
                    background: 'white', border: `1.5px solid ${isDemo ? '#E05C3A' : '#E5E7EB'}`,
                    borderRadius: 10, padding: '14px 16px',
                    boxShadow: isDemo ? '0 0 0 2px rgba(224,92,58,.08)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, paddingRight: 16 }}>
                      {/* Flag badge */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{
                          fontSize: 10.5, fontWeight: 700, padding: '2px 7px', borderRadius: 8,
                          background: isMetricsFailed ? '#FEF2F2' : '#FFFBEB',
                          color: isMetricsFailed ? '#DC2626' : '#D97706',
                          border: `1px solid ${isMetricsFailed ? '#FCA5A5' : '#FDE68A'}`,
                        }}>
                          {isMetricsFailed ? '✗ METRICS FAILED' : '⚠ UNCLASSIFIABLE'}
                        </span>
                        <span style={{ fontSize: 11, color: '#9CA3AF' }}>{item.time} · {item.duration}s</span>
                        {isDemo && <span style={{ fontSize: 10, background: '#E05C3A', color: 'white', padding: '1px 6px', borderRadius: 6, fontWeight: 700 }}>NEW TYPE</span>}
                      </div>

                      {/* Snippet */}
                      <div style={{ fontSize: 12.5, color: '#374151', fontStyle: 'italic', marginBottom: 6, lineHeight: '18px' }}>
                        "{item.snippet}"
                      </div>

                      {/* Classification or failed metrics */}
                      {isMetricsFailed ? (
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: 11.5, color: '#6B7280' }}>Profile: </span>
                          <span style={{ fontSize: 11.5, fontWeight: 600, color: '#4338CA' }}>{item.closestProfile}</span>
                          <span style={{ fontSize: 11.5, color: '#6B7280' }}>({item.closestConfidence}%) · Failed: </span>
                          {item.failedMetrics?.map(m => (
                            <span key={m} style={{ fontSize: 11, background: '#FEF2F2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: 8, padding: '1px 6px' }}>{m}</span>
                          ))}
                        </div>
                      ) : (
                        <div style={{ fontSize: 11.5, color: '#6B7280' }}>
                          Closest match: <span style={{ color: '#374151', fontWeight: 500 }}>{item.closestProfile}</span>
                          <span style={{ color: '#D97706' }}> ({item.closestConfidence}% confidence — below threshold)</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button
                        onClick={() => setResolvedIds(prev => [...prev, item.id])}
                        style={{ background: 'none', border: '1px solid #E5E7EB', borderRadius: 6, padding: '6px 12px', cursor: 'pointer', fontSize: 12, color: '#9CA3AF' }}
                      >
                        Dismiss
                      </button>
                      <button
                        onClick={() => setReviewDrawer(item)}
                        className={isDemo && guideStep === 10 ? 'pulse-guide' : ''}
                        style={{
                          background: isDemo ? '#E05C3A' : '#111827', color: 'white', border: 'none',
                          borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontSize: 12, fontWeight: 600
                        }}
                      >
                        Review →
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Review drawer */}
      {reviewDrawer && (
        <ReviewDrawer
          item={reviewDrawer}
          onClose={() => setReviewDrawer(null)}
          onAddProfile={() => {
            setNewProfileAdded(true)
            setResolvedIds(prev => [...prev, reviewDrawer.id])
            setReviewDrawer(null)
          }}
          onDismiss={() => {
            setResolvedIds(prev => [...prev, reviewDrawer.id])
            setReviewDrawer(null)
          }}
        />
      )}
    </div>
  )
}

// ── Stat Card ─────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, color, highlight }) {
  return (
    <div style={{
      background: 'white', border: `1px solid ${highlight ? '#FDE68A' : '#E5E7EB'}`,
      borderRadius: 10, padding: '14px 16px',
      background: highlight ? '#FFFBEB' : 'white',
    }}>
      <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 800, color, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 11.5, color: '#9CA3AF' }}>{sub}</div>
    </div>
  )
}

// ── Review Drawer ─────────────────────────────────────────────────────────────

function ReviewDrawer({ item, onClose, onAddProfile, onDismiss }) {
  const [showProfileCard, setShowProfileCard] = useState(false)
  const [profileName, setProfileName] = useState(item.suggestedProfile?.name || '')
  const [profileDesc, setProfileDesc] = useState(item.suggestedProfile?.description || '')
  const isDemo = item.isDemo

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.35)', zIndex: 60, display: 'flex', justifyContent: 'flex-end' }}
      onClick={onClose}
    >
      <div
        className="animate-slide-right"
        onClick={e => e.stopPropagation()}
        style={{ width: 520, background: 'white', height: '100%', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 32px rgba(0,0,0,.15)', overflow: 'hidden' }}
      >
        {/* Header */}
        <div style={{ padding: '14px 18px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0, background: '#FAFAFA' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#111827', marginBottom: 3 }}>Review Flagged Call</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ fontSize: 11, background: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A', borderRadius: 8, padding: '1px 7px', fontWeight: 700 }}>⚠ UNCLASSIFIABLE</span>
              <span style={{ fontSize: 11.5, color: '#6B7280' }}>{item.time} · {item.duration}s</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 18 }}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
          {/* Classification attempt */}
          <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#92400E', marginBottom: 4 }}>Why this was flagged</div>
            <div style={{ fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
              Closest profile: <strong>Reluctant Seller</strong> ({item.closestConfidence}% confidence — below 70% threshold).
              The conversation pattern doesn't match: seller challenged the agent's claims with competitor comparisons and demanded concrete data, which is not typical of a Reluctant Seller.
            </div>
          </div>

          {/* LLM suggestion */}
          {isDemo && (
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 14px', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#15803D' }}>✦ AI suggests a new profile</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 3 }}>{item.suggestedProfile?.name}</div>
              <div style={{ fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>{item.suggestedProfile?.description}</div>
            </div>
          )}

          {/* Transcript */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#374151', marginBottom: 8 }}>Call Transcript</div>
            {COMPETITOR_TRANSCRIPT.map((turn, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                {turn.role === 'user' ? (
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ background: '#F3F4F6', borderRadius: '12px 12px 4px 12px', padding: '7px 11px', maxWidth: '78%', fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
                      {turn.text}
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: turn.isBad ? '#DC2626' : '#E05C3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>AI</span>
                    </div>
                    <div style={{
                      background: turn.isBad ? '#FEF2F2' : '#F9FAFB',
                      border: turn.isBad ? '1px solid #FCA5A5' : '1px solid transparent',
                      borderRadius: '4px 12px 12px 12px', padding: '7px 11px', flex: 1
                    }}>
                      <div style={{ fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>{turn.text}</div>
                      {turn.isBad && <div style={{ fontSize: 11, color: '#DC2626', marginTop: 4 }}>⚠ Agent gave vague response — no concrete comparison or data</div>}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Profile card for editing — shown after clicking Add */}
          {showProfileCard && (
            <div className="animate-slide-up" style={{ border: '1.5px solid #E05C3A', borderRadius: 10, padding: '14px 16px', background: '#FFF7F5', marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#C2410C' }}>New Customer Profile</span>
                <span style={{ fontSize: 10, background: '#E05C3A', color: 'white', padding: '1px 6px', borderRadius: 6, fontWeight: 700 }}>AI DRAFTED · EDITABLE</span>
              </div>
              <div style={{ marginBottom: 8 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Profile Name</label>
                <input value={profileName} onChange={e => setProfileName(e.target.value)}
                  style={{ width: '100%', border: '1px solid #FCA5A5', borderRadius: 6, padding: '7px 10px', fontSize: 13, fontWeight: 600, outline: 'none', boxSizing: 'border-box', background: 'white' }} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Description</label>
                <textarea value={profileDesc} onChange={e => setProfileDesc(e.target.value)} rows={3}
                  style={{ width: '100%', border: '1px solid #FCA5A5', borderRadius: 6, padding: '7px 10px', fontSize: 12, resize: 'none', outline: 'none', boxSizing: 'border-box', background: 'white', lineHeight: '17px' }} />
              </div>
              <button
                onClick={onAddProfile}
                style={{ width: '100%', background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, padding: '10px', cursor: 'pointer', fontSize: 13, fontWeight: 700 }}
              >
                ✓ Confirm Profile + Save Scenario
              </button>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {!showProfileCard && (
          <div style={{ padding: '14px 18px', borderTop: '1px solid #F3F4F6', display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => setShowProfileCard(true)}
              style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, padding: '11px', cursor: 'pointer', fontSize: 13, fontWeight: 700, textAlign: 'center' }}
            >
              + Add as New Profile + Scenario
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ flex: 1, background: 'none', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px', cursor: 'pointer', fontSize: 12.5, color: '#374151' }}>
                Add to Existing Profile
              </button>
              <button onClick={onDismiss} style={{ flex: 1, background: 'none', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px', cursor: 'pointer', fontSize: 12.5, color: '#9CA3AF' }}>
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

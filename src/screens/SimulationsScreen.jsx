import { useState, useEffect } from 'react'
import { CUSTOMER_PROFILES, SIMULATION_RUNS, COVERAGE_MATRIX, METRIC_RUN_RESULTS, SIMULATION_TRANSCRIPT, NEW_SCENARIO } from '../data'

const AGENT_TABS = ['Instructions', 'Variables', 'Tools', 'TTS Pronunciation', 'Prompts', 'Knowledge Base', 'Settings', 'Version History', 'Simulations', 'Metrics']

function Badge({ children, color = '#6B7280' }) {
  return (
    <span style={{
      background: color + '18', color, border: `1px solid ${color}30`,
      borderRadius: 12, padding: '2px 8px', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap'
    }}>{children}</span>
  )
}

function ScenarioDot({ result, isNew, isRegression }) {
  const color = result === 'Pass' ? '#16A34A' : result === 'Fail' ? '#DC2626' : '#9CA3AF'
  return (
    <span title={result} style={{
      width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block',
      outline: isRegression ? '2px solid #FCD34D' : 'none', outlineOffset: 1,
      position: 'relative',
    }}>
      {isNew && <span style={{ position: 'absolute', top: -6, right: -6, fontSize: 8, background: '#E05C3A', color: 'white', borderRadius: 4, padding: '0 2px', fontWeight: 700, lineHeight: '12px' }}>N</span>}
    </span>
  )
}

function MatrixCell({ scenario }) {
  if (!scenario) return (
    <td style={{ padding: '7px 10px', textAlign: 'center', borderRight: '1px solid #F3F4F6' }}>
      <span style={{ color: '#D1D5DB', fontSize: 13 }}>—</span>
    </td>
  )

  const isPass = scenario.result === 'Pass'
  const isReg = scenario.isRegression

  return (
    <td style={{ padding: '5px 8px', borderRight: '1px solid #F3F4F6' }}>
      <div style={{
        padding: '5px 8px', borderRadius: 6, fontSize: 11.5, fontWeight: 500, lineHeight: '16px',
        background: isReg ? '#FEF9C3' : isPass ? '#F0FDF4' : '#FEF2F2',
        color: isReg ? '#92400E' : isPass ? '#166534' : '#991B1B',
        border: `1px solid ${isReg ? '#FDE68A' : isPass ? '#BBF7D0' : '#FCA5A5'}`,
        display: 'flex', flexDirection: 'column', gap: 2, cursor: 'pointer',
        transition: 'opacity 0.15s',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 11 }}>{isPass ? '✓' : '✗'}</span>
          <span>{isPass ? 'Pass' : 'Fail'}</span>
          {isReg && <span style={{ fontSize: 9, background: '#FCD34D', color: '#78350F', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>REG</span>}
          {scenario.isFixed && <span style={{ fontSize: 9, background: '#BBF7D0', color: '#166534', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>FIXED</span>}
          {scenario.isNew && <span style={{ fontSize: 9, background: '#FED7AA', color: '#9A3412', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>NEW</span>}
        </div>
        <div style={{ fontSize: 10.5, opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 110 }}>{scenario.name}</div>
      </div>
    </td>
  )
}

export default function SimulationsScreen({ guideStep, advance, newScenario, runComplete, setRunComplete }) {
  const [activeSubTab, setActiveSubTab] = useState('profiles')
  const [showRunModal, setShowRunModal] = useState(false)
  const [selectedVersion, setSelectedVersion] = useState('v119')
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showRunDetail, setShowRunDetail] = useState(false)
  const [drawerScenario, setDrawerScenario] = useState(null)
  const [completedRun, setCompletedRun] = useState(null)

  // Build profiles list, injecting new scenario if it exists
  const profiles = CUSTOMER_PROFILES.map(p => {
    if (newScenario && p.id === newScenario.profileId) {
      return { ...p, scenarios: [...p.scenarios, NEW_SCENARIO] }
    }
    return p
  })

  const startRun = () => {
    setShowRunModal(false)
    setRunning(true)
    setProgress(0)
    setActiveSubTab('runs')
    if (guideStep === 7) advance(8)

    let p = 0
    const interval = setInterval(() => {
      p += 3
      setProgress(Math.min(p, 100))
      if (p >= 100) {
        clearInterval(interval)
        setRunning(false)
        setRunComplete(true)
        setCompletedRun({
          id: 'r2', version: 'v119', model: 'Sarvam Pro', status: 'completed',
          totalScenarios: 12, passRate: '83%', profilesCovered: '5 / 5',
          runBy: 'prince@sarvam.ai', runAt: 'Mar 31, now'
        })
      }
    }, 80)
  }

  // Coverage matrix: max 3 scenario columns
  const matrixCols = 3
  const matrixRows = COVERAGE_MATRIX.map(profileRow => {
    const cols = Array.from({ length: matrixCols }, (_, i) => profileRow.scenarios[i] || null)
    return { ...profileRow, cols }
  })

  const regressionProfile = COVERAGE_MATRIX.find(p => p.scenarios.some(s => s.isRegression))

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

      {/* Agent tab bar */}
      <div style={{ borderBottom: '1px solid #E5E7EB', padding: '0 20px', display: 'flex', background: 'white', flexShrink: 0, overflowX: 'auto' }}>
        {AGENT_TABS.map(tab => (
          <div key={tab} style={{
            padding: '11px 14px', fontSize: 12.5, fontWeight: tab === 'Simulations' ? 600 : 400,
            color: tab === 'Simulations' ? '#E05C3A' : '#6B7280',
            borderBottom: tab === 'Simulations' ? '2px solid #E05C3A' : '2px solid transparent',
            cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0
          }}>{tab}</div>
        ))}
      </div>

      {/* Run Detail view */}
      {showRunDetail && runComplete ? (
        <RunDetailView
          matrixRows={matrixRows}
          regressionProfile={regressionProfile}
          onBack={() => setShowRunDetail(false)}
          onCellClick={(scenario) => setDrawerScenario(scenario)}
          guideStep={guideStep}
          advance={advance}
        />
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Sub-tab bar + Run button */}
          <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', flexShrink: 0 }}>
            {/* Pill toggle */}
            <div style={{ display: 'flex', background: '#F3F4F6', borderRadius: 8, padding: 3, gap: 2 }}>
              {[['profiles', `Customer Profiles (${profiles.length})`], ['runs', 'Simulation Runs']].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveSubTab(key)}
                  style={{
                    padding: '5px 14px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12.5, fontWeight: 500,
                    background: activeSubTab === key ? 'white' : 'transparent',
                    color: activeSubTab === key ? '#111827' : '#6B7280',
                    boxShadow: activeSubTab === key ? '0 1px 3px rgba(0,0,0,.1)' : 'none',
                    transition: 'all 0.15s',
                  }}
                >{label}</button>
              ))}
            </div>

            <button
              onClick={() => setShowRunModal(true)}
              className={(guideStep === 7 && !running) ? 'pulse-guide' : ''}
              style={{
                background: '#E05C3A', color: 'white', border: 'none', borderRadius: 7,
                padding: '8px 18px', cursor: 'pointer', fontSize: 13, fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              ▶ Run Simulations
            </button>
          </div>

          {/* Customer Profiles sub-tab */}
          {activeSubTab === 'profiles' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {profiles.map(profile => {
                  const passCount = profile.scenarios.filter(s => s.result === 'Pass').length
                  const total = profile.scenarios.length
                  const hasNew = profile.scenarios.some(s => s.isNew)
                  const isReluctant = profile.id === 'cp1'

                  return (
                    <div
                      key={profile.id}
                      style={{
                        border: `1.5px solid ${hasNew ? '#E05C3A' : '#E5E7EB'}`,
                        borderRadius: 10, padding: '14px 16px',
                        background: hasNew ? '#FFF7F5' : 'white',
                        transition: 'border-color 0.2s',
                      }}
                    >
                      {/* Profile header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: '#111827', flex: 1, paddingRight: 8 }}>{profile.name}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                          {hasNew && <span style={{ fontSize: 10, background: '#E05C3A', color: 'white', padding: '1px 6px', borderRadius: 8, fontWeight: 700 }}>NEW</span>}
                          <span style={{ fontSize: 12, fontWeight: 600, color: total === passCount ? '#16A34A' : '#D97706' }}>{passCount}/{total}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div style={{ fontSize: 12, color: '#6B7280', lineHeight: '17px', marginBottom: 10 }}>{profile.description}</div>

                      {/* Scenarios */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {profile.scenarios.map(sc => (
                          <div key={sc.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ width: 7, height: 7, borderRadius: '50%', background: sc.result === 'Pass' ? '#16A34A' : sc.result === 'Fail' ? '#DC2626' : '#9CA3AF', flexShrink: 0 }} />
                            <span style={{ fontSize: 12, color: '#374151', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sc.name}</span>
                            {sc.isNew && <span style={{ fontSize: 10, background: '#FFF0EB', color: '#E05C3A', padding: '1px 5px', borderRadius: 6, fontWeight: 600, flexShrink: 0 }}>NEW</span>}
                            <span style={{ fontSize: 11, color: '#9CA3AF', flexShrink: 0 }}>{sc.date}</span>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 11, color: '#9CA3AF' }}>Last run: {profile.lastRun} · {profile.version}</span>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <span style={{ fontSize: 11.5, color: '#E05C3A', cursor: 'pointer', fontWeight: 500 }}>+ Add Scenario</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Simulation Runs sub-tab */}
          {activeSubTab === 'runs' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
              {/* In-progress run */}
              {running && (
                <div className="animate-fade-in" style={{ border: '1.5px solid #FDE68A', borderRadius: 10, padding: '14px 16px', background: '#FFFBEB', marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>v119</span>
                      <span style={{ fontSize: 12, color: '#6B7280', marginLeft: 8 }}>Sarvam Pro · Running...</span>
                    </div>
                    <span style={{ fontSize: 11, background: '#FDE68A', color: '#78350F', padding: '2px 8px', borderRadius: 8, fontWeight: 600 }}>IN PROGRESS</span>
                  </div>
                  <div style={{ height: 6, background: '#FDE68A', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#F59E0B', borderRadius: 3, width: `${progress}%`, transition: 'width 0.1s linear' }} />
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6B7280' }}>
                    <span>5 customer profiles · 12 scenarios · 5 metrics</span>
                    <span>{progress}%</span>
                  </div>
                </div>
              )}

              {/* Completed run */}
              {completedRun && (
                <div
                  className="animate-fade-in"
                  onClick={() => setShowRunDetail(true)}
                  style={{ border: '1.5px solid #BBF7D0', borderRadius: 10, padding: '14px 16px', background: '#F0FDF4', marginBottom: 14, cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>v119</span>
                      <span style={{ fontSize: 12, color: '#6B7280', marginLeft: 8 }}>Sarvam Pro · {completedRun.runAt}</span>
                    </div>
                    <span style={{ fontSize: 11, background: '#BBF7D0', color: '#166534', padding: '2px 8px', borderRadius: 8, fontWeight: 600 }}>COMPLETED</span>
                  </div>
                  <div style={{ display: 'flex', gap: 20, fontSize: 12.5 }}>
                    <div><span style={{ color: '#6B7280' }}>Pass rate: </span><span style={{ fontWeight: 700, color: '#16A34A' }}>83%</span></div>
                    <div><span style={{ color: '#6B7280' }}>Profiles: </span><span style={{ fontWeight: 600, color: '#111827' }}>5 / 5</span></div>
                    <div><span style={{ color: '#6B7280' }}>Scenarios: </span><span style={{ fontWeight: 600, color: '#111827' }}>10 / 12</span></div>
                    <div><span style={{ color: '#D97706' }}>⚠ 1 regression</span></div>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12, color: '#16A34A' }}>→ Click to view coverage matrix</div>
                </div>
              )}

              {/* Previous run */}
              {SIMULATION_RUNS.map(run => (
                <div key={run.id} style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: '14px 16px', background: 'white', marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>{run.version}</span>
                      <span style={{ fontSize: 12, color: '#6B7280', marginLeft: 8 }}>{run.model} · {run.runAt}</span>
                    </div>
                    <span style={{ fontSize: 11, background: '#F3F4F6', color: '#6B7280', padding: '2px 8px', borderRadius: 8, fontWeight: 500 }}>COMPLETED</span>
                  </div>
                  <div style={{ display: 'flex', gap: 20, fontSize: 12.5 }}>
                    <div><span style={{ color: '#6B7280' }}>Pass rate: </span><span style={{ fontWeight: 700, color: '#D97706' }}>{run.passRate}</span></div>
                    <div><span style={{ color: '#6B7280' }}>Profiles: </span><span style={{ fontWeight: 600, color: '#111827' }}>{run.profilesCovered}</span></div>
                    <div><span style={{ color: '#6B7280' }}>Scenarios: </span><span style={{ fontWeight: 600, color: '#111827' }}>{run.totalScenarios}</span></div>
                  </div>
                  <div style={{ marginTop: 6, fontSize: 11.5, color: '#9CA3AF' }}>by {run.runBy}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Run Simulations Modal */}
      {showRunModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="animate-slide-up" style={{ background: 'white', borderRadius: 14, padding: '24px', width: 460, boxShadow: '0 20px 60px rgba(0,0,0,.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>Configure Simulation Run</div>
              <button onClick={() => setShowRunModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 18 }}>✕</button>
            </div>

            {/* Version */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Version to test</label>
              <select
                value={selectedVersion}
                onChange={e => setSelectedVersion(e.target.value)}
                style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 7, padding: '9px 12px', fontSize: 13, outline: 'none', background: 'white', cursor: 'pointer' }}
              >
                <option value="v119">v119 — With rebuttal fix (latest)</option>
                <option value="v118">v118 — Previous deploy</option>
                <option value="v117">v117 — Before prompt refactor</option>
              </select>
            </div>

            {/* Scope */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>Which scenarios to run</label>
              {[
                ['all', 'All profiles and scenarios'],
                ['failing', 'Only profiles with failing scenarios'],
                ['new', 'Only new scenarios (since last run)'],
              ].map(([val, label]) => (
                <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontSize: 13, color: '#374151' }}>
                  <input type="radio" name="scope" defaultChecked={val === 'all'} style={{ accentColor: '#E05C3A' }} />
                  {label}
                </label>
              ))}
            </div>

            {/* Preview */}
            <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontSize: 12.5, color: '#374151' }}>
              <strong>5 customer profiles · 12 scenarios · 5 metrics</strong>
              <div style={{ fontSize: 11.5, color: '#6B7280', marginTop: 3 }}>Evaluating against: Appointment booked, Rebuttal used, Sales pitch clarity, Pricing mentioned, Appt. details captured</div>
            </div>

            <button
              onClick={startRun}
              style={{ width: '100%', background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, padding: '12px', cursor: 'pointer', fontSize: 14, fontWeight: 700 }}
            >
              Start Simulation Run
            </button>
          </div>
        </div>
      )}

      {/* Simulation transcript drawer */}
      {drawerScenario && (
        <SimulationDrawer scenario={drawerScenario} onClose={() => setDrawerScenario(null)} />
      )}
    </div>
  )
}

// ── Run Detail View ───────────────────────────────────────────────────────────

function RunDetailView({ matrixRows, regressionProfile, onBack, onCellClick, guideStep, advance }) {
  const totalPass = COVERAGE_MATRIX.flatMap(p => p.scenarios).filter(s => s.result === 'Pass').length
  const totalAll = COVERAGE_MATRIX.flatMap(p => p.scenarios).length
  const fixedCount = COVERAGE_MATRIX.flatMap(p => p.scenarios).filter(s => s.isFixed).length
  const regressionCount = COVERAGE_MATRIX.flatMap(p => p.scenarios).filter(s => s.isRegression).length
  const newCount = COVERAGE_MATRIX.flatMap(p => p.scenarios).filter(s => s.isNew).length

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
      {/* Back + next step */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: '#E05C3A', fontWeight: 600, padding: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          ← Back to Simulation Runs
        </button>
        {guideStep === 8 && (
          <button
            onClick={() => advance(9, 'insights')}
            className="pulse-guide"
            style={{ background: '#111827', color: 'white', border: 'none', borderRadius: 7, padding: '7px 14px', cursor: 'pointer', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}
          >
            Next: See how prod calls are monitored →
          </button>
        )}
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Simulation Run · v119</div>
          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>Sarvam Pro · Mar 31 · 5 profiles · 12 scenarios · 5 metrics</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#16A34A' }}>{totalPass}/{totalAll}</div>
          <div style={{ fontSize: 12, color: '#6B7280' }}>scenarios passed</div>
        </div>
      </div>

      {/* Status banners */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {fixedCount > 0 && (
          <div className="animate-fade-in" style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#15803D', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🟢</span>
            <strong>{fixedCount} previously failing scenario{fixedCount > 1 ? 's are' : ' is'} now passing</strong>
          </div>
        )}
        {regressionCount > 0 && (
          <div className="animate-fade-in" style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#92400E', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🟡</span>
            <strong>{regressionCount} scenario that was passing is now failing — regression detected in {regressionProfile?.profileName}</strong>
          </div>
        )}
        {newCount > 0 && (
          <div className="animate-fade-in" style={{ background: '#FFF7F5', border: '1px solid #FED7C3', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#C2410C', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🔵</span>
            <strong>{newCount} new scenario ran for the first time</strong>
          </div>
        )}
      </div>

      {/* Coverage Matrix */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Customer Profile × Scenario Coverage Matrix</div>
        <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB' }}>
                <th style={{ padding: '9px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6B7280', borderRight: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB' }}>Customer Profile</th>
                {['Scenario 1', 'Scenario 2', 'Scenario 3'].map((col, i) => (
                  <th key={i} style={{ padding: '9px 10px', textAlign: 'center', fontSize: 11.5, fontWeight: 600, color: '#6B7280', borderRight: '1px solid #F3F4F6', borderBottom: '1px solid #E5E7EB' }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrixRows.map((row, ri) => (
                <tr key={row.profileId} style={{ borderBottom: '1px solid #F3F4F6', background: ri % 2 === 0 ? 'white' : '#FAFAFA' }}>
                  <td style={{ padding: '10px 14px', fontSize: 12.5, fontWeight: 600, color: '#111827', borderRight: '1px solid #E5E7EB', whiteSpace: 'nowrap' }}>
                    {row.profileName}
                  </td>
                  {row.cols.map((sc, ci) => (
                    <td key={ci} style={{ padding: '6px 8px', borderRight: '1px solid #F3F4F6', textAlign: 'center' }}>
                      {sc ? (
                        <div
                          onClick={() => onCellClick(sc)}
                          style={{
                            padding: '5px 8px', borderRadius: 6, fontSize: 11.5, fontWeight: 500,
                            background: sc.isRegression ? '#FEF9C3' : sc.result === 'Pass' ? '#F0FDF4' : '#FEF2F2',
                            color: sc.isRegression ? '#92400E' : sc.result === 'Pass' ? '#166534' : '#991B1B',
                            border: `1px solid ${sc.isRegression ? '#FDE68A' : sc.result === 'Pass' ? '#BBF7D0' : '#FCA5A5'}`,
                            cursor: 'pointer', display: 'inline-flex', flexDirection: 'column', gap: 2, textAlign: 'left', minWidth: 110,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                            <span>{sc.result === 'Pass' ? '✓' : '✗'} {sc.result}</span>
                            {sc.isRegression && <span style={{ fontSize: 9, background: '#FCD34D', color: '#78350F', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>REG</span>}
                            {sc.isFixed && <span style={{ fontSize: 9, background: '#BBF7D0', color: '#166534', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>FIXED</span>}
                            {sc.isNew && <span style={{ fontSize: 9, background: '#FED7AA', color: '#9A3412', padding: '1px 4px', borderRadius: 4, fontWeight: 700 }}>NEW</span>}
                          </div>
                          <div style={{ fontSize: 10.5, opacity: 0.75, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 110 }}>{sc.name}</div>
                        </div>
                      ) : (
                        <span style={{ color: '#D1D5DB', fontSize: 16 }}>—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Metric breakdown */}
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Metric-Level Results</div>
        <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Metric', 'Evaluated', 'Pass', 'Fail', 'Pass Rate'].map(h => (
                  <th key={h} style={{ padding: '9px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6B7280' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRIC_RUN_RESULTS.map((m, i) => (
                <tr key={m.id} style={{ borderBottom: '1px solid #F3F4F6', background: i % 2 === 0 ? 'white' : '#FAFAFA' }}>
                  <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: 600, color: '#111827' }}>{m.name}</td>
                  <td style={{ padding: '10px 14px', fontSize: 13, color: '#374151' }}>{m.evaluated}</td>
                  <td style={{ padding: '10px 14px', fontSize: 13, color: '#16A34A', fontWeight: 600 }}>{m.pass}</td>
                  <td style={{ padding: '10px 14px', fontSize: 13, color: m.fail > 0 ? '#DC2626' : '#9CA3AF', fontWeight: m.fail > 0 ? 600 : 400 }}>{m.fail}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 80, height: 6, background: '#F3F4F6', borderRadius: 3 }}>
                        <div style={{ height: '100%', background: m.rate >= 80 ? '#16A34A' : m.rate >= 60 ? '#D97706' : '#DC2626', borderRadius: 3, width: `${m.rate}%` }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: m.rate >= 80 ? '#16A34A' : m.rate >= 60 ? '#D97706' : '#DC2626' }}>{m.rate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ── Simulation Transcript Drawer ──────────────────────────────────────────────

function SimulationDrawer({ scenario, onClose }) {
  const isPass = scenario.result === 'Pass'
  const showTranscript = scenario.id === 'sc-new' || scenario.result === 'Pass'

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.35)', zIndex: 60, display: 'flex', justifyContent: 'flex-end' }}
      onClick={onClose}
    >
      <div
        className="animate-slide-right"
        onClick={e => e.stopPropagation()}
        style={{ width: 480, background: 'white', height: '100%', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 32px rgba(0,0,0,.15)' }}
      >
        {/* Drawer header */}
        <div style={{ padding: '14px 16px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#111827', marginBottom: 3 }}>Simulation Transcript</div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>{scenario.name} · v119</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 8,
              background: isPass ? '#F0FDF4' : '#FEF2F2',
              color: isPass ? '#16A34A' : '#DC2626',
              border: `1px solid ${isPass ? '#BBF7D0' : '#FCA5A5'}`,
            }}>{isPass ? '✓ PASS' : '✗ FAIL'}</span>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 18 }}>✕</button>
          </div>
        </div>

        {/* Transcript */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }}>
          {SIMULATION_TRANSCRIPT.map((turn, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              {turn.role === 'user' ? (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ background: '#F3F4F6', borderRadius: '12px 12px 4px 12px', padding: '8px 12px', maxWidth: '78%', fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
                    {turn.text}
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    padding: turn.isAnnotated ? '0' : '8px 10px',
                    borderRadius: 8,
                  }}>
                    {turn.isAnnotated ? (
                      <div style={{ border: '1.5px solid #E05C3A', borderRadius: 8, overflow: 'hidden' }}>
                        {/* Actual response */}
                        <div style={{ padding: '8px 12px', background: '#FFF7F5', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                          <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#E05C3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>AI</span>
                          </div>
                          <div style={{ fontSize: 12.5, color: '#111827', lineHeight: '18px' }}>{turn.text}</div>
                        </div>
                        {/* Judge box */}
                        <div style={{ padding: '10px 12px', background: '#F0FDF4', borderTop: '1px solid #E5E7EB' }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ color: '#9CA3AF' }}>⚑ Annotated turn</span>
                            <span style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', color: '#16A34A', padding: '1px 6px', borderRadius: 6, fontWeight: 700 }}>✓ PASS</span>
                          </div>
                          <div style={{ fontSize: 11.5, color: '#374151', marginBottom: 6 }}>
                            <span style={{ fontWeight: 600 }}>Expected: </span>{turn.expectedBehavior}
                          </div>
                          <div style={{ fontSize: 11.5, color: '#374151', background: 'white', borderRadius: 6, padding: '6px 8px', border: '1px solid #E5E7EB', lineHeight: '17px' }}>
                            <span style={{ fontWeight: 600, color: '#16A34A' }}>Judge: </span>{turn.reasoning}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                        <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#E05C3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                          <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>AI</span>
                        </div>
                        <div style={{ background: '#F9FAFB', borderRadius: '4px 12px 12px 12px', padding: '8px 12px', flex: 1 }}>
                          <div style={{ fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>{turn.text}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Metric results in drawer */}
          <div style={{ marginTop: 16, borderTop: '1px solid #F3F4F6', paddingTop: 14 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Metric Results for this Scenario</div>
            {METRIC_RUN_RESULTS.map(m => (
              <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #F9FAFB' }}>
                <span style={{ fontSize: 12.5, color: '#374151' }}>{m.name}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: m.rate > 80 ? '#16A34A' : '#DC2626' }}>{m.rate > 80 ? '✓ Pass' : '✗ Fail'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

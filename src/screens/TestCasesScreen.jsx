import { useState, useEffect } from 'react'
import { EXISTING_TEST_CASES, EVAL_RUNS, RUN_RESULTS, SIMULATION_TRANSCRIPT } from '../data'

function Badge({ children, color = '#6B7280', bg }) {
  return (
    <span style={{
      background: bg || color + '18', color, border: `1px solid ${color}30`,
      borderRadius: 12, padding: '2px 8px', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap'
    }}>{children}</span>
  )
}

function ResultBadge({ result, prev }) {
  if (result === 'Pass') return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ color: '#16A34A', fontSize: 13 }}>✓</span>
      <span style={{ color: '#16A34A', fontSize: 12, fontWeight: 600 }}>Pass</span>
      {prev === 'Fail' && <span style={{ fontSize: 10, background: '#DCFCE7', color: '#16A34A', padding: '1px 6px', borderRadius: 8, fontWeight: 600 }}>↑ Fixed</span>}
      {prev === 'Not Run' && <span style={{ fontSize: 10, background: '#DCFCE7', color: '#16A34A', padding: '1px 6px', borderRadius: 8, fontWeight: 600 }}>New</span>}
    </div>
  )
  if (result === 'Fail') return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ color: '#DC2626', fontSize: 13 }}>✗</span>
      <span style={{ color: '#DC2626', fontSize: 12, fontWeight: 600 }}>Fail</span>
      {prev === 'Pass' && <span style={{ fontSize: 10, background: '#FEE2E2', color: '#DC2626', padding: '1px 6px', borderRadius: 8, fontWeight: 600 }}>⚠ Regression</span>}
    </div>
  )
  return <span style={{ color: '#9CA3AF', fontSize: 12 }}>Not Run</span>
}

export default function TestCasesScreen({ guideStep, advance, newTestCase, runComplete, setRunComplete }) {
  const [activeTab, setActiveTab] = useState('testcases')
  const [showRunModal, setShowRunModal] = useState(false)
  const [selectedVersion, setSelectedVersion] = useState('v119')
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [runningCases, setRunningCases] = useState([])
  const [selectedResult, setSelectedResult] = useState(null)

  const allTestCases = newTestCase
    ? [...EXISTING_TEST_CASES, newTestCase]
    : EXISTING_TEST_CASES

  const startRun = () => {
    setShowRunModal(false)
    setRunning(true)
    setProgress(0)
    setActiveTab('runs')
    if (guideStep === 7) advance(8)

    // Animate progress
    let p = 0
    const cases = RUN_RESULTS.filter(r => newTestCase || r.id !== 'tc5')
    let caseIdx = 0
    const interval = setInterval(() => {
      p += 4
      setProgress(Math.min(p, 100))
      if (p % 20 === 0 && caseIdx < cases.length) {
        setRunningCases(prev => [...prev, cases[caseIdx]])
        caseIdx++
      }
      if (p >= 100) {
        clearInterval(interval)
        setRunning(false)
        setRunComplete(true)
      }
    }, 80)
  }

  const results = newTestCase ? RUN_RESULTS : RUN_RESULTS.filter(r => r.id !== 'tc5')
  const passCount = results.filter(r => r.result === 'Pass').length
  const regression = results.find(r => r.isRegression)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'white' }}>
      {/* Agent top bar */}
      <div style={{ background: '#111827', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#9CA3AF', cursor: 'pointer' }}>←</span>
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
          <button style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 6, padding: '7px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            ✏ Start Editing
          </button>
          <span style={{ color: '#9CA3AF', cursor: 'pointer', fontSize: 14 }}>🔗</span>
          <span style={{ color: '#9CA3AF', cursor: 'pointer', fontSize: 14 }}>⚙</span>
        </div>
      </div>

      {/* Agent tabs */}
      <div style={{ borderBottom: '1px solid #E5E7EB', padding: '0 20px', display: 'flex', gap: 20, background: 'white', flexShrink: 0, overflowX: 'auto' }}>
        {['Instructions', 'Variables', 'Tools', 'TTS Pronunciation', 'Prompts', 'Knowledge Base', 'Settings', 'Version History', 'Automated Test Cases'].map(tab => (
          <div key={tab} style={{
            padding: '12px 0', fontSize: 12.5, fontWeight: tab === 'Automated Test Cases' ? 600 : 400,
            color: tab === 'Automated Test Cases' ? '#E05C3A' : '#6B7280',
            borderBottom: tab === 'Automated Test Cases' ? '2px solid #E05C3A' : '2px solid transparent',
            cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0
          }}>{tab}</div>
        ))}
      </div>

      {/* Sub-tabs + actions */}
      <div style={{ padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', flexShrink: 0, background: 'white' }}>
        <div style={{ display: 'flex', gap: 0, background: '#F3F4F6', borderRadius: 8, padding: 3 }}>
          {['testcases', 'runs'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '5px 14px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12.5,
                background: activeTab === tab ? 'white' : 'transparent',
                color: activeTab === tab ? '#111827' : '#6B7280',
                fontWeight: activeTab === tab ? 600 : 400,
                boxShadow: activeTab === tab ? '0 1px 4px rgba(0,0,0,.1)' : 'none',
                transition: 'all 0.15s'
              }}
            >
              {tab === 'testcases' ? `Test Cases ${allTestCases.length > 0 ? `(${allTestCases.length})` : ''}` : 'Eval Runs'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', border: '1px solid #E5E7EB', borderRadius: 6, background: 'white', cursor: 'pointer', fontSize: 12, color: '#374151' }}>
            ⚙ Add Filter
          </button>
          <button
            onClick={() => { setShowRunModal(true); if (guideStep === 6 || guideStep === 7) advance(7) }}
            className={guideStep === 6 || guideStep === 7 ? 'pulse-guide' : ''}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
              background: '#E05C3A', color: 'white', border: 'none', borderRadius: 6,
              cursor: 'pointer', fontSize: 12.5, fontWeight: 600
            }}
          >
            ▶ Run Evals
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {activeTab === 'testcases' && (
          <div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F9FAFB' }}>
                  {['Name', 'Source', 'Category', 'Turns', 'Variations', 'Last Run', 'Added By', 'Added On', 'Actions'].map(col => (
                    <th key={col} style={{ padding: '9px 16px', textAlign: 'left', fontSize: 11.5, color: '#6B7280', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E5E7EB' }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allTestCases.map(tc => (
                  <tr key={tc.id} className={tc.isNew ? 'animate-fade-in' : ''} style={{
                    borderBottom: '1px solid #F3F4F6',
                    background: tc.isNew ? '#FFF7F5' : 'white',
                    outline: tc.isNew ? '1px solid #FED7C3' : 'none',
                  }}
                  onMouseEnter={e => { if (!tc.isNew) e.currentTarget.style.background = '#F9FAFB' }}
                  onMouseLeave={e => { if (!tc.isNew) e.currentTarget.style.background = 'white' }}>
                    <td style={{ padding: '10px 16px', fontSize: 12.5, color: '#111827', maxWidth: 280 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {tc.isNew && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E05C3A', flexShrink: 0 }} />}
                        <span style={{ fontWeight: tc.isNew ? 600 : 400 }}>{tc.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 16px' }}><Badge color="#6B7280">{tc.source}</Badge></td>
                    <td style={{ padding: '10px 16px' }}><Badge color={tc.categoryColor}>{tc.category}</Badge></td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#374151' }}>{tc.annotatedTurns}</td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#374151' }}>{tc.variations > 0 ? `+${tc.variations}` : '—'}</td>
                    <td style={{ padding: '10px 16px' }}>
                      {tc.lastRun === 'Pass' && <Badge color="#16A34A" bg="#DCFCE7">✓ Pass</Badge>}
                      {tc.lastRun === 'Fail' && <Badge color="#DC2626" bg="#FEE2E2">✗ Fail</Badge>}
                      {tc.lastRun === 'Not Run' && <span style={{ color: '#9CA3AF', fontSize: 12 }}>Not Run</span>}
                    </td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#6B7280' }}>{tc.addedBy}</td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap' }}>{tc.addedOn}</td>
                    <td style={{ padding: '10px 16px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button style={{ fontSize: 11, color: '#E05C3A', background: 'none', border: 'none', cursor: 'pointer', padding: '3px 6px' }}>▶ Run</button>
                        <button style={{ fontSize: 11, color: '#6B7280', background: 'none', border: 'none', cursor: 'pointer', padding: '3px 6px' }}>Edit</button>
                        <span style={{ color: '#9CA3AF', cursor: 'pointer' }}>···</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {allTestCases.length === 0 && (
              <div style={{ textAlign: 'center', padding: 60, color: '#9CA3AF' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#374151' }}>No test cases yet</div>
                <div style={{ fontSize: 13 }}>Go to Monitor → Interactions and add real calls as test cases</div>
              </div>
            )}
            <div style={{ padding: '10px 16px', fontSize: 12, color: '#9CA3AF', borderTop: '1px solid #F3F4F6' }}>
              Showing {allTestCases.length} test cases
            </div>
          </div>
        )}

        {activeTab === 'runs' && (
          <div>
            {/* Regression banner */}
            {runComplete && regression && (
              <div className="animate-fade-in" style={{ margin: '16px 20px 0', background: '#FEF3C7', border: '1px solid #FCD34D', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 16 }}>⚠️</span>
                <div>
                  <strong style={{ color: '#92400E', fontSize: 12.5 }}>Regression detected</strong>
                  <span style={{ color: '#92400E', fontSize: 12 }}> — 1 test case that was passing is now failing: <strong>"{regression.name}"</strong></span>
                </div>
              </div>
            )}
            {runComplete && !regression && (
              <div className="animate-fade-in" style={{ margin: '16px 20px 0', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>🎉</span>
                <span style={{ color: '#166534', fontSize: 12.5 }}><strong>All clear!</strong> No regressions detected in this run.</span>
              </div>
            )}

            {/* Runs table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8 }}>
              <thead>
                <tr style={{ background: '#F9FAFB' }}>
                  {['S.No', 'Version', 'Model', 'Status', 'Progress', 'Total Test Cases', 'Success Rate', 'Run By', 'Run At', 'Options'].map(col => (
                    <th key={col} style={{ padding: '9px 16px', textAlign: 'left', fontSize: 11.5, color: '#6B7280', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E5E7EB' }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Active run */}
                {(running || runComplete) && (
                  <tr className="animate-fade-in" style={{ borderBottom: '1px solid #F3F4F6', background: '#FFF7F5' }}>
                    <td style={{ padding: '12px 16px', fontSize: 12 }}>1</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, fontWeight: 600 }}>v119</td>
                    <td style={{ padding: '12px 16px', fontSize: 12 }}>Sarvam Pro</td>
                    <td style={{ padding: '12px 16px' }}>
                      {running
                        ? <span style={{ background: '#FEF3C7', color: '#D97706', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 }}>⏳ running</span>
                        : <span style={{ background: '#DCFCE7', color: '#16A34A', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 }}>✓ completed</span>
                      }
                    </td>
                    <td style={{ padding: '12px 16px', minWidth: 120 }}>
                      <div style={{ background: '#E5E7EB', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: '#22C55E', borderRadius: 4, width: `${progress}%`, transition: 'width 0.3s' }} />
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 12 }}>{results.length}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, fontWeight: 600, color: runComplete ? '#16A34A' : '#374151' }}>
                      {runComplete ? `${Math.round(passCount / results.length * 100)}%` : '—'}
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#6B7280' }}>prince@sarvam.ai</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap' }}>Mar 31, 12:00 AM</td>
                    <td style={{ padding: '12px 16px' }}>
                      {runComplete && (
                        <button
                          onClick={() => setActiveTab('results')}
                          style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 6, padding: '5px 12px', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}
                        >
                          View Results
                        </button>
                      )}
                    </td>
                  </tr>
                )}
                {/* Old run */}
                <tr style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '12px 16px', fontSize: 12 }}>{(running || runComplete) ? 2 : 1}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12 }}>v118</td>
                  <td style={{ padding: '12px 16px', fontSize: 12 }}>Sarvam Pro</td>
                  <td style={{ padding: '12px 16px' }}><span style={{ background: '#DCFCE7', color: '#16A34A', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600 }}>completed</span></td>
                  <td style={{ padding: '12px 16px', minWidth: 120 }}>
                    <div style={{ background: '#E5E7EB', borderRadius: 4, height: 8 }}>
                      <div style={{ height: '100%', background: '#22C55E', borderRadius: 4, width: '60%' }} />
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12 }}>4</td>
                  <td style={{ padding: '12px 16px', fontSize: 12 }}>60%</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: '#6B7280' }}>sanjay@sarvam.ai</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap' }}>6/2/2026, 16:35:15</td>
                  <td style={{ padding: '12px 16px' }}>···</td>
                </tr>
              </tbody>
            </table>
            {runComplete && (
              <div style={{ padding: '16px 20px', textAlign: 'center' }}>
                <button
                  onClick={() => setActiveTab('results')}
                  style={{ background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, padding: '10px 24px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}
                >
                  View Detailed Results →
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'results' && runComplete && (
          <ResultsView
            results={results}
            passCount={passCount}
            guideStep={guideStep}
            advance={advance}
            selectedResult={selectedResult}
            setSelectedResult={setSelectedResult}
          />
        )}
      </div>

      {/* Run Evals Modal */}
      {showRunModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="animate-fade-in" style={{ background: 'white', borderRadius: 12, padding: 24, width: 420, boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Configure Eval Run</div>
              <button onClick={() => setShowRunModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 20 }}>✕</button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Version to test</label>
              <select
                value={selectedVersion}
                onChange={e => setSelectedVersion(e.target.value)}
                style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 12px', fontSize: 13, color: '#111827', background: 'white', outline: 'none' }}
              >
                <option value="v119">v119 — latest (with rebuttal fix)</option>
                <option value="v118">v118</option>
                <option value="v117">v117</option>
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Test cases to include</label>
              <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, overflow: 'hidden' }}>
                {[{ label: 'All test cases', sub: `${newTestCase ? 5 : 4} test cases`, checked: true },
                  { label: 'Only previously failing', sub: '1 test case', checked: false },
                  { label: 'Filter by category', sub: 'Select categories', checked: false }
                ].map((opt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderTop: i > 0 ? '1px solid #F3F4F6' : 'none', cursor: 'pointer' }}>
                    <div style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${opt.checked ? '#E05C3A' : '#D1D5DB'}`, background: opt.checked ? '#E05C3A' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {opt.checked && <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'white' }} />}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, color: '#111827' }}>{opt.label}</div>
                      <div style={{ fontSize: 11, color: '#9CA3AF' }}>{opt.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#F9FAFB', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontSize: 12.5, color: '#374151' }}>
              <strong>{newTestCase ? 5 : 4} test cases</strong> will run · {newTestCase ? 14 : 11} total simulations (with variations)
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowRunModal(false)} style={{ flex: 1, padding: '10px', border: '1px solid #E5E7EB', borderRadius: 8, background: 'white', cursor: 'pointer', fontSize: 13, color: '#374151' }}>Cancel</button>
              <button
                onClick={startRun}
                style={{ flex: 2, padding: '10px', background: '#E05C3A', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 700 }}
              >
                ▶ Start Run
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ResultsView({ results, passCount, guideStep, advance, selectedResult, setSelectedResult }) {
  const regression = results.find(r => r.isRegression)

  return (
    <div style={{ display: 'flex', overflow: 'hidden', height: '100%' }}>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#111827' }}>{passCount}<span style={{ fontSize: 14, color: '#6B7280', fontWeight: 400 }}>/{results.length}</span></div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>test cases passed</div>
            </div>
            <div style={{ width: 1, height: 32, background: '#E5E7EB' }} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#16A34A' }}>{Math.round(passCount / results.length * 100)}%</div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>success rate</div>
            </div>
            <div style={{ width: 1, height: 32, background: '#E5E7EB' }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>v119 tested against v118</div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Mar 31 · Sarvam Pro · prince@sarvam.ai</div>
            </div>
            {regression && (
              <div style={{ marginLeft: 'auto', background: '#FEF3C7', border: '1px solid #FCD34D', borderRadius: 8, padding: '8px 14px', fontSize: 12, color: '#92400E' }}>
                ⚠ <strong>1 regression</strong> detected
              </div>
            )}
          </div>
        </div>

        {/* Results table */}
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F9FAFB' }}>
              {['Test Case', 'Category', 'Result', 'Original Call', 'Variations', 'Var Pass Rate'].map(col => (
                <th key={col} style={{ padding: '9px 16px', textAlign: 'left', fontSize: 11.5, color: '#6B7280', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E5E7EB' }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr
                key={r.id}
                onClick={() => { setSelectedResult(r); if (guideStep === 8) advance(8) }}
                style={{
                  borderBottom: '1px solid #F3F4F6', cursor: 'pointer',
                  background: selectedResult?.id === r.id ? '#FFF7F5' : r.isRegression ? '#FFFBEB' : 'white',
                  outline: r.isRegression ? '1px solid #FCD34D' : 'none', outlineOffset: -1,
                }}
                onMouseEnter={e => { if (selectedResult?.id !== r.id) e.currentTarget.style.background = '#F9FAFB' }}
                onMouseLeave={e => { e.currentTarget.style.background = selectedResult?.id === r.id ? '#FFF7F5' : r.isRegression ? '#FFFBEB' : 'white' }}
              >
                <td style={{ padding: '10px 16px', maxWidth: 260 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {r.isNew && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E05C3A', flexShrink: 0 }} />}
                    <span style={{ fontSize: 12.5, color: '#111827', fontWeight: r.isNew ? 600 : 400 }}>{r.name}</span>
                  </div>
                </td>
                <td style={{ padding: '10px 16px' }}>
                  <span style={{ background: r.categoryColor + '18', color: r.categoryColor, border: `1px solid ${r.categoryColor}30`, borderRadius: 12, padding: '2px 8px', fontSize: 11, fontWeight: 500 }}>{r.category}</span>
                </td>
                <td style={{ padding: '10px 16px' }}><ResultBadge result={r.result} prev={r.prevResult} /></td>
                <td style={{ padding: '10px 16px', fontSize: 11.5, color: '#6B7280', fontFamily: 'monospace' }}>{r.originalCall.substring(0, 18)}</td>
                <td style={{ padding: '10px 16px', fontSize: 12, color: '#374151' }}>{r.variationsRun > 0 ? r.variationsRun : '—'}</td>
                <td style={{ padding: '10px 16px', fontSize: 12, color: '#374151' }}>{r.varPassRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Simulation drawer */}
      {selectedResult && (
        <SimulationDrawer result={selectedResult} onClose={() => setSelectedResult(null)} />
      )}
    </div>
  )
}

function SimulationDrawer({ result, onClose }) {
  const showFull = result.id === 'tc5'

  return (
    <div className="animate-slide-right" style={{
      width: 440, borderLeft: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column',
      background: 'white', flexShrink: 0, overflow: 'hidden', height: '100%'
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 13, color: '#111827' }}>Simulation Transcript</div>
          <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{result.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ background: result.result === 'Pass' ? '#DCFCE7' : '#FEE2E2', color: result.result === 'Pass' ? '#16A34A' : '#DC2626', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>
            {result.result === 'Pass' ? '✓ Pass' : '✗ Fail'}
          </span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 16 }}>✕</button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
        {showFull ? (
          SIMULATION_TRANSCRIPT.map((turn, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              {turn.role === 'user' ? (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ background: '#F3F4F6', borderRadius: '12px 12px 4px 12px', padding: '8px 12px', maxWidth: '80%', fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
                    {turn.text}
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#E05C3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <span style={{ color: 'white', fontSize: 11, fontWeight: 700 }}>AI</span>
                    </div>
                    <div style={{
                      flex: 1, fontSize: 12.5, color: '#111827', lineHeight: '18px',
                      background: turn.isAnnotated ? '#FFF3EE' : 'transparent',
                      padding: turn.isAnnotated ? '8px 10px' : 0,
                      borderRadius: turn.isAnnotated ? 8 : 0,
                      border: turn.isAnnotated ? '1.5px solid #FED7C3' : 'none',
                    }}>
                      {turn.text}
                    </div>
                  </div>
                  {turn.isAnnotated && (
                    <div className="animate-fade-in" style={{ marginLeft: 32, marginTop: 8 }}>
                      <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '10px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                          <span style={{ color: '#16A34A', fontWeight: 700, fontSize: 13 }}>✓</span>
                          <span style={{ fontWeight: 700, fontSize: 12, color: '#16A34A' }}>Judge: PASS</span>
                        </div>
                        <div style={{ fontSize: 11.5, color: '#4B5563', marginBottom: 8, lineHeight: '17px' }}>
                          <strong>Expected:</strong> {turn.expectedBehavior}
                        </div>
                        <div style={{ fontSize: 11.5, color: '#4B5563', lineHeight: '17px', background: 'white', padding: '8px 10px', borderRadius: 6, border: '1px solid #E5E7EB' }}>
                          <strong>Reasoning:</strong> {turn.reasoning}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div>
            <div style={{ background: '#F9FAFB', borderRadius: 8, padding: 16, marginBottom: 12, fontSize: 12.5, color: '#374151', lineHeight: '18px' }}>
              <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 6 }}>Simulated conversation summary</div>
              {result.result === 'Fail'
                ? 'The simulated conversation failed to achieve the primary business goal. The regression was introduced by a change to the FAQ response logic which now causes the agent to loop on the same question instead of progressing the conversation.'
                : 'The simulated conversation successfully achieved the primary business goal. All annotated turns matched the expected behavior.'}
            </div>
            {result.result === 'Fail' && (
              <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#991B1B' }}>
                <strong>✗ Fail:</strong> Agent repeats the same FAQ response 3 times without progressing when user asks about pricing. Expected: transition to appointment booking after second question.
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ padding: '12px 16px', borderTop: '1px solid #F3F4F6', flexShrink: 0 }}>
        <div style={{ fontSize: 11.5, color: '#6B7280', marginBottom: 8 }}>Go to <strong>Build → Prompts</strong> to fix the issue, then re-run evals.</div>
        <button style={{ width: '100%', background: 'white', border: '1px solid #E5E7EB', borderRadius: 8, padding: '8px', cursor: 'pointer', fontSize: 12.5, color: '#374151', fontWeight: 500 }}>
          Open in Prompts →
        </button>
      </div>
    </div>
  )
}

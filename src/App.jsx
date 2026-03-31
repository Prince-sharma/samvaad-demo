import { useState } from 'react'
import Sidebar from './components/Sidebar'
import InteractionsScreen from './screens/InteractionsScreen'
import MetricsScreen from './screens/MetricsScreen'
import SimulationsScreen from './screens/SimulationsScreen'
import ProductionInsightsScreen from './screens/ProductionInsightsScreen'
import GuidePanel from './components/GuidePanel'
import './index.css'

const GUIDE_STEPS = [
  {
    screen: 'metrics', step: 1,
    title: 'Define what "good" looks like',
    desc: 'These 5 metrics run on every simulation and every sampled prod call. Not hallucination rate — actual business outcomes. Click "Next" to see a real failing call.',
  },
  {
    screen: 'interactions', step: 2,
    title: 'Spot the failing call',
    desc: 'The system already classified this call and ran metrics. Notice the "Reluctant Seller" profile badge and "✗ 2 failed" eval badge. Click the highlighted row.',
  },
  {
    screen: 'interactions', step: 3,
    title: 'See the classification detail',
    desc: 'The transcript panel shows which profile was matched and exactly which metrics failed. Click "Add to Simulations" to capture this as a test scenario.',
  },
  {
    screen: 'interactions', step: 4,
    title: 'Annotate the bad turn',
    desc: 'The transcript is in annotation mode. Click the last bot response — the one where the agent gave up without using a rebuttal.',
  },
  {
    screen: 'interactions', step: 5,
    title: 'Describe expected behavior',
    desc: 'Type what the agent should have done, or use the example ↗. Then click "Continue".',
  },
  {
    screen: 'interactions', step: 6,
    title: 'Customer profile pre-filled',
    desc: 'Since this call was already auto-classified, the profile is pre-filled as "Reluctant Seller". Confirm and click "Save Scenario".',
  },
  {
    screen: 'simulations', step: 7,
    title: 'Scenario added to profile',
    desc: 'The Reluctant Seller profile now has a new scenario. Click "Run Simulations" to test the latest version across all profiles.',
  },
  {
    screen: 'simulations', step: 8,
    title: 'Review coverage matrix',
    desc: 'Rebuttal fix worked — Reluctant Seller is now passing. But a regression appeared in Price-Focused Seller. Click "Next" to see how the system monitors prod calls.',
  },
  {
    screen: 'insights', step: 9,
    title: 'Production call coverage',
    desc: 'The system sampled 483 calls today. 79% auto-classified — up from 60% two weeks ago. The profile library is maturing. Switch to the Review Queue to see what needs attention.',
  },
  {
    screen: 'insights', step: 10,
    title: 'Review a new call type',
    desc: 'This call didn\'t match any known profile. The LLM suggests a new "Competitor-Aware Seller" profile. Click Review, then add it as a new profile.',
  },
]

export default function App() {
  const [screen, setScreen] = useState('metrics')
  const [guideStep, setGuideStep] = useState(1)
  const [guideVisible, setGuideVisible] = useState(true)
  const [newScenario, setNewScenario] = useState(null)
  const [runComplete, setRunComplete] = useState(false)

  const currentGuide = GUIDE_STEPS.find(s => s.step === guideStep)

  const advance = (toStep, toScreen) => {
    setGuideStep(toStep)
    if (toScreen) setScreen(toScreen)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#f3f4f6' }}>
      <Sidebar screen={screen} setScreen={setScreen} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        {screen === 'metrics' && (
          <MetricsScreen guideStep={guideStep} advance={advance} />
        )}
        {screen === 'interactions' && (
          <InteractionsScreen
            guideStep={guideStep}
            advance={advance}
            newScenario={newScenario}
            setNewScenario={setNewScenario}
          />
        )}
        {screen === 'simulations' && (
          <SimulationsScreen
            guideStep={guideStep}
            advance={advance}
            newScenario={newScenario}
            runComplete={runComplete}
            setRunComplete={setRunComplete}
          />
        )}
        {screen === 'insights' && (
          <ProductionInsightsScreen
            guideStep={guideStep}
            advance={advance}
          />
        )}
      </div>

      {guideVisible && currentGuide && (
        <GuidePanel
          steps={GUIDE_STEPS}
          currentStep={guideStep}
          guide={currentGuide}
          onClose={() => setGuideVisible(false)}
        />
      )}

      {!guideVisible && (
        <button
          onClick={() => setGuideVisible(true)}
          style={{
            position: 'fixed', bottom: 20, right: 20, zIndex: 999,
            background: '#E05C3A', color: 'white', border: 'none',
            borderRadius: '20px', padding: '8px 16px', cursor: 'pointer',
            fontSize: 12, fontWeight: 600, boxShadow: '0 4px 12px rgba(224,92,58,.4)'
          }}
        >
          Show Demo Guide
        </button>
      )}
    </div>
  )
}

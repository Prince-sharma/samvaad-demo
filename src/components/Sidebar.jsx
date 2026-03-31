export default function Sidebar({ screen, setScreen }) {
  const isMonitor = screen === 'interactions'
  const isBuild = screen === 'simulations' || screen === 'metrics'
  const isEvals = screen === 'insights'

  return (
    <div style={{
      width: 208, background: '#111827', color: '#9CA3AF',
      display: 'flex', flexDirection: 'column', height: '100vh',
      flexShrink: 0, fontSize: 13
    }}>
      {/* Logo */}
      <div style={{ padding: '16px 14px 12px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #1F2937' }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg, #F97316, #E05C3A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, color: 'white', fontWeight: 700, flexShrink: 0
        }}>S</div>
        <div>
          <div style={{ color: 'white', fontWeight: 600, fontSize: 13 }}>Sarvam</div>
          <div style={{ fontSize: 11, color: '#6B7280' }}>Enterprise Plan</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 8px' }}>

        <div style={{ fontSize: 10, color: '#4B5563', fontWeight: 600, padding: '12px 8px 4px', letterSpacing: '0.05em' }}>PLATFORM</div>

        {/* Build */}
        <NavItem label="Build" icon="⊞" active={isBuild} onClick={() => setScreen('metrics')} expandable />
        {isBuild && (
          <SubItems items={['My Agents', 'Knowledge Base', 'Voice Studio', 'Workflows']} active="My Agents" />
        )}

        {/* Deploy */}
        <NavItem label="Deploy" icon="→" expandable />

        {/* Monitor */}
        <NavItem label="Monitor" icon="◎" active={isMonitor} onClick={() => setScreen('interactions')} expandable />
        {isMonitor && (
          <SubItems items={['Agent Analytics', 'Workflow Analytics']} active="Agent Analytics" />
        )}

        {/* Evals */}
        <NavItem label="Evals" icon="✓" active={isEvals} onClick={() => setScreen('insights')} expandable />
        {isEvals && (
          <SubItems items={['Production Insights', 'Simulations', 'Metrics']} active="Production Insights" />
        )}

        <NavItem label="Billing" icon="₹" />
        <NavItem label="Settings" icon="⚙" />
        <NavItem label="Invite Users" icon="+" />

        <div style={{ fontSize: 10, color: '#4B5563', fontWeight: 600, padding: '12px 8px 4px', letterSpacing: '0.05em' }}>SUPPORT</div>
        <NavItem label="Documentation" icon="📄" />
      </div>

      {/* User */}
      <div style={{ padding: '12px 14px', borderTop: '1px solid #1F2937', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'white', fontWeight: 600 }}>P</div>
        <div>
          <div style={{ color: '#D1D5DB', fontSize: 12 }}>prince@sarvam.ai</div>
          <div style={{ color: '#6B7280', fontSize: 11 }}>indiamart.com</div>
        </div>
      </div>
    </div>
  )
}

function NavItem({ label, icon, active, onClick, expandable }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '6px 8px', borderRadius: 6, cursor: onClick ? 'pointer' : 'default',
        background: active ? '#1F2937' : 'transparent',
        color: active ? 'white' : '#9CA3AF',
        fontWeight: active ? 500 : 400,
        transition: 'all 0.1s',
      }}
      onMouseEnter={e => { if (!active && onClick) e.currentTarget.style.background = '#1F2937' }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
    >
      <span style={{ fontSize: 14 }}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {expandable && <span style={{ fontSize: 10 }}>▾</span>}
    </div>
  )
}

function SubItems({ items, active }) {
  return (
    <div style={{ paddingLeft: 24 }}>
      {items.map(sub => (
        <div key={sub} style={{
          padding: '4px 8px', borderRadius: 4, cursor: 'pointer', fontSize: 12,
          color: sub === active ? 'white' : '#6B7280',
          background: sub === active ? '#374151' : 'transparent',
        }}>{sub}</div>
      ))}
    </div>
  )
}

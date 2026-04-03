import React, { Suspense, lazy, useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; background: #0f0f1a; color: #f0f0f0; }
`

// Micro-frontend modules loaded dynamically (Module Federation pattern)
const modules = {
  dashboard: lazy(() => import('./modules/DashboardModule')),
  courses:   lazy(() => import('./modules/CoursesModule')),
  profile:   lazy(() => import('./modules/ProfileModule')),
}

const Shell = styled.div`
  display: grid;
  grid-template-rows: 60px 1fr;
  min-height: 100vh;
`
const Header = styled.header`
  display: flex;
  align-items: center;
  padding: 0 2rem;
  background: rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.1);
  gap: 2rem;
`
const NavBtn = styled.button`
  background: ${p => p.active ? 'rgba(168,85,247,0.2)' : 'transparent'};
  border: 1px solid ${p => p.active ? '#a855f7' : 'transparent'};
  color: ${p => p.active ? '#a855f7' : '#aaa'};
  padding: 0.4rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
`

export default function App() {
  const [active, setActive] = useState('dashboard')
  const ActiveModule = modules[active]

  return (
    <>
      <GlobalStyle />
      <Shell>
        <Header>
          <h1 style={{ fontSize: '1.2rem', color: '#a855f7' }}>EduShell</h1>
          {Object.keys(modules).map(key => (
            <NavBtn key={key} active={active === key} onClick={() => setActive(key)}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </NavBtn>
          ))}
        </Header>
        <main style={{ padding: '2rem' }}>
          <Suspense fallback={<p style={{ color: '#888' }}>Loading module...</p>}>
            <ActiveModule />
          </Suspense>
        </main>
      </Shell>
    </>
  )
}

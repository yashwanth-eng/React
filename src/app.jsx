import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: '#282c34',
    color: 'white',
    fontFamily: 'Arial, sans-serif'
  }

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#61dafb',
    color: '#282c34',
    fontWeight: 'bold'
  }

  return (
    <div style={containerStyle}>
      <h1>React + Docker + Alpine</h1>
      <p>Status: <strong>VS Code is running inside the Container</strong></p>
      
      <div style={{ margin: '20px', padding: '20px', border: '1px solid #61dafb' }}>
        <h2>Interactive State Test</h2>
        <p>You clicked {count} times</p>
        <button style={buttonStyle} onClick={() => setCount(count + 1)}>
          Increment Count
        </button>
      </div>

      <p style={{ fontSize: '0.8rem', color: '#888' }}>
        Edit <code>src/App.jsx</code> and save to test Hot Module Replacement.
      </p>
    </div>
  )
}

export default App
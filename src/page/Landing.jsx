import { useNavigate } from 'react-router-dom'

export function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f0f0f0'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#333' }}>Welcome!</h1>
      <p style={{ color: '#666' }}>This is the landing page.</p>
      <button 
        onClick={() => navigate('/home')}   
        style={{
          marginTop: '1rem',
          padding: '12px 32px',
          fontSize: '1rem',
          backgroundColor: '#333',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Go to Home
      </button>
    </div>
  )
}
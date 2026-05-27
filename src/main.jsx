import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import Contextshare from '../context/Contextshare.jsx'
import AuthContext from '../context/AuthContext.jsx'





createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='691098525719-r6ondjekep1htlskmn97rc4dq48vbmjj.apps.googleusercontent.com'>
        <Contextshare>
          <AuthContext>
            <App />
            </AuthContext>
        </Contextshare>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

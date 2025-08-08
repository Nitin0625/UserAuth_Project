import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {GoogleOAuthProvider} from '@react-oauth/google'


const CLIENT_ID = '668862525467-b7suvdd817k7c1um1c0uc75l7ghq34j6.apps.googleusercontent.com'
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <GoogleOAuthProvider clientId={CLIENT_ID} >
    <App />
    
    </GoogleOAuthProvider>
    
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { chatProvider } from '../context/chatcontext.jsx'
import App from './App.jsx'
import { AuthProvider } from '../context/Authcontext.jsx';
import { ChatProvider } from '../context/chatcontext.jsx';

import { BrowserRouter } from 'react-router-dom'
// import { AuthProvider } from '../context/Authcontext.jsx'
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <AuthProvider>
            <ChatProvider>
            <App />
            </ChatProvider>
        </AuthProvider>

    </BrowserRouter>
)

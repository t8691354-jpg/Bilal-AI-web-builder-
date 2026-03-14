import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.tsx';
import './index.css';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

function Root() {
  if (!GOOGLE_CLIENT_ID) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-6 text-center">
        <div className="max-w-md p-8 bg-white rounded-3xl shadow-xl border border-neutral-200">
          <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
          </div>
          <h1 className="text-xl font-bold mb-4">Configuration Required</h1>
          <p className="text-neutral-500 mb-6">
            Please add your <strong>GOOGLE_CLIENT_ID</strong> to the Secrets panel in AI Studio to enable authentication.
          </p>
          <div className="text-sm text-neutral-400 bg-neutral-50 p-4 rounded-xl text-left">
            <p className="font-mono">1. Go to Google Cloud Console</p>
            <p className="font-mono">2. Create OAuth 2.0 Client ID</p>
            <p className="font-mono">3. Add to AI Studio Secrets</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);

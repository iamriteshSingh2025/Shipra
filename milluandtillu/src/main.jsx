import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import UserContextProvider from './context/userContext'  // ✅ default export import

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserContextProvider>
      <App />
    </UserContextProvider>
  </React.StrictMode>,
)

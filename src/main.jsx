import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import dataBase from './data.js'

createRoot(document.getElementById('root')).render(
  <Provider store={dataBase}>
    <App />
  </Provider>,
)

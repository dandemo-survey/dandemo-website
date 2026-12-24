import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./app/App"
import { resolveLang } from "./app/i18n"
import './styles/index.css'

// Each static entry (index.html = en, ko/index.html = ko) declares its language on <html lang>.
const lang = resolveLang(document.documentElement.lang)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App lang={lang} />
  </React.StrictMode>,
)

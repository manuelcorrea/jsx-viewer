import { useState } from 'react'
import * as React from 'react'
import FilePicker from './components/FilePicker'
import Preview from './components/Preview'
import './App.css'

// Make React available globally for dynamic component evaluation
window.__React__ = React

const STORAGE_KEY = 'jsx-viewer:recent'

function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function saveRecent(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
}

export default function App() {
  const [fileName, setFileName] = useState(null)
  const [code, setCode] = useState(null)
  const [recent, setRecent] = useState(loadRecent)

  function handleFile(name, content) {
    setFileName(name)
    setCode(content)
    const updated = { [name]: content, ...recent }
    const trimmed = Object.fromEntries(Object.entries(updated).slice(0, 10))
    setRecent(trimmed)
    saveRecent(trimmed)
  }

  function handleSelectRecent(name) {
    setFileName(name)
    setCode(recent[name])
  }

  function handleClear() {
    setFileName(null)
    setCode(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="logo">JSX Viewer</span>
        {fileName && (
          <button className="clear-btn" onClick={handleClear}>
            ← Pick another file
          </button>
        )}
      </header>

      <main className="app-main">
        {!code ? (
          <FilePicker
            onFile={handleFile}
            recent={Object.keys(recent)}
            onSelectRecent={handleSelectRecent}
          />
        ) : (
          <Preview code={code} fileName={fileName} />
        )}
      </main>
    </div>
  )
}

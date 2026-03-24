import { useState, useEffect } from 'react'
import * as Babel from '@babel/standalone'
import ErrorBoundary from './ErrorBoundary'

function compileJSX(code) {
  const result = Babel.transform(code, {
    presets: ['react'],
    filename: 'component.jsx',
  })
  return result.code
}

export default function Preview({ code, fileName }) {
  const [Component, setComponent] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!code) return
    setError(null)
    setComponent(null)

    try {
      const compiled = compileJSX(code)

      // Strip ES module imports/exports so new Function can evaluate it
      const cjsCode = compiled
        .replace(/^import\s+React\s*from\s*['"]react['"];?/gm, '')
        .replace(/^import\s*\{[^}]+\}\s*from\s*['"]react['"];?/gm, '')
        .replace(/^import\s+\*\s+as\s+\w+\s*from\s*['"]react['"];?/gm, '')
        .replace(/^export\s+default\s+/m, 'module.exports.default = ')
        .replace(/^export\s+\{[^}]+\};?/gm, '')

      const React = window.__React__
      const fn = new Function(
        'React',
        'useState',
        'useEffect',
        'useRef',
        'useCallback',
        'useMemo',
        `
        const module = { exports: {} };
        const exports = module.exports;
        ${cjsCode}
        return module.exports.default || Object.values(module.exports).find(v => typeof v === 'function');
        `
      )

      const Comp = fn(
        React,
        React.useState,
        React.useEffect,
        React.useRef,
        React.useCallback,
        React.useMemo
      )

      if (typeof Comp !== 'function') {
        throw new Error('No default export found. Make sure your component has `export default`.')
      }

      setComponent(() => Comp)
    } catch (err) {
      setError(err.message)
    }
  }, [code])

  if (!code) return null

  return (
    <div className="preview-pane">
      <div className="preview-header">
        <span className="file-name">{fileName}</span>
      </div>
      <div className="preview-body">
        {error ? (
          <div className="error-box">
            <h3>Compile Error</h3>
            <pre>{error}</pre>
          </div>
        ) : Component ? (
          <ErrorBoundary key={fileName + code.length}>
            <Component />
          </ErrorBoundary>
        ) : (
          <div className="loading">Compiling…</div>
        )}
      </div>
    </div>
  )
}

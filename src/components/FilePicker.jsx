import { useRef } from 'react'

export default function FilePicker({ onFile, recent, onSelectRecent }) {
  const inputRef = useRef()

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => onFile(file.name, ev.target.result)
    reader.readAsText(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => onFile(file.name, ev.target.result)
    reader.readAsText(file)
  }

  return (
    <div className="file-picker">
      <div
        className="drop-zone"
        onClick={() => inputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <span>Drop a <strong>.jsx</strong> file here or click to browse</span>
        <input
          ref={inputRef}
          type="file"
          accept=".jsx,.js,.tsx,.ts"
          style={{ display: 'none' }}
          onChange={handleFile}
        />
      </div>

      {recent.length > 0 && (
        <div className="recent">
          <h4>Recent</h4>
          <ul>
            {recent.map((name) => (
              <li key={name} onClick={() => onSelectRecent(name)}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

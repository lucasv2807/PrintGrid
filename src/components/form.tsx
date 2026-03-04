import { useRef, useState, useEffect } from "react"
import { useWeb } from "../hooks/useWeb"

const MIN_SIZE = 1
const MAX_SIZE = 20
const MIN_ROWS = 1
const MAX_ROWS = 50
const MIN_GAP = 0
const MAX_GAP = 20

export function Form() {
  const { img, setImg, size, setSize, rows, setRows, gap, setGap, setReady, error, setError, previewUrl } = useWeb()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Local string state so the user can freely clear and retype values
  const [sizeInput, setSizeInput] = useState(String(size))
  const [rowsInput, setRowsInput] = useState(String(rows))
  const [gapInput, setGapInput] = useState(String(gap))

  // Keep local inputs in sync when context values change externally
  useEffect(() => { setSizeInput(String(size)) }, [size])
  useEffect(() => { setRowsInput(String(rows)) }, [rows])
  useEffect(() => { setGapInput(String(gap)) }, [gap])

  const clamp = (value: number, min: number, max: number) => {
    if (Number.isNaN(value)) return min
    return Math.min(max, Math.max(min, value))
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setImg(file)
      setError('')
    }
  }

  const handleSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value
    setSizeInput(raw)
    const num = Number(raw)
    if (raw !== '' && !Number.isNaN(num)) {
      setSize(num)
      if (num >= MIN_SIZE) setError('')
    }
  }

  const handleSizeBlur = () => {
    const clamped = clamp(Number(sizeInput), MIN_SIZE, MAX_SIZE)
    setSize(clamped)
    setSizeInput(String(clamped))
  }

  const handleRowsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value
    setRowsInput(raw)
    const num = Number(raw)
    if (raw !== '' && !Number.isNaN(num)) {
      setRows(num)
      if (num >= MIN_ROWS) setError('')
    }
  }

  const handleRowsBlur = () => {
    const clamped = clamp(Number(rowsInput), MIN_ROWS, MAX_ROWS)
    setRows(clamped)
    setRowsInput(String(clamped))
  }

  const handleGapChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value
    setGapInput(raw)
    const num = Number(raw)
    if (raw !== '' && !Number.isNaN(num)) {
      setGap(num)
    }
  }

  const handleGapBlur = () => {
    const clamped = clamp(Number(gapInput), MIN_GAP, MAX_GAP)
    setGap(clamped)
    setGapInput(String(clamped))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!img) {
      setError('Please select an image first.')
      return
    }
    if (size < MIN_SIZE || size > MAX_SIZE) {
      setError(`Quantity per row must be between ${MIN_SIZE} and ${MAX_SIZE}.`)
      return
    }
    if (rows < MIN_ROWS || rows > MAX_ROWS) {
      setError(`Rows must be between ${MIN_ROWS} and ${MAX_ROWS}.`)
      return
    }
    if (gap < MIN_GAP || gap > MAX_GAP) {
      setError(`Gap must be between ${MIN_GAP} and ${MAX_GAP} mm.`)
      return
    }
    setReady(true)
  }

  const removeImage = () => {
    setImg(null)
    setReady(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const canSubmit = Boolean(img) &&
    size >= MIN_SIZE &&
    size <= MAX_SIZE &&
    rows >= MIN_ROWS &&
    rows <= MAX_ROWS &&
    gap >= MIN_GAP &&
    gap <= MAX_GAP

  const previewCount = Math.min(size * rows, 24)

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>Upload an image to print</h1>

      <label>
        Image to print:
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} />
      </label>

      {previewUrl && (
        <div className="preview">
          <button
            type="button"
            className="remove-button"
            onClick={removeImage}
            aria-label="Remove selected image"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              width={24}
              height={24}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </button>
          <h2>Selected image:</h2>
          <img src={previewUrl} alt="Preview of the selected image" />
        </div>
      )}

      <label>
        Quantity of images per row:
        <input
          type="number"
          min={MIN_SIZE}
          max={MAX_SIZE}
          value={sizeInput}
          onChange={handleSizeChange}
          onBlur={handleSizeBlur}
        />
      </label>

      <label>
        Rows to print:
        <input
          type="number"
          min={MIN_ROWS}
          max={MAX_ROWS}
          value={rowsInput}
          onChange={handleRowsChange}
          onBlur={handleRowsBlur}
        />
      </label>

      <label>
        Margin between images (mm):
        <input
          type="number"
          min={MIN_GAP}
          max={MAX_GAP}
          step={0.5}
          value={gapInput}
          onChange={handleGapChange}
          onBlur={handleGapBlur}
        />
      </label>

      {previewUrl && (
        <div className="grid-preview-wrapper" aria-live="polite">
          <h2>Print layout preview</h2>
          <div
            className="grid-preview"
            style={{
              gridTemplateColumns: `repeat(${size}, 1fr)`,
              gap: `${gap}px`,
            }}
          >
            {Array.from({ length: previewCount }).map((_, i) => (
              <img key={i} src={previewUrl} alt="" aria-hidden="true" />
            ))}
          </div>
        </div>
      )}

      {error && <p className="error-message" role="alert">{error}</p>}

      <button type="submit" className="submit-button" disabled={!canSubmit}>
        Print Images
      </button>
    </form>
  )
}
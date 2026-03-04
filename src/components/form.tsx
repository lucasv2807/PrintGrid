import { useRef } from "react"
import { useWeb } from "../hooks/useWeb"
export function Form() {
  const { img, setImg, size, setSize, gap, setGap, setReady, error, setError, previewUrl } = useWeb()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setImg(file)
      setError('')
    }
  }

  const handleSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const quantity = Number(event.target.value)
    setSize(quantity)
    if (quantity > 0) setError('')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!img) {
      setError('Please select an image first.')
      return
    }
    if (size <= 0) {
      setError('Quantity must be at least 1.')
      return
    }
    setReady(true)
  }

  const removeImage = () => {
    setImg(null)
    setReady(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }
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
          min={1}
          value={size}
          onChange={handleSizeChange}
        />
      </label>

      <label>
        Margin between images (mm):
        <input
          type="number"
          min={0}
          step={0.5}
          value={gap}
          onChange={(e) => setGap(Math.max(0, Number(e.target.value)))}
        />
      </label>

      {error && <p className="error-message" role="alert">{error}</p>}

      <button type="submit" className="submit-button">
        Print Images
      </button>
    </form>
  )
}
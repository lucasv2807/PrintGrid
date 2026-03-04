import { useWeb } from './hooks/useWeb'
import { Form } from './components/form'

function App() {
  const { size, rows, gap, ready, setReady, previewUrl } = useWeb()

  const goBack = () => {
    setReady(false)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      {ready && previewUrl ? (
        <>
          <main
            className="print-grid"
            style={{
              gridTemplateColumns: `repeat(${size}, 1fr)`,
              gap: `${gap}mm`,
            }}
          >
            {Array.from({ length: size * rows }).map((_, i) => (
              <img key={i} src={previewUrl} alt="" />
            ))}
          </main>
          <div className="floating-actions no-print">
            <button
              className="back-button"
              onClick={goBack}
              aria-label="Go back to form"
            >
              ← Back
            </button>
            <button
              className="print-button"
              onClick={handlePrint}
              aria-label="Print images"
            >
              🖨️ Print
            </button>
          </div>
        </>
      ) : (
        <Form />
      )}
    </>
  )
}

export default App

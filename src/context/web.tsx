import { createContext, useEffect, useMemo, useState } from "react"

interface WebContextType {
  img: File | null
  setImg: React.Dispatch<React.SetStateAction<File | null>>
  size: number
  setSize: React.Dispatch<React.SetStateAction<number>>
  rows: number
  setRows: React.Dispatch<React.SetStateAction<number>>
  gap: number
  setGap: React.Dispatch<React.SetStateAction<number>>
  ready: boolean
  setReady: React.Dispatch<React.SetStateAction<boolean>>
  error: string
  setError: React.Dispatch<React.SetStateAction<string>>
  previewUrl: string | null
}

const WebContext = createContext<WebContextType | undefined>(undefined)

function WebProvider({ children }: { children: React.ReactNode }) {
  const [img, setImg] = useState<File | null>(null)
  const [size, setSize] = useState<number>(5)
  const [rows, setRows] = useState<number>(30)
  const [gap, setGap] = useState<number>(0)
  const [ready, setReady] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const previewUrl = useMemo(() => (img ? URL.createObjectURL(img) : null), [img])
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])
  return (
    <WebContext.Provider value={{ img, setImg, size, setSize, rows, setRows, gap, setGap, ready, setReady, error, setError, previewUrl }}>
      {children}
    </WebContext.Provider>
  )
}
export { WebContext, WebProvider }
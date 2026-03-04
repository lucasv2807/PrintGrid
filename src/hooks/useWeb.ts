import { useContext } from "react"
import { WebContext } from "../context/web"

export function useWeb() {
  const context = useContext(WebContext)
  if (!context) {
    throw new Error("useWeb must be used within a WebProvider")
  }
  return context
}
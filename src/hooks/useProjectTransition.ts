import { useLocation } from 'react-router-dom'

export function useProjectOrigin() {
  const { pathname, key } = useLocation()
  return pathname === '/' ? { fromGallery: true, originKey: key } : undefined
}

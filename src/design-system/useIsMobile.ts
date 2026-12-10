import { useSyncExternalStore } from 'react'

const MOBILE_MEDIA_QUERY = '(max-width: 767px)'

const subscribe = (onChange: () => void) => {
  const mediaQueryList = window.matchMedia(MOBILE_MEDIA_QUERY)
  mediaQueryList.addEventListener('change', onChange)
  return () => mediaQueryList.removeEventListener('change', onChange)
}

export const useIsMobile = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE_MEDIA_QUERY).matches)

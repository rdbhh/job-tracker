import { Capacitor } from '@capacitor/core'
import { useEffect, useState } from 'react'

// True in the Android app, and in a narrow browser window.
export default function usePhoneLayout() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const update = () => setNarrow(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return Capacitor.isNativePlatform() || narrow
}

import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

/**
 * Koneksi WebSocket ke Laravel Reverb (kontainer realtime-geo-service)
 * lewat Nginx di path /app. Dipakai untuk notifikasi darurat real-time (KB-04).
 *
 * Contoh pemakaian:
 *   const echo = buatEcho()
 *   echo.channel('darurat').listen('.permintaan.dibuat', (e) => console.log(e))
 */
window.Pusher = Pusher

let instance = null

export function buatEcho() {
  if (instance) return instance

  const scheme = import.meta.env.VITE_REVERB_SCHEME || 'http'

  instance = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST || window.location.hostname,
    wsPort: import.meta.env.VITE_REVERB_PORT || 80,
    wssPort: import.meta.env.VITE_REVERB_PORT || 443,
    forceTLS: scheme === 'https',
    enabledTransports: ['ws', 'wss'],
    // Channel privat diotorisasi oleh core-service memakai token Sanctum
    authEndpoint: '/api/broadcasting/auth',
    auth: {
      headers: { Authorization: `Bearer ${localStorage.getItem('carelink_token') || ''}` },
    },
  })

  return instance
}

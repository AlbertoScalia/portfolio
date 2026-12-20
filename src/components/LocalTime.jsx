// @ts-check
import { useEffect, useState } from 'react'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** @param {{ className?: string }} props */
export default function LocalTime({ className = '' }) {
  const [now, setNow] = useState(/** @type {Date | null} */ (null))

  useEffect(() => {
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let timer
    function sync() {
      clearTimeout(timer)
      if (document.hidden) return
      const time = new Date()
      setNow(time)
      // Align to the next minute, also after sleep or a restored page.
      timer = setTimeout(sync, 60000 - (time.getTime() % 60000) + 10)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  return (
    <span className={('local-time ' + className).trim()}>
      Italy
      {now && (
        <>
          {' '}
          / <time dateTime={now.toISOString()}>{clock.format(now)}</time>
        </>
      )}
    </span>
  )
}

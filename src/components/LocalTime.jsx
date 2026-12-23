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
    let timer = 0
    function update() {
      window.clearTimeout(timer)
      if (document.hidden) return
      const time = new Date()
      setNow(time)
      timer = window.setTimeout(update, 60010 - (time.getTime() % 60000))
    }
    update()
    document.addEventListener('visibilitychange', update)
    window.addEventListener('pageshow', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('pageshow', update)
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

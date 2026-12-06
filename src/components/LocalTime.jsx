import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Rome',
});

// Ora locale di Acireale, aggiornata ogni 30 secondi senza una live region.
export default function LocalTime({ className }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const time = formatter.format(now);
  return (
    <time aria-label={`${time} local time in Italy`} dateTime={now.toISOString()} className={`tabular-nums ${className ?? ''}`}>
      {time}
    </time>
  );
}

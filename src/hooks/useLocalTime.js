import { useEffect, useState } from 'react';

/**
 * Current wall-clock time in a given IANA time zone, e.g. "21:04", updated on
 * the minute. Returns null until mounted, so prerendered HTML never contains a
 * stale build-time clock (and hydration never mismatches).
 */
export function useLocalTime(timeZone) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer;
    const tick = () => {
      const date = new Date();
      setNow(date);
      timer = setTimeout(tick, 60_000 - (date.getSeconds() * 1000 + date.getMilliseconds()));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  if (!now) return null;
  const label = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
  return { date: now, label };
}

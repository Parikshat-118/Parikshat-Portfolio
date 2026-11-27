export function OrbitMark({ size = 34 }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="2.3" /><ellipse cx="24" cy="24" rx="23" ry="6.1" transform="rotate(-37 24 24)" stroke="currentColor" strokeWidth="2.3" /><circle cx="40" cy="9" r="2.5" fill="currentColor" /></svg>
}

const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  upRight: 'M5 18 18 5M6 5h12v12',
  down: 'M12 4v15m-6-6 6 6 6-6',
  diagonal: 'M5 5l13 13m0-11v11H7',
  left: 'm14 5-7 7 7 7',
  right: 'm10 5 7 7-7 7',
  close: 'm5 5 14 14M19 5 5 19',
  menu: 'M3 7h18M3 16h18',
  target: 'M12 2v5m0 10v5M2 12h5m10 0h5',
  file: 'M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 16h6',
  check: 'm4 12 5 5L20 6',
}

export function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'play' ? <path d="m7 4 12 8-12 8z" /> : <path d={paths[name]} />}
  </svg>
}

export function Saucer({ size = 24 }) {
  return <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
    <path d="M9 11.6c0-2.8 1.8-5.1 4-5.1s4 2.3 4 5.1" fill="#f9e6d4" stroke="#ff8b56" strokeWidth="1.35" />
    <path d="M2.5 13.9c0-2.1 4.8-3.8 10.5-3.8s10.5 1.7 10.5 3.8c0 2.2-4.8 4.3-10.5 4.3S2.5 16.1 2.5 13.9Z" fill="#181321" stroke="#ff986c" strokeWidth="1.5" />
    <path d="M7.5 14.2h.1m5.4.7h.1m5.4-.7h.1" stroke="#fff1dc" strokeWidth="2" strokeLinecap="round" />
  </svg>
}

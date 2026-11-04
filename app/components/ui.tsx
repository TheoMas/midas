import type { CSSProperties, ReactNode } from 'react'

export const PINK = '#bb68f1'
export const GREEN = '#3ddb00'
export const INK = '#1A0F1E'
export const TEXT = '#F4E8F8'
export const BORDER = `2px solid ${PINK}`

/** Début de la soirée (lancement du compte à rebours, révélation des artistes surprise). */
export const SHOW_AT = new Date('2027-01-16T20:00:00+01:00').getTime()

export const dim = (a: number) => `rgba(244,232,248,${a})`

export const box: CSSProperties = { border: BORDER }

export const sectionStyle: CSSProperties = {
  animation: 'pageIn .5s ease both',
  maxWidth: 1240,
  margin: '0 auto',
  padding: 'clamp(30px,5vw,60px) clamp(14px,4vw,40px) clamp(40px,6vw,80px)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
}

/** Étiquette rose pleine (« Cabaret MIDAS », « La soirée »…). */
export function Tag({ children, size = 16, block = false, style }: { children: ReactNode; size?: number; block?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ background: PINK, color: INK, fontSize: size, padding: '3px 12px', display: block ? 'block' : 'inline-block', ...style }}>
      {children}
    </div>
  )
}

/** En-tête de page : étiquette + grand titre + intro. */
export function PageHeader({ tag, title, children }: { tag: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ ...box, padding: 'clamp(24px,4vw,44px)' }}>
      <Tag>{tag}</Tag>
      <h1 style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 'clamp(36px,6.5vw,72px)', lineHeight: 1.04 }}>{title}</h1>
      {children && (
        <p style={{ maxWidth: 640, fontSize: 'clamp(15px,1.8vw,18px)', lineHeight: 1.7, color: dim(0.72), margin: '16px 0 0' }}>{children}</p>
      )}
    </div>
  )
}

/** Fenêtre façon OS rétro (barre de titre dégradée + boutons). */
export function RetroWindow({ title, children, style, bodyStyle, id }: { title?: string; children: ReactNode; style?: CSSProperties; bodyStyle?: CSSProperties; id?: string }) {
  const ctl: CSSProperties = { width: 18, height: 18, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }
  return (
    <div id={id} style={{ ...box, background: '#000', boxShadow: `12px 12px 0 -2px #000, 12px 12px 0 0 ${PINK}`, ...style }}>
      <div style={{ height: 30, background: `linear-gradient(90deg,#9a4fd0,${PINK})`, display: 'flex', justifyContent: title ? 'space-between' : 'flex-end', alignItems: 'center', gap: 4, padding: title ? '0 6px 0 12px' : '0 6px' }}>
        {title && <span style={{ fontSize: 14, color: INK }}>{title}</span>}
        <span style={{ display: 'flex', gap: 4 }} aria-hidden>
          <span style={{ ...ctl, alignItems: 'flex-end', paddingBottom: 2 }}><span style={{ width: 8, height: 2, background: INK }} /></span>
          <span style={ctl}><span style={{ width: 8, height: 8, border: `2px solid ${INK}` }} /></span>
          <span style={{ ...ctl, fontSize: 14, lineHeight: 1, color: INK, fontWeight: 600 }}>×</span>
        </span>
      </div>
      <div style={bodyStyle}>{children}</div>
    </div>
  )
}

const M_PATH = 'M.5 160.63h17.79v17.79H.5zm17.79 0h17.79v17.79H18.29zm0-17.8h17.79v17.79H18.29zm17.79 0h17.79v17.79H36.08zm-17.79-17.79h17.79v17.79H18.29zm17.79 0h17.79v17.79H36.08zm0-17.79h17.79v17.79H36.08zm0-17.79h17.79v17.79H36.08zm0-17.79h17.79v17.79H36.08zm17.8 0h17.79v17.79H53.88zm17.79 0h17.79v17.79H71.67zM53.88 53.88h17.79v17.79H53.88zm17.79 0h17.79v17.79H71.67zm-17.79-17.8h17.79v17.79H53.88zm17.79 0h17.79v17.79H71.67zM53.88 18.29h17.79v17.79H53.88zm17.79 0h17.79v17.79H71.67zm0-17.79h17.79v17.79H71.67zM89.46.5h17.79v17.79H89.46zM71.67 89.46h17.79v17.79H71.67zM89.46 89.46h17.79v17.79H89.46zm-17.79 17.79h17.79v17.79H71.67zm17.79 0h17.79v17.79H89.46zm-17.79 17.79h17.79v17.79H71.67zM89.46 125.04h17.79v17.79H89.46zm17.79-17.79h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm-35.58 35.58h17.79v17.79H89.46zm17.79 0h17.79v17.79h-17.79zm-17.79 17.8h17.79v17.79H89.46zm17.79-35.59h17.79v17.79h-17.79zM89.46 71.67h17.79v17.79H89.46zm0-17.79h17.79v17.79H89.46zm0-17.8h17.79v17.79H89.46zm0-17.79h17.79v17.79H89.46zm35.58 71.17h17.79v17.79h-17.79zm17.79-17.79h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zm17.8 0h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm-17.79 88.95h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zM160.63 71.67h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm0 71.16h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zm0-17.79h17.79v17.79h-17.79zM178.42 89.46h17.79v17.79h-17.79zm-17.79 71.17h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm17.79 0H214v17.79h-17.79zM160.63 36.08h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm17.79 0H214v17.79h-17.79zm-35.58-17.79h17.79v17.79h-17.79zm17.79 0h17.79v17.79h-17.79zm17.79 0H214v17.79h-17.79zM178.42.5h17.79v17.79h-17.79zm17.79 0H214v17.79h-17.79z'

const WEBNET_LINES = 'M221.52 221.52H1V1h220.52zM68.81 68.81h84.9v84.9h-84.9zM46.14 46.14h130.24v130.24H46.14zM23.05 23.05h176.42v176.42H23.05zM1 1l67.81 67.81h84.9L221.52 1M1 221.52l67.81-67.81m84.9 0 67.81 67.81M68.81 95.33 1 65.56m67.81 60.98L1 156.31m152.71-60.65 67.81-29.77m-67.81 60.98 67.81 29.77m-94.49-87.83L156.8 1M95.82 68.81 66.05 1m60.66 152.71 29.77 67.81m-60.99-67.81-29.77 67.81'
const WEBNET_M = 'M80.98 130.71h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zM90.79 125.8h4.91v4.91h-4.91zm-4.9-4.91h4.91v4.91h-4.91zM90.79 120.89h4.91v4.91h-4.91zM90.79 115.99h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm4.91 0h4.91v4.91H95.7zm4.91 0h4.91v4.91h-4.91zM95.7 101.27h4.91v4.91H95.7zm4.91 0h4.91v4.91h-4.91zm-4.91-4.91h4.91v4.91H95.7zm4.91 0h4.91v4.91h-4.91zm-4.91-4.91h4.91v4.91H95.7zm4.91 0h4.91v4.91h-4.91zM100.61 86.55h4.91v4.91h-4.91zM105.51 86.55h4.91v4.91h-4.91zm-4.9 24.53h4.91v4.91h-4.91zM105.51 111.08h4.91v4.91h-4.91zm-4.9 4.91h4.91v4.91h-4.91zM105.51 115.99h4.91v4.91h-4.91zM100.61 120.89h4.91v4.91h-4.91zM105.51 120.89h4.91v4.91h-4.91zm4.91-4.9h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm-9.82 9.81h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm-4.91 4.91h4.91v4.91h-4.91zM110.42 120.89h4.91v4.91h-4.91zm-4.91-14.72h4.91v4.91h-4.91zM105.51 101.27h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm9.82 19.63h4.91v4.91h-4.91zm4.9-4.91h4.91v4.91h-4.91zM120.23 101.27h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm-4.91 24.53h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zM125.14 115.99h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zm0 19.63h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zM130.05 115.99h4.91v4.91h-4.91zm0-4.91h4.91v4.91h-4.91zm-4.91 19.63h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zM134.95 130.71h4.91v4.91h-4.91zm-9.81-34.35h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zM134.95 96.36h4.91v4.91h-4.91zm-9.81-4.91h4.91v4.91h-4.91zm4.91 0h4.91v4.91h-4.91zM134.95 91.45h4.91v4.91h-4.91zM130.05 86.55h4.91v4.91h-4.91zM134.95 86.55h4.91v4.91h-4.91z'

/** Logo officiel « M » (M-purple.svg). */
export function MidasMark({ width, color = PINK, style }: { width: number | string; color?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 214.5 178.92" style={{ width, height: 'auto', display: 'block', ...style }}>
      <path d={M_PATH} fill={color} stroke={color} strokeMiterlimit={10} />
    </svg>
  )
}

/** Logo officiel « webnet » (Webnet-green.svg) : grille en perspective + M pixel au centre. */
export function WebnetMark({ width, color = GREEN, style }: { width: number | string; color?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 222.52 222.52" style={{ width, height: 'auto', display: 'block', ...style }}>
      <path d={WEBNET_LINES} fill="none" stroke={color} strokeWidth={2} strokeMiterlimit={10} />
      <path d={WEBNET_M} fill={color} stroke={color} strokeMiterlimit={10} />
    </svg>
  )
}

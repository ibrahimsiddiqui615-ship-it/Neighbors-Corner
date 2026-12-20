// Shown while the 3D chunk loads, without WebGL, or if the canvas throws.
export default function Fallback() {
  return (
    <svg className="fb" viewBox="0 0 200 200" fill="none" stroke="#F2A65A" strokeWidth="4" strokeLinecap="round">
      <path d="M37 108V98a63 63 0 0 1 126 0v10" strokeWidth="6" />
      <rect x="22" y="104" width="30" height="64" rx="14" fill="#14161C" />
      <rect x="148" y="104" width="30" height="64" rx="14" fill="#14161C" />
      <circle cx="37" cy="136" r="6" fill="#F2A65A" stroke="none" />
      <circle cx="163" cy="136" r="6" fill="#F2A65A" stroke="none" />
    </svg>
  )
}

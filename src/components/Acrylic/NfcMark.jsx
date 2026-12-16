// Símbolo de aproximação (as ondas do NFC), desenhado em SVG.
export function NfcMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M17 15c3.6 2.6 5.8 5.8 5.8 9s-2.2 6.4-5.8 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 10c5.4 3.8 8.6 8.6 8.6 14S29.4 34.2 24 38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M31 6c7.2 5 11.4 11.2 11.4 18S38.2 37 31 42" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="9.5" cy="24" r="3.2" fill="currentColor" />
    </svg>
  );
}

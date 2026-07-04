/**
 * Payment method logo components
 * Extracted for better code organization and reusability
 */

/** Mastercard two-circle logo */
export function MastercardLogo() {
  return (
    <svg viewBox="0 0 38 24" className="h-6 w-auto" aria-label="Mastercard">
      <circle cx="13" cy="12" r="12" fill="#EB001B" />
      <circle cx="25" cy="12" r="12" fill="#F79E1B" />
      <path
        d="M19 5.27A12 12 0 0 1 24.73 12 12 12 0 0 1 19 18.73 12 12 0 0 1 13.27 12 12 12 0 0 1 19 5.27z"
        fill="#FF5F00"
      />
    </svg>
  );
}

/** Visa wordmark */
export function VisaLogo() {
  return (
    <svg viewBox="0 0 60 20" className="h-5 w-auto" aria-label="Visa">
      <text
        x="0"
        y="16"
        fontFamily="Arial"
        fontWeight="bold"
        fontSize="18"
        fill="#1A1F71"
      >
        VISA
      </text>
    </svg>
  );
}

/** Amex blue box */
export function AmexLogo() {
  return (
    <span
      className="inline-flex items-center justify-center bg-[#2E77BC] text-white text-[9px] font-bold px-1.5 py-0.5 rounded"
      style={{ letterSpacing: '0.05em' }}
    >
      AMEX
    </span>
  );
}

/** Apple Pay pill */
export function ApplePayLogo() {
  return (
    <span className="inline-flex items-center gap-1 border border-gray-300 rounded px-2 py-0.5 text-xs font-semibold text-gray-800 bg-white">
      <svg viewBox="0 0 14 16" className="h-3.5 w-auto fill-current">
        <path d="M11.47 8.55c-.02-2.08 1.7-3.08 1.78-3.13-0.97-1.42-2.48-1.61-3.02-1.63-1.29-.13-2.52.76-3.17.76-.65 0-1.66-.74-2.73-.72C2.8 3.85 1.5 4.67.77 5.97-.72 8.6.38 12.5 1.84 14.63c.72 1.05 1.58 2.22 2.7 2.18 1.08-.04 1.49-.7 2.8-.7 1.3 0 1.67.7 2.81.68 1.17-.02 1.91-1.07 2.62-2.12.83-1.21 1.17-2.39 1.19-2.45-.03-.01-2.27-.87-2.29-3.47z" />
        <path d="M9.37 2.3C9.95 1.6 10.35.62 10.23-.4 9.36-.35 8.3.2 7.7.92 7.16 1.57 6.68 2.58 6.82 3.54c.97.07 1.96-.48 2.55-1.24z" />
      </svg>
      Pay
    </span>
  );
}

/** Meeza logo text */
export function MeezaLogo() {
  return (
    <span
      className="inline-flex items-center justify-center bg-[#6B2D8B] text-white text-[9px] font-bold px-1.5 py-0.5 rounded"
      style={{ letterSpacing: '0.03em' }}
    >
      meeza
    </span>
  );
}

/** valU logo */
export function ValULogo() {
  return (
    <span
      className="inline-flex items-center justify-center border border-[#F26522] text-[#F26522] text-[10px] font-bold px-2 py-0.5 rounded"
      style={{ letterSpacing: '0.05em' }}
    >
      valU<span className="text-[#F26522]">*</span>
    </span>
  );
}

interface PrinterSvgProps {
  printerId: string;
}

export function PrinterSvg({ printerId }: PrinterSvgProps) {
  const hoodId = `pHood-${printerId}`;
  const bodyId = `pBody-${printerId}`;

  return (
    <svg className="printer-svg" viewBox="0 0 540 144" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={hoodId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCFCFB" />
          <stop offset="100%" stopColor="#EFEFED" />
        </linearGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F6F6F3" />
          <stop offset="100%" stopColor="#ECECE8" />
        </linearGradient>
      </defs>
      {/* Top Paper Intake Tray */}
      <rect
        x="86"
        y="8"
        width="368"
        height="32"
        rx="10"
        fill={`url(#${hoodId})`}
        stroke="#DCDCD7"
        strokeWidth="1.2"
      />
      <rect x="114" y="18" width="312" height="10" rx="5" fill="#181817" />
      <rect
        x="124"
        y="12"
        width="292"
        height="12"
        rx="3"
        fill="#FFFFFF"
        stroke="#E5E5E2"
        strokeWidth="1"
      />
      {/* Main Minimalist Matte Housing */}
      <rect
        x="18"
        y="34"
        width="504"
        height="96"
        rx="18"
        fill={`url(#${bodyId})`}
        stroke="#D7D7D2"
        strokeWidth="1.3"
      />
      <line x1="20" y1="98" x2="520" y2="98" stroke="#E3E3DE" strokeWidth="1" />
      {/* Rams Vent Perforation Dots */}
      <g fill="#C9C9C4">
        <circle cx="52" cy="54" r="2" />
        <circle cx="62" cy="54" r="2" />
        <circle cx="72" cy="54" r="2" />
        <circle cx="82" cy="54" r="2" />
        <circle cx="52" cy="64" r="2" />
        <circle cx="62" cy="64" r="2" />
        <circle cx="72" cy="64" r="2" />
        <circle cx="82" cy="64" r="2" />
        <circle cx="52" cy="74" r="2" />
        <circle cx="62" cy="74" r="2" />
        <circle cx="72" cy="74" r="2" />
        <circle cx="82" cy="74" r="2" />
      </g>
      {/* Tactile Feed Button + Emerald LED */}
      <circle cx="468" cy="64" r="10" fill="#111111" />
      <circle cx="468" cy="64" r="5" fill="#2A2A28" />
      <circle className="printer-led-circle" cx="440" cy="64" r="4" fill="#2A9D6F" />
      {/* Output Slot Cavity */}
      <rect x="46" y="109" width="448" height="13" rx="6.5" fill="#111111" />
      <rect x="48" y="110" width="444" height="3" rx="1.5" fill="#000000" opacity="0.5" />
    </svg>
  );
}

export type IconVariant = "user" | "company" | "caterer";

export const APP_PALETTE: Record<
  IconVariant,
  { brand: string; trayInner: string; crumb: string }
> = {
  user: { brand: "#f97316", trayInner: "#fef3c7", crumb: "#78350f" },
  company: { brand: "#2563eb", trayInner: "#dbeafe", crumb: "#1e3a8a" },
  caterer: { brand: "#16a34a", trayInner: "#dcfce7", crumb: "#14532d" },
};

export function AppIconSvg({ variant = "user" }: { variant?: IconVariant } = {}) {
  const { brand, trayInner, crumb } = APP_PALETTE[variant];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width="100%"
      height="100%"
    >
      <rect width="512" height="512" rx="115" fill={brand} />
      <rect x="190" y="126" width="132" height="40" rx="14" fill="white" />
      <rect x="206" y="140" width="100" height="12" rx="6" fill={brand} />
      <rect x="92" y="166" width="328" height="248" rx="32" fill="white" />
      <rect x="92" y="276" width="328" height="6" fill={brand} />
      <rect x="253" y="166" width="6" height="110" fill={brand} />
      <circle cx="173" cy="221" r="34" fill="#fbbf24" />
      <circle cx="339" cy="221" r="34" fill="#65a30d" />
      <circle cx="319" cy="208" r="14" fill="#84cc16" />
      <circle cx="358" cy="210" r="14" fill="#84cc16" />
      <circle cx="332" cy="240" r="14" fill="#84cc16" />
      <rect x="118" y="300" width="276" height="98" rx="10" fill={trayInner} />
      <circle cx="170" cy="328" r="3.5" fill={crumb} />
      <circle cx="200" cy="375" r="3.5" fill={crumb} />
      <circle cx="230" cy="358" r="3.5" fill={crumb} />
      <circle cx="290" cy="325" r="3.5" fill={crumb} />
      <circle cx="320" cy="345" r="3.5" fill={crumb} />
      <circle cx="350" cy="370" r="3.5" fill={crumb} />
    </svg>
  );
}

export function appIconSvgString(variant: IconVariant = "user"): string {
  const { brand, trayInner, crumb } = APP_PALETTE[variant];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="115" fill="${brand}"/>
  <rect x="190" y="126" width="132" height="40" rx="14" fill="white"/>
  <rect x="206" y="140" width="100" height="12" rx="6" fill="${brand}"/>
  <rect x="92" y="166" width="328" height="248" rx="32" fill="white"/>
  <rect x="92" y="276" width="328" height="6" fill="${brand}"/>
  <rect x="253" y="166" width="6" height="110" fill="${brand}"/>
  <circle cx="173" cy="221" r="34" fill="#fbbf24"/>
  <circle cx="339" cy="221" r="34" fill="#65a30d"/>
  <circle cx="319" cy="208" r="14" fill="#84cc16"/>
  <circle cx="358" cy="210" r="14" fill="#84cc16"/>
  <circle cx="332" cy="240" r="14" fill="#84cc16"/>
  <rect x="118" y="300" width="276" height="98" rx="10" fill="${trayInner}"/>
  <circle cx="170" cy="328" r="3.5" fill="${crumb}"/>
  <circle cx="200" cy="375" r="3.5" fill="${crumb}"/>
  <circle cx="230" cy="358" r="3.5" fill="${crumb}"/>
  <circle cx="290" cy="325" r="3.5" fill="${crumb}"/>
  <circle cx="320" cy="345" r="3.5" fill="${crumb}"/>
  <circle cx="350" cy="370" r="3.5" fill="${crumb}"/>
</svg>`;
}

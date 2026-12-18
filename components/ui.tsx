import { WA_URL } from "@/lib/config";

/** Placeholder text — replace with verified facts. */
export const Ph = ({ children }: { children: React.ReactNode }) => <span className="ph">{children}</span>;

export const WaLink = ({ className = "btn btn-wa", children }: { className?: string; children: React.ReactNode }) => (
  <a className={className} href={WA_URL} target="_blank" rel="noopener noreferrer">{children}</a>
);

export const CtaBand = ({ title, em, text, children }: { title: string; em: string; text: string; children: React.ReactNode }) => (
  <div className="cta-band rv">
    <div>
      <h4>{title} <em>{em}</em></h4>
      <p>{text}</p>
    </div>
    <div className="cta-row">{children}</div>
  </div>
);

export const Brand = ({ style }: { style?: React.CSSProperties }) => (
  <a href="#" className="brand" style={style}>
    <div className="mark"><span>NM</span></div>
    <div><b>Ninja Molvi</b><small>Gold &amp; Mining</small></div>
  </a>
);

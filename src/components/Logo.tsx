export function TreeMark({ className = "brand-tree" }: { className?: string }) {
  const leaves = [
    [42,9,1.5],[49,6,1.4],[55,10,1.8],[35,13,1.5],[45,15,1.9],[52,17,1.6],[61,14,1.4],
    [29,19,1.4],[37,20,2],[44,23,1.7],[56,24,1.9],[64,21,1.5],[70,23,1.3],
    [22,25,1.5],[30,27,2],[37,29,1.4],[49,28,1.5],[60,31,1.9],[68,29,1.5],[75,28,1.3],
    [17,32,1.4],[25,34,1.8],[33,36,1.5],[65,37,1.5],[73,35,1.8],[81,33,1.2],
    [39,6,1],[62,6,1],[27,13,1],[71,16,1],[77,20,1],[18,21,1],
  ];
  return (
    <svg viewBox="0 0 96 78" fill="none" className={className} aria-hidden="true">
      <path d="M5 67c15 0 26-3 37-9m49 9c-15 0-27-3-38-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 70c18-1 26-2 36-8h5c10 6 20 8 35 8M29 65l17-12c3-10 1-18-6-25m11 27c-4-12 0-21 13-28M47 42c-5-6-12-9-21-9m24 5c1-8-1-15-6-22m7 22c4-4 9-6 19-6M46 52c-4 5-9 6-14 6m18-7c4 5 9 7 15 7" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M41 58c-2-4-3-7-2-11m17 12c1-3 0-8-1-11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {leaves.map(([cx,cy,r],i) => <circle key={i} cx={cx} cy={cy} r={r} fill="currentColor" opacity={.65+(i%4)*.1} />)}
      <path d="M14 73h68" stroke="currentColor" strokeWidth=".7" opacity=".5" />
    </svg>
  );
}
export default function Logo() {
  return (
    <a href="/#inicio" className="brand" aria-label="Ministério Palavra da Vida — início">
      <TreeMark />
      <span className="brand-wordmark">palavra<br />da vida<span style={{ color: "#b79550" }}>.</span><small>Ministério</small></span>
    </a>
  );
}

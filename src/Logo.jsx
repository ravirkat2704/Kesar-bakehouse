export default function Logo(){return <a className="logo" href="#top" aria-label="Kesar Bakehouse, home">
<svg viewBox="0 0 40 46" width="34" height="40" aria-hidden="true"><path d="M3 44V19C3 8 11 2 20 2s17 6 17 17v25z" fill="#14185A"/><circle cx="20" cy="26" r="7" fill="#F5B301"/>{[0,60,120,180,240,300].map(a=><rect key={a} x="19" y="13" width="2" height="4" fill="#F5B301" transform={`rotate(${a} 20 26)`}/>)}</svg>
<span>kesar<small className="hi">केसर बेकहाउस</small></span></a>}

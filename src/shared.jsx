import {useState} from 'react';
export const inr=n=>'₹'+n.toLocaleString('en-IN');
export const WA='919876543210';
export function Img({m}){const src=[`${import.meta.env.BASE_URL}images/${m.slug}.jpg`,m.img],[i,setI]=useState(0);
 return i<src.length?<img src={src[i]} alt={`${m.name}, stock photo`} loading="lazy" decoding="async" onError={()=>setI(i+1)}/>:<span className="ph hi" aria-hidden="true">{m.name[0]}</span>}

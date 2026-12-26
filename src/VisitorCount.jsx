import {useEffect,useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {trackVisit} from './demoApi.js';

function Digit({d}){
  const rm=useReducedMotion();
  return (
    <span className="vd">
      <motion.span className="vstrip" initial={{y:'0%'}} animate={{y:`${-d*10}%`}}
        transition={rm?{duration:0}:{type:'spring',damping:18,stiffness:70}}>
        {[0,1,2,3,4,5,6,7,8,9].map(n=><span key={n}>{n}</span>)}
      </motion.span>
    </span>
  );
}

export default function VisitorCount(){
  const [n,setN]=useState(null);
  useEffect(()=>{
    const seen=sessionStorage.getItem('kv');
    const count=trackVisit(!seen);
    sessionStorage.setItem('kv','1');
    setN(count);
  },[]);
  if(n===null) return null;
  const digits=String(n).padStart(5,'0').split('');
  return (
    <div className="visits" role="status" aria-label={`${n} visitors so far`}>
      <span className="dot"/>
      <span>Visitors</span>
      <span className="odo" aria-hidden="true">{digits.map((c,i)=><Digit key={i} d={+c}/>)}</span>
    </div>
  );
}
import {useEffect,useRef} from 'react';import * as THREE from 'three';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';gsap.registerPlugin(ScrollTrigger);
/* Spice-dust field: flour, kesar and mint specks drifting up, leaning toward the cursor, receding on scroll */
export default function Dust({pal:P=['#14185A','#D8352A','#ffffff','#1F8A70'],speed:SP=1}){const ref=useRef();
useEffect(()=>{const el=ref.current;let r;try{r=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch(e){return}
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(el.clientWidth,el.clientHeight);el.appendChild(r.domElement);
const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,el.clientWidth/el.clientHeight,.1,100);cam.position.z=8;
const N=900,pos=new Float32Array(N*3),col=new Float32Array(N*3),sp=[],pal=P.map(c=>new THREE.Color(c));
for(let i=0;i<N;i++){pos.set([(Math.random()-.5)*22,(Math.random()-.5)*12,(Math.random()-.5)*10],i*3);const c=pal[i%4];col.set([c.r,c.g,c.b],i*3);sp.push(.3+Math.random())}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.08,vertexColors:true,transparent:true,opacity:.75}));s.add(pts);
let mx=0,my=0;const mv=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',mv);
const ctx=gsap.context(()=>gsap.to(cam.position,{z:15,scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}}),el);
const clk=new THREE.Clock();let raf;const loop=()=>{raf=requestAnimationFrame(loop);const t=clk.getElapsedTime()*rm,a=g.attributes.position;
for(let i=0;i<N;i++){let y=a.getY(i)+.003*sp[i]*rm*SP;if(y>6)y=-6;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t+i)*.0015*rm)}a.needsUpdate=true;
pts.rotation.y+=((mx*.5)-pts.rotation.y)*.04;pts.rotation.x+=((my*.3)-pts.rotation.x)*.04;r.render(s,cam)};loop();
const rs=()=>{r.setSize(el.clientWidth,el.clientHeight);cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix()};addEventListener('resize',rs);
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);removeEventListener('pointermove',mv);ctx.revert();g.dispose();r.dispose();el.removeChild(r.domElement)}},[]);
return <div className="dust" ref={ref} aria-hidden="true"/>}

import express from 'express';import path from 'path';import {fileURLToPath} from 'url';import {readFileSync,writeFileSync,existsSync} from 'fs';
const __d=path.dirname(fileURLToPath(import.meta.url));
const menu=JSON.parse(readFileSync(path.join(__d,'menu.json'),'utf8'));
const cats={
 bun:{name:'Buns',hi:'बन',color:'#f0a30a',made:'maida, milk, butter, yeast, sugar',pair:'Masala chai',fresh:'Same day',taste:'Soft, fluffy, lightly sweet'},
 bread:{name:'Breads',hi:'ब्रेड',color:'#7d9a52',made:'wheat or maida, yeast, salt, a little ghee',pair:'Butter, jam or sabzi',fresh:'2 days',taste:'Soft crumb, golden crust'},
 stick:{name:'Sticks',hi:'स्टिक',color:'#d98b3a',made:'flour, butter, seeds & spices',pair:'Chai, soup or dips',fresh:'2 weeks',taste:'Crisp, snappy, savoury'},
 biscuit:{name:'Biscuits',hi:'बिस्कुट',color:'#b8754a',made:'flour, ghee, sugar, cardamom',pair:'Dunked in chai',fresh:'3 weeks',taste:'Crumbly, buttery'},
 cake:{name:'Cakes',hi:'केक',color:'#c8325f',made:'eggless sponge, fresh cream, nuts',pair:'A birthday candle',fresh:'2 days, chilled',taste:'Moist, rich, celebratory'},
 pastry:{name:'Pastries',hi:'पेस्ट्री',color:'#9b4fa0',made:'flaky layers, butter, fillings',pair:'Kulhad chai',fresh:'Same day',taste:'Buttery, layered, indulgent'},
 festive:{name:'Festive',hi:'त्योहार',color:'#e0651e',made:'dry fruits, ghee, mawa, kesar',pair:'Gifting to family',fresh:'1 week',taste:'Rich and traditional'}};
const orders=[];const app=express();app.use(express.json());
app.get('/api/menu',(req,res)=>{const {cat='all',q=''}=req.query,s=String(q).toLowerCase();
 res.json({cats,items:menu.filter(m=>(cat==='all'||m.c===cat)&&(!s||(m.name+m.desc).toLowerCase().includes(s)))})});
app.post('/api/orders',(req,res)=>{const {name,phone,mode,address,note,items}=req.body||{};
 if(!name||!/^[6-9]\d{9}$/.test(phone||''))return res.status(400).json({error:'Enter your name and a valid 10-digit mobile number.'});
 if(!Array.isArray(items)||!items.length)return res.status(400).json({error:'Your basket is empty.'});
 if(mode==='delivery'&&!address)return res.status(400).json({error:'Add a delivery address.'});
 const lines=items.map(i=>({m:menu.find(x=>x.id===i.id),n:Math.max(1,Math.min(20,+i.n||1))})).filter(l=>l.m);
 const sub=lines.reduce((s,l)=>s+l.m.price*l.n,0),fee=mode==='delivery'&&sub<500?40:0;
 const o={id:'KB'+String(1001+orders.length),name,phone,mode,address,note,lines:lines.map(l=>({name:l.m.name,n:l.n})),subtotal:sub,fee,total:sub+fee,at:new Date().toISOString()};
 orders.push(o);res.json(o)});
app.get('/api/orders',(req,res)=>res.json(orders.slice().reverse()));
const vf=path.join(__d,'visits.json');
let visits=existsSync(vf)?(JSON.parse(readFileSync(vf,'utf8')).count||0):0;
app.get('/api/visits',(req,res)=>res.json({count:visits}));
app.post('/api/visits',(req,res)=>{visits++;writeFileSync(vf,JSON.stringify({count:visits}));res.json({count:visits})});
const dist=path.join(__d,'../dist');
if(existsSync(dist)){app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')))}
app.listen(process.env.PORT||3001,()=>console.log('Kesar API on :'+(process.env.PORT||3001)));

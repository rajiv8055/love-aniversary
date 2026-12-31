import React, {useState, useRef, useEffect} from 'react';
import './universe.css';

const months = [
 ['January', "Started with a New Year's night, turned into my forever story 🫶🏻❤️"],
 ['February', 'A Valentine’s date, but every day with you feels special. ❤️🍷'],
 ['March', 'A little closer to the clouds, a lot closer to each other💞'],
 ['April', 'Lost in the beauty of waterfalls, found in the happiness of us. ❤️🌊'],
 ['May', 'More blessings, more memories, and more reasons to be together. ❤️🛕'],
 ['June', 'Chasing sunsets, collecting memories, falling for you a little more❤️🌇'],
 ['July', 'The day you were born became special, because one day you became my whole world. ❤️🎂'],
 ['August', 'It was my birthday, but you were the best gift. ❤️🎂'],
 ['September', 'Another beautiful view, another memory added to our story. ❤️🫶🏻'],
 ['October', 'A little escape to the hills, with my forever favourite travel partner. ❤️🏔️'],
 ['November', 'Between the waves and the sunset, I found my favourite peace in you. ❤️🌊🌅'],
 ['December', 'Ending the year with blessings and the person I want beside me forever.❤️🛕']
];
const monthImage=(name)=>`/optimized/months/${name}.jpeg`;
const monthThumb=(name)=>`/optimized/thumbs/${name}.jpeg`;
const stars=months.map(([month,quote],i)=>{const angle=(i/12)*Math.PI*2-Math.PI/2;return {id:i,month,quote,image:monthImage(month),thumb:monthThumb(month),x:Math.cos(angle)*330,y:Math.sin(angle)*215}});
const starDust = Array.from({length:100},(_,i)=>({left:(i*73+17)%100,top:(i*47+11)%100,size:1+(i%4===0?2:0),delay:(i%9)*-.42}));
const asteroids = Array.from({length:72},(_,i)=>{const angle=i*2.39996;const spread=0.88+(i%7)*.045;return {x:Math.cos(angle)*292*spread,y:Math.sin(angle)*185*spread,size:2+(i%5),delay:(i%11)*-.3}});
const defaultLetter = `Happy Anniversary, Putti! ❤️😘

I honestly don’t know how one whole year passed so quickly. It feels like yesterday when our journey began, and today we are celebrating 365 days of togetherness🫂

This one year had everything — laughter, tears, anger, silly fights and countless beautiful moments. But what makes me happiest is that we never gave up on each other. Instead of running away from problems, we chose to face them, understand each other and make things right. ❤️

Thank you for coming into my life and making it so special. You have given me so many reasons to smile, so many beautiful memories and a kind of happiness I never want to lose.💞

I know we aren’t perfect, but I promise to keep choosing you, understanding you and growing together through every little ups and downs.

Here’s to more trips, more sunsets, more silly fights, endless hugs and countless memories together.

One year down, a lifetime to go. I love you so much, Putti!❤️🫶🏻🫂`;
const storageKey='our-universe-months-v2';
function readSaved(){try{const saved=localStorage.getItem(storageKey);if(saved)return JSON.parse(saved);const previous=JSON.parse(localStorage.getItem('our-universe-months-v1')||'{}');return {found:previous.found||[]}}catch{return {}}}
export default function Universe({onBack}){
 const song='/universe-song.mp3';
 const [touchingPlanet,setTouchingPlanet]=useState(false);const [stage,setStage]=useState('intro');const [found,setFound]=useState(()=>readSaved().found||[]);const [letter,setLetter]=useState(()=>readSaved().letter||defaultLetter);const [active,setActive]=useState(null);const [list,setList]=useState(false);const [playing,setPlaying]=useState(false);const [zoom,setZoom]=useState(1);const [offset,setOffset]=useState({x:0,y:0});const [holding,setHolding]=useState(false);const [progress,setProgress]=useState(0);const drag=useRef(null),moved=useRef(false),audio=useRef(null),timer=useRef(null);
 useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify({found,letter}))}catch{}},[found,letter]);
 useEffect(()=>()=>clearInterval(timer.current),[]);
 const startHold=()=>{if(timer.current)return;setHolding(true);timer.current=setInterval(()=>setProgress(p=>{if(p>=100){clearInterval(timer.current);timer.current=null;setHolding(false);setStage('galaxy');return 100}return p+4}),50)};
 const endHold=()=>{clearInterval(timer.current);timer.current=null;setHolding(false);setProgress(p=>p>=100?p:0)};
 const open=(id)=>{if(id!=='letter')setFound(old=>old.includes(id)?old:[...old,id]);setActive(id);setList(false)};
 const current=typeof active==='number'?stars[active]:null;
 const toggleMusic=()=>{if(!song)return;if(playing){audio.current.pause();setPlaying(false)}else audio.current.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false))};
 const setPointer=e=>{if(e.target.closest('button, input, textarea, label, audio'))return;drag.current={x:e.clientX,y:e.clientY,ox:offset.x,oy:offset.y};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)};
 const movePointer=e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;if(Math.abs(dx)+Math.abs(dy)>5)moved.current=true;setOffset({x:drag.current.ox+dx,y:drag.current.oy+dy})};
 return <div className="universe"><div className="universe-dust"/><button className="u-back" onClick={onBack}>‹ Back to our gifts</button>{<audio ref={audio} src={song} autoPlay onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}/>}
 {stage==='intro'&&<div className="u-intro"><p>✦ &nbsp; FOR MY PUTTI &nbsp; ✦</p><h1>a surprise<br/>for Putti</h1><button className="intro-orbit" onClick={()=>setStage('connect')} aria-label="Open the surprise"><span>✦</span><i>✧</i><b>✦</b></button><button className="u-text-button" onClick={()=>setStage('connect')}>tap to open</button><small>01 · 01 · 2026</small></div>}
 {stage==='connect'&&<div className="u-intro"><p>✦ &nbsp; FOR MY PUTTI &nbsp; ✦</p><h1>someone rearranged<br/>the stars for you</h1><button className="intro-orbit connect" onClick={()=>setStage('galaxy')} aria-label="Tap the heart to enter the universe"><span className="connect-heart">♥</span></button><p className="u-instruction">tap the heart<br/><small>to enter our universe</small></p><button className="u-skip" onClick={()=>setStage('galaxy')}>Skip introduction →</button></div>}
 {stage==='galaxy'&&<><div className="u-hud"><button onClick={()=>setList(true)}>found {found.length} of 12 ✨</button><div><button onClick={()=>setList(true)} aria-label="List all months">☷</button><button onClick={toggleMusic} disabled={!song} title={song?'Play or pause your uploaded song':'Add a song in Our memories first'} aria-label={playing?'Pause music':'Play music'}>{playing?'❚❚':'♫'}</button><button onClick={()=>setZoom(z=>Math.max(.65,z-.15))} aria-label="Zoom out">−</button><button onClick={()=>setZoom(z=>Math.min(1.6,z+.15))} aria-label="Zoom in">＋</button></div></div><div className="galaxy-viewport" onPointerDown={setPointer} onPointerMove={movePointer} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} onWheel={e=>setZoom(z=>Math.max(.65,Math.min(1.6,z-e.deltaY*.001)))}><div className="galaxy" style={{transform:`translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${zoom})`}}><div className="galaxy-glow"/><div className="solar-stars" aria-hidden="true">{starDust.map((d,i)=><i key={i} style={{left:`${d.left}%`,top:`${d.top}%`,width:d.size,height:d.size,animationDelay:`${d.delay}s`}}/>)}</div><div className="solar-orbit orbit-inner"/><div className="solar-orbit orbit-middle"/><div className="solar-orbit orbit-outer"/><div className="asteroid-belt" aria-hidden="true">{asteroids.map((a,i)=><i key={i} style={{left:`calc(50% + ${a.x}px)`,top:`calc(50% + ${a.y}px)`,width:a.size,height:a.size,animationDelay:`${a.delay}s`}}/>)}</div><div className="galaxy-ring ring-one"/><div className="galaxy-ring ring-two"/><div className="galaxy-ring ring-three"/><div className={'planet-orbits '+(touchingPlanet?'touching-planet':'')}>{stars.map(s=><div key={s.id} className="planet-track" style={{'--orbit-radius':`${[155,235,325][s.id%3]}px`,'--orbit-angle':`${Math.floor(s.id/3)*90+(s.id%3)*18}deg`,'--orbit-duration':`${[32,52,78][s.id%3]+Math.floor(s.id/3)*3}s`}}><button className={`universe-star star-photo month-star planet-${s.id%4} ${found.includes(s.id)?'is-found':''}`} onPointerDown={e=>{e.stopPropagation();moved.current=false;setTouchingPlanet(true)}} onPointerUp={()=>setTimeout(()=>setTouchingPlanet(false),300)} onPointerCancel={()=>setTouchingPlanet(false)} onClick={()=>{open(s.id);setTouchingPlanet(false)}} aria-label={s.month} title={s.month}><img src={s.thumb} alt="" decoding="async"/><small>{s.month}</small></button></div>)}</div><div className="central-sun" aria-hidden="true"/><button className="universe-star star-letter" style={{left:'50%',top:'50%'}} onClick={()=>open('letter')} aria-label="Open the letter"><span>✉</span><small>the letter</small></button></div></div><div className="u-bottom">drag to look around · scroll to zoom · click a month</div></>}
 {list&&<div className="u-overlay" onClick={()=>setList(false)}><div className="u-list" onClick={e=>e.stopPropagation()}><button className="u-close" onClick={()=>setList(false)} aria-label="Close">×</button><p className="u-label">OUR YEAR TOGETHER</p><h2>Our twelve months</h2><p>{found.length} of 12 discovered</p><div className="u-list-items">{stars.map(s=><button key={s.id} onClick={()=>open(s.id)}><span>✦</span>{s.month}<i>{found.includes(s.id)?'✓':'·'}</i></button>)}<button onClick={()=>open('letter')}><span>✉</span>The letter</button></div></div></div>}
 {active!==null&&<div className="u-overlay" onClick={()=>setActive(null)}><div className="u-card" role="dialog" aria-modal="true" aria-label={current?current.month:active==='final'?'Our final memory':'Our letter'} onClick={e=>e.stopPropagation()}><button className="u-close" onClick={()=>setActive(null)} aria-label="Close">×</button>{current?<><p className="u-label">✧ OUR YEAR TOGETHER · {current.id+1} OF 12</p><div className="u-photo month-photo"><img src={current.image} alt={`${current.month} memory`}/></div><h2 className="month-title">{current.month}</h2><p className="month-quote">{current.quote}</p><div className="u-card-nav"><button onClick={()=>open((current.id+11)%12)} aria-label="Previous month">‹</button><span>{current.id+1} / 12</span><button onClick={()=>open((current.id+1)%12)} aria-label="Next month">›</button></div></>:active==='final'?<><p className="u-label">✧ OUR FOREVER</p><div className="u-photo final-photo"><img src={monthImage('final')} alt="Our final memory together"/></div><h2 className="month-title">Our story continues... ♡</h2><button className="u-final-button" onClick={()=>setActive('letter')}>‹ Back to the letter</button></>:<><p className="u-label">✧ A LETTER FOR PUTTI</p><span className="u-date">FOR MY PUTTI</span><h2 className="month-title">My love,</h2><textarea className="universe-letter-text" aria-label="Your letter for Putti" placeholder="Write your letter here..." value={letter} onChange={e=>setLetter(e.target.value)}/><p className="u-edit-hint">Your letter is saved in this browser.</p><button className="u-final-button" onClick={()=>setActive('final')}>One more memory &nbsp; →</button></>}</div></div>}
 </div>
}

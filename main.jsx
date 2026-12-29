import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

const dishes=[
 [6,'Steamed Momo','Starters',320,'Hand-folded chicken dumplings, fragrant with ginger and coriander. Served with roasted tomato and sesame achar.'],
 [0,'Chicken Tikka','Starters',480,'Chicken marinated overnight in spiced yoghurt, charred over coals and finished with fresh lime.'],
 [1,'Aloo Samosa','Starters',240,'Flaky pastry filled with cumin potatoes and green peas, served with a cool mint chutney.'],
 [2,'Dal Bhat Thali','Mains',650,'Steamed rice and slow-cooked lentils with chicken curry, seasonal greens, pickles and crisp papad.'],
 [3,'Butter Chicken','Mains',590,'Tandoor-roasted chicken in a velvety tomato and fenugreek sauce, with warm naan for dipping.'],
 [4,'Gulab Jamun','Dessert',220,'Soft milk dumplings steeped in warm cardamom syrup and scattered with pistachios.']
]
const photo=d=>'/dish'+d[0]+'.webp'
const slides=[dishes[0],dishes[1],dishes[3]]
function Logo(){return <a className="logo" href="#home"><svg viewBox="0 0 60 50" width="54" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
{Array.from({length:15},(_,i)=><path key={i} d="M30 1v7" transform={'rotate('+(i-7)*12+' 30 30)'}/>)}
<path d="M13 32a17 17 0 0134 0M2 38l15-13 6 5 9-11 10 12 5-4 11 11H2M16 38l7-8m6-6 4 4 2-5M11 43h38M20 48h20"/></svg><span>Saanjh<small>KITCHEN</small></span></a>}
function Arrow({angle=0}){return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" style={{transform:'rotate('+angle+'deg)'}}><path d="M3 12h18m-8-8 8 8-8 8"/></svg>}
function App(){
 const [slide,show]=useState(0),[category,filter]=useState('All'),[dish,select]=useState(null),[open,toggle]=useState(false)
 const modal=useRef(null)
 useEffect(()=>{
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.07})
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el))
  return ()=>io.disconnect()
 },[category])
 useEffect(()=>{
  const move=()=>document.documentElement.style.setProperty('--scroll',Math.min(scrollY,innerHeight)+'px')
  move();window.addEventListener('scroll',move,{passive:true})
  return ()=>window.removeEventListener('scroll',move)
 },[])
 useEffect(()=>{if(dish)modal.current.showModal()},[dish])
 return <>
 <main id="home">
 <section className="hero">
 <div className="back"><img key={slide} className={slide?'alternate':''} src={slide?photo(slides[slide]):'/momo.webp'} alt={slides[slide][1]}/></div>
 <header><Logo/><nav className={open?'open':''} onClick={()=>toggle(false)}>
 <a href="#home">Home</a><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#gallery">Gallery</a></nav>
 <a className="visit" href="#visit" onClick={()=>toggle(false)}>Visit us <Arrow angle={-45}/></a>
 <button className="toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>toggle(!open)}>{open?'×':'☰'}</button></header>
 <div className="intro">
 <div className="label">Chitwan, Nepal</div>
 <h1>A taste of<br/><em>Nepal.</em></h1>
 <p>Hand-folded momo, fire-roasted spices and the warmth of a Nepali family kitchen.</p>
 <a className="cta" href="#menu">Explore menu <Arrow angle={90}/></a>
 </div>
 <div className="rail"><a href="#menu" className="scroll"><i/>Scroll to discover</a>
 <div className="controls"><button className="caption" aria-live="polite" onClick={()=>select(slides[slide])}><small>0{slide+1} / 03</small>{slides[slide][1]}</button>
 <button className="circle" aria-label="Previous dish" onClick={()=>show((slide+2)%3)}><Arrow angle={180}/></button>
 <button className="circle" aria-label="Next dish" onClick={()=>show((slide+1)%3)}><Arrow/></button></div></div>
 </section>
 <section id="menu" className="pad">
 <div className="reveal"><div className="label">From our kitchen</div><h2>Our <em>menu</em></h2></div>
 <div className="filters">{['All','Starters','Mains','Dessert'].map(c=><button key={c} aria-pressed={category===c} onClick={()=>filter(c)}>{c}</button>)}</div>
 <div className="grid">{dishes.filter(d=>category==='All'||d[2]===category).map((d,i)=>
 <button className="card reveal" style={{transitionDelay:(i%3)*85+'ms'}} key={category+d[0]} onClick={()=>select(d)}>
 <div><img src={photo(d)} alt=""/></div><strong>{d[1]} <Arrow angle={-45}/></strong><small>NPR {d[3]}</small></button>)}</div>
 </section>
 <section id="story" className="pad split"><div className="frame reveal"><img src="/dish5.webp" alt="Carved wooden arches in our candlelit dining room"/></div>
 <div className="reveal"><div className="label">Our story</div><h2>At <em>dusk</em></h2><p>Saanjh means evening. In Chitwan, it’s the hour when the air cools, the lamps come on and everyone finds their way back to the table.</p><p>Our evenings start in the morning. We grind the spices, fold each momo by hand and let the dal simmer until the first guests arrive.</p><a href="#visit">Plan a visit <Arrow angle={45}/></a></div></section>
 <section id="gallery" className="pad"><div className="label">Gallery</div><h2>At the <em>table</em></h2>
 <div className="strip">{[3,0,4,2].map(i=><button className="reveal" key={i} onClick={()=>select(dishes[i])}><img src={photo(dishes[i])} alt={dishes[i][1]}/></button>)}</div></section>
 <footer id="visit" className="pad"><Logo/><div><b>Visit us</b><p>Sauraha, Chitwan<br/>Nepal</p></div><div><b>Opening hours</b><p>Every day<br/>11 am – 10 pm</p></div><a href="#home">Back to top <Arrow angle={-90}/></a><small>© Saanjh Kitchen · Concept restaurant · Sample menu, location and hours</small></footer>
 </main>
 <dialog ref={modal} onClose={()=>select(null)} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>{dish&&<article><button className="circle" aria-label="Close" onClick={()=>modal.current.close()}>×</button><img src={photo(dish)} alt={dish[1]}/><div><div className="label">{dish[2]} · NPR {dish[3]}</div><h3>{dish[1]}</h3><p>{dish[4]}</p></div></article>}</dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)

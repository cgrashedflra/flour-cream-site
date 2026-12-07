import {useLayoutEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)

const img=n=>`/img/${n}.webp`
const FLAVORS=[
 {name:'Vanilla Bean',note:'Classic and comforting',bg:'#EFE4D0',src:'m-vanilla'},
 {name:'Salted Caramel',note:'Sweet meets savory',bg:'#EBC995',src:'m-caramel'},
 {name:'Dark Cocoa',note:'Bold and refined',bg:'#D2BBAA',src:'m-cocoa'},
 {name:'Sea Mint',note:'Cool and refreshing',bg:'#CFE6E6',src:'m-mint'},
 {name:'Blue Spirulina',note:'Naturally extraordinary',bg:'#9CCBC8',src:'m-spirulina'}]
const SIZES={6:{price:21,label:'Six little moments'},12:{price:42,label:'A dozen, shared'},24:{price:84,label:'For the whole table'}}
const Lines=({lines,cls=''})=>(<h2 className={`lines ${cls}`}>{lines.map((l,i)=><span className="ln" key={i}><span className="in">{l}</span></span>)}</h2>)

export default function App(){
 const root=useRef(null),flRef=useRef(null),bigRef=useRef(null),boxRef=useRef(null),priceRef=useRef(null)
 const priceVal=useRef({v:21})
 const [cart,setCart]=useState(0),[fi,setFi]=useState(0),[size,setSize]=useState(6),[sent,setSent]=useState(false)

 useLayoutEffect(()=>{
  const lenis=new Lenis({lerp:.09}); lenis.stop()
  lenis.on('scroll',ScrollTrigger.update)
  const tick=t=>lenis.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  const q=gsap.utils.selector(root)
  const cur=q('.cursor')[0]
  gsap.set(cur,{xPercent:-50,yPercent:-50})
  const cx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'})
  const onMove=e=>{
   cx(e.clientX);cy(e.clientY)
   const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
   gsap.to(q('.mac-hero'),{x:x*30,y:y*20,rotationY:x*16,rotationX:-y*12,transformPerspective:900,duration:1,ease:'power3.out'})
  }
  const onOver=e=>cur.classList.toggle('big',!!e.target.closest('button,a,input'))
  window.addEventListener('mousemove',onMove); root.current.addEventListener('mouseover',onOver)

  const ctx=gsap.context(()=>{
   // preloader -> hero intro
   const n={v:0}
   gsap.timeline({onComplete:()=>lenis.start()})
    .to(n,{v:100,duration:1.6,ease:'power2.inOut',onUpdate:()=>{q('.pre-n')[0].textContent=String(Math.round(n.v)).padStart(2,'0')}})
    .to('.pre',{yPercent:-100,duration:1.1,ease:'expo.inOut'},'+=.15')
    .from('.hero .in',{yPercent:115,duration:1.2,stagger:.12,ease:'expo.out'},'-=.55')
    .from('.hero .fade',{y:24,opacity:0,stagger:.08,duration:.8,ease:'power3.out'},'-=.9')
    .from('.hero-mac',{scale:.55,rotation:-40,opacity:0,y:90,duration:1.5,ease:'expo.out'},'-=1.3')
   gsap.to('.mac-float',{y:-16,rotation:4,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1})
   gsap.to('.crumbs',{y:-120,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
   gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}})

   // line reveals
   q('.lines').forEach(el=>{ if(el.closest('.hero'))return
    gsap.from(el.querySelectorAll('.in'),{yPercent:115,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%'}}) })
   q('.rise').forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}))

   // exploded macaron (pinned, scrubbed)
   gsap.timeline({scrollTrigger:{trigger:'.explode',start:'top top',end:'+=250%',pin:true,scrub:.6}})
    .fromTo('.ex-whole',{rotation:-30,scale:.8},{rotation:12,scale:1.1,ease:'none',duration:1})
    .to('.ex-whole',{opacity:0,scale:.9,duration:.3},.8)
    .fromTo('.ex-split',{opacity:0,scale:.85,y:50},{opacity:1,scale:1,y:0,duration:.5},.8)
    .from('.notes li',{opacity:0,x:30,stagger:.25,duration:.4},1.3)
    .from('.notes i',{scaleX:0,stagger:.25,duration:.4},1.3)

   // homemade section: hands, flour, tag
   gsap.timeline({scrollTrigger:{trigger:'.craft',start:'top top',end:'+=220%',pin:true,scrub:.6}})
    .fromTo('.wood',{scale:1.25},{scale:1,ease:'none',duration:3},0)
    .from('.craft .sub',{opacity:0,y:20,duration:.6},.2)
    .from('.h-left',{xPercent:-110,duration:1},.3)
    .from('.h-right',{xPercent:110,duration:1},.6)
    .from('.h-bottom',{yPercent:110,duration:1.2},1)
    .fromTo('.dd1',{opacity:0,scale:.4},{opacity:.9,scale:1.25,duration:.8},1)
    .to('.dd1',{opacity:0,duration:.6},1.8)
    .fromTo('.dd2',{opacity:0,scale:.4},{opacity:.9,scale:1.25,duration:.8},1.7)
    .to('.dd2',{opacity:0,duration:.6},2.5)
    .from('.tagimg',{rotation:-22,y:-220,duration:1,ease:'back.out(2)'},1.9)

   // gift box reveal
   gsap.fromTo('.box',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',ease:'none',scrollTrigger:{trigger:'.gift',start:'top 70%',end:'top 20%',scrub:.6}})
   gsap.from('.wheat',{rotation:-18,y:60,scrollTrigger:{trigger:'.gift',start:'top 80%',end:'center 40%',scrub:true}})
   gsap.from('.tag',{rotation:-16,duration:2.2,ease:'elastic.out(1,.3)',scrollTrigger:{trigger:'.gift',start:'top 50%'}})

   // closing: word-by-word quote, drifting flour
   gsap.fromTo('.quote .w',{opacity:.15},{opacity:1,stagger:.2,ease:'none',scrollTrigger:{trigger:'.quote',start:'top 80%',end:'top 30%',scrub:true}})
   gsap.fromTo('.dust3',{y:80},{y:-120,ease:'none',scrollTrigger:{trigger:'.close',start:'top bottom',end:'bottom top',scrub:true}})

   // magnetic buttons
   q('.mag').forEach(b=>{
    const xt=gsap.quickTo(b,'x',{duration:.6,ease:'elastic.out(1,.4)'}),yt=gsap.quickTo(b,'y',{duration:.6,ease:'elastic.out(1,.4)'})
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();xt((e.clientX-r.left-r.width/2)*.3);yt((e.clientY-r.top-r.height/2)*.4)})
    b.addEventListener('mouseleave',()=>{xt(0);yt(0)})
   })
  },root)
  const refresh=()=>ScrollTrigger.refresh()
  window.addEventListener('load',refresh); document.fonts?.ready.then(refresh)
  return ()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy()
   window.removeEventListener('mousemove',onMove);window.removeEventListener('load',refresh)}
 },[])

 const add=n=>{setCart(c=>c+n);gsap.fromTo('.cart-n',{scale:1.9},{scale:1,duration:.6,ease:'back.out(3)'})}
 const pick=i=>{
  if(i===fi)return
  const s=gsap.utils.selector(flRef)
  gsap.to(flRef.current,{backgroundColor:FLAVORS[i].bg,duration:.9,ease:'power2.out'})
  gsap.timeline()
   .to(bigRef.current,{scale:.6,rotation:-35,opacity:0,duration:.28,ease:'power2.in'})
   .add(()=>setFi(i))
   .fromTo(bigRef.current,{scale:.5,rotation:35},{scale:1,rotation:0,opacity:1,duration:.8,ease:'back.out(2.2)'})
   .fromTo(s('.fl-text'),{y:16,opacity:0},{y:0,opacity:1,duration:.5},'<.1')
 }
 const pickSize=s=>{
  setSize(s)
  gsap.to(priceVal.current,{v:SIZES[s].price,duration:.7,ease:'power3.out',onUpdate:()=>{priceRef.current.textContent=Math.round(priceVal.current.v)}})
  gsap.fromTo(boxRef.current,{scale:.95,rotation:-1.5},{scale:1,rotation:0,duration:1,ease:'elastic.out(1,.45)'})
 }

 return (<div ref={root}>
  <div className="cursor"/><div className="progress"/>
  <div className="pre"><div className="pre-logo">Flour Cream</div><div className="pre-n">00</div></div>
  <nav className="nav"><a className="logo" href="#top">Flour Cream</a>
   <div className="links"><a href="#craft">Our craft</a><a href="#flavors">Flavors</a><a href="#gift">Gift boxes</a></div>
   <span>Box <b className="cart-n">{cart}</b></span></nav>

  <section className="hero" id="top">
   <img className="crumbs" src={img('m-crumbs')} alt=""/>
   <div className="hero-copy">
    <p className="eyebrow fade">Flour Cream · Macarons</p>
    <Lines cls="h1" lines={['Little things,',<>layered with <em>love.</em></>]}/>
    <p className="sub fade">Piped, rested and baked by careful hands, a few at a time.</p>
    <div className="price fade">$3.50</div>
    <button className="btn mag fade" onClick={()=>add(1)}>Add to box →</button>
    <div className="perks fade"><span>Small batches</span><span>Made by hand</span><span>Baked fresh</span></div>
   </div>
   <div className="hero-visual"><div className="hero-mac"><div className="mac-float"><img className="mac-hero" src={img('m-vanilla')} alt="Vanilla bean macaron"/></div></div></div>
  </section>

  <div className="marquee"><div className="track">{Array.from({length:8}).map((_,i)=><span key={i}>Made with love ✦ Small batches ✦ Careful hands ✦</span>)}</div></div>

  <section className="explode">
   <div className="ex-copy"><p className="eyebrow">A closer look</p><Lines lines={['Thoughtful','in every layer.']}/><p className="rise">Each macaron is a balance of texture, flavor and care.</p></div>
   <div className="ex-visual"><img className="ex-whole" src={img('m-vanilla')} alt=""/><img className="ex-split" src={img('m-exploded')} alt="Macaron layers"/></div>
   <ul className="notes">
    <li><i/><div><b>Almond shell</b><span>Light, airy and delicately crisp</span></div></li>
    <li><i/><div><b>Silky ganache</b><span>Rich, smooth and balanced</span></div></li>
    <li><i/><div><b>Crisp edge</b><span>Our signature "feet" for the perfect bite</span></div></li>
   </ul>
  </section>

  <section className="craft" id="craft"><div className="wood"/>
   <div className="craft-in">
    <p className="eyebrow" style={{color:'var(--mist)'}}>Made at home, by hand</p>
    <Lines lines={['Shaped by hand.','Never by machine.']}/>
    <p className="sub">Every batch starts the way it would in a home kitchen: flour on the table, patient hands, and no hurry.</p>
    <img className="hand h-left" src={img('h-left')} alt=""/><img className="hand h-right" src={img('h-right')} alt=""/><img className="hand h-bottom" src={img('h-bottom')} alt=""/>
    <img className="dust dd1" src={img('d1')} alt=""/><img className="dust dd2" src={img('d5')} alt=""/>
    <img className="tagimg" src={img('p-tag')} alt="Made with love"/>
   </div>
  </section>

  <section className="flavors" id="flavors" ref={flRef} style={{backgroundColor:FLAVORS[0].bg}}>
   <p className="eyebrow">Our flavors</p><Lines lines={['A flavor','for every mood.']}/>
   <div className="fl-stage"><div className="fl-ring"/><img ref={bigRef} className="fl-big" src={img(FLAVORS[fi].src)} alt={FLAVORS[fi].name}/></div>
   <div className="fl-text"><h3>{FLAVORS[fi].name}</h3><p>{FLAVORS[fi].note}</p></div>
   <div className="fl-row">{FLAVORS.map((f,i)=><button key={f.name} className={`chip${i===fi?' on':''}`} onClick={()=>pick(i)}><img src={img(f.src)} alt=""/><span>{f.name}</span></button>)}</div>
  </section>

  <section className="gift" id="gift">
   <div><p className="eyebrow">The perfect gift</p><Lines lines={['More than a treat.','A kinder gesture.']}/><p className="rise gp">Packed by hand, tied with twine and a note that says what we mean.</p></div>
   <div className="gift-visual"><img ref={boxRef} className="box" src={img('m-box')} alt="Gift box"/><img className="tag" src={img('p-tag')} alt=""/><img className="wheat" src={img('w-tied')} alt=""/></div>
   <div className="gift-ui rise"><p className="eyebrow">Choose your size</p>
    <div className="sizes">{Object.keys(SIZES).map(s=><button key={s} className={`sz${+s===size?' on':''}`} onClick={()=>pickSize(+s)}>{s}</button>)}</div>
    <p className="count">{SIZES[size].label}</p>
    <button className="btn mag" onClick={()=>add(size)}>Add gift box · $<span ref={priceRef}>21</span></button></div>
  </section>

  <section className="close">
   <img className="dust3" src={img('d3')} alt=""/>
   <p className="quote">{'Made with love, by careful hands, for the moments that matter.'.split(' ').map((w,i)=><span className="w" key={i}>{w} </span>)}</p>
   {sent?<p className="rise">Thank you. A little something sweet is on its way.</p>
    :<div className="news"><input type="email" placeholder="Your email address"/><button className="btn mag" onClick={()=>setSent(true)}>Subscribe</button></div>}
   <div className="foot"><span>Flour Cream</span><span>Made for the moments that matter.</span><span>© 2026 Flour Cream</span></div>
  </section>
 </div>)
}

import type {ReactNode,CSSProperties} from 'react'
import Head from 'next/head'
import {qa,policies} from './content'

export const titles:Record<string,string>={index:'Blessings for every special day, invested for children',family:'The family hero',letter:'The envelope hero',explore:'Three hero directions','how-it-works':'How it works',parents:'For parents',givers:'For givers',investments:'Investments',abroad:'Families abroad',security:'Security',story:'Our story',partners:'Partners',faq:'FAQs',waitlist:'Early access',privacy:'Privacy notice',terms:'Terms of use',disclaimer:'Disclaimer'}
const kinds=['Fixed deposit','Mutual fund','Digital gold']
const splits=[50,30,20]
const places=['Nani','Chachu','Maasi','Papa']
const values=[2101,5001,1101,1501]
const wishes=['For your first big adventure!','Save me a seat on your rocket.','May your year be full of light.','Go find what makes you happy.']
const risk='Mutual Fund investments are subject to market risks, read all scheme related documents carefully.'
const Rs=(n:number)=>'₹'+n.toLocaleString('en-IN')
const Arrow=()=> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 12h17M13 4l8 8-8 8"/></svg>
const Mark=()=> <svg viewBox="0 0 44 38" width="38" fill="currentColor" aria-hidden="true"><path d="M1 9h9l7 17-4 10h-2zm14 0h9l7 17-4 10h-2zm14 0h11L33 22z"/><path d="M22 7C16-5 5 2 22 7m2 0C29-5 41 2 24 7" fill="none" stroke="currentColor" strokeWidth="2.3"/></svg>
const Logo=()=> <a className="brand" href="index.html" aria-label="Wealthzz home"><Mark/>wealthzz</a>
function Action({text='Join the waitlist',href='waitlist.html',quiet=false}:{text?:string,href?:string,quiet?:boolean}){return <a className={quiet?'more':'btn'} href={href}><span>{text}</span><Arrow/></a>}
function Links({ids}:{ids:string}){return <>{ids.split(' ').map(id=><a key={id} href={id+'.html'}>{titles[id]}</a>)}</>}
function Header(){return <header><Logo/><nav id="nav"><Links ids="how-it-works"/><div className="popover"><button aria-expanded="false" aria-controls="paths">For families <span>⌄</span></button><div id="paths"><Links ids="parents givers abroad"/></div></div><Links ids="investments security faq"/><div className="extra"><Links ids="story partners"/></div></nav><Action/><button id="menu" aria-controls="nav" aria-label="Toggle menu" aria-expanded="false"><i/><i/></button></header>}
function Footer({id}:{id:string}){return <footer><div className="foot"><div><Logo/><p>Blessings for every special day, invested in a child’s name.</p></div><div><b>Explore</b><Links ids="how-it-works parents givers investments abroad"/></div><div><b>Wealthzz</b><Links ids="story security partners faq waitlist"/></div><div><b>Legal preview</b><Links ids="terms privacy disclaimer"/></div></div>{!['index','letter','family','investments','disclaimer'].includes(id)&&<small className="risk">{risk}</small>}<div className="base"><small>© 2026 Wealthzz · Design preview · No real money</small><button id="motion" aria-pressed="true">Motion on</button><a href="#top">Top ↑</a></div></footer>}
const Pic=({index=0}:{index?:number})=><i className={'pic p'+index}/>
function MoneyBar(){return <div className="bar">{kinds.map((k,i)=><i key={k} style={{width:splits[i]+'%'}}/>)}</div>}

/* Occasions the hero cycles through. Amounts follow the Indian custom of ending in 1. */
type Occasion={name:string,who:string,amt:number,wish:string,pic:number,c:string}
const occasions:Occasion[]=[
 {name:'Naming ceremony',who:'Nani',amt:2101,wish:'Welcome to the world, little one.',pic:1,c:'#f2a93b'},
 {name:'First birthday',who:'Chachu',amt:1101,wish:'Save me a seat on your rocket.',pic:2,c:'#e0583a'},
 {name:'Eid',who:'Rehana aunty',amt:501,wish:'Eid Mubarak, jaan.',pic:0,c:'#0f7a55'},
 {name:'Diwali',who:'Maasi',amt:1101,wish:'May your year be full of light.',pic:3,c:'#d9861c'},
 {name:'Christmas',who:'Uncle Joseph',amt:1000,wish:'Merry Christmas, superstar.',pic:0,c:'#c2362f'},
 {name:'First day of school',who:'Dadu',amt:2001,wish:'Never stop asking questions.',pic:0,c:'#5a55c4'}
]
const sums=occasions.reduce<number[]>((a,o,i)=>[...a,(a[i-1]||0)+o.amt],[])
const W=260,top=8,bot=64,step=W/occasions.length
const chart=sums.map((s,i)=>`H${Math.round(i*step+8)}V${Math.round(bot-(bot-top)*s/sums[sums.length-1])}`).join('')
const chartLine=`M0 ${bot}${chart}H${W}`
function Avatar({o}:{o:Occasion}){return o.pic?<i className={'pic p'+o.pic}/>:<i className="mono" style={{'--c':o.c} as CSSProperties}>{o.who[0]}</i>}
function GiftNote({o=occasions[0]}:{o?:Occasion}){return <div className="note"><span className="who"><Avatar o={o}/></span><span><b>{o.who}<em> · {o.name}</em></b><small>“{o.wish}”</small></span><strong>+{Rs(o.amt)}</strong></div>}
function Phone(){const last=sums[sums.length-1];return <div className="mobile"><div className="os">9:41 <i/><span>▴▴　▰</span></div><div className="phoneHead"><Pic/><div><small>Blessings portfolio</small><b>Mira Sharma</b></div><span>⌄</span></div>
<div className="balance"><small>Total blessings</small><strong className="money">{Rs(last)}</strong><span className="gain">{occasions.length} blessings · {occasions.length} occasions</span>
<svg viewBox="0 0 260 72" fill="none" aria-hidden="true"><defs><linearGradient id="shade" x2="0" y2="1"><stop stopColor="#ffdc76" stopOpacity=".6"/><stop offset="1" stopColor="#ffdc76" stopOpacity="0"/></linearGradient><clipPath id="grow"><rect id="growRect" x="0" y="0" width="260" height="72"/></clipPath></defs><g clipPath="url(#grow)"><path d={chartLine+'V72H0Z'} fill="url(#shade)"/><path d={chartLine} stroke="#ffd760" strokeWidth="3" strokeLinejoin="round"/></g></svg></div>
<div className="fine"><b>Investment mix</b><small>Family mix</small></div><MoneyBar/>
{kinds.map((s,i)=><div className="phoneLine" key={s}><i/>{s} <small>{splits[i]}%</small><b>{Rs(Math.round(last*splits[i]/100))}</b></div>)}
<div className="lock"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="8" width="12" height="10" rx="2"/><path d="M6 8V6a4 4 0 1 1 8 0v2"/></svg> Locked until 18</div></div>}
function Letter({ending=false}:{ending?:boolean}){return <div className="letterArt"><div className="flap"/><div className="paper"><Pic/><b>{ending?'Dear future Mira,':'Mira turns 6!'}</b><span>{ending?'Never stop asking questions.':'Join us on Saturday at 4 pm'}</span><small>{ending?'Love, Maasi':'A birthday invitation'}</small></div><div className="fold"/><div className="seal"><Mark/></div></div>}
function Demo(){const o=occasions[occasions.length-1];return <div className="scene" data-occasions={JSON.stringify(occasions)} data-sums={JSON.stringify(sums)}>
<div className="orbit"><i/><i/><i/></div>
<div className="rigWrap"><div className="rig"><Phone/><div className="lyr lg"><div className="giftIcon" aria-hidden="true"/></div><div className="lyr ln"><GiftNote o={o}/></div><div className="lyr ls"><div className="slip" style={{'--c':o.c} as CSSProperties}><span>{o.name}</span><strong>{Rs(o.amt)}</strong><small>50% FD　30% fund　20% gold</small></div></div></div></div>
<div className="occBar" role="group" aria-label="Occasions in the demo"><button className="occPlay" aria-label="Pause the demo" aria-pressed="true"><i/><i/></button><div className="occSegs">{occasions.map((x,i)=><button key={x.name} className="occSeg" data-occ={i} aria-label={'Show '+x.name}><i/></button>)}</div><span className="occName" aria-live="polite">{o.name}</span></div>
</div>}
function Hero({id}:{id:string}){
 const family=id==='family',letter=id==='letter'
 return <section className={'hero '+id}><div className="pitch">
 <div className="status"><span/> For every special day in a child’s life</div>
 <h1>{family?<>A whole family.<br/>One big <em>future.</em></>:letter?<>More than<br/>money in an<br/><em>envelope.</em></>:<>Every blessing.<br/><em>Invested</em> in<br/> their future.</>}</h1>
 <p>Birthdays, Eid, Diwali, Christmas, the first day of school. Whatever your family celebrates, the money relatives give goes into fixed deposits, mutual funds and digital gold in your child’s name.</p>
 <div className="actions"><Action/><Action quiet text="See how it works" href="#year"/></div>
 <div className="flags"><span>One WhatsApp link</span><span>Guests need no app</span><span>Locked until 18</span></div>
 </div>{family?<figure className="familyShot"><img src="family.webp" fetchPriority="high" alt="Mira opening a blessing envelope with her grandmother"/><GiftNote/></figure>:letter?<div className="envelope"><Letter/><button className="more" id="unfold">Open the invitation <Arrow/></button></div>:<Demo/>}
 </section>
}
function Memory(){return <section className="memory block" id="journey"><figure className="memoryPic"><img src="family.webp" loading="lazy" alt="A grandmother and her granddaughter opening an envelope"/></figure><div className="copy"><small>THEN &amp; NOW</small><h2>Remember the envelopes?</h2><p>Shagun at the naming ceremony. Eidi after prayers. A card from your uncle at Christmas. The sweets were gone by evening, and the money quietly disappeared into the household.</p><p>Wealthzz keeps every blessing invested in the child’s name, with the note that came with it.</p><Action text="Why we’re building this" quiet href="story.html"/></div></section>}

/* One year of a child's life, across faiths and milestones. */
const year=[
 {m:'January',name:'Pongal',who:'Paati',amt:1001,wish:'May your year overflow with sweetness.',c:'#f2a93b',ink:'#3b2604'},
 {m:'March',name:'Eid',who:'Rehana aunty',amt:501,wish:'Eid Mubarak, jaan. Here’s your Eidi.',c:'#0f7a55',ink:'#fff'},
 {m:'April',name:'Baisakhi',who:'Harpreet uncle',amt:1100,wish:'Chardi kala, puttar. Always rise.',c:'#e9c13b',ink:'#2d2202'},
 {m:'May',name:'Her birthday',who:'Nani',amt:2101,wish:'For your first big adventure!',c:'#e0583a',ink:'#fff'},
 {m:'June',name:'First day of school',who:'Dadu',amt:1001,wish:'Never stop asking questions.',c:'#5a55c4',ink:'#fff'},
 {m:'August',name:'Raksha Bandhan',who:'Kabir bhaiya',amt:251,wish:'From your favourite cousin. Obviously.',c:'#d64f8c',ink:'#fff'},
 {m:'August',name:'Navroz',who:'Firoza aunty',amt:501,wish:'Navroz Mubarak! A sweet new year.',c:'#3a8fb7',ink:'#fff'},
 {m:'October',name:'Diwali',who:'Maasi',amt:1101,wish:'May your year be full of light.',c:'#7a2e8e',ink:'#fff'},
 {m:'December',name:'Christmas',who:'Uncle Joseph',amt:1000,wish:'Merry Christmas, superstar.',c:'#c2362f',ink:'#fff'}
]
const yearTotal=year.reduce((a,b)=>a+b.amt,0)
function Year(){return <section className="year" id="year"><div className="yearPin">
 <div className="yearBack" aria-hidden="true">{year.map((y,i)=><span key={i}>{y.m}</span>)}</div>
 <div className="yearHead"><small>A YEAR OF BLESSINGS</small><h2>Every festival counts.</h2><p>Families celebrate differently. Friends and neighbours join in too. Here is one year of Mira’s life, one envelope at a time.</p>
 <div className="yearTotal"><span>Invested in Mira’s name</span><output data-total={yearTotal}>{Rs(yearTotal)}</output><div className="yearProgress"><i/></div><small><b className="yearCount">{year.length}</b> of {year.length} blessings</small></div></div>
 <div className="yearTrack">{year.map((y,i)=><article key={i} className="env" data-amt={y.amt} style={{'--c':y.c,'--ink':y.ink} as CSSProperties}>
  <div className="envBody"><div className="envPaper"><small>{y.name}</small><strong>{Rs(y.amt)}</strong><p>“{y.wish}”</p><cite>{y.who}</cite></div><div className="envFront"><b>{y.name}</b><span>For Mira</span></div></div>
  <span className="envMonth">{y.m}</span>
 </article>)}
 <article className="env envEnd"><h3>One year.<br/>{year.length} blessings.<br/>{Rs(yearTotal)} invested.</h3><p>And she’s only six.</p></article></div>
</div></section>}

const steps=['Set up your child','Pick the occasion','Share on WhatsApp','Watch blessings arrive']
const stepText=['A parent gives consent, completes verification and sets up the child’s accounts once.','Birthday, Eid, Diwali, Christmas, results day or no occasion at all. Choose a card and a default investment mix.','Send one personal link in the family chat. Relatives, neighbours and friends open it on their phone, without an app or an account.','See every amount and every message in one place. Payment confirmation and investment status stay separate.']
const invites=[
 {k:'Birthday',label:'IT’S A BIRTHDAY!',title:'Mira turns 6',when:'Saturday · 4 pm'},
 {k:'Eid',label:'EID MUBARAK',title:'Eidi for Mira',when:'Eid al-Fitr'},
 {k:'Diwali',label:'SHUBH DEEPAVALI',title:'Mira’s Diwali',when:'Blessings for a bright year'},
 {k:'Christmas',label:'MERRY CHRISTMAS',title:'Presents for Mira',when:'25 December'},
 {k:'School',label:'A BIG DAY',title:'Mira starts school',when:'First day · Class 1'}
]
function Invitation(){return <section className="invite block"><div className="copy"><small>01 / THE INVITATION</small><h2>One link.<br/>Everyone’s invited.</h2><div className="steps">{steps.map((s,i)=><button key={s} data-step={i} aria-expanded={i===1}><b>0{i+1}</b><span>{s}<small hidden={i!==1}>{stepText[i]}</small></span><Arrow/></button>)}</div></div>
 <div className="inviteStage" data-invites={JSON.stringify(invites)}><div className="demoCard" data-style="0"><Pic/><small className="cardLabel">{invites[0].label}</small><strong>{invites[0].title}</strong><b>{invites[0].when}</b><div className="miniBar"><MoneyBar/>50% FD · 30% fund · 20% gold</div></div><div className="styles" role="group" aria-label="Occasion">{invites.map((s,i)=><button key={s.k} aria-pressed={i===0} data-style={i}>{s.k}</button>)}</div></div></section>}
/* Everyone around Mira. Angles place three people above and three below, so lines never cross a label. */
const R=35,pt=(a:number,r:number)=>[50+r*Math.cos(a*Math.PI/180),50+r*Math.sin(a*Math.PI/180)].map(v=>Math.round(v*10)/10)
const people=[
 {who:'Nani',face:'f-nani',a:-135},
 {who:'Chachu',face:'f-chachu',a:-45},
 {who:'Mama',face:'f-mama',a:45},
 {who:'Dadu',face:'f-dadu',a:135}
].map(p=>{const [x,y]=pt(p.a,R);return {...p,x,y,up:p.a<0}})
function Circle(){return <section className="circle block" id="family"><div className="orbitStage" aria-hidden="true">
<svg className="spokes" viewBox="0 0 100 100">{people.map(p=>{const [x1,y1]=pt(p.a,15),[x2,y2]=pt(p.a,R-9);return <line key={p.who} x1={x1} y1={y1} x2={x2} y2={y2}/>})}</svg>
<div className="mira"><i className="face f-mira"/></div>
{people.map(p=><div key={p.who} className={'node '+(p.up?'up':'down')} style={{left:p.x+'%',top:p.y+'%'}}><i className={'face '+p.face}/><span className="label">{p.who}</span></div>)}
</div>
<div className="copy"><small>02 / THE FAMILY</small><h2>Everyone who<br/>loves her.</h2><p>Grandparents, uncles and aunts send their blessing from one link. Every message stays with the money, in her name.</p><Action text="Explore the giver experience" href="givers.html" quiet/></div></section>}
function Allocation(){return <section className="invest pad" id="mix"><div className="overline"><small>03 / THE INVESTMENTS</small><span>Illustrative allocation</span></div>
<div className="investHead"><div><h2>One blessing.<br/>Three ways to invest.</h2><p>Drag to spin. Adjust the sliders to split a gift.</p></div><div className="amount"><label>Try a blessing <output id="total">₹10,000</output><input id="amount" aria-label="Blessing amount" min="500" max="50000" step="500" type="range" defaultValue="10000"/></label><button className="reset">↺ Reset family mix</button></div></div>
<div className="objects">{kinds.map((name,i)=><article key={name}><div className={'obj obj'+i}><button aria-label={['Fixed deposit FD ✳ – rotate certificate','Rotate mutual fund chart','18 – rotate digital gold coin'][i]} className="spinner">{i===0?<span className="certificate"><Mark/><span>FIXED DEPOSIT</span><b>FD</b><i>✳</i></span>:i===1?<span className="fund">{[1,2,3,4,5].map(n=><i key={n}/>)}</span>:<span className="coin">18</span>}</button></div>
<h3>{name}</h3><p>{['Set aside a sum for a fixed term at an agreed rate.','Own units in a fund. Market values can rise or fall.','Hold a share of gold. Its price moves with the market.'][i]}</p><div className="figure"><strong>{Rs(splits[i]*100)}</strong><output>{splits[i]}%</output></div><input type="range" aria-label={name+' percentage'} data-part={i} min="0" max="100" defaultValue={splits[i]}/></article>)}</div>
<MoneyBar/><small className="risk">{risk} The figures show contributions only. No returns are assumed.</small></section>}
function Timeline(){return <section className="timeline block"><div className="ageStage"><div className="bigAge" aria-hidden="true">6</div><div className="portrait" role="img" aria-label="Mira at ages six, twelve and eighteen">{[0,1,2].map(n=><div key={n}/>)}</div></div><div className="copy">
<small>04 / THE HANDOVER</small><h2>Six today.<br/>Eighteen tomorrow.</h2>
<p>Imagine ₹10,000 in blessings each year, from age 6 through 17. Keep scrolling, or slide through the years.</p>
<div className="age"><b>Age 6</b><output>₹10,000</output></div><input aria-label="Mira’s age" id="years" type="range" min="6" max="18" defaultValue="6"/><div className="ticks"><span>6</span><span>12</span><span>18</span></div><p id="memoryText">Her first year of blessings is in.</p>
<small>Example only. Excludes gains, losses, fees and taxes.</small></div></section>}

const roles=['parent','guest','child']
const viewCopy=['Follow each child’s blessings, allocations and order status. Keep an invitation ready for the next celebration.','Open a link from the family, choose an investment or the parent’s mix, and add a message. Guests get a receipt after confirmation.','A read-only view for balances and blessings is planned before 18. After identity checks at adulthood, control passes to the child.']
function PhoneView({role,start}:{role:number,start:number}){
 return <div className="screen" hidden={role!==start} data-screen={role}><div className="os">9:41 <i/><span>▴▴　▰</span></div>
 <div className="screenTitle"><Pic/><div><small>Mira Sharma · Diwali 2026</small><b>{['Family account','Send a blessing','My blessings'][role]}</b></div></div>
 {role===1?<><div className="giftChoice"><small>Choose an amount for Mira</small><strong>₹1,101</strong><div>{[501,1101,2101].map(a=><button key={a} data-choose={a} aria-pressed={a===1101}>{Rs(a)}</button>)}</div></div>
 <label>Investment<select id="option"><option>Family mix</option>{kinds.map(k=><option key={k}>{k}</option>)}</select></label><div id="exampleSplit">50% FD · 30% fund · 20% gold</div><div className="demoWish">“May your year be full of light.”<small>— Maasi</small></div><small>Preview only · No payment</small></>:
 <><div className="accountBox"><small>{role===0?'Blessings received':'My blessings'}</small><strong>{Rs(values.reduce((a,b)=>a+b,0))}</strong><span>4 blessings · Locked until 18</span></div>{role===0?<><MoneyBar/><small>50% FD · 30% fund · 20% gold</small></>:null}
 <b className="miniTitle">{role===0?'Recent blessings':'Messages for me'}</b>{places.map((n,i)=><button className="activity" key={n} aria-expanded={role===2||!i}><Pic index={i+1}/><span>{n}<small hidden={role===0&&i!==0}>{wishes[i]}</small></span><b>{Rs(values[i])}</b></button>)}</>}
 </div>
}
function Views({start=0}){return <section className="views block" id="views"><div className="copy"><small>PRODUCT PREVIEW</small><h2>One celebration.<br/>Three views.</h2><div className="tabs">{['Parent','Giver','Child'].map((s,i)=><button data-view={i} key={s} aria-pressed={i===start}>{s}</button>)}</div>{viewCopy.map((t,i)=><p key={i} hidden={i!==start} className="viewText">{t}</p>)}<small>Tap a blessing to read its message, or try another amount in the giver view.</small></div><div className="frame" tabIndex={0}>{roles.map((n,i)=><PhoneView key={n} role={i} start={start}/>)}</div></section>}

/* Follow one contribution from payment to the lock. A scroll-driven story on wide screens. */
const stages=[
 ['Nani pays by UPI','She opens the Diwali link, picks ₹2,101 and pays from her own UPI app. She gets a receipt with its own reference.'],
 ['It lands in Mira’s name','The money is credited to an account in the child’s name, with the parent as guardian. It is not a Wealthzz wallet.'],
 ['It’s split and invested','The family mix places 50% in a fixed deposit, 30% in a mutual fund and 20% in digital gold. Each order has its own record.'],
 ['It stays locked until 18','Ordinary withdrawals stay closed until Mira turns 18. After identity checks, she takes control.']
]
function Follow(){return <section className="follow" id="follow"><div className="followPin">
 <div className="copy"><small>OWNERSHIP &amp; SAFETY</small><h2>Follow one ₹2,101.</h2><ol className="followSteps">{stages.map(([t,p],i)=><li key={t} data-stage={i}><b>{t}</b><p>{p}</p></li>)}</ol><Action href="security.html" quiet text="Read the safeguards"/></div>
 <div className="followStage" aria-label="Illustration of one blessing moving from payment to lock" role="img">
  <div className="art receipt"><div className="rcTop"><i className="tick"/><span>Payment successful</span></div><strong>₹2,101</strong><dl><dt>From</dt><dd>Nani</dd><dt>For</dt><dd>Mira’s Diwali</dd><dt>Paid via</dt><dd>UPI</dd><dt>Receipt</dt><dd>WZ-1024-0081</dd></dl><small>A gift receipt confirms payment, not an investment order.</small></div>
  <div className="art passbook"><div className="pbHead"><b>Savings account</b><span>Mira Sharma (minor)</span><span>Guardian: Priya Sharma</span></div><table><thead><tr><th>Date</th><th>Particulars</th><th>Credit</th></tr></thead><tbody><tr><td>12 Aug</td><td>Navroz · Firoza aunty</td><td>501.00</td></tr><tr><td>03 Oct</td><td>Birthday · Chachu</td><td>1,101.00</td></tr><tr className="hl"><td>24 Oct</td><td>Diwali · Nani</td><td>2,101.00</td></tr></tbody></table><span className="stamp">In Mira’s<br/>name</span></div>
  <div className="art split"><div className="slab s0"><small>Fixed deposit · 50%</small><strong>₹1,050.50</strong><span>Term deposit order</span></div><div className="slab s1"><small>Mutual fund · 30%</small><strong>₹630.30</strong><span>Units allotted on NAV</span></div><div className="slab s2"><small>Digital gold · 20%</small><strong>₹420.20</strong><span>Grams credited</span></div></div>
  <div className="art vault"><svg viewBox="0 0 200 230" aria-hidden="true"><path className="shackle" d="M52 110V72a48 48 0 0 1 96 0v38" fill="none" strokeWidth="20" strokeLinecap="round"/><rect x="22" y="100" width="156" height="122" rx="26" className="body"/><circle cx="100" cy="161" r="38" className="dial"/></svg><b className="dialNum">18</b><span>Opens on Mira’s 18th birthday</span><small>A separate review for genuine hardship is planned.</small></div>
 </div>
</div>
<div className="never"><h3>Things we’ve crossed off for good.</h3><ul>{['Holding your child’s money','Ads or tracking in the child’s view','Storing full Aadhaar numbers','Keeping your data outside India'].map(t=><li key={t}><span>{t}</span><svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C 80 4, 160 16, 240 9 S 360 6, 398 11"/></svg></li>)}</ul><small>Planned safeguards, subject to provider and regulatory approval.</small></div>
</section>}
function FAQs({all=false}){return <section className="questions block" id="questions"><div className="copy"><small>THE DETAILS</small><h2>{all?'Ask away.':'Good to know.'}</h2>{all?<><input type="search" id="search" placeholder="Try “withdraw” or “Eid”" aria-label="Search questions"/><div className="filters">{['All','Starting out','Giving','Ownership','Investments'].map((s,i)=><button key={s} aria-pressed={!i}>{s}</button>)}</div></>:<Action text="Browse all FAQs" href="faq.html" quiet/>}</div><div>{(all?qa:qa.slice(0,4)).map(([cat,q,a])=><details key={q} data-group={cat}><summary>{q}<i/></summary><p>{a}</p></details>)}<p className="empty" hidden>No matches. Try another topic.</p></div></section>}
function Closing(){return <section className="close block"><div className="copy"><small>PAYMENTS &amp; INVESTING LAUNCHING SOON</small><h2>Something to open at eighteen.</h2><Action/></div><Letter ending/></section>}
const lead:Record<string,string[]>={
'how-it-works':['From the first link to eighteen.','Follow one celebration through the eyes of a parent, a guest and a child.'],
parents:['Give every celebration a purpose.','Set up each child once. Create an invitation for any occasion and see every blessing in their name.'],
givers:['Your blessing goes with it.','Join a family celebration from a WhatsApp link. No Wealthzz account needed.'],
investments:['A mix that fits your family.','Set a default allocation for guests or let them choose one investment. Drag the investments to rotate them. Move the sliders to adjust the family mix.'],
security:['Every blessing leaves a record.','These are our planned safeguards. This preview never processes payments or verifies identity.'],
story:['Where did all the envelopes go?','Birthdays, Eid, Diwali, Christmas. You probably remember who blessed you. It’s harder to remember where the money went.'],
abroad:['Far away. Still family.','International gifting is coming soon. Explore a sample conversion before we open.'],
partners:['Build for the next generation.','We’re looking for banking, investment and payments partners to make a family blessing easier to track.'],
waitlist:['Make the next celebration count.','Join the list for updates on gifting and investing for children in India.']
}
function LeadArt(){return <div className="leadArt" aria-hidden="true"><i className="la env1" data-depth=".9"/><i className="la coin1" data-depth="1.6">18</i><i className="la note1" data-depth="1.2"><b>+₹1,101</b><small>Maasi · Diwali</small></i><i className="la env2" data-depth=".6"/><i className="la coin2" data-depth="2.1">₹</i></div>}
function Lead({id}:{id:string}){const [h,p]=lead[id];return <section className={'lead '+id}><LeadArt/><small>{titles[id]}</small><h1>{h}</h1><p>{p}</p></section>}
function Globe(){return <section className="block abroadBlock"><div className="world"><div className="earth"><svg viewBox="0 0 400 400" aria-hidden="true">{[55,110,165,197].map(x=><ellipse key={x} cx="200" cy="200" rx={x} ry="198"/>)}{[35,90,140,175].map(y=><ellipse key={y} cx="200" cy="200" rx="198" ry={y}/>)}<path d="M70 160 Q180 -40 295 230"/></svg><b>IN</b><span>US</span></div></div><div className="copy"><small>ILLUSTRATIVE QUOTE</small><h2>See it in rupees.</h2><div className="tabs">{['US','UK','UAE'].map((s,i)=><button key={s} data-country={i} aria-pressed={i===0}>{s}</button>)}</div><label>Gift amount<input aria-label="Gift amount" type="range" min="10" max="500" step="5" defaultValue="50" id="fx"/></label><output id="quote">USD 50 → ₹4,200</output><p id="rate">Demo rate of ₹84 per USD.</p><small>Fixed sample rates only. Live exchange rates, fees and supported countries are unconfirmed.</small></div></section>}
function Signup({partner=false}){return <section className="forms"><Lead id={partner?'partners':'waitlist'}/><div><form>
<h2>{partner?'Introduce your team':'Early access'}</h2><p>Preview only. Use sample details. Nothing is sent or stored.</p>
<label>Name<input autoComplete="off" required pattern=".*\S.*" maxLength={100}/></label>
{partner?<><label>Work email<input type="email" required/></label><label>Organisation<input required/></label><label>Area of interest<select>{['Banking','Fund platform','Digital gold','Payments','Other'].map(k=><option key={k}>{k}</option>)}</select></label><label>Message<textarea required maxLength={1200}/></label></>:<>
<div className="tabs channel"><button type="button" aria-pressed="true">Email</button><button type="button" aria-pressed="false">WhatsApp</button></div><label><span id="channel">Email address</span><input id="address" type="email" required maxLength={130}/></label><div className="pair"><label>City<input required pattern=".*\S.*"/></label><label>Number of children<input required type="number" min="0" step="1"/></label></div></>}
<label className="check"><input type="checkbox" required/><span>I agree to receive {partner?'a reply':'launch updates'} and have read the <a href="privacy.html" target="_blank" rel="noopener">privacy notice</a>.</span></label>
<button className="btn"><span>Preview {partner?'enquiry':'signup'}</span><Arrow/></button></form>
<div className="done" hidden tabIndex={-1}><Mark/><h2>Preview complete.</h2><p>No details were sent or stored.</p><button id="again" className="more">Try again ↻</button></div></div></section>}
function Legal({id}:{id:keyof typeof policies}){return <section className="legal block"><aside><small>LEGAL PREVIEW</small><h1>{titles[id]}</h1><p>Draft for review. Final terms will be available before launch.</p>{policies[id].map(([t],i)=><a key={t} href={'#part'+i}>{t}</a>)}</aside><article>{policies[id].map(([t,p],i)=><div key={i} id={'part'+i}><h3>{t}</h3><p>{p}</p></div>)}</article></section>}
function Content({id}:{id:string}){
 if(['index','family','letter'].includes(id))return <><Hero id={id}/><div className="disclosure">Payments &amp; investing launching soon. Figures are examples. {risk}</div><Memory/><Year/><Invitation/><Circle/><Allocation/><Timeline/><Views/><Follow/><FAQs/><Closing/></>
 if(id==='explore')return <section className="compare pad"><small>WEALTHZZ / HERO EXPLORATIONS</small><h1>One idea. Three openings.</h1><div>{['index','family','letter'].map((k,i)=><a key={k} href={k+'.html'}><img src={k+'-preview.jpg'} alt=""/><h3>{['01 · Live portfolio','02 · The family','03 · The invitation'][i]} ↗</h3></a>)}</div></section>
 if(id in policies)return <Legal id={id as keyof typeof policies}/>
 if(id==='partners'||id==='waitlist')return <Signup partner={id==='partners'}/>
 if(id==='faq')return <><FAQs all/><Closing/></>
 return <><Lead id={id}/>{id==='how-it-works'?<><Views/><Invitation/><Year/><Circle/><Timeline/></>:id==='parents'?<><Invitation/><Year/><Views/><Timeline/></>:id==='givers'?<><Circle/><Views start={1}/><Globe/></>:id==='investments'?<><Allocation/><Follow/></>:id==='abroad'?<Globe/>:id==='story'?<><Memory/><Year/><section className="letterStory block"><Letter ending/><div className="copy"><h2>Keep the note with the blessing.</h2><p>We’re building Wealthzz so a child can look back and see who was cheering them on. A ₹501 Eidi from a neighbour might be their introduction to investing. Her message could be the part they keep forever.</p><Action href="partners.html" quiet text="Work with us"/></div></section></>:<><Follow/><section className="securityCopy block"><h2>Privacy starts with parents.</h2><div><p>We plan to verify parental consent before processing a child’s data, keep personal and payment records in India, and exclude ads and tracking from the child view.</p><p>The plan keeps full Aadhaar numbers out of Wealthzz service databases. Identity checks and account structures are subject to provider approval.</p><Action href="privacy.html" quiet text="Read the privacy preview"/></div></section></>}<Closing/></>
}
export function Site({id}:{id:string}){return <><Head><title>{titles[id]+" | Wealthzz"}</title><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="description" content="Birthdays, Eid, Diwali, Christmas and every special day. Turn the blessings relatives give into investments in your child’s name with one WhatsApp link."/><link rel="stylesheet" href="style.css"/><link rel="icon" href="mark.svg"/></Head>
<div className={'site route-'+id} id="top"><a className="skip" href="#main">Skip to content</a><Header/><main id="main"><Content id={id}/></main><Footer id={id}/></div></>}

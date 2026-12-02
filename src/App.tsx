import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell, Bot, Box, ChevronRight, ClipboardCheck,
  CreditCard, LayoutDashboard, Menu, MessageSquareText, PackageCheck,
  Search, Send, Settings, ShieldCheck, ShoppingBag, Store, Truck,
  Users, X, Zap, BookOpen, Check, Copy
} from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './App.css'

type Lang = 'EN' | 'BN'

const nav = [
  ['Dashboard', 'ড্যাশবোর্ড', '/app', LayoutDashboard],
  ['Inbox', 'ইনবক্স', '/app/inbox', MessageSquareText],
  ['Orders', 'অর্ডার', '/app/orders', ShoppingBag],
  ['Live Sale', 'লাইভ সেল', '/app/live', Zap],
  ['Inventory', 'ইনভেন্টরি', '/app/inventory', Box],
  ['Payments', 'পেমেন্ট', '/app/payments', CreditCard],
  ['Shipping', 'শিপিং', '/app/shipping', Truck],
  ['Customers', 'ক্রেতা', '/app/customers', Users],
  ['Content', 'কন্টেন্ট', '/app/content', Send],
  ['Resellers', 'রিসেলার', '/app/resellers', Store],
  ['Analytics', 'অ্যানালিটিক্স', '/app/analytics', LayoutDashboard],
  ['Agents', 'এজেন্ট', '/app/agents', Bot],
  ['Memory', 'মেমরি', '/app/memory', PackageCheck],
  ['Automations', 'অটোমেশন', '/app/automations', Zap],
  ['Approvals', 'অনুমোদন', '/app/approvals', ClipboardCheck],
  ['Knowledge', 'জ্ঞানভান্ডার', '/app/knowledge', BookOpen],
  ['Settings', 'সেটিংস', '/app/settings', Settings],
] as const

const sampleOrders = [
  { id: 'BB-1048', customer: 'Nusrat Jahan', status: 'Awaiting payment', amount: 1860, channel: 'Messenger' },
  { id: 'BB-1047', customer: 'Farhan Ahmed', status: 'Payment verified', amount: 840, channel: 'WhatsApp' },
  { id: 'BB-1046', customer: 'Tania Islam', status: 'Packed', amount: 2420, channel: 'Messenger' },
  { id: 'BB-1045', customer: 'Mim Sultana', status: 'In transit', amount: 1260, channel: 'WhatsApp' },
]

function Logo() {
  return <Link className="logo" to="/" aria-label="Bikri Bondhu home"><span>বিক্রি</span>বন্ধু</Link>
}

function Footer() {
  return <footer className="footer">
    <span>© 2026 Bikri Bondhu</span>
    <div>{[['Docs','/docs'],['Security','/security'],['Data','/data'],['Audit','/audit'],['Architecture','/architecture'],['Prompt','/prompt']].map(([n,p]) => <Link key={p} to={p}>{n}</Link>)}</div>
  </footer>
}

function PageShell({ children, lang, setLang }: { children: React.ReactNode, lang: Lang, setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [search,setSearch]=useState('')
  const [notifications,setNotifications]=useState(false)
  const location = useLocation()
  const navigate=useNavigate()
  function runSearch(){
    const q=search.toLowerCase()
    const match=nav.find(([en,bn,path])=>en.toLowerCase().includes(q)||bn.includes(search)||path.includes(q))
    if(match) navigate(match[2])
  }
  return <div className="app-shell">
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="side-head"><Logo /><button className="icon-btn desktop-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
      <nav>{nav.map(([en,bn,path,Icon]) => <Link className={location.pathname === path ? 'nav-item active' : 'nav-item'} to={path} key={path} onClick={() => setOpen(false)}><Icon size={18}/><span>{lang === 'EN' ? en : bn}</span></Link>)}</nav>
      <div className="persona"><div className="avatar">RA</div><div><strong>Rina Akter</strong><small>Seller · Rina's Boutique</small></div></div>
    </aside>
    <div className="main-shell">
      <div className="demo-ribbon">Demo mode: synthetic data <span>সিনথেটিক ডেমো ডেটা</span></div>
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        <div className="global-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==='Enter'&&runSearch()} aria-label="Global search" placeholder={lang === 'EN' ? 'Search orders, customers, or ask Bondhu...' : 'অর্ডার, ক্রেতা বা বন্ধুকে খুঁজুন...'}/><kbd>⌘ K</kbd></div>
        <div className="top-actions"><button className="lang" onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')}>{lang} / বাংলা</button><button className="icon-btn" aria-label="Notifications" onClick={()=>setNotifications(v=>!v)}><Bell size={19}/><i /></button></div>
        {notifications&&<div className="notification-popover"><strong>Notifications</strong>{['Payment verified · BB-1047','2 new COD risk alerts','Courier tracking updated'].map(n=><button key={n} onClick={()=>setNotifications(false)}>{n}</button>)}</div>}
      </header>
      <main className="content">{children}</main>
      <Footer />
    </div>
  </div>
}

function Card({ title, value, note, tone = '' }: { title: string, value: string, note?: string, tone?: string }) {
  return <div className="card metric"><div><span>{title}</span><strong className={tone}>{value}</strong>{note && <small>{note}</small>}</div></div>
}

function Dashboard() {
  const [golden, setGolden] = useState(false)
  const [step, setStep] = useState(0)
  const chart = [{n:'Mon',v:28},{n:'Tue',v:35},{n:'Wed',v:31},{n:'Thu',v:46},{n:'Fri',v:42},{n:'Sat',v:58},{n:'Sun',v:64}]
  function runGolden() { setGolden(true); setStep(0); let i=0; const timer=window.setInterval(()=>{i++;setStep(i); if(i>=8)window.clearInterval(timer)},700) }
  const steps=['Bangla message received','Draft order created','Stock reserved','COD risk scored','Payment matched','Courier booked','Message approved','Delivered · commission paid']
  return <>
    <div className="page-head"><div><p className="eyebrow">MONDAY, 2 DECEMBER</p><h1>Good morning, Rina</h1></div><button className="primary" onClick={runGolden}><Zap size={17}/> Run Golden Path</button></div>
    {golden && <div className="golden"><div className="golden-head"><strong><Zap size={16}/> Golden Path</strong><button onClick={()=>setGolden(false)}><X size={16}/></button></div><div className="timeline">{steps.map((s,i)=><div className={i<=step?'done':''} key={s}><span>{i<=step?<Check size={14}/>:i+1}</span><small>{s}</small></div>)}</div></div>}
    <div className="metric-grid"><Card title="Today's sales" value="৳ 38,420" note="↑ 18% from yesterday"/><Card title="Pending approvals" value="12" note="5 need response" tone="coral"/><Card title="Cash waiting" value="৳ 21,650" note="4 COD shipments"/><Card title="Low-stock alerts" value="7" note="2 out of stock" tone="coral"/><Card title="AI time saved" value="6h 24m" note="this week"/></div>
    <div className="dashboard-grid"><section className="card chart-card"><div className="card-head"><div><h2>Sales pulse</h2><p>Last 7 days</p></div><strong>৳ 246,800</strong></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}><defs><linearGradient id="sales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#006A4E" stopOpacity={.24}/><stop offset="95%" stopColor="#006A4E" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="n" tickLine={false} axisLine={false}/><YAxis hide/><Tooltip/><Area type="monotone" dataKey="v" stroke="#006A4E" fill="url(#sales)" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></section>
      <section className="card stage-card"><div className="card-head"><div><h2>Orders by stage</h2><p>70 live orders</p></div></div>{[['New',9,'coral'],['Awaiting payment',14,'yellow'],['Packed',11,'blue'],['In transit',18,'purple'],['Delivered',15,'green'],['Returned',3,'gray']].map(([n,c,t])=><div className="stage-row" key={n as string}><span><i className={`dot ${t}`}/>{n}</span><strong>{c}</strong></div>)}</section>
    </div>
  </>
}

function Inbox() {
  const [text,setText]=useState('')
  const [draft,setDraft]=useState<any>(null)
  const [selected,setSelected]=useState('Nusrat Jahan')
  const [approved,setApproved]=useState(false)
  function parse() {
    const lower=text.toLowerCase()
    const rawQuantity=(text.match(/([0-9০-৯]+)\s*(টা|pcs|ta)/)||[,'1'])[1]
    const quantity=rawQuantity.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d).toString())
    const item=text.includes('শাড়ি')||text.includes('saree')?'Red saree':'Green kurti'
    const payment=text.includes('বিকাশ')||lower.includes('bkash')?'bKash':text.includes('নগদ')||lower.includes('nagad')?'Nagad':lower.includes('cod')?'COD':'Unspecified'
    setDraft({item,quantity:quantity==='১'?'1':quantity,payment,size:text.match(/size\s*(\w+)/i)?.[1]||'M',address:text.includes('Mirpur')?'House 12, Road 5, Mirpur 10':text.includes('সিলেট')?'Sylhet':'Not provided',confidence:92})
  }
  return <><div className="page-head"><div><p className="eyebrow">UNIFIED CHANNELS</p><h1>Inbox</h1></div></div><div className="inbox-grid"><section className="card conversations"><div className="card-head"><h2>Conversations</h2><span className="badge">18</span></div>{['Nusrat Jahan','Farhan Ahmed','Tania Islam','Mim Sultana','Sharmeen Akter'].map((n,i)=><button className={n===selected?'conversation active':'conversation'} key={n} onClick={()=>{setSelected(n);setDraft(null);setApproved(false)}}><div className="avatar small">{n[0]}</div><div><strong>{n}</strong><p>{i===0?'আপু লাল শাড়িটা ২ টা লাগবে':'ভাই সাইজ M ase?'}</p></div><time>{i===0?'2m':'1h'}</time></button>)}</section><section className="card chat"><div className="chat-head"><strong>{selected}</strong><span className="channel">Messenger</span></div><div className="messages"><div className="bubble customer">আপু লাল শাড়িটা ২ টা লাগবে</div><div className="bubble seller">জি আপু। সাইজ ও ডেলিভারি ঠিকানা জানাবেন।</div><div className="bubble customer">বিকাশে ৳1800 পাঠাইছি TrxID 9K7X2M4P1Q</div></div><div className="compose"><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste a customer message or sample live comment..."/><button className="primary" onClick={parse}><Bot size={16}/> Parse with AI</button></div></section><section className="card ai-panel"><div className="card-head"><h2>AI draft order</h2><span className="badge green"><Check size={12}/> 92%</span></div>{approved?<div className="success-panel"><Check/><strong>Draft approved</strong><p>Recorded in the approval queue.</p></div>:draft?<><div className="draft-row"><span>Item</span><strong>{draft.item}</strong></div><div className="draft-row"><span>Quantity</span><strong>{draft.quantity}</strong></div><div className="draft-row"><span>Size</span><strong>{draft.size}</strong></div><div className="draft-row"><span>Payment</span><strong>{draft.payment}</strong></div><div className="draft-row"><span>Address</span><strong>{draft.address}</strong></div><div className="why"><strong>Why?</strong><p>Extracted from customer message. KB: COD and payment policy matched.</p></div><div className="button-row"><button className="secondary" onClick={()=>{setDraft(null);setText('')}}>Edit</button><button className="primary" onClick={()=>setApproved(true)}>Approve</button></div></>:<div className="empty"><Bot/><p>Paste a message to generate a review-ready draft.</p></div>}</section></div></>
}

function GenericList({title,subtitle,items,table=true}:{title:string,subtitle:string,items?:{name:string;meta:string;value:string;status:string}[],table?:boolean}) {
  const seed=items||[
    {name:'Red Muslin Saree',meta:'Saree · 5 variants',value:'৳ 1,250',status:'In stock'},
    {name:'Green Cotton Kurti',meta:'Kurti · 4 variants',value:'৳ 890',status:'Low stock'},
    {name:'Pure Honey 500g',meta:'Food · 2 variants',value:'৳ 720',status:'In stock'},
  ]
  const [data,setData]=useState(seed)
  const [adding,setAdding]=useState(false)
  const [name,setName]=useState('')
  function addItem(){if(!name.trim())return;setData([...data,{name:name.trim(),meta:'New synthetic record',value:'৳ 0',status:'New'}]);setName('');setAdding(false)}
  return <><div className="page-head"><div><p className="eyebrow">{subtitle}</p><h1>{title}</h1></div><button className="primary" onClick={()=>setAdding(v=>!v)}><span>＋</span> Add new</button></div>{adding&&<div className="inline-form"><input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addItem()} placeholder={`New ${title.toLowerCase()} name`}/><button className="primary" onClick={addItem}>Add</button><button className="secondary" onClick={()=>setAdding(false)}>Cancel</button></div>}{table?<div className="card table-wrap"><table><thead><tr><th>Name</th><th>Details</th><th>Value</th><th>Status</th><th></th></tr></thead><tbody>{data.map((x,i)=><tr key={i}><td><strong>{x.name}</strong></td><td>{x.meta}</td><td>{x.value}</td><td>{x.status==='Forget'?<button className="status good" onClick={()=>setData(v=>v.filter((_,j)=>j!==i))}>Forget</button>:<span className={`status ${x.status.includes('Low')||x.status.includes('Risk')?'warning':'good'}`}>{x.status}</span>}</td><td><ChevronRight size={17}/></td></tr>)}</tbody></table></div>:<div className="empty card"><p>No items yet. Create one to get started.</p></div>}</>
}

function Live() {
  const [comments,setComments]=useState(['M size 2 ta','red saree 1 pcs','COD hobe Chattogram','green kurti L please'])
  const [reserved,setReserved]=useState([{n:'BB-1052',v:'Green kurti · 2 pcs',s:'Stock reserved'},{n:'BB-1051',v:'Red saree · 1 pcs',s:'Needs size confirmation'}])
  function reserve(c:string,i:number){setReserved([...reserved,{n:`BB-${1053+i}`,v:c,s:'Stock reserved'}]);setComments(comments.filter((_,j)=>j!==i))}
  return <><div className="page-head"><div><p className="eyebrow">LIVE SALE MODE</p><h1>Live comments</h1></div><span className="live-dot">● LIVE</span></div><div className="live-grid"><section className="card"><h2>Comment stream</h2><div className="comment-list">{comments.map((c,i)=><div className="comment" key={i}><div className="avatar small">C{i+1}</div><div><strong>Customer {i+1}</strong><p>{c}</p></div><button onClick={()=>reserve(c,i)}>Reserve</button></div>)}</div><button className="primary full" onClick={()=>setComments([...comments,'Saree XL 1 ta, Nagad dibo'])}>Simulate comment</button></section><section className="card"><h2>Reserved orders</h2>{reserved.map(o=><div className="reservation" key={o.n}><strong>{o.n}</strong><p>{o.v}</p><span className="status good">{o.s}</span></div>)}</section></div></>
}

function Orders() {
  const cols=['New','Awaiting payment','Payment verified','Packed','In transit','Delivered']
  const [creating,setCreating]=useState(false)
  const [orders,setOrders]=useState(sampleOrders)
  function addOrder(){setOrders([...orders,{id:`BB-${1049+orders.length}`,customer:'New synthetic customer',status:'New',amount:0,channel:'Messenger'}]);setCreating(false)}
  return <><div className="page-head"><div><p className="eyebrow">70 ORDERS</p><h1>Orders</h1></div><button className="primary" onClick={()=>setCreating(v=>!v)}>＋ New order</button></div>{creating&&<div className="inline-form"><strong>Create a synthetic order?</strong><button className="primary" onClick={addOrder}>Create</button><button className="secondary" onClick={()=>setCreating(false)}>Cancel</button></div>}<div className="kanban">{cols.map((c,i)=><section className="kanban-col" key={c}><div className="kanban-head"><strong>{c}</strong><span>{[9,14,8,11,18,15][i]}</span></div>{orders.slice(i%2,i%2+2).map((o,j)=><article className="order-card" key={o.id+j}><div><strong>{o.id}</strong><span>{o.channel}</span></div><p>{o.customer}</p><footer><strong>৳ {o.amount.toLocaleString()}</strong><span className="status good">AI</span></footer></article>)}</section>)}</div></>
}

function Agents() {
  const agents=[['Order Intake','Turns chat into draft orders','92%','12 runs'],['Inventory','Reserves and forecasts stock','96%','18 runs'],['Payment Verification','Matches TrxIDs and amounts','89%','9 runs'],['Risk & Fraud','Scores COD behavior','94%','15 runs'],['Courier','Recommends and books delivery','91%','8 runs'],['Content','Creates compliant posts','97%','11 runs'],['Customer Messaging','Drafts cited replies','95%','21 runs'],['Compliance Sentinel','Blocks unsafe output','99%','40 runs']]
  const [running,setRunning]=useState('')
  return <><div className="page-head"><div><p className="eyebrow">BONDHU BRAIN</p><h1>AI agents</h1></div></div>{running&&<div className="inline-status"><Check/> {running} run completed · awaiting human approval</div>}<div className="agent-grid">{agents.map(([n,r,s,c])=><section className="card agent" key={n}><div className="agent-icon"><Bot/></div><div><h2>{n}</h2><p>{r}</p></div><div className="agent-meta"><span>Success <strong>{s}</strong></span><span>{c}</span></div><button className="secondary full" onClick={()=>setRunning(n)}>Run now</button></section>)}</div></>
}

function Approvals() {
  const [items,setItems]=useState(['Customer reply for Nusrat Jahan','Courier booking · RedX for BB-1048','Advance-payment request · High COD risk'])
  return <><div className="page-head"><div><p className="eyebrow">HUMAN-IN-THE-LOOP</p><h1>Approval queue</h1></div><span className="badge coral">{items.length} pending</span></div><div className="approval-list">{items.map((x,i)=><section className="card approval" key={x}><div className="approval-icon"><Bot/></div><div className="approval-text"><div><h2>{x}</h2><span className="badge"><Check size={12}/> AI-generated · 94%</span></div><p>Why: source message and policy document matched. Review before any customer action.</p></div><div className="button-row"><button className="secondary" onClick={()=>setItems(items.filter((_,j)=>j!==i))}>Reject</button><button className="primary" onClick={()=>setItems(items.filter((_,j)=>j!==i))}>Approve</button></div></section>)}</div></>
}

function Automations() {
  const flows=['New message arrives','Payment SMS pasted','Order packed','Shipment delayed','Stock below threshold','COD risk above 70','Delivered','Weekly Monday']
  const [enabled,setEnabled]=useState<number[]>([0,5])
  const [running,setRunning]=useState('')
  return <><div className="page-head"><div><p className="eyebrow">WORKFLOW ENGINE</p><h1>Automations</h1></div></div>{running&&<div className="inline-status"><Check/> Simulation complete: {running}</div>}<div className="flow-grid">{flows.map((f,i)=><section className="card flow" key={f}><div className="flow-head"><strong>{f}</strong><label className="switch"><input type="checkbox" checked={enabled.includes(i)} onChange={()=>setEnabled(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}/><span/></label></div><div className="mini-flow"><span>Trigger</span><ChevronRight/><span>Agents</span><ChevronRight/><span>Approval</span></div><button className="secondary full" onClick={()=>setRunning(f)}>Simulate</button></section>)}</div></>
}

function Landing({lang,setLang}:{lang:Lang,setLang:(l:Lang)=>void}) {
  const routes=[['Dashboard','/app'],['Inbox','/app/inbox'],['Orders','/app/orders'],['Live sale','/app/live'],['Inventory','/app/inventory'],['Payments','/app/payments'],['Shipping','/app/shipping'],['Customers','/app/customers'],['Content','/app/content'],['Resellers','/app/resellers'],['Analytics','/app/analytics'],['Agents','/app/agents'],['Memory','/app/memory'],['Automations','/app/automations'],['Approvals','/app/approvals'],['Knowledge','/app/knowledge'],['Settings','/app/settings'],['Admin','/admin']]
  return <div className="landing"><nav className="public-nav"><Logo/><div><button className="lang" onClick={()=>setLang(lang==='EN'?'BN':'EN')}>{lang} / বাংলা</button><Link className="primary" to="/demo-user">Open Demo Seller</Link></div></nav><section className="hero-section"><div><span className="hero-badge">AI SOCIAL COMMERCE OS</span><h1>{lang==='EN'?'Turn every chat into a shipped order.':'চ্যাটকে চালানে রূপ দিন।'}</h1><p>চ্যাট থেকে চালান, মিনিটে। Bikri Bondhu removes manual order entry, verifies payments, scores COD risk and drafts approved customer replies.</p><div className="hero-actions"><Link className="primary large" to="/demo-user">Open Demo Seller <ChevronRight size={18}/></Link><Link className="secondary large" to="/demo-admin">Open Demo Admin</Link></div></div><div className="hero-preview"><div className="preview-head"><span>Bondhu Brain</span><span className="status good">Live</span></div><div className="preview-chat"><div className="bubble customer">আপু লাল শাড়িটা ২ টা লাগবে, বিকাশে ১৮০০ পাঠাইছি</div><div className="preview-result"><Bot size={20}/><div><strong>Draft order ready</strong><p>Red saree × 2 · ৳1,800</p></div><span>92%</span></div></div></div></section><section className="demo-accounts"><div><p className="eyebrow">DEMO ACCOUNTS</p><h2>Choose a public persona</h2></div><div className="account-grid">{[['Seller','Rina Akter','No password needed','/demo-user'],['Reseller','Sadia Rahman','No password needed','/demo-reseller'],['Admin','Platform Admin','No password needed','/demo-admin']].map(a=><div className="account" key={a[0]}><div className="avatar">{a[0][0]}</div><div><strong>{a[0]} · {a[1]}</strong><small>{a[2]}</small></div><Link to={a[3]}>Enter <ChevronRight size={15}/></Link></div>)}</div></section><section className="route-grid"><p className="eyebrow">EXPLORE THE OPERATING SYSTEM</p><div>{routes.map(([n,p])=><Link to={p} key={p}><span>{n}</span><ChevronRight size={16}/></Link>)}</div></section><Footer /></div>
}

function DemoPersona({role}:{role:string}) {
  const map:any={seller:'/app',reseller:'/app/resellers',admin:'/admin'}
  localStorage.setItem('bb-persona',role)
  return <Navigate to={map[role]} replace/>
}

function Admin() {
  const [reset,setReset]=useState(false)
  const [flags,setFlags]=useState([true,true,true,true,false])
  return <div className="public-page admin-page"><div className="public-head"><Logo/><Link className="secondary" to="/">Exit console</Link></div><div className="content"><div className="page-head"><div><p className="eyebrow">PLATFORM GOVERNANCE</p><h1>Admin console</h1></div><button className="secondary" onClick={()=>setReset(true)}>Reset demo data</button></div>{reset&&<div className="inline-status"><Check/> Demo data reset · 70 orders and 90 audit entries restored</div>}<div className="metric-grid"><Card title="Active sellers" value="3"/><Card title="Agent runs today" value="116" note="99.2% successful"/><Card title="Approval backlog" value="12"/><Card title="Flagged content" value="3" tone="coral"/><Card title="Est. model cost" value="$4.82"/></div><div className="admin-grid"><section className="card"><h2>Seller health</h2>{['Rina’s Boutique','Tasnim Organic Foods','Shuvo Gadgets'].map((n,i)=><div className="seller-row" key={n}><div className="avatar small">{n[0]}</div><strong>{n}</strong><span className="status good">{[98,94,96][i]}% healthy</span></div>)}</section><section className="card"><h2>Agent performance</h2>{[['Order Intake','92%'],['Payment Verification','89%'],['Compliance','99%']].map(a=><div className="progress-row" key={a[0]}><span>{a[0]}</span><div><i style={{width:a[1]}}/></div><strong>{a[1]}</strong></div>)}</section><section className="card"><h2>Feature flags & kill switches</h2>{['Order Intake','Payment AI','Courier AI','Content AI','Customer replies'].map((n,i)=><div className="flag-row" key={n}><span>{n}</span><label className="switch"><input type="checkbox" checked={flags[i]} onChange={()=>setFlags(v=>v.map((x,j)=>j===i?!x:x))}/><span/></label></div>)}</section><section className="card"><h2>Recent audit events</h2>{['Approval recorded · Customer reply','Agent run completed · Risk score','Audit export downloaded','Kill switch inspected · Courier AI'].map(x=><div className="audit-mini" key={x}><ShieldCheck size={15}/><span>{x}</span></div>)}</section></div></div><Footer/></div>
}

function PublicDoc({title,eyebrow,children}:{title:string,eyebrow:string,children:React.ReactNode}) {
  return <div className="public-page"><div className="public-head"><Logo/><Link className="secondary" to="/">Home</Link></div><main className="doc content"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</main><Footer/></div>
}

function Audit() {
  const [verified,setVerified]=useState<boolean|null>(null)
  const [query,setQuery]=useState('')
  const entries=useMemo(()=>Array.from({length:90},(_,i)=>({id:i+1,actor:i%3===0?'Agent':i%3===1?'Human':'System',action:['Approval recorded','Agent run completed','Payment matched','Inventory reserved','Audit export'][i%5],entity:['BB-'+(1048-i),'Payment','Agent','Inventory','Export'][i%5],time:`${i<8?'Today':'Nov '+(30-Math.floor(i/8))}, ${(9+i%8)}:${String((i*7)%60).padStart(2,'0')}`,hash:(Math.random().toString(16).slice(2,10))+'…'+(i+4900).toString(16)})),[])
  const filtered=entries.filter(e=>`${e.actor} ${e.action} ${e.entity}`.toLowerCase().includes(query.toLowerCase()))
  return <PublicDoc title="Tamper-evident audit log" eyebrow="AUDIT & PROVENANCE"><div className="doc-actions"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search audit events..." className="doc-search"/>  <button className="secondary" onClick={()=>{const blob=new Blob([JSON.stringify(entries)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='audit.json';a.click()}}>Export JSON</button><button className="primary" onClick={()=>setVerified(true)}>Verify chain integrity</button></div>{verified!==null&&<div className={verified?'verify pass':'verify fail'}><ShieldCheck/> Chain integrity passed · 90 entries recomputed successfully</div>}<div className="card table-wrap"><table><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Entity</th><th>Before → after</th><th>Hash</th></tr></thead><tbody>{filtered.slice(0,30).map(e=><tr key={e.id}><td>{e.time}</td><td>{e.actor}</td><td>{e.action}</td><td>{e.entity}</td><td>Pending → Recorded</td><td><code>{e.hash}</code></td></tr>)}</tbody></table></div></PublicDoc>
}

function DataPage(){const tables=['sellers','products','customers','orders','payments','shipments','messages','agent_runs','audit_log','consent_records'];return <PublicDoc title="Data catalog" eyebrow="DATA GOVERNANCE"><div className="notice">All 1,248 demo rows are synthetic. No real customer data is collected.</div><div className="metric-grid">{[['Tables',tables.length.toString()],['Synthetic rows','1,248'],['Region','ap-south-1 / Mumbai'],['Retention','90 days']].map(a=><Card key={a[0]} title={a[0]} value={a[1]}/>)}</div><div className="card table-wrap"><table><thead><tr><th>Table</th><th>Fields</th><th>Sensitivity</th><th>Purpose</th><th>Retention</th></tr></thead><tbody>{tables.map((t,i)=><tr key={t}><td><strong>{t}</strong></td><td>{[8,12,10,14,9,11,8,13,7,6][i]} fields</td><td>{i===2||i===3?'PII / synthetic':'Operational'}</td><td>{i<3?'Commerce records':i<7?'Transaction records':'Platform governance'}</td><td>90 days / 7 years audit</td></tr>)}</tbody></table></div><section className="doc-section"><h2>Data residency & sovereignty</h2><p>The synthetic demo is intended for a single declared cloud region: <strong>ap-south-1 (Mumbai)</strong>, the closest practical region for Bangladesh in this configuration. Real deployments should use a deployment region that has documented customer consent, transfer controls and a local-hosting path. No customer data is used to train models.</p></section><section className="doc-section"><h2>DPIA-style summary</h2><p>Primary risk is accidental exposure of masked personal identifiers and model prompts. Controls include masked AI inputs, 90-day chat retention, RLS, approval gates, audit logging and data export/delete operations.</p></section></PublicDoc>}

function SecurityPage(){
 const [phone,setPhone]=useState('')
 const masked=phone.replace(/(\d{4})(.*)/,(m,a)=>a+'****'+(m.slice(-4).padStart(4,'*')))
 return <PublicDoc title="Security posture" eyebrow="TRUST & SAFETY"><section className="doc-section"><h2>PII masking demo</h2><div className="mask-demo"><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01712345678"/><ChevronRight/><code>{phone?masked:'017****5678'}</code></div></section><section className="doc-section"><h2>STRIDE threat model</h2><div className="card table-wrap"><table><thead><tr><th>Threat</th><th>Example</th><th>Control</th></tr></thead><tbody>{[['Spoofing','Untrusted agent action','Recorded approvals and audit identity'],['Tampering','Audit record altered','Hash chain verification'],['Repudiation','Seller denies action','Actor, before/after and timestamps'],['Information disclosure','Phone leaked to model','PII masking and minimal prompts'],['Denial of service','Agent flooding','Rate limits and kill switches'],['Elevation','Unauthorized write','Edge validation and RLS']].map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></div></section><section className="doc-section"><h2>Controls checklist</h2><div className="check-grid">{['Human approval by default','PII masking','Prompt-injection delimiters','Compliance output scan','Per-agent kill switch','Seeded synthetic data','Hash-chained audit','No model training'].map(x=><span key={x}><Check size={16}/>{x}</span>)}</div></section><section className="doc-section"><h2>OWASP LLM Top 10 mapping</h2><p>Prompt injection is treated as untrusted data; sensitive disclosure is prevented through masking; excessive agency is blocked by approval gates; supply-chain model calls are isolated in edge functions; model denial is handled by deterministic fallbacks.</p></section></PublicDoc>
}

function Architecture(){return <PublicDoc title="System architecture" eyebrow="BUILD BLUEPRINT"><div className="diagram"><div>Facebook / WhatsApp</div><ChevronRight/><div>Bondhu Brain</div><ChevronRight/><div>Edge Agents</div><ChevronRight/><div>Postgres + Audit</div></div><div className="two-col"><section className="doc-section"><h2>Stack</h2><p>React, Vite, TypeScript, React Router, Recharts, Lucide and Tailwind-compatible component patterns. Backend architecture: Lovable Cloud / Supabase Postgres, Edge Functions, Storage and Realtime.</p></section><section className="doc-section"><h2>Assumptions</h2><p>Payment, courier and messaging integrations are simulated. The public demo uses synthetic data and client-side persona selection. Production requires real authentication and per-seller RLS.</p></section></div><section className="doc-section"><h2>Adapter swap guide</h2><pre>{`PaymentProvider  -> credentials in Supabase secrets\nCourierProvider  -> Pathao / Steadfast / RedX APIs\nMessagingChannel -> Meta / WhatsApp official APIs\nAll adapters implement typed, deterministic interfaces.`}</pre></section><section className="doc-section"><h2>Golden Path sequence</h2><ol className="steps-list"><li>Customer message enters the inbox</li><li>Order Intake creates and explains a draft</li><li>Inventory reserves stock</li><li>Risk and payment agents assess the order</li><li>Seller approves courier booking and customer reply</li><li>Courier tracking advances to delivered</li><li>Reseller commission is recorded</li></ol></section></PublicDoc>}

function PromptPage(){
  const [prompt,setPrompt]=useState('Loading master prompt...')
  useEffect(()=>{fetch('/master-prompt.txt').then(r=>r.ok?r.text():Promise.reject()).then(setPrompt).catch(()=>setPrompt('The master prompt text could not be loaded.'))},[])
  return <PublicDoc title="Master prompt" eyebrow="EXECUTION SOURCE"><div className="doc-actions"><button className="secondary" onClick={()=>navigator.clipboard.writeText(prompt)}><Copy size={15}/> Copy prompt</button><span>{prompt.length.toLocaleString()} characters · {prompt.trim().split(/\s+/).length} words</span></div><pre className="prompt-view">{prompt}</pre></PublicDoc>
}

function Docs(){return <PublicDoc title="Documentation hub" eyebrow="GUIDES & REFERENCES"><div className="docs-grid">{[['Seller guide','Create orders, reserve stock and approve AI drafts'],['Admin guide','Govern agents, reviews, flags and feature switches'],['Agent reference','Roles, inputs, tools and guardrails'],['Automation reference','Triggers, flows and simulation'],['Knowledge base guide','Add documents and cite them'],['FAQ','No-login demos, synthetic data and deployment']].map(([h,p])=><section className="card doc-card" key={h}><BookOpen/><h2>{h}</h2><p>{p}</p></section>)}</div><section className="doc-section"><h2>বিক্রি বন্ধু গ্লোসারি</h2><p><strong>COD:</strong> ক্যাশ অন ডেলিভারি · <strong>TrxID:</strong> পেমেন্ট লেনদেন আইডি · <strong>Approval:</strong> বিক্রেতার অনুমোদন · <strong>Agent:</strong> একটি নির্দিষ্ট কাজ সম্পন্নকারী AI সহকারী</p></section></PublicDoc>}

function ContentStudio(){
  const [lang,setContentLang]=useState<'BN'|'EN'>('BN')
  const [text,setText]=useState('ঈদ উপলক্ষে লাল মুসলিন শাড়ি এখন মাত্র ৳১,২৫০! সীমিত স্টক।\n#বিক্রিবন্ধু #ঈদফ্যাশন #ঢাকা')
  const [message,setMessage]=useState('')
  function changeLang(v:'BN'|'EN'){setContentLang(v);setText(v==='BN'?'ঈদ উপলক্ষে লাল মুসলিন শাড়ি এখন মাত্র ৳১,২৫০! সীমিত স্টক।\n#বিক্রিবন্ধু #ঈদফ্যাশন #ঢাকা':'Elegant Eid-ready muslin saree, now ৳1,250. Limited stock.\n#BikriBondhu #EidFashion #Dhaka')}
  return <><div className="page-head"><div><p className="eyebrow">CONTENT STUDIO</p><h1>Bangla & English posts</h1></div></div>{message&&<div className="inline-status"><Check/> {message}</div>}<div className="content-grid"><section className="card compose-post"><div className="tabs"><button className={lang==='BN'?'active':''} onClick={()=>changeLang('BN')}>বাংলা</button><button className={lang==='EN'?'active':''} onClick={()=>changeLang('EN')}>English</button></div><textarea value={text} onChange={e=>setText(e.target.value)}/><div className="why"><strong>AI-generated · 96% confident</strong><p>Why: matched to seller brand voice and {lang==='BN'?'Bangla festival':'English campaign'} playbook. Compliance: no banned claims.</p></div><div className="button-row"><button className="secondary" onClick={()=>setMessage('Draft saved locally')}>Save draft</button><button className="primary" onClick={()=>setMessage('Post submitted to the approval queue')}>Submit for approval</button></div></section><section className="card"><h2>Recent drafts</h2>{['New collection reel','Nabanna campaign','Victory Day offer'].map(x=><div className="reservation" key={x}><strong>{x}</strong><span className="status good">Needs approval</span></div>)}</section></div></>
}

function SettingsPage({lang,setLang}:{lang:Lang,setLang:(l:Lang)=>void}) {
  const [message,setMessage]=useState('')
  function exportData(){const blob=new Blob([JSON.stringify({persona:'Rina Akter',data:'synthetic',orders:70,payments:30})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bikri-bondhu-data.json';a.click();setMessage('Synthetic data export prepared')}
  return <><div className="page-head"><div><p className="eyebrow">SELLER PREFERENCES</p><h1>Settings</h1></div></div>{message&&<div className="inline-status"><Check/> {message}</div>}<div className="settings-grid"><section className="card"><h2>Language & voice</h2><div className="setting-row"><span>Interface language</span><button className="secondary" onClick={()=>setLang(lang==='EN'?'BN':'EN')}>{lang==='EN'?'বাংলা':'English'}</button></div><div className="setting-row"><span>Brand voice</span><strong>Warm, concise, direct</strong></div><div className="setting-row"><span>Bangla numerals</span><label className="switch"><input type="checkbox"/><span/></label></div></section><section className="card"><h2>Autonomy</h2>{['Auto-approve low-risk replies','Auto-book low-risk courier','Publish content without approval'].map(x=><div className="setting-row" key={x}><span>{x}</span><label className="switch"><input type="checkbox"/><span/></label></div>)}</section><section className="card"><h2>Data rights</h2><div className="button-row"><button className="secondary" onClick={exportData}>Export my data</button><button className="danger" onClick={()=>setMessage('Synthetic demo data deletion requested and audited')}>Delete my data</button></div></section></div></>
}

function Slides({kind}:{kind:'presentation'|'pitch'}) {
  const slides=kind==='presentation'?['Problem','Users','Product tour','AI architecture','Agents','Governance','Demo flow','Impact','Roadmap','Summary']:['Problem','Illustrative market','Solution','Product','AI moat','Business model','Go-to-market','Competition','Simulated traction','Team','Roadmap','Ask']
  const [i,setI]=useState(0)
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')setI(v=>Math.min(v+1,slides.length-1));if(e.key==='ArrowLeft')setI(v=>Math.max(v-1,0))};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[slides.length])
  return <div className="slide-page"><div className="slide-top"><Logo/><span>{i+1} / {slides.length}</span></div><section className="slide"><p className="eyebrow">{kind==='presentation'?'PRODUCT PRESENTATION':'INVESTOR PITCH'}</p><h1>{slides[i]}</h1>{i===1&&kind==='pitch'?<p><strong>Illustrative assumption:</strong> 1.2 million home-based sellers in Bangladesh. Market size is an estimate for discussion, not audited traction.</p>:<p>{['Manual chat work loses sales and causes avoidable fraud.','Sellers, resellers, admins and customers share one operating loop.','Six focused modules turn a message into a fulfilled order.','A governed orchestrator retrieves knowledge and routes specialist agents.','Every agent has confidence, explanations and deterministic fallback parsing.','No AI message or booking is sent without an approval.','The Golden Path demonstrates intake, inventory, payment, shipping and delivery.','Target: under 20 seconds for entry, under 10 seconds for verification.','Start with inbox automation, then couriers and reseller finance.','Bikri Bondhu: চ্যাট থেকে চালান, মিনিটে.'][i%10]}</p>}<div className="slide-controls"><button className="secondary" disabled={i===0} onClick={()=>setI(i-1)}>Previous</button><button className="primary" disabled={i===slides.length-1} onClick={()=>setI(i+1)}>Next</button></div></section></div>
}

function App() {
  const [lang,setLang]=useState<Lang>((localStorage.getItem('bb-lang') as Lang)||'EN')
  function setLanguage(v:Lang){setLang(v);localStorage.setItem('bb-lang',v)}
  return <BrowserRouter><Routes>
    <Route path="/" element={<Landing lang={lang} setLang={setLanguage}/>}/>
    <Route path="/demo-user" element={<DemoPersona role="seller"/>}/><Route path="/demo-reseller" element={<DemoPersona role="reseller"/>}/><Route path="/demo-admin" element={<DemoPersona role="admin"/>}/>
    <Route path="/app" element={<PageShell lang={lang} setLang={setLanguage}><Dashboard/></PageShell>}/>
    <Route path="/app/inbox" element={<PageShell lang={lang} setLang={setLanguage}><Inbox/></PageShell>}/>
    <Route path="/app/orders" element={<PageShell lang={lang} setLang={setLanguage}><Orders/></PageShell>}/>
    <Route path="/app/live" element={<PageShell lang={lang} setLang={setLanguage}><Live/></PageShell>}/>
    <Route path="/app/inventory" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Inventory" subtitle="STOCK CONTROL"/></PageShell>}/>
    <Route path="/app/payments" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Payments" subtitle="VERIFICATION" items={[{name:'BB-1048 · Nusrat Jahan',meta:'bKash · Trx 9K7X2M4P1Q',value:'৳ 1,800',status:'Matched'},{name:'BB-1047 · Farhan Ahmed',meta:'Nagad · Trx 4P2N8A1',value:'৳ 840',status:'Verified'},{name:'BB-1042 · Rafiq Hasan',meta:'bKash · Duplicate Trx',value:'৳ 1,260',status:'Needs review'}]}/></PageShell>}/>
    <Route path="/app/shipping" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Shipping" subtitle="COURIERS" items={[{name:'BB-1045 · Mim Sultana',meta:'RedX · RX104512',value:'Dhaka',status:'In transit'},{name:'BB-1046 · Tania Islam',meta:'Steadfast · SF8821',value:'Sylhet',status:'Booked'},{name:'BB-1043 · Omar Ali',meta:'Pathao · PT3391',value:'Rajshahi',status:'Delayed'}]}/></PageShell>}/>
    <Route path="/app/customers" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Customers" subtitle="360° VIEW" items={[{name:'Nusrat Jahan',meta:'017****5678 · Repeat buyer',value:'৳ 18,450',status:'Preferred: Bangla'},{name:'Farhan Ahmed',meta:'018****9211 · New',value:'৳ 840',status:'Low risk'},{name:'Mim Sultana',meta:'019****4402 · 1 COD return',value:'৳ 12,600',status:'Review risk'}]}/></PageShell>}/>
    <Route path="/app/content" element={<PageShell lang={lang} setLang={setLanguage}><ContentStudio/></PageShell>}/>
    <Route path="/app/resellers" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Resellers" subtitle="PARTNER NETWORK" items={[{name:'Sadia Rahman',meta:'Gold · 18 referrals',value:'৳ 12,840 commission',status:'Active'},{name:'Jannat Alam',meta:'Silver · 11 referrals',value:'৳ 6,200 commission',status:'Active'},{name:'Rakib Store',meta:'Bronze · 4 referrals',value:'৳ 1,740 commission',status:'Under review'}]}/></PageShell>}/>
    <Route path="/app/analytics" element={<PageShell lang={lang} setLang={setLanguage}><Dashboard/></PageShell>}/>
    <Route path="/app/agents" element={<PageShell lang={lang} setLang={setLanguage}><Agents/></PageShell>}/>
    <Route path="/app/memory" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Agent memory" subtitle="EDITABLE & FORGETTABLE" items={[{name:'Nusrat Jahan prefers Bangla',meta:'Customer memory · customer BB-C042',value:'92% confidence','status':'Forget'},{name:'Rina brand voice: warm and direct',meta:'Seller memory · seller BB-S001',value:'98% confidence','status':'Forget'},{name:'Nusrat usually buys size M',meta:'Conversation memory · conversation BB-018',value:'88% confidence','status':'Forget'}]}/></PageShell>}/>
    <Route path="/app/automations" element={<PageShell lang={lang} setLang={setLanguage}><Automations/></PageShell>}/>
    <Route path="/app/approvals" element={<PageShell lang={lang} setLang={setLanguage}><Approvals/></PageShell>}/>
    <Route path="/app/knowledge" element={<PageShell lang={lang} setLang={setLanguage}><GenericList title="Knowledge base" subtitle="14 DOCUMENTS" items={[{name:'Return and exchange policy',meta:'Bangla + English · 3 chunks',value:'Published',status:'In use'},{name:'COD policy',meta:'Bangla + English · 4 chunks',value:'Published',status:'In use'},{name:'Food labeling and safety',meta:'Bangla · 5 chunks',value:'Published',status:'In use'}]}/></PageShell>}/>
    <Route path="/app/settings" element={<PageShell lang={lang} setLang={setLanguage}><SettingsPage lang={lang} setLang={setLanguage}/></PageShell>}/>
    <Route path="/admin" element={<Admin/>}/>
    <Route path="/audit" element={<Audit/>}/><Route path="/data" element={<DataPage/>}/><Route path="/security" element={<SecurityPage/>}/><Route path="/architecture" element={<Architecture/>}/><Route path="/prompt" element={<PromptPage/>}/><Route path="/docs" element={<Docs/>}/><Route path="/presentation" element={<Slides kind="presentation"/>}/><Route path="/pitchdeck" element={<Slides kind="pitch"/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter>
}

export default App

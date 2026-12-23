import Link from "next/link";
import { Play, Radio, Megaphone, Wallet, Users, Upload, ShieldCheck } from "lucide-react";

const samples = [
  {title:"Make something people remember", creator:"LOOP Studio", category:"Featured", tone:"pink", time:"03:24"},
  {title:"A better way to learn every day", creator:"Create Daily", category:"Education", tone:"blue", time:"08:12"},
  {title:"Small business, big ideas", creator:"Founders Hub", category:"Business", tone:"orange", time:"05:41"},
  {title:"The world in 60 seconds", creator:"Daily Loop", category:"Entertainment", tone:"purple", time:"01:00"},
  {title:"Behind the creative process", creator:"Studio North", category:"Design", tone:"green", time:"12:08"},
  {title:"Build your first project", creator:"Tech Path", category:"Technology", tone:"red", time:"09:36"}
];

export default function Home() {
  return <main>
    <header className="topbar">
      <Link className="brand" href="/">LOOP<span>.</span></Link>
      <nav><a href="#discover">Discover</a><a href="#creators">Creators</a><a href="#advertise">Advertise</a></nav>
      <div className="actions"><Link className="btn ghost" href="/login">Log in</Link><Link className="btn primary" href="/signup">Join LOOP</Link></div>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot"/> A COMMUNITY THAT MOVES</div>
        <h1>Your videos.<br/><em>Your audience.</em><br/>Your opportunity.</h1>
        <p>Watch what you love, share what you create, and help great ideas reach more people.</p>
        <div className="hero-actions"><Link className="btn primary large" href="/signup">Get started <Play size={16}/></Link><Link className="btn ghost large" href="#advertise">Promote a brand</Link></div>
        <div className="hero-note"><ShieldCheck size={15}/> Built for creators, viewers and businesses</div>
      </div>
      <div className="hero-art"><div className="art-card card-a"><span>▶</span><small>CREATE</small></div><div className="art-card card-b"><span>✦</span><small>CONNECT</small></div><div className="art-card card-c"><span>↗</span><small>GROW</small></div><div className="orbit">LOOP</div></div>
    </section>
    <section className="section" id="discover">
      <div className="section-heading"><div><div className="eyebrow">THE COMMUNITY FEED</div><h2>Discover what's moving</h2></div><Link href="/signup" className="text-link">Explore LOOP →</Link></div>
      <div className="video-grid">{samples.map((v,i)=><article className="video-card" key={v.title}><div className={`thumb ${v.tone}`}><span className="thumb-symbol">{["✦","◉","↗","▶","✳","⌘"][i]}</span><span className="duration">{v.time}</span><span className="play"><Play fill="currentColor"/></span></div><div className="video-meta"><div className="avatar">{v.creator[0]}</div><div><h3>{v.title}</h3><p>{v.creator} · {v.category}</p></div></div></article>)}</div>
      <p className="demo-note">Preview content only. Real videos appear after creator uploads are connected.</p>
    </section>
    <section className="business-band" id="advertise"><div className="band-icon"><Megaphone size={27}/></div><div><div className="eyebrow">FOR BUSINESSES</div><h2>Put your brand in the loop.</h2><p>Submit a campaign, set your budget and reach an audience that cares.</p></div><Link href="/advertise" className="btn light">Start advertising →</Link></section>
    <section className="section split" id="creators"><div><div className="eyebrow">FOR CREATORS</div><h2>Create. Connect.<br/><em>Earn when eligible.</em></h2><p>Build your channel, publish videos and track audience and revenue metrics in one place.</p><Link className="btn primary" href="/signup">Create your channel</Link></div><div className="feature-list"><div><Upload/><span><b>Publish videos</b><small>Upload and manage your content.</small></span></div><div><Users/><span><b>Build a community</b><small>Grow followers and conversations.</small></span></div><div><Wallet/><span><b>Creator earnings</b><small>See eligible revenue and payout status.</small></span></div></div></section>
    <footer><Link className="brand" href="/">LOOP<span>.</span></Link><p>Watch. Share. Advertise. Earn.</p><div><Link href="/advertise">Advertisers</Link><Link href="/login">Sign in</Link><Link href="/terms">Terms</Link></div><small>© {new Date().getFullYear()} LOOP. All rights reserved.</small></footer>
  </main>;
}

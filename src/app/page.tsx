import { BrandStrip } from "@/components/brand-strip";
import { ContactSection } from "@/components/contact-section";
import { HeroTrail } from "@/components/hero-trail";
import { CreatorFan, creatorSlugs, ContactInvitation, SiteFooter } from "@/components/editorial";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Camera } from "lucide-react";
import { ReelShowcase } from "@/components/showcase";
import { StudioNavigation, IntroCurtain } from "@/components/studio";
import { JharkhandBackdrop, JharkhandMotif } from "@/components/jharkhand-pattern";
import { MotionStudio } from "@/components/motion";
import { creators } from "@/lib/content";
// Corner order: upper left, upper right, lower left, lower right.
const values = [
  { word: "Culture", art: [1, 2, 3, 4] },
  { word: "Connection", art: [5, 6, 1, 2] },
  { word: "Stories", art: [3, 4, 5, 6] },
  { word: "Experience", art: [2, 1, 4, 3] },
  { word: "Community", art: [6, 5, 2, 1] },
];
export default function Home(){return <><MotionStudio/><IntroCurtain/><a className="skip-link" href="#main">Skip to content</a><StudioNavigation/><main id="main">
<section className="studio-hero" id="home" aria-labelledby="hero-title"><JharkhandBackdrop/><div className="hero-center"><p className="hero-location">Jharkhand's creator &amp; influence company</p><h1 id="hero-title" aria-label="Johar Collective"><span className="hero-word">JOHAR</span><span className="hero-subword">COLLECTIVE</span></h1></div><HeroTrail/><div className="hero-bottom"><span aria-hidden="true"/><a href="#about">Step inside <ArrowDown size={16}/></a><span aria-hidden="true"/></div></section>
<section className="ethos-section wrap section" id="about"><div className="editorial-heading"><p className="section-caption">Our ethos</p><h2 data-reveal>We bring people,<br/>brands and stories<br/><em>closer together.</em></h2><p>Rooted in Jharkhand, Johar Collective connects brands with local creators through reels, campaigns, events and press. We believe the best connections start with people who understand the place.</p></div></section>
<section className="trail-section" aria-label="Our story so far"><HeroTrail/><div className="wrap"><div className="milestone-band"><div className="milestone-intro"><Camera size={28}/><h3>A collective.<br/>Already taking shape.</h3><p>Our story so far</p></div><div className="milestone"><strong>300<span>+</span></strong><p>Creators in our network</p></div><div className="milestone"><strong>03</strong><p>Exclusive creators</p></div><a href="#contact" data-route-transition className="milestone-next"><span>Be part of<br/>what comes next.</span><ArrowUpRight size={32}/></a></div></div></section>
<section id="values" className="values-section" aria-label="What we are built on"><div className="values-stage">
  <div className="values-ornaments" aria-hidden="true">
    {values.map(({word, art}) => (
      <div className="value-art" key={word} data-value={word}>
        {art.map((id) => (
          <Image key={id} src={`/images/hover-art/art-${id}.avif`} alt="" width={200} height={278}
            sizes="(max-width: 991px) 20vw, (max-width: 1500px) 16vw, 240px" draggable={false}/>
        ))}
      </div>
    ))}
  </div>
  <p className="section-caption">What we're built on</p><ol className="values-wheel">
    {values.map(({word:v},i)=><li className="value-word" key={v}><span>{v}</span><span className="sr-only">{i===0?": rooted in Jharkhand":""}</span></li>)}</ol><p className="values-aside">A local perspective.<br/>A collective approach.<br/>A story that belongs.</p></div></section>
<BrandStrip/>
<section className="creator-stack" id="creators"><div className="stack-heading wrap"><p className="section-caption">The people behind the stories</p><h2>Meet the <em>collective.</em></h2><p>Three exclusive creators. A wider network of 300+.</p></div>{creators.map((creator,i)=><article id={creatorSlugs[i]} className={`creator-scene creator-scene-${i}`} key={creator.name}><div className="creator-scene-inner"><p className="creator-specialty">Exclusive creator slot <span>/</span> {creator.name}</p><h3 className="creator-display">{["Lifestyle","Discovery","Expression"][i]}</h3><div className="creator-editorial"><div className="creator-scene-copy"><span className="section-caption">A voice of their own</span><p>{["Everyday stories, familiar places, and a perspective rooted in the community.","Discoveries worth sharing. A space for the food, places and people that make a city.","Individual style. Original ideas. Content with a point of view."][i]}</p><span className="sample-note">Sample profile &amp; portrait.<br/>Approved creator details coming soon.</span></div><div className="stack-portrait"><Image src={creator.image} alt={`Sample ${creator.name.toLowerCase()} creator portrait`} fill sizes="(max-width: 760px) 80vw, 36vw"/></div><div className="creator-scene-quote"><p>{creator.category}</p><a className="text-link" data-route-transition href="#contact">Plan a collaboration <ArrowUpRight size={18}/></a></div></div></div></article>)}</section>
<CreatorFan/>
<section className="motion-title wrap"><p className="section-caption">Local voices, moving stories</p><h2>The art of<br/><em>connection.</em></h2><JharkhandMotif kind="flower"/></section><ReelShowcase/>
<ContactInvitation/>
<ContactSection/>
</main><SiteFooter/></>}

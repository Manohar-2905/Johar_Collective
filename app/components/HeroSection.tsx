import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";

type HeroSectionProps = {
  onStartCampaign: () => void;
};

const cities = ["Ranchi", "Jamshedpur", "Dhanbad", "Hazaribagh"];

export function HeroSection({ onStartCampaign }: HeroSectionProps) {
  return (
    <section id="top" className="hero-runway">
      <div className="hero-frame">
        <Image priority unoptimized fill src="/ranchi-creator.webp" alt="A creator recording a reel on her phone" />
        <div className="hero-intro">
          <div>
            <p className="eyebrow">Influencer marketing in Jharkhand</p>
            <h1>Local voices.<br /><span>Real influence.</span></h1>
            <a href="#contact" onClick={onStartCampaign} className="line-link">
              Start a campaign <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
          <div className="cities">
            <div className="city-track">
              {[0, 1].map(copy => (
                <div key={copy} aria-hidden={copy === 1}>
                  {cities.map(city => <span key={city}>{city}</span>)}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="vision">
          <p className="eyebrow">Johar Collective</p>
          <h2>
            <span><span data-reveal-line>We connect brands</span></span>{" "}
            <span><span data-reveal-line>with creators</span></span>{" "}
            <span><span data-reveal-line>across Jharkhand.</span></span>
          </h2>
          <a className="line-link" href="#work">Explore campaigns <ArrowUpRightIcon className="size-4" /></a>
        </div>
      </div>
    </section>
  );
}

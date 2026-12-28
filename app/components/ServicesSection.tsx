import { useState } from "react";

const services = [
  {
    title: "Influencer marketing",
    description: "We pair your brand with creators who reach your target customers. They show your product in use, answer common questions and give viewers a next step, like booking a demo or trying an offer.",
    links: ["Find a creator", "Plan branded reels"],
  },
  {
    title: "Launches & events",
    description: "Give people a reason to show up. We plan teaser posts before your opening, coordinate creator visits on the day and share highlights while your launch offer is live.",
    links: ["Plan a launch", "Promote an event"],
  },
  {
    title: "Press & media",
    description: "Opening a new branch or entering a new market? We prepare your announcement, pitch it to local media and coordinate interviews alongside your creator campaign.",
    links: ["Discuss press outreach", "Plan interviews"],
  },
];

export function ServicesSection({ onCampaign }: { onCampaign: () => void }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);

  return (
    <section id="services" className="service-layout">
      <div className="service-copy">
        <h2 className="section-title wipe-title">Brand promotion</h2>
        <p className="service-lead">We plan your campaign, manage creator partnerships and report on how each post performs.</p>
        {services.map((service, index) => {
          const open = expanded && index === active;
          return (
            <article className="service-row" key={service.title}>
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`service-${index}`}
                  onClick={() => { setActive(index); setExpanded(!open); }}>
                  <small>0{index + 1}</small>{service.title}
                  <span aria-hidden="true" />
                </button>
              </h3>
              <div id={`service-${index}`} className="service-detail" inert={!open}>
                <div>
                  <p>{service.description}</p>
                  <div className="service-links">
                    {service.links.map(link => (
                      <a key={link} href="#contact" onClick={onCampaign}>{link}</a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="service-stage" aria-hidden="true">
        <div data-img-scale>
          {services.map((service, index) => (
            <div className="service-photo" key={service.title} data-active={active === index} />
          ))}
        </div>
        <span>0{active + 1} / 03</span>
      </div>
    </section>
  );
}

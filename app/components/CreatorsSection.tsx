import { ArrowUpRightIcon } from "./Icons";

const ideas = [
  ["Restaurants", "Invite a creator to try your new menu and share a first-visit offer", "left"],
  ["Fashion", "Show three ways to wear one piece from your new collection", "center 20%"],
  ["Tech", "Let a creator test your phone camera in changing light", "right"],
];

export function CreatorsSection({ onCampaign }: { onCampaign: () => void }) {
  return (
    <section id="creators">
      <div className="creator-banner">
        <div>
          <p className="eyebrow">For brands</p>
          <h2>Who should introduce your brand?</h2>
          <p>Tell us what you sell and who you want to reach. We’ll recommend creators based on their audience, language and past work.</p>
          <a href="#contact" className="button" onClick={onCampaign}>
            Find creators <ArrowUpRightIcon className="size-4" />
          </a>
        </div>
      </div>
      <div className="section-light">
        <div className="ideas editorial-grid">
          <h2>Campaign ideas by industry</h2>
          <div className="idea-grid">
            {ideas.map(([theme, title, position]) => (
              <a key={theme} href="#contact" onClick={onCampaign} data-reveal>
                <div><div className="work-photo" style={{ backgroundPosition: position }} /></div>
                <h3>{title}</h3>
                <p>{theme}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

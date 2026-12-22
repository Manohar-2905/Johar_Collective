import { PageShell, FAQ } from "@/components/editorial";
import { BriefBuilder } from "@/components/interactive";
export const metadata={title:"Start a conversation | Johar Collective"};
export default function Page(){return <PageShell><header className="page-masthead contact-masthead"><h1><em>Start a conversation.</em></h1></header><section className="contact-sheet" id="contact"><h2>Your brief</h2><p>Tell us about your brand, campaign or creator profile.</p><BriefBuilder/></section><FAQ/></PageShell>}

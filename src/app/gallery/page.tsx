import { PageShell } from "@/components/editorial";
import { MomentsGallery, ReelShowcase } from "@/components/showcase";
export const metadata={title:"Gallery | Johar Collective"};
export default function Page(){return <PageShell><header className="page-masthead"><h1>Our <em>gallery.</em></h1><p>Events, behind-the-scenes moments and creator stories.</p></header><MomentsGallery/><ReelShowcase/></PageShell>}

import { createFileRoute } from '@tanstack/react-router';
import { PageHeading,ExpertCard,AppointmentBand } from '@/components/salon/common';
import { experts,pageHead } from '@/data/salon';
export const Route=createFileRoute('/team')({head:()=>pageHead('Our Experts','Meet the creative hair, makeup, skincare and nail specialists behind Veloura Studio.'),component:Team});
function Team(){return <><PageHeading eyebrow="Expert hands. Thoughtful hearts." title="The people behind your glow." description="A collective of artists, listeners and beauty specialists. Each with their own expertise; all with the same commitment to you."/><section className="container page-content"><div className="expert-grid">{experts.map(expert=><ExpertCard key={expert.name} expert={expert} detail/>)}</div><p className="demo-note mt-10">Our team profiles and professional experience are illustrative for this portfolio demonstration.</p></section><AppointmentBand/></>;}

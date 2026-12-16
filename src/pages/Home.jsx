import { useCallback, useEffect, useState } from 'react';
import { Header } from '../components/Header/Header';
import { HeroPlaque } from '../components/HeroPlaque/HeroPlaque';
import { ServicesDirectory } from '../components/ServicesDirectory/ServicesDirectory';
import { ProcessRail } from '../components/ProcessRail/ProcessRail';
import { Projects } from '../components/Projects/Projects';
import { Clients } from '../components/Clients/Clients';
import { hasClientsContent } from '../components/Clients/clientsData';
import { Skills } from '../components/Skills/Skills';
import { Contact } from '../components/Contact/Contact';
import { Footer } from '../components/Footer/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton/WhatsAppButton';
import { WelcomeIntro, shouldShowIntro } from '../components/WelcomeIntro/WelcomeIntro';
import { useSheen } from '../components/Acrylic/Acrylic';
import { useScrollAssembly } from '../components/Acrylic/useScrollAssembly';
import { about, services, projects, socials, clientMedia, googleReviews } from '../data/content';

export function Home() {
  // quem chega por um link com #secao vai direto ao conteúdo, sem a abertura
  const [showIntro, setShowIntro] = useState(() => !window.location.hash && shouldShowIntro());
  const [heroReady, setHeroReady] = useState(!showIntro);
  const startHero = useCallback(() => setHeroReady(true), []);
  const finishIntro = useCallback(() => setShowIntro(false), []);
  useSheen();
  useScrollAssembly();

  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      {showIntro && <WelcomeIntro onLeave={startHero} onDone={finishIntro} />}
      <Header
        name={about.name}
        whatsapp={socials.whatsapp}
        showClients={hasClientsContent(clientMedia, googleReviews)}
        ready={heroReady}
      />
      <main>
        <HeroPlaque
          about={about}
          services={services}
          reviews={googleReviews}
          whatsapp={socials.whatsapp}
          ready={heroReady}
        />
        <ServicesDirectory services={services} whatsapp={socials.whatsapp} />
        <ProcessRail />
        <Projects projects={projects} />
        <Clients media={clientMedia} reviews={googleReviews} />
        <Skills />
        <Contact socials={socials} />
      </main>
      <Footer name={about.name} />
      <WhatsAppButton href={socials.whatsapp} />
    </>
  );
}

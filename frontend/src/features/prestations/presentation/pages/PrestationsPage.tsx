import CtaSection from '@/core/components/CtaSection';
import Seo from '@/core/components/Seo';
import prestationAnchors from '@/core/constants/prestation-anchors';
import seo from '@/core/constants/seo';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HonorairesSection from '../components/HonorairesSection';
import PrestationSection, { type PrestationGroup } from '../components/PrestationSection';

const PRESTATIONS_INTRO =
  'Spécialisé dans la rénovation, la réhabilitation et l’amélioration énergétique du bâti existant, l’atelier LGA accompagne particuliers et professionnels à chaque étape de leur projet, de l’étude préalable jusqu’à la réalisation des travaux.';

const CONCEPTION_GROUPS: PrestationGroup[] = [
  {
    id: prestationAnchors.etudesConseil,
    title: 'Études et conseil',
    items: [
      {
        title: 'Visite conseil avant achat',
        body: 'Bénéficiez d’un regard professionnel avant l’acquisition d’un bien immobilier. Nous analysons le potentiel du lieu, les contraintes techniques et réglementaires ainsi que les possibilités d’aménagement afin de vous aider à prendre une décision éclairée.',
      },
      {
        title: 'Étude de faisabilité',
        body: 'Analyse du potentiel d’un terrain ou d’un bâtiment existant, vérification des contraintes réglementaires, techniques et budgétaires, définition des scénarios d’intervention et premières estimations du projet.',
      },
    ],
  },
  {
    id: prestationAnchors.conceptionArchitecturale,
    title: 'Conception architecturale',
    body: 'La conception constitue le cœur de notre métier. Chaque projet est développé à partir des caractéristiques du lieu, des usages et des objectifs du maître d’ouvrage afin de proposer une réponse cohérente, durable et adaptée.',
    items: [
      {
        id: prestationAnchors.renovationRehabilitation,
        title: 'Rénovation et réhabilitation',
        body: 'Valorisation du bâti existant, amélioration du confort et des performances énergétiques, restructuration des espaces et adaptation aux nouveaux usages.',
      },
      {
        id: prestationAnchors.extensionsSurelevations,
        title: 'Extensions et surélévations',
        body: 'Création de surfaces supplémentaires dans le respect de l’existant, avec une attention particulière portée à l’intégration architecturale et à la qualité des espaces.',
      },
      {
        title: 'Construction neuve',
        body: 'Conception de bâtiments adaptés aux besoins de leurs occupants, dans une recherche d’équilibre entre qualité architecturale, performance environnementale et maîtrise du budget.',
      },
      {
        id: prestationAnchors.architectureInterieure,
        title: 'Architecture intérieure',
        body: 'Réorganisation des espaces, optimisation des circulations, choix des matériaux, de l’éclairage et des ambiances afin de créer des lieux fonctionnels et harmonieux.',
      },
      {
        id: prestationAnchors.architectureCommerciale,
        title: 'Architecture commerciale',
        body: 'Conception d’espaces professionnels et commerciaux valorisant l’identité de votre activité tout en optimisant les usages et l’expérience des utilisateurs.',
      },
    ],
  },
];

const SUIVI_GROUPS: PrestationGroup[] = [
  {
    id: prestationAnchors.demarchesAdministratives,
    title: 'Démarches administratives',
    body: 'Nous prenons en charge la constitution et le suivi des dossiers nécessaires à la réalisation du projet :',
    list: [
      'Déclaration préalable',
      'Permis de construire',
      'Autorisations administratives',
      'Échanges avec les services instructeurs',
    ],
  },
  {
    id: prestationAnchors.maitriseOeuvre,
    title: 'Maîtrise d’œuvre et suivi de chantier',
    body: `Élaboration du dossier de consultation des entreprises, analyse des offres, assistance dans le choix des entreprises et accompagnement dans la mise au point des marchés de travaux.

Coordination des intervenants, suivi technique et contrôle de la conformité des travaux, suivi financier et accompagnement lors de réception finale de l’ouvrage. Nous assurons le pilotage du chantier.`,
  },
];

export default function PrestationsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <div>
      <Seo
        title={seo.prestations.title}
        description={seo.prestations.description}
        path={seo.prestations.path}
        image={seo.prestations.image}
      />
      <div className="flex flex-col gap-16 bg-lga-bg pt-20 pb-16 md:pt-24">
        <PrestationSection
          eyebrow="01 / Prestations"
          intro={PRESTATIONS_INTRO}
          groups={CONCEPTION_GROUPS}
          image="/images/prestation-conception-ville.webp"
          imageAlt="Vue urbaine — conception architecturale"
          imageWidth={591}
          imageHeight={591}
        />
        <PrestationSection
          groups={SUIVI_GROUPS}
          image="/images/prestation-service-02-maitrise.webp"
          imageAlt="Bardage bois — maîtrise d’œuvre et suivi de chantier"
          imageWidth={1500}
          imageHeight={1000}
          imageAlign="end"
          imageClassName="h-[300px]"
        />
      </div>
      <HonorairesSection />
      <CtaSection />
    </div>
  );
}

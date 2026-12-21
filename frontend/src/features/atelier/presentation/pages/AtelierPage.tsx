import CtaSection from '@/core/components/CtaSection';
import Seo from '@/core/components/Seo';
import seo from '@/core/constants/seo';
import AtelierSection from '../components/AtelierSection';

const ATELIER_LGA = `jesus javier LORENZO est architecte HMONP diplômé de l'École Technique Supérieure d'Architecture de Grenade (ETSAG) et inscrit à l'Ordre des Architectes depuis 2019. il a acquis son expérience au sein d'agences d'architecture à Grenade, Paris et Toulouse, en participant à des projets variés allant de l'équipement public à l'habitat.

Cette expérience, acquise sur des projets de différentes échelles, lui a permis de développer une approche globale du projet architectural, depuis les premières études jusqu'à la réalisation des travaux, en intégrant les enjeux techniques, environnementaux et humains qui façonnent aujourd'hui notre cadre de vie.

Animé par une architecture attentive aux usages, à la qualité des espaces et à la pérennité des constructions, il a créé l'Atelier LGA afin d'accompagner particuliers et professionnels dans leurs projets de rénovation, de réhabilitation, d'extension et de construction neuve.

Convaincu que l'architecture participe directement au bien-être de ses occupants, il accorde une attention particulière à la lumière, aux matériaux, aux proportions et aux détails de mise en œuvre. Chaque projet est conçu comme une réponse singulière, recherchant un équilibre entre fonctionnalité, qualité architecturale, maîtrise du budget et durabilité.`;

const PHILOSOPHIE = `L'atelier développe une architecture sobre, durable et sensible, avec une expertise particulière dans la rénovation et la réhabilitation du bâti existant.

Chaque projet est conçu à partir des usages, du contexte et des qualités propres du lieu afin de créer des espaces adaptés au mode de vie de leurs occupants, alliant confort, performance et qualité architecturale.

Notre démarche privilégie l'utilisation raisonnée de matériaux biosourcés et une attention constante portée à la qualité constructive. Nous recherchons pour chaque projet le juste équilibre entre budget, esthétique, confort et pérennité.

L'objectif est de concevoir des lieux cohérents, techniquement maîtrisés et durables, capables d'évoluer dans le temps tout en offrant un cadre de vie agréable et adapté aux besoins de leurs occupants.`;

const ACCOMPAGNEMENT = `Nous accompagnons nos clients de la première réflexion à la réalisation des travaux, en nous entourant de partenaires spécialisés lorsque le projet le nécessite.

Rénovation, réhabilitation, extension, surélévation ou construction neuve : chaque projet débute par une phase d'écoute et d'échange permettant de comprendre les besoins, les usages et les aspirations de ses futurs occupants.

Cette compréhension constitue le socle du projet et guide l'ensemble du processus de conception afin d'apporter des réponses adaptées, durables et cohérentes.`;

const DEROULEMENT = `Chaque projet est unique, mais notre méthode de travail repose sur un processus structuré qui permet d'accompagner nos clients de manière claire et progressive, depuis les premières réflexions jusqu'à la réception des travaux.

01 — Échange et définition du projet

Comprendre vos besoins, vos usages et vos objectifs.

02 — Étudier

Analyser le potentiel du lieu et les contraintes du projet.

03 — Conception architecturale

Développer les propositions architecturales et les choix techniques.

04 — Développement du projet et démarches administratives

Réaliser les dossiers administratifs et consulter les entreprises.

05 — Construire

Suivre les travaux et coordonner les intervenants.

06 — Livrer

Vous accompagner jusqu'à la réception du chantier.`;

const ARCHITECTE = `Faire appel à un architecte, c'est bénéficier d'un accompagnement professionnel pour concevoir un projet sur mesure, maîtriser les coûts, respecter les réglementations et garantir la qualité de réalisation des travaux.

Conception personnalisée selon vos besoins et votre mode de vie.
Optimisation des surfaces, de la lumière et des volumes.
Respect des règles d'urbanisme et accompagnement administratif.
Maîtrise du budget et des coûts de construction.
Coordination des entreprises et suivi du chantier.
Garanties professionnelles, assurances et responsabilité encadrée.

Pour approfondir le sujet, vous pouvez consulter le guide « Construire avec l'architecte » de l'Ordre des architectes :`;

export default function AtelierPage() {
  return (
    <div>
      <Seo
        title={seo.atelier.title}
        description={seo.atelier.description}
        path={seo.atelier.path}
        image={seo.atelier.image}
      />
      <AtelierSection
        blocks={[{ title: 'L’atelier LGA', body: ATELIER_LGA }]}
        image="/images/atelier-lga.webp"
        imageAlt="Jesus Javier Lorenzo — architecte, Atelier LGA"
        imageWidth={350}
        imageHeight={350}
        reverse
        background="bg"
      />
      <AtelierSection
        blocks={[
          { title: 'Philosophie de l’atelier', body: PHILOSOPHIE },
          { title: 'Notre accompagnement', body: ACCOMPAGNEMENT },
        ]}
        image="/images/atelier-philosophie.webp"
        imageAlt="Dessin architectural — philosophie de l’atelier"
        imageWidth={450}
        imageHeight={450}
        background="surface"
      />
      <AtelierSection
        blocks={[{ title: 'Déroulement d’un projet', body: DEROULEMENT }]}
        image="/images/atelier-deroulement.webp"
        imageAlt="Dessin architectural — déroulement d’un projet"
        imageWidth={362}
        imageHeight={362}
        reverse
        background="bg"
      />
      <AtelierSection
        blocks={[
          {
            title: 'Pourquoi faire appel à un architecte ?',
            body: ARCHITECTE,
          },
        ]}
        image="/images/atelier-architecte.webp"
        imageAlt="Chantier — accompagnement par un architecte"
        imageWidth={464}
        imageHeight={261}
        background="surface"
        link={{
          label: 'Construire avec l’architecte',
          href: 'https://www.architectes.org',
        }}
      />
      <CtaSection />
    </div>
  );
}

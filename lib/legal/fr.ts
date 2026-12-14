import type { LegalDict } from "./types";

const fr: LegalDict = {
  code: "fr",
  label: "Français",
  navPrivacy: "Politique de confidentialité",
  navTerms: "Conditions d'utilisation",
  back: "Retour à l'accueil",
  opTitle: "Informations légales",
  opCompany: "Société",
  opCeo: "Représentant",
  opBiz: "Numéro d'immatriculation",
  opContact: "Contact",
  opOfficer: "Responsable de la confidentialité",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "Formulaire 24 h ou lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Politique de confidentialité",
    lead: "{brand} ne recueille que les informations nécessaires à une demande de création et les supprime dès la fin de la consultation.",
    updated: "En vigueur le 13 décembre 2026",
    sections: [
      {
        h: "1. Objet",
        p: [
          "Cette politique explique comment {brand} (piworks-studio.vercel.app, le « Service »), exploité par The More Co., Ltd. (la « Société »), traite les informations que vous envoyez via le formulaire de demande disponible 24 h/24.",
          "Nous respectons les lois applicables sur la protection des données et ne recueillons que le nécessaire. En cas de modification, nous publions le changement et sa date d'entrée en vigueur sur cette page.",
        ],
      },
      {
        h: "2. Données recueillies",
        p: ["Lors d'une demande, nous recevons :"],
        ul: [
          "Obligatoire — votre nom ou celui de votre entreprise",
          "Obligatoire — e-mail ou téléphone",
          "Obligatoire — description de l'application souhaitée",
          "Obligatoire — la formule qui vous intéresse",
          "Facultatif — si vous souhaitez un appel téléphonique (uniquement si vous cochez)",
          "Automatique — langue et mode d'affichage",
        ],
        p2: [
          "Votre adresse IP et des informations sur le navigateur peuvent apparaître brièvement dans les journaux de l'hébergeur. Nous les utilisons uniquement pour faire fonctionner le Service et prévenir les abus.",
        ],
      },
      {
        h: "3. Finalités",
        p: [
          "Nous utilisons vos informations pour répondre avec un devis et la consultation, vous informer du calendrier et conserver un historique de la demande.",
          "Nous ne les utilisons ni pour la publicité ni pour le marketing, et ne les réutilisons pour aucun autre but.",
        ],
      },
      {
        h: "4. Durée de conservation",
        p: [
          "Nous supprimons vos informations sans délai à la fin de la consultation ou sur votre demande. Même si un projet dure, nous les effaçons dès qu'elles ne sont plus nécessaires.",
          "Les demandes sont stockées de façon privée (private) dans Vercel Blob, et les données en transit sont chiffrées via HTTPS. La suppression efface les fichiers stockés.",
        ],
      },
      {
        h: "5. Communication à des tiers",
        p: [
          "Nous ne vendons ni ne transmettons vos données personnelles à des tiers. Seule exception : une demande légale des autorités conformément à la loi.",
        ],
      },
      {
        h: "6. Sous-traitants et transfert international",
        p: ["Nous confions le traitement des informations au prestataire suivant pour le Service."],
        ul: [
          "Vercel Inc. — hébergement web et stockage des demandes / pays : États-Unis / données : contenu de la demande / méthode : transfert HTTPS / conservation : la durée ci-dessus",
        ],
        p2: ["Si le prestataire change, nous l'annonçons dans cette politique."],
      },
      {
        h: "7. Vos droits",
        p: [
          "Vous pouvez à tout moment demander à consulter, corriger ou supprimer vos données, ou à en suspendre le traitement.",
          "Envoyez la demande via le formulaire ou l'e-mail ci-dessous ; nous vérifions votre identité et agissons sans délai.",
        ],
      },
      {
        h: "8. Cookies et stockage du navigateur",
        p: [
          "Nous n'utilisons pas de cookies publicitaires ni de suivi. Seule la langue choisie est conservée dans le stockage du navigateur (localStorage), et elle n'est jamais envoyée au serveur.",
        ],
      },
      {
        h: "9. Connexion et paiements Pi",
        piOnly: true,
        p: [
          "Si vous vous connectez avec Pi dans le Pi Browser, nous voyons uniquement votre nom d'utilisateur Pi. Nous ne demandons jamais votre phrase de récupération (24 mots) ni votre clé privée, et ne les stockons pas.",
          "Les paiements de révision supplémentaires sont traités par Pi Network. Nous ne recevons jamais de numéro de carte ni de secret de portefeuille.",
        ],
      },
      {
        h: "10. Sécurité et mineurs",
        p: [
          "Nous protégeons vos données par le chiffrement HTTPS de bout en bout, un stockage privé des demandes, un accès administrateur minimal et une conservation minimale.",
          "Le Service ne s'adresse pas aux enfants. Nous ne recueillons pas les données d'un enfant de moins de 14 ans sans l'accord de son représentant légal et les supprimons dès que nous l'apprenons.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Conditions d'utilisation",
    lead: "{brand} transforme une idée en site web, en web app et en application Play Store. Voici comment nous travaillons, ce que cela coûte et à qui appartient le résultat.",
    updated: "En vigueur le 13 décembre 2026",
    sections: [
      {
        h: "1. Objet et définitions",
        p: [
          "Les présentes conditions régissent l'utilisation de {brand} (le « Service »), exploité par The More Co., Ltd. (la « Société »), ainsi que les droits et obligations de la Société et du client.",
          "Le « Client » est toute personne qui demande ou commande une application via le Service. Le « Livrable » désigne l'application, les écrans, le code et les réglages réalisés et remis par la Société.",
        ],
      },
      {
        h: "2. Contenu du Service",
        p: ["Nous vous aidons pour les points suivants."],
        ul: [
          "Un site one-page, une landing page ou une web app sur mesure",
          "Transformer votre site en application mobile et la publier sur Google Play",
          "Créer une application avec conception, design, développement et 12 langues",
        ],
        ulPi: [
          "Ajouter la connexion et les paiements Pi à votre site ou application existant",
          "Transformer votre site en application mobile et la publier sur Google Play",
          "Créer une application avec conception, design, développement et 12 langues",
          "Vous accompagner pour l'enregistrement sur Pi et le dépôt en boutique",
        ],
        p2: ["La consultation et le devis sont gratuits."],
      },
      {
        h: "3. Consultation et contrat",
        p: [
          "Vous envoyez votre demande via le formulaire 24 h/24 ou par e-mail ; nous l'examinons et vous envoyons un devis et un calendrier.",
          "Le contrat est formé lorsque vous acceptez le devis et le calendrier et réglez l'acompte. Nous vous montrons les maquettes avant de commencer.",
        ],
      },
      {
        h: "4. Tarifs et paiement",
        p: [
          "Les tarifs démarrent à Découverte ₩30,000~, Création ₩99,000~ et Formule complète ₩250,000~. Sur un site classique, le paiement se fait en KRW ou USD, et le montant final et le calendrier sont confirmés lors de la consultation.",
        ],
        pPi: [
          "Les tarifs sont les montants de base Découverte, Création et Formule complète convertis au taux π en direct et affichés uniquement en π.",
          "Dans une application Pi, le paiement se fait uniquement en Pi. Le montant final et le calendrier sont confirmés lors de la consultation, et le montant en π évolue avec le taux.",
        ],
      },
      {
        h: "5. Deux révisions incluses et révisions supplémentaires",
        p: [
          "Chaque formule comprend deux révisions de base. Une révision de base consiste à modifier les textes, couleurs, la disposition ou à corriger un défaut dans le périmètre convenu.",
          "Ensuite, les ajouts de fonctions ou modifications d'écran sont facturés à l'unité. Une révision supplémentaire coûte ₩10,000.",
        ],
        pPi: [
          "Chaque formule comprend deux révisions de base. Une révision de base consiste à modifier les textes, couleurs, la disposition ou à corriger un défaut dans le périmètre convenu.",
          "Ensuite, les ajouts de fonctions ou modifications d'écran sont facturés à l'unité en π, convertis depuis la base au taux en direct.",
        ],
      },
      {
        h: "6. Votre collaboration",
        p: [
          "Vous fournissez à temps les éléments, les accès aux comptes et vos retours. En cas de réponse tardive, le calendrier est décalé d'autant.",
        ],
      },
      {
        h: "7. Propriété de l'application et des comptes",
        p: [
          "L'application, le domaine et le compte Google Play vous appartiennent. Nous enregistrons le tout sous votre compte et vous remettons les droits d'administration.",
          "Vous pouvez utiliser librement le code que nous écrivons pour exploiter le livrable. Les bibliothèques open source conservent leurs propres licences.",
        ],
      },
      {
        h: "8. Studio indépendant et examen des plateformes",
        p: [
          "La Société est un studio indépendant, et non un partenaire officiel d'une plateforme. Google Play et les autres noms sont des marques de leurs titulaires, et nous ne revendiquons aucune affiliation.",
          "L'examen en boutique relève de la plateforme. Nous ne garantissons ni l'acceptation ni le classement.",
        ],
        pPi: [
          "La Société est un studio indépendant, et non un partenaire officiel de Pi Network. Pi et Google Play sont des marques de leurs titulaires, et nous ne revendiquons aucune affiliation.",
          "L'enregistrement sur Pi et l'examen en boutique relèvent des plateformes. Nous ne garantissons ni l'acceptation ni le classement.",
        ],
      },
      {
        h: "9. Calendrier, résiliation et remboursements",
        p: [
          "Les délais sont Découverte le jour même–1 jour, Création 2–4 jours et Formule complète 3–5 jours (hors examen du store). Un changement de politique, un retard d'examen ou une modification de la demande peut les allonger ; nous vous prévenons à l'avance.",
          "Vous pouvez demander l'arrêt à tout moment. L'annulation et le remboursement suivent la loi applicable et les conditions indiquées lors de la demande, et le travail déjà réalisé est réglé.",
        ],
      },
      {
        h: "10. Responsabilité et droit applicable",
        p: [
          "Sauf faute intentionnelle ou lourde, la Société n'est pas responsable des dommages indirects ni du manque à gagner résultant de l'utilisation du livrable. Ces conditions ne réduisent pas les droits que la loi vous accorde.",
          "Les présentes conditions sont régies par le droit de la République de Corée. Nous réglons les litiges par une discussion de bonne foi et publions toute modification avec sa date sur cette page. Contact : formulaire ou e-mail ci-dessous.",
        ],
      },
    ],
  },
};

export default fr;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrackTheme } from "../types/game";

const STREET_RHYMES = [
  [
    "J'traîne en bas des blocs, les yeux sur l'horizon,",
    "La prod cogne fort, j'fais trembler la cloison.",
    "Pas d'place pour le doute, on connaît le tarif,",
    "Rappeur de l'ombre devenu super actif !"
  ],
  [
    "Le bitume est chaud, le cœur s'est glacé,",
    "Dans la zone, on sait comment dépasser.",
    "On vise les sommets sans jamais plier,",
    "Dans l'histoire du rap, j'viens tout griller."
  ],
  [
    "La rue m'a appris à parler avec des actes,",
    "Pas besoin de blabla pour signer le pacte.",
    "La lune nous éclaire quand les temps sont de fer,",
    "J'veux sortir de là, rendre fière ma mère."
  ],
  [
    "Des cris dans la nuit, l'asphalte sous tension,",
    "Chaque rime est une arme, une pure invention.",
    "Trop de loups affamés rôdent autour du hall,",
    "Mais j'suis le maestro, j'reprends le contrôle."
  ]
];

const EGOTRIP_RHYMES = [
  [
    "J'débarque sur le trône, pas besoin de couronne,",
    "Quand le flow résonne, la concurrence frissonne.",
    "J'ai pris la pole position sans demander l'heure,",
    "J'suis la formule 1, vous êtes les spectateurs."
  ],
  [
    "Vos rappeurs préférés font la queue pour un feat,",
    "À chaque fois que j'kick, j'sors un putain de hit.",
    "Un coup de plume et je plie tout le jeu,",
    "J'suis le maestro, le boss, un vrai dieu."
  ],
  [
    "L'or et le diamant vont finir dans mon salon,",
    "J'fais monter la hype comme un coup de ballon.",
    "Pas de comparaison, j'suis hors catégorie,",
    "Laisse-moi t'expliquer comment s'écrit la gloire ici."
  ],
  [
    "Le micro s'enflamme quand je commence à kicken,",
    "C'est de l'art pur, pas de la soupe de chicken.",
    "J'encaisse les millions, j'distribue les claques,",
    "J'suis le boss final qui débarque dans le bac."
  ]
];

const CONSCIOUS_RHYMES = [
  [
    "La plume est lourde quand je regarde le monde,",
    "Un système de fous où la haine abonde.",
    "On court après l'or en oubliant l'humain,",
    "Mais qu'est-ce qu'on laissera à nos gosses demain ?"
  ],
  [
    "Derrière les écrans, la vérité se cache,",
    "On nous vend du rêve pendant qu'on trépasse.",
    "J'écris pour panser les blessures du ghetto,",
    "Ouvrir les esprits avant qu'il soit trop tard."
  ],
  [
    "L'éducation flanche, les quartiers s'enfoncent,",
    "Dans les grands discours, on attend la réponse.",
    "Ma musique est un cri pour ceux qu'on n'entend pas,",
    "Un phare dans la nuit pour guider nos pas."
  ],
  [
    "Le savoir est une arme, j'affûte mes phrases,",
    "Loin des clichés sales et des rimes de naze.",
    "On veut s'en sortir par le haut et la paix,",
    "Même si le chemin est plus dur que jamais."
  ]
];

const LOVE_RHYMES = [
  [
    "Dans ses yeux j'ai vu tout un monde d'étoiles,",
    "Mais nos sentiments se déchirent sous la toile.",
    "On s'aime et se hait en un quart de seconde,",
    "T'es ma plus belle rime dans ce désert de monde."
  ],
  [
    "J'ai brûlé mes nuits à chercher ton absence,",
    "Ton parfum m'obsède, redonne-moi un sens.",
    "L'amour est un art, on s'est trompé de style,",
    "Rebâtir notre histoire reste si difficile."
  ],
  [
    "On s'est promis la lune au milieu de l'enfer,",
    "Mais nos deux fiertés nous ont mis à terre.",
    "Chaque mélodie me rappelle ton sourire,",
    "J'ai écrit ce couplet pour ne pas te voir fuir."
  ],
  [
    "T'aimer c'est magique mais c'est aussi souffrir,",
    "Un film en noir et blanc qu'on refuse de finir.",
    "Ton cœur est un code que je cherche à cracker,",
    "Même si la fin de l'histoire doit me braquer."
  ]
];

const MELANCO_RHYMES = [
  [
    "La pluie tombe fine sur mes souvenirs flous,",
    "J'regarde le passé en me demandant où,",
    "Où est passée l'innocence de l'enfance,",
    "Remplacée par le silence de l'absence."
  ],
  [
    "Un goût d'amertume au fond de mon verre,",
    "Trop de regrets lourds qu'on essaie de taire.",
    "La nuit m'enveloppe de ses doutes sombres,",
    "J'avance masqué au milieu des ombres."
  ],
  [
    "J'ai écrit mes larmes sur des notes de piano,",
    "Pour oublier que la vie me serre au lasso.",
    "Une mélodie douce pour calmer la tempête,",
    "Tant de questions sans réponse dans ma tête."
  ],
  [
    "Perdu dans le vide d'une chambre froide,",
    "La solitude est une pente rude et raide.",
    "J'aimerais m'évader, trouver la lumière,",
    "Mais mes vieux démons me clouent à la terre."
  ]
];

export function generateLyrics(theme: TrackTheme, title: string): string[] {
  let list = STREET_RHYMES;
  switch (theme) {
    case TrackTheme.STREET:
      list = STREET_RHYMES;
      break;
    case TrackTheme.EGOTRIP:
      list = EGOTRIP_RHYMES;
      break;
    case TrackTheme.CONSCIENT:
      list = CONSCIOUS_RHYMES;
      break;
    case TrackTheme.AMOUR:
      list = LOVE_RHYMES;
      break;
    case TrackTheme.MELANCOLIE:
      list = MELANCO_RHYMES;
      break;
  }

  // Choose a random rhyme block
  const index = Math.floor(Math.random() * list.length);
  const coreRhyme = [...list[index]];

  // Customize with the title
  const intro = `🎙️ [Intro - Track: "${title}"]`;
  const outro = `🔥 [Outro - Maestro du Rap]`;

  return [intro, ...coreRhyme, outro];
}

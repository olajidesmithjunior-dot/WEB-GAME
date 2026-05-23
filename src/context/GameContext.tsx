/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  GameState, PlayerStats, Track, Beat, Gear, 
  MarketingCampaign, GameLog, LogType, MusicStyle, TrackTheme 
} from "../types/game";
import { generateLyrics } from "../utils/lyricsGenerator";

interface DraftTrack {
  title: string;
  theme: TrackTheme;
  genre: MusicStyle;
  beatId: string;
  beatName: string;
  step: 'writing' | 'recording' | 'ready';
  textQuality: number;
  recordingQuality: number;
  lyrics: string[];
}

interface GameContextProps {
  state: GameState;
  draft: DraftTrack | null;
  startNewDraft: (title: string, theme: TrackTheme, genre: MusicStyle, beatId: string) => boolean;
  writeDraft: () => boolean;
  recordDraft: () => boolean;
  releaseDraft: (campaignId: string) => boolean;
  cancelDraft: () => void;
  nextDay: () => void;
  buyBeat: (beatId: string) => boolean;
  upgradeGear: () => boolean;
  spendEnergyAction: (actionType: 'freestyle' | 'network' | 'showcase' | 'writing_practice') => boolean;
  resetGame: () => void;
  triggerEvent: (eventText: string, type: LogType) => void;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

// Storage key
const STORAGE_KEY = "maestro_rap_sim_save_v1";

// Initial items setup
const INITIAL_GEARS: Gear[] = [
  { id: "gear_1", name: "Chambre d'ado (Micro USB)", level: 1, price: 0, qualityBonus: 0, description: "Un micro standard USB posé sur le bureau. Un son un peu étouffé, mais gratuit !" },
  { id: "gear_2", name: "Micro Suspendu & Filtre Anti-pop", level: 2, price: 300, qualityBonus: 10, description: "Micro d'entrée de gamme XLR avec filtre anti-pop. Fini les bruits de sifflements." },
  { id: "gear_3", name: "Carte Son Scarlett & Cabine Isolée", level: 3, price: 1000, qualityBonus: 22, description: "Une interface audio de qualité et des mousses acoustiques pour isoler les voix." },
  { id: "gear_4", name: "Studio Pro Home (Traitement Intégral)", level: 4, price: 3500, qualityBonus: 40, description: "Un setup digne de ce nom avec un micro à condensateur haut de gamme et carte professionnelle." },
  { id: "gear_5", name: "Studio Professionnel 'Abbey Road Clone'", level: 5, price: 10000, qualityBonus: 65, description: "Micro mythique Neumann U87, préamplis à lampes légendaires. Le son est d'une clarté absolue." },
  { id: "gear_6", name: "Le Saint Graal (Studio Légendaire)", level: 6, price: 25000, qualityBonus: 90, description: "Console SSL analogique géante, ingénieur du son dédié aux platines. Qualité radio garantie." }
];

const INITIAL_BEATS: Beat[] = [
  { id: "beat_1", name: "Oldschool Hustler", producer: "BoomBap Boy", style: MusicStyle.BOOM_BAP, price: 0, quality: 35, purchased: true },
  { id: "beat_2", name: "Binks Trap", producer: "808 Mafia Clone", style: MusicStyle.TRAP, price: 150, quality: 48, purchased: false },
  { id: "beat_3", name: "Shadow Drill", producer: "Ghost Producer", style: MusicStyle.DRILL, price: 300, quality: 58, purchased: false },
  { id: "beat_4", name: "Cloud Paradise", producer: "SadBoyVibe", style: MusicStyle.CLOUD_RAP, price: 250, quality: 55, purchased: false },
  { id: "beat_5", name: "Afro Summer", producer: "Sunny Beats", style: MusicStyle.AFRO_BEAT, price: 200, quality: 50, purchased: false },
  { id: "beat_6", name: "Golden Plume", producer: "L'Alchimiste", style: MusicStyle.BOOM_BAP, price: 600, quality: 72, purchased: false },
  { id: "beat_7", name: "Drill de la Capitale", producer: "Frozen Beats", style: MusicStyle.DRILL, price: 1000, quality: 80, purchased: false },
  { id: "beat_8", name: "God Mode Trap", producer: "Metro Boomin Style", style: MusicStyle.TRAP, price: 1800, quality: 90, purchased: false },
  { id: "beat_9", name: "Melody Platinum", producer: "Symphonic", style: MusicStyle.CLOUD_RAP, price: 3000, quality: 96, purchased: false }
];

const INITIAL_MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  { id: "promo_1", name: "Bouche-à-oreille (Gratuit)", price: 0, hypeBonus: 2, reachMultiplier: 1.0, description: "Partager sur vos groupes Discord et spammer vos potes du lycée. Simple et gratuit." },
  { id: "promo_2", name: "Trends TikTok & Réels Instagram", price: 150, hypeBonus: 12, reachMultiplier: 1.3, description: "Créer un challenge amusant ou publier des freestyles courts avec un bon montage visuel." },
  { id: "promo_3", name: "Intégration Playlists Indé & TikTok Ads", price: 500, hypeBonus: 25, reachMultiplier: 1.7, description: "Payez des curateurs de playlists Spotify indépendants et boostez l'audience via de la pub ciblée." },
  { id: "promo_4", name: "Article Sponsorisé Médias (Booska-P / Rapelite)", price: 1600, hypeBonus: 50, reachMultiplier: 2.3, description: "Un article élogieux sur un média rap majeur pour asseoir votre crédibilité auprès des puristes." },
  { id: "promo_5", name: "Passage Planète Rap (Skyrock)", price: 6000, hypeBonus: 85, reachMultiplier: 3.8, description: "Une semaine d'antenne radio nationale. Toute la France entend vos punchlines en direct !" },
  { id: "promo_6", name: "Affichage Métro & Panel XXL à Châtelet", price: 18000, hypeBonus: 100, reachMultiplier: 6.0, description: "Une bâche géante au cœur de la capitale et des affiches dans tout le réseau de transport." }
];

const DEFAULT_STATE: GameState = {
  player: {
    technique: 20,
    charisme: 25,
    hype: 15,
    energie: 100,
    argent: 400,
    fanbase: 50,
    jours: 1
  },
  history: [],
  beats: INITIAL_BEATS,
  currentGear: INITIAL_GEARS[0],
  availableGears: INITIAL_GEARS.slice(1),
  marketingCampaigns: INITIAL_MARKETING_CAMPAIGNS,
  logs: [
    { id: "log_init", day: 1, type: LogType.INFO, text: "Bienvenue dans MAESTRO ! Vous commencez votre carrière dans votre chambre d'ado avec 400€ en poche. Écrivez votre premier morceau pour lancer votre légende !" }
  ]
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);
  const [draft, setDraft] = useState<DraftTrack | null>(null);

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Basic schema check
        if (parsed && parsed.player && Array.isArray(parsed.history)) {
          setState(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load local game save", e);
    }
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (state !== DEFAULT_STATE) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const addLog = (text: string, type: LogType = LogType.INFO) => {
    const newLog: GameLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      day: state.player.jours,
      type,
      text
    };
    setState(prev => ({
      ...prev,
      logs: [newLog, ...prev.logs].slice(0, 100) // limit logs list for performance
    }));
  };

  const startNewDraft = (title: string, theme: TrackTheme, genre: MusicStyle, beatId: string): boolean => {
    if (draft) {
      addLog("Vous avez déjà un projet en cours d'écriture ou d'enregistrement.", LogType.WARNING);
      return false;
    }

    const selectedBeat = state.beats.find(b => b.id === beatId);
    if (!selectedBeat) {
      addLog("Instrumentale introuvable.", LogType.WARNING);
      return false;
    }

    if (!selectedBeat.purchased) {
      addLog("Vous devez d'abord acheter cette instrumentale pour l'utiliser.", LogType.WARNING);
      return false;
    }

    setDraft({
      title: title.trim() || "Freestyle Sans Titre",
      theme,
      genre,
      beatId,
      beatName: selectedBeat.name,
      step: 'writing',
      textQuality: 0,
      recordingQuality: 0,
      lyrics: []
    });

    addLog(`Nouveau projet lancé : "${title}" (${theme} / ${genre}) sur l'instrumentale "${selectedBeat.name}".`, LogType.INFO);
    return true;
  };

  const writeDraft = (): boolean => {
    if (!draft || draft.step !== 'writing') return false;

    if (state.player.energie < 30) {
      addLog("Pas assez d'énergie pour écrire la maquette. Reposez-vous en passant au jour suivant.", LogType.WARNING);
      return false;
    }

    // Generate procedural lyrics
    const generatedLyrics = generateLyrics(draft.theme, draft.title);

    // Calculate writing text quality
    // Depends on technique, energy and RNG
    const randomFactor = Math.random() * 20; // 0 to 20
    const calculatedQuality = Math.round((state.player.technique * 0.6) + 40 + randomFactor);
    const textQual = Math.min(100, Math.max(15, calculatedQuality));

    setDraft(prev => {
      if (!prev) return null;
      return {
        ...prev,
        step: 'recording',
        textQuality: textQual,
        lyrics: generatedLyrics
      };
    });

    // Update player energy and slightly increase technique on practice
    setState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        energie: Math.max(0, prev.player.energie - 30),
        technique: Math.min(100, prev.player.technique + 0.5) // small boost per song wrote
      }
    }));

    addLog(`Vous avez terminé d'écrire les paroles de "${draft.title}". Qualité d'écriture évaluée à ${textQual}% !`, LogType.SUCCESS);
    return true;
  };

  const recordDraft = (): boolean => {
    if (!draft || draft.step !== 'recording') return false;

    if (state.player.energie < 30) {
      addLog("Pas assez d'énergie pour enregistrer la maquette. Reposez-vous en passant au jour suivant.", LogType.WARNING);
      return false;
    }

    // GDD Formula: Qualité finale = (Technique + Matériel Studio) * Qualité du texte 
    // We scale it proportionally:
    // technique (1-100) and gearBonus (0-90) can total up to 190.
    const gearBonus = state.currentGear.qualityBonus;
    const baseSum = state.player.technique + gearBonus; // max 190
    
    // Scale factor to translate physical capability to multiplier
    // A beginner with 20 technique + 0 gear = 20. Advanced with 100 technique + 90 gear = 190.
    // If we multiply by (textQuality / 100):
    // Standard level 1: 20 * (50/100) = 10. Max level 6: 190 * (100/100) = 190.
    // Let's normalize it so high levels land near 100%, and add small RNG element.
    const mathQuality = (baseSum) * (draft.textQuality / 100); // 1 to 190
    // Standardize to 100
    let finalQuality = Math.round((mathQuality / 1.5) * (0.9 + Math.random() * 0.25));
    finalQuality = Math.min(100, Math.max(10, finalQuality));

    setDraft(prev => {
      if (!prev) return null;
      return {
        ...prev,
        step: 'ready',
        recordingQuality: finalQuality
      };
    });

    setState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        energie: Math.max(0, prev.player.energie - 30)
      }
    }));

    addLog(`Session de studio terminée ! "${draft.title}" est enregistré et mixé avec brio. Qualité finale : ${finalQuality}% (Matériel bonus : +${gearBonus}).`, LogType.SUCCESS);
    return true;
  };

  const releaseDraft = (campaignId: string): boolean => {
    if (!draft || draft.step !== 'ready') return false;

    const campaign = state.marketingCampaigns.find(c => c.id === campaignId);
    if (!campaign) {
      addLog("Campagne marketing invalide.", LogType.WARNING);
      return false;
    }

    if (state.player.argent < campaign.price) {
      addLog(`Pas assez d'argent pour la campagne "${campaign.name}" (Requis : ${campaign.price}€).`, LogType.WARNING);
      return false;
    }

    // Consume campaign cost
    // Add campaign hype instantly
    const newHype = Math.min(100, state.player.hype + campaign.hypeBonus);

    // --- STREAM CALCULATOR (WEEK 1 SPECIFIC ALGORITHM) ---
    // Combined stats: Hype + Fanbase + Quality + Campaign Reach
    // Base potential from local listeners (fanbase)
    const basePotential = (state.player.fanbase * 0.4) + 30;
    
    // Hype factor (0 to 100 translates to 1.0x to 6.0x multiplier)
    const hypeFactor = 1.0 + (newHype * 0.05);

    // Quality factor (recordingQuality out of 100, exponential boost for great songs)
    // 50 quality is standard 1.0x, 100 quality is 2.8x, 20 quality is 0.25x
    const qualityFactor = Math.pow(draft.recordingQuality / 50, 1.6);

    // Controlled Random RNG (+/- 20% luck)
    const rngFactor = 0.8 + Math.random() * 0.4;

    // Campaign effect
    const reachMultiplier = campaign.reachMultiplier;

    // Final streams week 1 estimate
    const rawStreams = Math.round(basePotential * hypeFactor * qualityFactor * reachMultiplier * rngFactor);
    const finalWeek1Streams = Math.max(15, rawStreams);

    // Create the Track item
    const newTrack: Track = {
      id: `track_${Date.now()}`,
      title: draft.title,
      theme: draft.theme,
      genre: draft.genre,
      beatId: draft.beatId,
      beatName: draft.beatName,
      textQuality: draft.textQuality,
      recordingQuality: draft.recordingQuality,
      marketingCampaignId: campaignId,
      releasedDay: state.player.jours,
      streams: finalWeek1Streams,
      weeklyStreams: [finalWeek1Streams],
      certification: 'none',
      lyrics: draft.lyrics
    };

    // Calculate cert instantly on launch in case week 1 is explosive!
    if (newTrack.streams >= 500000) {
      newTrack.certification = 'diamond';
    } else if (newTrack.streams >= 100000) {
      newTrack.certification = 'platinum';
    } else if (newTrack.streams >= 50000) {
      newTrack.certification = 'gold';
    }

    // Calculate new fanbase growth from this launch
    // Fanbase growth is driven by streams and player charisme
    const fanbaseGained = Math.round((finalWeek1Streams * 0.08) * (1 + state.player.charisme / 100));
    const newFanbase = state.player.fanbase + fanbaseGained;

    // Update state
    setState(prev => {
      // Find instrument used, spend it from inventory or keep it? 
      // In professional setups, prods are expensive licensing assets, so we make them single-use or reusable?
      // Let's make beats single-use or multi-use? Multi-use beats is more fun for players as they can write multiple tracks on them if they like, but let's make them reusable to prevent blocking players!
      
      const updatedHistory = [...prev.history, newTrack];
      
      return {
        ...prev,
        player: {
          ...prev.player,
          argent: prev.player.argent - campaign.price,
          hype: newHype,
          fanbase: newFanbase
        },
        history: updatedHistory
      };
    });

    // Custom alerts depending on success
    let resultMessage = `Félicitations ! "${draft.title}" est disponible sur Spotify ! Semaine 1 incroyable : ${finalWeek1Streams.toLocaleString()} streams !`;
    let resType = LogType.RELEASE;
    if (newTrack.certification !== 'none') {
      resultMessage += ` Événement national: Votre single obtient un disque de ${newTrack.certification.toUpperCase()} dès sa sortie ! 🏆`;
      resType = LogType.SUCCESS;
    }
    
    addLog(resultMessage, resType);
    addLog(`Votre fanbase passe à ${newFanbase.toLocaleString()} auditeurs (+${fanbaseGained} nouveaux fans).`, LogType.INFO);

    // Reset draft
    setDraft(null);
    return true;
  };

  const cancelDraft = () => {
    if (draft) {
      addLog(`Projet "${draft.title}" annulé par l'artiste.`, LogType.WARNING);
      setDraft(null);
    }
  };

  const nextDay = () => {
    // Advancing days resets energy, processes ongoing streams from back catalog, decays Hype
    const currentDay = state.player.jours;
    const nextJ = currentDay + 1;

    // 1. Decay Hype: hype decays by 5-10% because of lack of novel noise, but drops slower with active tracks 
    const activeTracksCount = state.history.filter(t => (nextJ - t.releasedDay) < 30).length;
    const rawDecay = 4 - Math.min(3, activeTracksCount * 0.5);
    const newHype = Math.min(100, Math.max(0, state.player.hype - Math.round(rawDecay)));

    // 2. Catalog Streams Processing
    // Tracks generate continuing streams each week/day, decaying progressively
    // Week 1 is launched at 100%, each day of week 1 translates. To model day-by-day or week-by-week decay simply:
    // When nextDay is clicked, we can simulate daily royalties and streams
    let dailyRoyalties = 0;
    let dailyStreamsIncrement = 0;
    
    const updatedHistory = state.history.map(track => {
      const daysSinceRelease = nextJ - track.releasedDay;
      if (daysSinceRelease <= 0) return track;

      // Decay mechanics
      // Week 1 (day 1-7): already loaded first week on launch. Let's add daily spill streams
      // Day 8-14 (Week 2): generates 60% of original week 1 streams split across 7 days
      // Day 15-21 (Week 3): 35% of original week 1
      // Day 22-28 (Week 4): 15% of original
      // Day 29+ (Standard catalog): 3% of original week 1 streams per week split daily
      let currentWeekMultiplier = 0.05; // residual daily stream rate as % of original week 1
      
      if (daysSinceRelease <= 7) {
        currentWeekMultiplier = 0.12; // first week residual echo
      } else if (daysSinceRelease <= 14) {
        currentWeekMultiplier = 0.08; // second week decay
      } else if (daysSinceRelease <= 21) {
        currentWeekMultiplier = 0.04;
      } else if (daysSinceRelease <= 28) {
        currentWeekMultiplier = 0.02;
      } else {
        // Flat catalog listening
        currentWeekMultiplier = 0.005;
      }

      const generatedToday = Math.round(track.weeklyStreams[0] * currentWeekMultiplier * (0.85 + Math.random() * 0.3));
      const dailyEarned = generatedToday * 0.0035; // 0.0035€ per stream

      dailyRoyalties += dailyEarned;
      dailyStreamsIncrement += generatedToday;

      const newTotalStreams = track.streams + generatedToday;
      
      // Update certifications
      let cert: 'none' | 'gold' | 'platinum' | 'diamond' = track.certification;
      if (newTotalStreams >= 500000 && cert !== 'diamond') {
        cert = 'diamond';
      } else if (newTotalStreams >= 100000 && cert !== 'platinum' && cert !== 'diamond') {
        cert = 'platinum';
      } else if (newTotalStreams >= 50000 && cert !== 'none' && cert !== 'gold') {
        cert = 'gold';
      }

      return {
        ...track,
        streams: newTotalStreams,
        certification: cert
      };
    });

    // Check if new certifications were achieved to dispatch nice alerts
    updatedHistory.forEach((track, idx) => {
      const oldTrack = state.history[idx];
      if (oldTrack && track.certification !== oldTrack.certification) {
        // upgraded!
        addLog(`🏆 CERTIFICATION ! Votre single "${track.title}" est maintenant certifié Disque de ${track.certification.toUpperCase()} avec ${track.streams.toLocaleString()} streams !`, LogType.SUCCESS);
      }
    });

    // 3. Energy refilled fully to 100
    const newEnergie = 100;

    // 4. Update core stats
    let updatedArgent = state.player.argent + dailyRoyalties;
    
    // 5. Random Career Event (30% chance every day)
    let eventLog = "";
    let eventType = LogType.INFO;
    
    if (Math.random() < 0.28) {
      const eventsList = [
        {
          desc: "Un de vos freestyles de chambre devient viral sur Twitter ! Votre hype s'envole !",
          apply: (s: PlayerStats) => {
            s.hype = Math.min(100, s.hype + 18);
            s.fanbase = Math.round(s.fanbase + 120 + Math.random() * 80);
          },
          type: LogType.SUCCESS
        },
        {
          desc: "Un blog rap influent descend votre dernier couplet. Votre image en prend un coup.",
          apply: (s: PlayerStats) => {
            s.hype = Math.max(0, s.hype - 10);
          },
          type: LogType.WARNING
        },
        {
          desc: "Session d'écriture nocturne inspirée : vous gagnez de la technique !",
          apply: (s: PlayerStats) => {
            s.technique = Math.min(100, s.technique + 3.5);
            s.energie = Math.max(30, s.energie - 20); // spent energy on write
          },
          type: LogType.INFO
        },
        {
          desc: "Un showcase improvisé dans votre quartier vous rapporte du cash et du public.",
          apply: (s: PlayerStats) => {
            s.argent += 180;
            s.fanbase += 110;
            s.hype = Math.min(100, s.hype + 5);
          },
          type: LogType.MONEY
        },
        {
          desc: "Un beatmaker lycéen vous offre une prod de qualité moyenne !",
          apply: (s: PlayerStats, beats: Beat[]) => {
            // Find non-purchased, make one free
            const unpurchased = beats.filter(b => !b.purchased);
            if (unpurchased.length > 0) {
              const b = unpurchased[Math.floor(Math.random() * unpurchased.length)];
              b.purchased = true;
              eventLog += ` (${b.name} ajoutée)`;
            }
          },
          type: LogType.SUCCESS
        },
        {
          desc: "Un internaute crée un meme viral sur un de vos tics de langage. Votre fanbase augmente !",
          apply: (s: PlayerStats) => {
            s.fanbase = Math.round(s.fanbase * 1.05) + 35;
            s.hype = Math.min(100, s.hype + 10);
            s.charisme = Math.min(100, s.charisme + 2);
          },
          type: LogType.SUCCESS
        },
        {
          desc: "Vous achetez des vêtements de designer pour soigner votre style sur les réseaux.",
          apply: (s: PlayerStats) => {
            s.argent = Math.max(0, s.argent - 250);
            s.charisme = Math.min(100, s.charisme + 5);
          },
          type: LogType.MONEY
        }
      ];

      const chosenEvent = eventsList[Math.floor(Math.random() * eventsList.length)];
      // Clone stats to mutate safely
      const statsClone = { ...state.player };
      const beatsClone = state.beats.map(b => ({ ...b }));
      
      chosenEvent.apply(statsClone, beatsClone);
      
      eventLog = chosenEvent.desc;
      eventType = chosenEvent.type;
      
      // Merge values back
      setState(prev => ({
        ...prev,
        player: {
          ...statsClone,
          jours: nextJ,
          hype: statsClone.hype, // keep inside bounds
          energie: 100 // full refill
        },
        beats: beatsClone,
        history: updatedHistory
      }));
    } else {
      // Standard day advance
      setState(prev => ({
        ...prev,
        player: {
          ...prev.player,
          jours: nextJ,
          energie: newEnergie,
          hype: newHype,
          argent: updatedArgent
        },
        history: updatedHistory
      }));
    }

    // Logging daily results
    let dailyReport = `Jour ${nextJ} : L'artiste commence un nouveau jour avec une énergie restaurée.`;
    if (dailyStreamsIncrement > 0) {
      dailyReport += ` Vos anciens morceaux ont généré +${dailyStreamsIncrement.toLocaleString()} streams (+${dailyRoyalties.toFixed(2)}€ de droits d'auteur).`;
    }
    addLog(dailyReport, LogType.INFO);

    if (eventLog) {
      setTimeout(() => {
        addLog(`📢 ÉVÉNEMENT : ${eventLog}`, eventType);
      }, 50);
    }
  };

  const buyBeat = (beatId: string): boolean => {
    const beatIndex = state.beats.findIndex(b => b.id === beatId);
    if (beatIndex === -1) return false;

    const beat = state.beats[beatIndex];
    if (beat.purchased) {
      addLog("Vous possédez déjà cette instrumentale.", LogType.WARNING);
      return false;
    }

    if (state.player.argent < beat.price) {
      addLog(`Argent insuffisant pour acheter l'instrumentale "${beat.name}" (${beat.price}€ requis).`, LogType.WARNING);
      return false;
    }

    setState(prev => {
      const updatedBeats = [...prev.beats];
      updatedBeats[beatIndex] = { ...beat, purchased: true };
      return {
        ...prev,
        player: {
          ...prev.player,
          argent: prev.player.argent - beat.price
        },
        beats: updatedBeats
      };
    });

    addLog(`Vous avez acheté l'instrumentale "${beat.name}" par ${beat.producer} pour ${beat.price}€. Qualité de la prod : ${beat.quality}%.`, LogType.MONEY);
    return true;
  };

  const upgradeGear = (): boolean => {
    if (state.availableGears.length === 0) {
      addLog("Votre studio est déjà équipé du matériel le plus performant du jeu !", LogType.WARNING);
      return false;
    }

    const nextGear = state.availableGears[0];
    if (state.player.argent < nextGear.price) {
      addLog(`Pas assez d'argent pour acheter ${nextGear.name} (${nextGear.price}€ requis).`, LogType.WARNING);
      return false;
    }

    setState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        argent: prev.player.argent - nextGear.price
      },
      currentGear: nextGear,
      availableGears: prev.availableGears.slice(1)
    }));

    addLog(`STUDIO AMÉLIORÉ : Vous avez acheté "${nextGear.name}" pour ${nextGear.price}€ ! Bonus de qualité d'enregistrement permanent de +${nextGear.qualityBonus}%.`, LogType.SUCCESS);
    return true;
  };

  const spendEnergyAction = (actionType: 'freestyle' | 'network' | 'showcase' | 'writing_practice'): boolean => {
    const currentEnergie = state.player.energie;

    let energyCost = 0;
    let successMsg = "";
    let moneyGained = 0;
    let fanbaseGained = 0;
    let charismeGained = 0;
    let techniqueGained = 0;
    let hypeGained = 0;

    switch (actionType) {
      case "freestyle":
        energyCost = 35;
        if (currentEnergie < energyCost) break;
        hypeGained = Math.round(5 + Math.random() * 8);
        charismeGained = parseFloat((0.2 + Math.random() * 0.4).toFixed(2));
        fanbaseGained = Math.round(10 + Math.random() * 40);
        successMsg = `Vous avez publié un freestyle d'enfer sur les réseaux ! (+${hypeGained} Hype, +${charismeGained} Charisme, +${fanbaseGained} fans)`;
        break;

      case "network":
        energyCost = 15;
        if (currentEnergie < energyCost) break;
        fanbaseGained = Math.round(8 + Math.random() * 20);
        hypeGained = 2;
        successMsg = `Vous avez pris du temps pour répondre aux commentaires et envoyer des démos à des blogueurs indés. (+${fanbaseGained} fans, +2 Hype)`;
        break;

      case "showcase":
        energyCost = 50;
        if (currentEnergie < energyCost) break;
        if (state.player.technique < 25 || state.player.hype < 12) {
          addLog("Vous n'êtes pas assez populaire ou expérimenté pour faire un showcase. Développez votre technique (>25) et votre Hype (>12) d'abord !", LogType.WARNING);
          return false;
        }
        // Base income scaled with fanbase and hype
        moneyGained = Math.round((100 + Math.random() * 150) * (1 + state.player.hype / 100));
        fanbaseGained = Math.round(40 + Math.random() * 100);
        hypeGained = 6;
        successMsg = `Showcase dans un bar ou MJC locale terminé ! L'ambiance était incroyable. (+${moneyGained}€, +${fanbaseGained} nouveaux fans, +6 Hype)`;
        break;

      case "writing_practice":
        energyCost = 25;
        if (currentEnergie < energyCost) break;
        techniqueGained = parseFloat((1.0 + Math.random() * 1.5).toFixed(2));
        successMsg = `Vous avez passé des heures à décortiquer des rimes complexes de rap de vieux sage. (+${techniqueGained} Technique)`;
        break;
    }

    if (energyCost === 0) return false;
    if (currentEnergie < energyCost) {
      addLog(`Pas d'énergie suffisante (${currentEnergie}/${energyCost}) pour réaliser cette action de carrière. Reposez-vous !`, LogType.WARNING);
      return false;
    }

    setState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        energie: prev.player.energie - energyCost,
        hype: Math.min(100, prev.player.hype + hypeGained),
        charisme: Math.min(100, prev.player.charisme + charismeGained),
        technique: Math.min(100, prev.player.technique + techniqueGained),
        fanbase: prev.player.fanbase + fanbaseGained,
        argent: prev.player.argent + moneyGained
      }
    }));

    addLog(successMsg, moneyGained > 0 ? LogType.MONEY : LogType.SUCCESS);
    return true;
  };

  const triggerEvent = (text: string, type: LogType) => {
    addLog(text, type);
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    setDraft(null);
    addLog("Votre manager a déchiré tous vos anciens contrats : Nouvelle carrière réinitialisée !", LogType.INFO);
  };

  return (
    <GameContext.Provider value={{
      state,
      draft,
      startNewDraft,
      writeDraft,
      recordDraft,
      releaseDraft,
      cancelDraft,
      nextDay,
      buyBeat,
      upgradeGear,
      spendEnergyAction,
      resetGame,
      triggerEvent
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}

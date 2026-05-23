/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum MusicStyle {
  TRAP = "Trap",
  BOOM_BAP = "Boom Bap",
  DRILL = "Drill",
  CLOUD_RAP = "Cloud Rap",
  AFRO_BEAT = "Afro Trap"
}

export enum TrackTheme {
  STREET = "Street (La rue)",
  EGOTRIP = "Egotrip (Le meilleur)",
  CONSCIENT = "Conscient (La société)",
  AMOUR = "Amour & Cœur brisé",
  MELANCOLIE = "Mélancolie & Spleen"
}

export enum LogType {
  SUCCESS = "success",
  INFO = "info",
  RELEASE = "release",
  MONEY = "money",
  WARNING = "warning"
}

export interface PlayerStats {
  technique: number;     // 1 to 100 (Flow, lyrics depth)
  charisme: number;      // 1 to 100 (Image, multiplier for hype and promo)
  hype: number;          // 0 to 100 (Dynamic, drops over time)
  energie: number;       // 0 to 100 (Reset daily or partially restored)
  argent: number;        // Wallet in euros
  fanbase: number;       // Number of loyal listeners
  jours: number;         // Day counter (time in the career)
}

export interface Beat {
  id: string;
  name: string;
  producer: string;
  style: MusicStyle;
  price: number;
  quality: number;       // 10 to 100
  purchased: boolean;
}

export interface Gear {
  id: string;
  name: string;
  level: number;
  price: number;
  qualityBonus: number;  // Added to recording quality calculation
  description: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  price: number;
  hypeBonus: number;
  reachMultiplier: number;
  description: string;
}

export interface Track {
  id: string;
  title: string;
  theme: TrackTheme;
  genre: MusicStyle;
  beatId: string;
  beatName: string;
  textQuality: number;        // Result of writing action
  recordingQuality: number;   // Final calculation quality (text + studio upgrade + technique)
  marketingCampaignId: string | null;
  releasedDay: number;
  streams: number;            // Total streams
  weeklyStreams: number[];    // Weekly stream history
  certification: 'none' | 'gold' | 'platinum' | 'diamond';
  lyrics: string[];           // Generated humorous/poetic rap bars
}

export interface GameLog {
  id: string;
  day: number;
  type: LogType;
  text: string;
}

export interface GameState {
  player: PlayerStats;
  history: Track[];
  beats: Beat[];
  currentGear: Gear;
  availableGears: Gear[];
  marketingCampaigns: MarketingCampaign[];
  logs: GameLog[];
}

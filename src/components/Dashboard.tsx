/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { 
  MusicStyle, TrackTheme, LogType, Beat, Gear, MarketingCampaign 
} from "../types/game";
import { 
  Music, Mic, Flame, Battery, Coins, Users, Award, 
  ChevronRight, Sparkles, Check, AlertTriangle, Plus, 
  Trash2, Radio, Wrench, Calendar, ListMusic, LogOut, 
  BookOpen, Smile, Volume2, TrendingUp, RefreshCw
} from "lucide-react";

export default function Dashboard() {
  const {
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
    resetGame
  } = useGame();

  // Navigation states within our single-view layout (Tabs)
  const [activeTab, setActiveTab] = useState<'studio' | 'beats' | 'gear' | 'actions' | 'discography'>('studio');
  
  // Create single inputs state
  const [newTitle, setNewTitle] = useState("");
  const [newTheme, setNewTheme] = useState<TrackTheme>(TrackTheme.STREET);
  const [newStyle, setNewStyle] = useState<MusicStyle>(MusicStyle.TRAP);
  const [selectedBeatId, setSelectedBeatId] = useState<string>("");
  const [selectedPromoId, setSelectedPromoId] = useState<string>("promo_1");
  const [selectedWikiTrackId, setSelectedWikiTrackId] = useState<string | null>(null);
  
  // Reset draft fields when selected beat changes or beat purchased
  const purchasedBeats = state.beats.filter(b => b.purchased);
  
  // Help auto-select the first purchased beat if nothing is selected
  React.useEffect(() => {
    if (purchasedBeats.length > 0 && !selectedBeatId) {
      setSelectedBeatId(purchasedBeats[0].id);
    }
  }, [purchasedBeats, selectedBeatId]);

  const handleStartDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBeatId) return;
    const success = startNewDraft(newTitle, newTheme, newStyle, selectedBeatId);
    if (success) {
      setNewTitle("");
    }
  };

  // Helper to color logs
  const getLogStyle = (type: LogType) => {
    switch (type) {
      case LogType.SUCCESS:
        return "text-green-400 border-l-2 border-green-500 pl-2 bg-green-950/20";
      case LogType.WARNING:
        return "text-rose-400 border-l-2 border-rose-500 pl-2 bg-rose-950/20";
      case LogType.MONEY:
        return "text-amber-400 border-l-2 border-amber-500 pl-2 bg-amber-950/20";
      case LogType.RELEASE:
        return "text-cyan-400 border-l-2 border-cyan-500 pl-2 bg-cyan-950/20";
      default:
        return "text-neutral-300 border-l-2 border-neutral-600 pl-2";
    }
  };

  // Helper for certifications
  const renderCertBadge = (cert: 'none' | 'gold' | 'platinum' | 'diamond') => {
    switch (cert) {
      case 'gold':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/30 px-2 py-0.5 rounded-full">
            <Award className="w-3 px-0 h-3" /> OR
          </span>
        );
      case 'platinum':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-300/10 text-slate-200 border border-slate-300/30 px-2 py-0.5 rounded-full">
            <Award className="w-3 px-0 h-3" /> PLATINE
          </span>
        );
      case 'diamond':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-cyan-400/10 text-cyan-400 border border-cyan-400/35 animate-pulse px-2 py-0.5 rounded-full">
            <Award className="w-3 px-0 h-3" /> DIAMANT
          </span>
        );
      default:
        return null;
    }
  };

  const selectedWikiTrack = state.history.find(t => t.id === selectedWikiTrackId);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-rose-500/30 transition-all duration-300">
      
      {/* GLOW BACKGROUND EFFECT */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* TOP HEADER PANELS */}
      <header className="sticky top-0 z-40 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-rose-600 to-amber-500 p-2.5 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.4)]">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              MAESTRO <span className="text-[10px] uppercase font-mono bg-rose-500/20 text-rose-400 border border-rose-500/35 px-1.5 py-0.5 rounded">BETA SIM</span>
            </h1>
            <p className="text-xs text-neutral-400">Gérez votre légende dans le rap de France.</p>
          </div>
        </div>

        {/* TIME CONTROLS & NEXT DAY ACTIONS */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3.5 py-1.5 rounded-xl font-mono text-sm shadow-inner">
            <Calendar className="w-4 h-4 text-rose-500" />
            <span className="text-neutral-400">Jour :</span>
            <span className="text-white font-bold">{state.player.jours}</span>
          </div>

          <button 
            onClick={nextDay}
            className="flex items-center gap-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-semibold px-5 py-2 rounded-xl transition-all shadow-[0_4px_16px_rgba(225,29,72,0.30)] hover:scale-[1.03] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Jour Suivant</span>
          </button>
        </div>
      </header>

      {/* STATS BAR GRID */}
      <section className="bg-neutral-900/40 border-b border-neutral-900/80 p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* ARGENT */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide">Épargne</p>
            <p className="text-lg font-bold text-amber-400 font-mono">{state.player.argent.toLocaleString()} €</p>
          </div>
        </div>

        {/* FANBASE */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <div className="p-2.5 bg-cyan-500/10 rounded-xl text-cyan-400">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide">Fanbase (Auditeurs)</p>
            <p className="text-lg font-bold text-white font-mono">{state.player.fanbase.toLocaleString()}</p>
          </div>
        </div>

        {/* HYPE */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" /> Hype
            </p>
            <span className="text-xs font-mono font-bold text-orange-400">{state.player.hype}%</span>
          </div>
          <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-orange-500 to-rose-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${state.player.hype}%` }}
            />
          </div>
        </div>

        {/* ENERGY */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide flex items-center gap-1">
              <Battery className="w-3.5 h-3.5 text-emerald-500" /> Énergie
            </p>
            <span className="text-xs font-mono font-bold text-emerald-400">{state.player.energie}%</span>
          </div>
          <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${
                state.player.energie > 50 ? 'bg-emerald-500' : state.player.energie > 20 ? 'bg-amber-500' : 'bg-rose-500 animate-pulse'
              }`}
              style={{ width: `${state.player.energie}%` }}
            />
          </div>
        </div>

        {/* TECHNIQUE */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <div className="p-2.5 bg-rose-500/10 rounded-xl text-rose-400">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide">Technique (Rimes/Flow)</p>
            <p className="text-lg font-bold text-white font-mono">{state.player.technique.toFixed(1)}/100</p>
          </div>
        </div>

        {/* CHARISME */}
        <div className="bg-neutral-900/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <div className="p-2.5 bg-violet-500/10 rounded-xl text-violet-400">
            <Smile className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wide">Image & Charisme</p>
            <p className="text-lg font-bold text-white font-mono">{state.player.charisme.toFixed(1)}/100</p>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT SPLIT */}
      <main className="flex-1 p-6 grid grid-cols-1 xl:grid-cols-4 gap-6 max-w-[1700px] w-full mx-auto">
        
        {/* LEFT COLUMN: NAVIGATION AND ACTION VIEW */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          
          {/* BOTTOM-LEVEL TABS */}
          <div className="flex flex-wrap gap-2 border-b border-neutral-900 pb-2">
            <button
              id="tab-studio"
              onClick={() => setActiveTab('studio')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'studio' 
                  ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20 shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Studio & Enregistrement</span>
            </button>
            <button
              id="tab-actions"
              onClick={() => setActiveTab('actions')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'actions' 
                  ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20 shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Actions & Promo Réseaux</span>
            </button>
            <button
              id="tab-beats"
              onClick={() => setActiveTab('beats')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'beats' 
                  ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20 shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>Achat Instrumentales ({state.beats.filter(b=>b.purchased).length})</span>
            </button>
            <button
              id="tab-gear"
              onClick={() => setActiveTab('gear')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'gear' 
                  ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20 shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Équiper le Studio</span>
            </button>
            <button
              id="tab-discography"
              onClick={() => setActiveTab('discography')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'discography' 
                  ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20 shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              <ListMusic className="w-4 h-4" />
              <span>Ma Discographie ({state.history.length})</span>
            </button>
          </div>

          {/* ACTIVE VIEW CARD */}
          <div className="bg-neutral-900/30 border border-neutral-900/80 rounded-3xl p-6 min-h-[450px] shadow-lg flex flex-col">
            
            {/* 1. STUDIO VIEW */}
            {activeTab === 'studio' && (
              <div className="flex-1 flex flex-col">
                {!draft ? (
                  // START WORKSTATION VIEW
                  <div className="flex-1 flex flex-col">
                    <div className="mb-6">
                      <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                        <Plus className="w-5 h-5 text-rose-500" /> Initier un Nouveau Projet Musical
                      </h2>
                      <p className="text-sm text-neutral-400 mt-1">
                        Pour lancer un titre, concevez d'abord le concept. Vous écrirez puis l'enregistrerez ensuite.
                      </p>
                    </div>

                    {purchasedBeats.length === 0 ? (
                      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-neutral-950/40 rounded-2xl border border-dashed border-neutral-800">
                        <AlertTriangle className="w-10 h-10 text-amber-500 mb-2" />
                        <h3 className="font-semibold text-white">Aucune instrumentale disponible !</h3>
                        <p className="text-xs text-neutral-400 text-center max-w-sm mt-1 mb-4">
                          Vous n'avez plus de prods achetées en stock. Achetez de nouveaux beats inspirants dans le shop pour pouvoir composer.
                        </p>
                        <button
                          onClick={() => setActiveTab('beats')}
                          className="bg-neutral-900 hover:bg-neutral-850 text-rose-400 text-xs border border-rose-500/30 px-4 py-2 rounded-xl transition-all"
                        >
                          S'approvisionner en Beats
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleStartDraft} className="space-y-6 flex-1 max-w-2xl">
                        {/* Title input */}
                        <div>
                          <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-2 font-semibold">Titre du Single</label>
                          <input 
                            type="text" 
                            required
                            placeholder="ex: Bande Organisée, Tout m'en rappelle, Boite Noire..."
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-850 hover:border-neutral-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 rounded-xl px-4 py-3 outline-none text-white font-medium text-sm transition-all"
                          />
                        </div>

                        {/* Theme and style selectors */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-2 font-semibold">Thème du Morceau</label>
                            <select 
                              value={newTheme} 
                              onChange={(e) => setNewTheme(e.target.value as TrackTheme)}
                              className="w-full bg-neutral-950 border border-neutral-850 hover:border-neutral-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 rounded-xl px-4 py-3 outline-none text-white text-sm transition-all"
                            >
                              {Object.values(TrackTheme).map(t => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-2 font-semibold">Style Vibe</label>
                            <select 
                              value={newStyle} 
                              onChange={(e) => setNewStyle(e.target.value as MusicStyle)}
                              className="w-full bg-neutral-950 border border-neutral-850 hover:border-neutral-800 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 rounded-xl px-4 py-3 outline-none text-white text-sm transition-all"
                            >
                              {Object.values(MusicStyle).map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Beats Selection */}
                        <div>
                          <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-2 font-semibold">
                            Sélectionner une Instrumentale (Achetée)
                          </label>
                          <div className="grid grid-cols-1 gap-2.5 max-h-[160px] overflow-y-auto pr-2">
                            {purchasedBeats.map(b => (
                              <button
                                key={b.id}
                                type="button"
                                onClick={() => setSelectedBeatId(b.id)}
                                className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left border text-xs transition-all ${
                                  selectedBeatId === b.id 
                                    ? 'bg-rose-500/10 border-rose-500/50 text-white' 
                                    : 'bg-neutral-950/60 border-neutral-850 hover:border-neutral-800 text-neutral-300'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <Music className="w-4 h-4 text-rose-400 shrink-0" />
                                  <div>
                                    <p className="font-semibold">{b.name} <span className="text-[10px] text-neutral-400">({b.style})</span></p>
                                    <p className="text-[10px] text-neutral-500">Auteur : {b.producer} | Qualité : {b.quality}%</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {selectedBeatId === b.id && <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="pt-2 border-t border-neutral-900 flex justify-between">
                          <button
                            type="button"
                            onClick={() => setActiveTab('beats')}
                            className="text-neutral-400 hover:text-white text-xs px-3 py-1 bg-neutral-950 rounded-lg border border-neutral-850 hover:border-neutral-700 transition"
                          >
                            + Obtenir d'autres Prods
                          </button>

                          <button
                            type="submit"
                            className="bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition shadow-[0_4px_12px_rgba(225,29,72,0.2)]"
                          >
                            Lancer le projet
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ) : (
                  // DRAFT PIPELINE STEPS
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-6">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest uppercase bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded border border-rose-500/25">
                          En cours de Production
                        </span>
                        <h2 className="text-xl font-extrabold text-white mt-1.5 flex items-center gap-2">
                          "{draft.title}" <span className="text-sm font-normal text-neutral-400">- {draft.theme}</span>
                        </h2>
                        <p className="text-xs text-neutral-500 mt-1">
                          Style : {draft.genre} | Instrumentale : {draft.beatName}
                        </p>
                      </div>

                      <button
                        onClick={cancelDraft}
                        title="Annuler le projet en cours"
                        className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-rose-400 px-3 py-1.5 bg-neutral-950 rounded-lg border border-neutral-850 hover:border-neutral-800 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Annuler</span>
                      </button>
                    </div>

                    {/* PIPELINE NAVIGATION GRAPHIC */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      {/* Step 1: Writing */}
                      <div className={`p-4 rounded-xl border text-center relative ${
                        draft.step === 'writing' 
                          ? 'bg-rose-950/20 border-rose-500 text-white' 
                          : 'bg-neutral-950 text-neutral-300 border-neutral-850 opacity-60'
                      }`}>
                        <div className="mx-auto w-6 h-6 flex items-center justify-center rounded-full bg-rose-600 text-white text-[10px] font-bold font-mono shadow mb-1">1</div>
                        <p className="text-xs font-semibold">Écriture des paroles</p>
                        <p className="text-[9px] text-neutral-500 mt-0.5">Coût : 30 Énergie</p>
                        {draft.textQuality > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 bg-green-500 text-black rounded-full p-0.5"><Check className="w-3 h-3 font-bold" /></span>
                        )}
                      </div>

                      {/* Step 2: Recording */}
                      <div className={`p-4 rounded-xl border text-center relative ${
                        draft.step === 'recording' 
                          ? 'bg-rose-950/20 border-rose-500 text-white' 
                          : draft.step === 'ready' ? 'bg-neutral-950 border-neutral-850 text-neutral-300 relative' : 'bg-neutral-950 text-neutral-300 border-neutral-850 opacity-60'
                      }`}>
                        <div className="mx-auto w-6 h-6 flex items-center justify-center rounded-full bg-rose-600 text-white text-[10px] font-bold font-mono shadow mb-1">2</div>
                        <p className="text-xs font-semibold">Enregistrement Studio</p>
                        <p className="text-[9px] text-neutral-500 mt-0.5">Coût : 30 Énergie</p>
                        {draft.recordingQuality > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 bg-green-500 text-black rounded-full p-0.5"><Check className="w-3 h-3 font-bold" /></span>
                        )}
                      </div>

                      {/* Step 3: Launch */}
                      <div className={`p-4 rounded-xl border text-center ${
                        draft.step === 'ready' 
                          ? 'bg-rose-950/30 border-rose-500 text-white animate-pulse' 
                          : 'bg-neutral-950 text-neutral-300 border-neutral-850 opacity-60'
                      }`}>
                        <div className="mx-auto w-6 h-6 flex items-center justify-center rounded-full bg-rose-600 text-white text-[10px] font-bold font-mono shadow mb-1">3</div>
                        <p className="text-xs font-semibold">Promotion & Distribution</p>
                        <p className="text-[9px] text-neutral-500 mt-0.5">Coût variable</p>
                      </div>
                    </div>

                    {/* DRAFT STATE DETAIL PANEL */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      {/* Left: Interactive Actions */}
                      <div className="bg-neutral-950/40 p-5 rounded-2xl border border-neutral-850 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide font-mono text-neutral-200">
                            Studio Workbench
                          </h3>

                          {draft.step === 'writing' && (
                            <div className="space-y-4">
                              <p className="text-xs text-neutral-400">
                                Prenez votre carnet d'écriture et commencez à coucher vos rimes. Cet acte augmente votre technique et calibre la profondeur littéraire de votre œuvre.
                              </p>
                              <div className="p-3 bg-neutral-900 border border-neutral-850/50 rounded-xl">
                                <span className="text-[10px] font-mono text-neutral-500">STAT SAVED</span>
                                <p className="text-xs text-neutral-300 font-medium">Technique de l'artiste : {state.player.technique}/100</p>
                              </div>
                              <button
                                onClick={writeDraft}
                                disabled={state.player.energie < 30}
                                className="w-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:hover:bg-rose-600 text-white font-semibold text-xs py-3 px-4 rounded-xl transition flex items-center justify-center gap-2"
                              >
                                <Mic className="w-4 h-4" />
                                <span>Rédiger les Textes (Auteur : -30 Énergie)</span>
                              </button>
                            </div>
                          )}

                          {draft.step === 'recording' && (
                            <div className="space-y-4">
                              <p className="text-xs text-neutral-400">
                                Vos textes sont parfaits (<span className="text-emerald-400 font-semibold">{draft.textQuality}% de qualité de plume</span>). Montez dans la cabine de studio !
                              </p>
                              <div className="space-y-2">
                                <div className="p-3 bg-neutral-900 border border-neutral-850 text-xs rounded-xl flex justify-between">
                                  <span className="text-neutral-400">Plume originale :</span>
                                  <span className="font-semibold text-rose-400">{draft.textQuality}%</span>
                                </div>
                                <div className="p-3 bg-neutral-900 border border-neutral-850 text-xs rounded-xl flex justify-between">
                                  <span className="text-neutral-400">Qualité du micro ({state.currentGear.name}) :</span>
                                  <span className="font-semibold text-rose-400">+{state.currentGear.qualityBonus}%</span>
                                </div>
                              </div>
                              <button
                                onClick={recordDraft}
                                disabled={state.player.energie < 30}
                                className="w-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:hover:bg-rose-600 text-white font-semibold text-xs py-3 px-4 rounded-xl transition flex items-center justify-center gap-2"
                              >
                                <Radio className="w-4 h-4 animate-pulse" />
                                <span>Enregistrer au Micro (Studio : -30 Énergie)</span>
                              </button>
                            </div>
                          )}

                          {draft.step === 'ready' && (
                            <div className="space-y-4">
                              <p className="text-xs text-neutral-400">
                                Votre chef d'œuvre est dans la boite ! Qualité sonore finale calculée : <span className="text-yellow-400 font-bold">{draft.recordingQuality}%</span>. 
                              </p>
                              <p className="text-[11px] text-neutral-500 mt-1">
                                Choisissez la stratégie de promotion pour distribuer ce single de légende :
                              </p>

                              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                                {state.marketingCampaigns.map(c => {
                                  const disabled = state.player.argent < c.price;
                                  return (
                                    <button
                                      key={c.id}
                                      onClick={() => setSelectedPromoId(c.id)}
                                      disabled={disabled}
                                      type="button"
                                      className={`w-full text-left p-3 rounded-xl border text-xs transition flex justify-between items-center ${
                                        selectedPromoId === c.id 
                                          ? 'bg-rose-500/10 border-rose-500/50 text-white' 
                                          : disabled 
                                            ? 'bg-neutral-950/20 border-neutral-900 opacity-40 text-neutral-500 cursor-not-allowed'
                                            : 'bg-neutral-950 border-neutral-850/60 hover:border-neutral-800 text-neutral-300'
                                      }`}
                                    >
                                      <div>
                                        <p className="font-bold flex items-center gap-1.5 justify-start">
                                          {c.name} 
                                          <span className="text-[10px] font-mono font-normal text-rose-400">({c.price} €)</span>
                                        </p>
                                        <p className="text-[9px] text-neutral-500 mt-0.5">{c.description}</p>
                                      </div>
                                      <div className="text-right shrink-0">
                                        <p className="text-[10px] text-green-400">Hype +{c.hypeBonus}</p>
                                        <p className="text-[9px] text-cyan-400">Reach x{c.reachMultiplier}</p>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>

                              <button
                                onClick={() => releaseDraft(selectedPromoId)}
                                className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-xs py-3.5 px-4 rounded-xl transition shadow-[0_5px_15px_rgba(239,68,68,0.25)] flex items-center justify-center gap-2"
                              >
                                <Sparkles className="w-4 h-4 animate-spin-slow" />
                                <span>DISTRIBUER LE TUBE</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {state.player.energie < 30 && draft.step !== 'ready' && (
                          <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/25 rounded-xl flex items-center gap-2 text-xs text-rose-400">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>Séance bloquée : Vous êtes épuisé (Énergie &lt; 30). Cliquez sur "Jour Suivant" pour recharger à 100%.</span>
                          </div>
                        )}
                      </div>

                      {/* Right: Dynamic Visual Lyrics Output / Sound Waves Mock */}
                      <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 flex flex-col">
                        <div className="flex items-center justify-between mb-4 border-b border-neutral-900 pb-2.5">
                          <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Volume2 className="w-4 h-4 text-rose-500 animate-pulse" /> Écoute Virtuelle & Paroles
                          </span>
                          <span className="text-[10px] bg-neutral-900 px-2 py-0.5 rounded font-mono text-neutral-400">
                            PROD. {draft.beatName}
                          </span>
                        </div>

                        {draft.lyrics && draft.lyrics.length > 0 ? (
                          <div className="flex-1 flex flex-col justify-between">
                            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                              {draft.lyrics.map((b, i) => (
                                <p 
                                  key={i} 
                                  className={`text-xs font-mono font-medium leading-relaxed ${
                                    i === 0 ? 'text-amber-400 font-semibold italic' : 
                                    i === draft.lyrics.length - 1 ? 'text-rose-400 font-semibold italic' : 'text-neutral-300'
                                  }`}
                                >
                                  {b}
                                </p>
                              ))}
                            </div>

                            {/* Simulated acoustic equalizer bar */}
                            <div className="mt-4 pt-3 border-t border-neutral-900 flex items-center gap-1 h-8">
                              <div className="bg-rose-500 h-2/3 w-1.5 rounded animate-playback-1" />
                              <div className="bg-rose-600 h-full w-1.5 rounded animate-playback-2" />
                              <div className="bg-amber-400 h-4/5 w-1.5 rounded animate-playback-3" />
                              <div className="bg-orange-500 h-1/2 w-1.5 rounded animate-playback-4" />
                              <div className="bg-neutral-800 h-1/3 w-1.5 rounded animate-pulse" />
                              <div className="bg-cyan-500 h-4/5 w-1.5 rounded animate-playback-2" />
                              <div className="bg-rose-500 h-full w-1.5 rounded animate-playback-3" />
                              <span className="text-[10px] font-mono text-neutral-500 ml-auto">Simulated Audio Track active</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex-1 flex flex-col items-center justify-center text-center py-10 opacity-45">
                            <BookOpen className="w-10 h-10 text-neutral-600 mb-2" />
                            <p className="text-xs text-neutral-400 max-w-xs">Vos créations littéraires s'afficheront ici une fois la plume trempée dans l'encre.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. CAREER ACTIONS PANEL */}
            {activeTab === 'actions' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-rose-500" /> Actions Quotidiennes (Vie d'un Artiste)
                  </h2>
                  <p className="text-sm text-neutral-450 mt-1">
                    Gagnez de l'audience, améliorez vos stats et financez vos maquettes en dépensant intelligemment votre jauge d'énergie.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Option 1: Practice rhyming */}
                  <div className="bg-neutral-950/60 border border-neutral-850 p-5 rounded-2xl hover:border-neutral-800 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-white text-sm">Entraîner son Flow / Écritures</h3>
                        <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded font-mono font-semibold">-25 Énergie</span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-2">
                        Passez des heures à décortiquer les classiques du rap américain et français pour affûter vos figures de style.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center bg-neutral-950">
                      <span className="text-xs font-mono text-green-400">+1.0 à +2.5 Technique</span>
                      <button
                        onClick={() => spendEnergyAction('writing_practice')}
                        disabled={state.player.energie < 25}
                        className="bg-neutral-900 border border-neutral-800 hover:border-rose-500/50 hover:text-white text-xs font-semibold px-4 py-2 rounded-xl text-rose-400 transition"
                      >
                        Pratiquer
                      </button>
                    </div>
                  </div>

                  {/* Option 2: Social media video */}
                  <div className="bg-neutral-950/60 border border-neutral-850 p-5 rounded-2xl hover:border-neutral-800 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-white text-sm">Publier un Freestyle Vidéo</h3>
                        <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded font-mono font-semibold">-35 Énergie</span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-2">
                        Filmez un couplet bien énergique face caméra devant votre miroir de chambre pour faire monter la hype chez vos abonnés.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center bg-neutral-950">
                      <span className="text-xs font-mono text-cyan-400">+Hype, +Charisme, +Fans</span>
                      <button
                        onClick={() => spendEnergyAction('freestyle')}
                        disabled={state.player.energie < 35}
                        className="bg-neutral-900 border border-neutral-800 hover:border-rose-500/50 hover:text-white text-xs font-semibold px-4 py-2 rounded-xl text-rose-400 transition"
                      >
                        Publier
                      </button>
                    </div>
                  </div>

                  {/* Option 3: Manage community */}
                  <div className="bg-neutral-950/60 border border-neutral-850 p-5 rounded-2xl hover:border-neutral-800 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-white text-sm">Gérer les réseaux & DM</h3>
                        <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded font-mono font-semibold">-15 Énergie</span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-2">
                        Prenez le temps de répondre à vos fans, de créer des posts humoristiques et d'entretenir vos contacts avec les blogs indés.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center bg-neutral-950">
                      <span className="text-xs font-mono text-white">+8 à +20 Fans, +2 Hype</span>
                      <button
                        onClick={() => spendEnergyAction('network')}
                        disabled={state.player.energie < 15}
                        className="bg-neutral-900 border border-neutral-800 hover:border-rose-500/50 hover:text-white text-xs font-semibold px-4 py-2 rounded-xl text-rose-400 transition"
                      >
                        Discuter
                      </button>
                    </div>
                  </div>

                  {/* Option 4: Local Showcase */}
                  <div className="bg-neutral-950/60 border border-neutral-850 p-5 rounded-2xl hover:border-neutral-800 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-white text-sm">Faire un Showcase de quartier</h3>
                        <span className="text-xs bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded font-mono font-semibold">-50 Énergie</span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-2">
                        Montez sur scène dans un café-concert ou une petite MJC locale. Exige une réputation minimale de rappeur solide (Technique &gt; 25, Hype &gt; 12).
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center bg-neutral-950">
                      <span className="text-xs font-mono text-amber-400">+100€ à +300€, +Fans</span>
                      <button
                        onClick={() => spendEnergyAction('showcase')}
                        disabled={state.player.energie < 50 || state.player.technique < 25 || state.player.hype < 12}
                        className="bg-neutral-900 border border-neutral-800 hover:border-rose-500/50 hover:text-white text-xs font-semibold px-4 py-2 rounded-xl text-rose-400 disabled:opacity-30 disabled:hover:border-neutral-800 transition"
                      >
                        Chanter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. BEATS MARKETPLACE SHOP */}
            {activeTab === 'beats' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                      <Music className="w-5 h-5 text-rose-500" /> Le Beatmaker Marketplace
                    </h2>
                    <p className="text-sm text-neutral-400 mt-1">
                      Achetez des licences de prods pour vos futurs singles. Les prods achetées sont conservées à vie.
                    </p>
                  </div>
                  <span className="text-xs bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-xl font-mono">
                    Solde : <span className="text-amber-400 font-bold">{state.player.argent} €</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {state.beats.map(beat => (
                    <div 
                      key={beat.id} 
                      className={`p-4 rounded-2xl border flex flex-col justify-between transition ${
                        beat.purchased 
                          ? 'bg-neutral-950/40 border-green-500/15 relative text-neutral-400' 
                          : 'bg-neutral-950 border-neutral-850 hover:border-neutral-800 text-white'
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] uppercase font-mono tracking-widest bg-neutral-900 p-1 rounded border border-neutral-850">
                              {beat.style}
                            </span>
                            <h3 className="font-bold text-sm text-white mt-1.5">{beat.name}</h3>
                          </div>
                          {beat.purchased ? (
                            <span className="text-[10px] font-mono font-semibold text-green-400 bg-green-950/30 px-2.5 py-1 rounded-full border border-green-950 flex items-center gap-1">
                              Disponible
                            </span>
                          ) : (
                            <span className="text-xs font-mono font-bold text-amber-400">{beat.price} €</span>
                          )}
                        </div>

                        <p className="text-xs text-neutral-550 mt-2">
                          Producteur : <span className="text-neutral-350">{beat.producer}</span>
                        </p>
                        
                        {/* Quality slider representation */}
                        <div className="mt-3.5">
                          <div className="flex justify-between text-[10px] font-mono uppercase text-neutral-500 mb-1">
                            <span>Qualité Prod</span>
                            <span className="text-neutral-350 font-bold">{beat.quality}%</span>
                          </div>
                          <div className="h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-rose-500 rounded-full" 
                              style={{ width: `${beat.quality}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-end">
                        {beat.purchased ? (
                          <span className="text-[10px] text-neutral-500 italic">Dispo dans le Studio</span>
                        ) : (
                          <button
                            onClick={() => buyBeat(beat.id)}
                            disabled={state.player.argent < beat.price}
                            className={`text-xs font-bold px-4 py-2 rounded-xl transition ${
                              state.player.argent >= beat.price
                                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                                : 'bg-neutral-900 border border-neutral-850 text-neutral-500 cursor-not-allowed'
                            }`}
                          >
                            Acquérir Licences
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. UPGRADE GEAR PANEL */}
            {activeTab === 'gear' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-rose-500" /> Matériel & Cabine d'Enregistrement
                  </h2>
                  <p className="text-sm text-neutral-450 mt-1">
                    Équipez votre studio indépendant pour augmenter drastiquement la qualité finale de vos enregistrements et percer plus facilement.
                  </p>
                </div>

                {/* CURRENT GEAR DETAIL */}
                <div className="p-5 rounded-2xl bg-neutral-950/40 border border-neutral-850 flex flex-col md:flex-row gap-6 items-center">
                  <div className="p-4 bg-rose-500/10 rounded-2xl text-rose-500 shrink-0">
                    <Mic className="w-10 h-10" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] uppercase tracking-widest font-mono text-neutral-500">NIVEAU ACTUEL</span>
                    <h3 className="text-lg font-bold text-white mt-1">{state.currentGear.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1.5 max-w-xl">{state.currentGear.description}</p>
                    <div className="mt-3.5 inline-flex items-center gap-2 text-xs text-green-400 font-mono">
                      <Check className="w-4 h-4" />
                      <span>Bonus Qualité permanente : +{state.currentGear.qualityBonus}% aux enregistrements</span>
                    </div>
                  </div>
                </div>

                {/* NEXT UPGRADE AVAILABLE */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-3 font-mono">
                    Prochaine amélioration disponible
                  </h3>

                  {state.availableGears.length > 0 ? (
                    (() => {
                      const next = state.availableGears[0];
                      const canAfford = state.player.argent >= next.price;
                      return (
                        <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-750 transition flex flex-col md:flex-row justify-between items-center gap-6">
                          <div>
                            <span className="text-[10px] uppercase font-mono text-amber-500">AMÉLIORATION NIVEAU {next.level}</span>
                            <h4 className="font-bold text-white text-base mt-1">{next.name}</h4>
                            <p className="text-xs text-neutral-450 mt-1 max-w-xl">{next.description}</p>
                            <div className="mt-2 text-xs font-mono text-cyan-400">
                              Amélioration permanente de qualité audio : <span className="font-bold underline">+{next.qualityBonus}%</span>
                            </div>
                          </div>

                          <div className="text-center shrink-0 w-full md:w-auto">
                            <p className="text-lg font-bold font-mono text-amber-400 mb-2">{next.price.toLocaleString()} €</p>
                            <button
                              onClick={upgradeGear}
                              disabled={!canAfford}
                              className={`w-full md:w-auto font-bold text-xs px-6 py-3 rounded-xl transition ${
                                canAfford
                                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-[0_4px_12px_rgba(225,29,72,0.2)]'
                                  : 'bg-neutral-900 border border-neutral-850 text-neutral-500 cursor-not-allowed'
                              }`}
                            >
                              Acheter l'équipement
                            </button>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="p-6 text-center text-xs text-neutral-500 italic border border-dashed border-neutral-800 rounded-xl bg-neutral-950/20">
                      Félicitations ! Vous possédez déjà le nec plus ultra de la technologie moderne du son !
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. USER DISCOGRAPHY */}
            {activeTab === 'discography' && (
              <div className="space-y-6 flex-1 flex flex-col">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <ListMusic className="w-5 h-5 text-rose-500" /> Catalogue & Discographie de l'Artiste
                  </h2>
                  <p className="text-sm text-neutral-400 mt-1">
                    Retrouvez tout votre historique de sorties, gérez vos ventes de droits musicaux et ré-écoutez vos morceaux cultes.
                  </p>
                </div>

                {state.history.length === 0 ? (
                  <div className="flex-1 flex flex-col justify-center items-center py-12 text-center bg-neutral-950/30 rounded-2xl border border-dashed border-neutral-800">
                    <Music className="w-12 h-12 text-neutral-600 mb-3 animate-pulse" />
                    <h3 className="font-semibold text-white">Aucun morceau au catalogue</h3>
                    <p className="text-xs text-neutral-500 max-w-xs mt-1">
                      Votre album est vierge. Filez dans le Studio d'enregistrement lancer votre premier single légendaire !
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Tracks List Sidebar */}
                    <div className="lg:col-span-1 space-y-2 max-h-[380px] overflow-y-auto pr-2">
                      {state.history.map(track => {
                        const isSelected = track.id === selectedWikiTrackId;
                        return (
                          <button
                            key={track.id}
                            onClick={() => setSelectedWikiTrackId(track.id)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex justify-between items-center ${
                              isSelected
                                ? 'bg-rose-500/10 border-rose-500 text-white'
                                : 'bg-neutral-950/50 border-neutral-850 hover:border-neutral-800 text-neutral-300'
                            }`}
                          >
                            <div className="truncate pr-2">
                              <p className="font-semibold text-white truncate">"{track.title}"</p>
                              <p className="text-[10px] text-neutral-500 mt-0.5 truncate">{track.genre} • {track.theme}</p>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                              {renderCertBadge(track.certification)}
                              <span className="font-mono text-neutral-400 font-semibold">{track.streams.toLocaleString()} ST</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Track Lyric Sheet Wiki view */}
                    <div className="lg:col-span-2 bg-neutral-950/60 border border-neutral-800 p-5 rounded-2xl flex flex-col">
                      {selectedWikiTrack ? (
                        <div className="flex flex-col h-full justify-between">
                          <div>
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-neutral-900 pb-3.5 mb-4">
                              <div>
                                <h3 className="text-base font-bold text-white">"{selectedWikiTrack.title}"</h3>
                                <p className="text-xs text-neutral-400 mt-0.5">
                                  Lancé au Jour {selectedWikiTrack.releasedDay} • Prod : {selectedWikiTrack.beatName}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                {renderCertBadge(selectedWikiTrack.certification)}
                                <span className="text-[10px] font-mono bg-neutral-900 text-cyan-400 px-2.5 py-1 rounded border border-neutral-850">
                                  Total : {selectedWikiTrack.streams.toLocaleString()} streams
                                </span>
                              </div>
                            </div>

                            <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                              {selectedWikiTrack.lyrics && selectedWikiTrack.lyrics.length > 0 ? (
                                selectedWikiTrack.lyrics.map((b, i) => (
                                  <p key={i} className="text-xs font-mono text-neutral-300 leading-relaxed font-semibold">
                                    {b}
                                  </p>
                                ))
                              ) : (
                                <p className="text-xs text-neutral-550 italic">Pas de paroles conservées.</p>
                              )}
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between text-[10px] text-neutral-500 font-mono">
                            <span>Plume : {selectedWikiTrack.textQuality}%</span>
                            <span>Mix audio : {selectedWikiTrack.recordingQuality}%</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col justify-center items-center text-center py-12 opacity-60">
                          <BookOpen className="w-10 h-10 text-neutral-600 mb-2" />
                          <p className="text-xs text-neutral-400">Sélectionnez l'un de vos morceaux cultes à gauche pour ré-ouvrir le carnet de paroles de l'album !</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: JOURNAL / LIVE LOGS AND MANAGER ADVISORIES */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          {/* MANAGER TIPS CARD */}
          <div className="bg-neutral-900/40 border border-neutral-900/80 rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5 mb-2.5 font-mono">
              <Smile className="w-4 h-4 animate-bounce" /> L'Avis de votre Manager
            </h3>
            
            <div className="text-xs text-neutral-400 space-y-2 leading-relaxed">
              <p>
                "Yo frérot ! Si tu veux péter les scores et viser des disques d'Or ou des singles de Diamant, écoute bien ça :"
              </p>
              <ul className="list-disc list-inside space-y-1 mt-1 text-neutral-300 font-medium">
                <li><span className="text-rose-400 font-semibold font-mono">Pense à la Hype !</span> Plus elle baisse, plus tes streams s'effondrent.</li>
                <li><span className="text-amber-400 font-semibold font-mono">Achète du matos !</span> Un micro pro à condensateur donne un gros boost de qualité permanente.</li>
                <li><span className="text-violet-400 font-semibold font-mono">Soigne ton écriture !</span> Pour une plume d'excellence, entraîne-toi sur l'action de technique.</li>
              </ul>
            </div>
          </div>

          {/* REALTIME MANAGER'S DIARY */}
          <div className="bg-neutral-900/40 border border-neutral-900/80 rounded-3xl p-5 flex flex-col h-[520px] shadow-lg">
            <div className="flex justify-between items-center mb-4 border-b border-neutral-900 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2 font-mono">
                <Radio className="w-4 h-4 text-rose-500 animate-pulse" /> Journal de Bord
              </h3>
              <span className="text-[9px] font-mono tracking-widest bg-neutral-950 border border-neutral-800 text-neutral-500 py-1 px-2.5 rounded">
                LIVE RECAP
              </span>
            </div>

            {/* LOGS WRAPPER WITH CUSTOM SCROLLBAR */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1.5 text-xs text-left max-h-[420px]">
              {state.logs.map(log => (
                <div key={log.id} className={`p-3 rounded-xl border border-neutral-900 flex flex-col gap-1 transition ${getLogStyle(log.type)}`}>
                  <div className="flex justify-between items-center bg-transparent">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-neutral-500">JOUR {log.day}</span>
                    <span className="text-[8px] font-mono uppercase bg-neutral-900 px-1 py-0.2 rounded text-neutral-400">
                      {log.type}
                    </span>
                  </div>
                  <p className="leading-relaxed font-medium">{log.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* DANGEROUS RESET ZONE BUTTON */}
          <div className="flex justify-end pr-2 pt-2">
            <button
              onClick={() => {
                if (window.confirm("Êtes-vous certain de vouloir réinitialiser l'aventure MAESTRO ? Tout votre historique et votre or seront détruits !")) {
                  resetGame();
                }
              }}
              className="text-[9px] font-mono uppercase text-neutral-600 hover:text-rose-600 flex items-center gap-1.5 tracking-wider transition-all"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Réinitialiser la Carrière</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

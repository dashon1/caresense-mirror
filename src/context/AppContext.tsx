// CareSense Mirror - App Context
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  PersonProfile,
  ObservationLog,
  CareEvent,
  SignalDictionaryEntry,
  ComfortPlan,
  CareTeamNote,
  PatternInsight,
  AppSettings
} from '../types';
import * as storage from '../lib/storage';
import { runPatternAnalysis } from '../lib/patterns';

interface AppContextType {
  // Profile
  profile: PersonProfile | null;
  setProfile: (profile: PersonProfile) => void;

  // Observations
  observations: ObservationLog[];
  addObservation: (observation: ObservationLog) => void;
  refreshObservations: () => void;

  // Care Events
  careEvents: CareEvent[];
  addCareEvent: (event: CareEvent) => void;
  refreshCareEvents: () => void;

  // Signal Dictionary
  signalEntries: SignalDictionaryEntry[];
  addSignalEntry: (entry: SignalDictionaryEntry) => void;
  refreshSignalEntries: () => void;

  // Comfort Plans
  comfortPlans: ComfortPlan[];
  addComfortPlan: (plan: ComfortPlan) => void;
  refreshComfortPlans: () => void;

  // Care Team Notes
  careTeamNotes: CareTeamNote[];
  addCareTeamNote: (note: CareTeamNote) => void;
  refreshCareTeamNotes: () => void;

  // Pattern Insights
  patternInsights: PatternInsight[];
  refreshPatternInsights: () => void;

  // Settings
  settings: AppSettings;
  updateSettings: (settings: AppSettings) => void;

  // Utility
  isFirstTime: boolean;
  refreshAll: () => void;
  clearAll: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfileState] = useState<PersonProfile | null>(null);
  const [observations, setObservations] = useState<ObservationLog[]>([]);
  const [careEvents, setCareEvents] = useState<CareEvent[]>([]);
  const [signalEntries, setSignalEntries] = useState<SignalDictionaryEntry[]>([]);
  const [comfortPlans, setComfortPlans] = useState<ComfortPlan[]>([]);
  const [careTeamNotes, setCareTeamNotes] = useState<CareTeamNote[]>([]);
  const [patternInsights, setPatternInsights] = useState<PatternInsight[]>([]);
  const [settings, setSettings] = useState<AppSettings>(storage.DEFAULT_SETTINGS);
  const [isFirstTime, setIsFirstTime] = useState(true);

  // Load data on mount
  useEffect(() => {
    refreshAll();
    setIsFirstTime(storage.isFirstTimeUser());
  }, []);

  const setProfile = (newProfile: PersonProfile) => {
    storage.saveProfile(newProfile);
    setProfileState(newProfile);
    setIsFirstTime(false);
  };

  const addObservation = (observation: ObservationLog) => {
    storage.saveObservation(observation);
    setObservations(prev => [...prev, observation]);
    // Refresh patterns after new observation
    setTimeout(() => refreshPatternInsights(), 100);
  };

  const addCareEvent = (event: CareEvent) => {
    storage.saveCareEvent(event);
    setCareEvents(prev => [...prev, event]);
    // Refresh patterns after new event
    setTimeout(() => refreshPatternInsights(), 100);
  };

  const addSignalEntry = (entry: SignalDictionaryEntry) => {
    storage.saveSignalEntry(entry);
    setSignalEntries(prev => [...prev, entry]);
  };

  const addComfortPlan = (plan: ComfortPlan) => {
    storage.saveComfortPlan(plan);
    setComfortPlans(prev => [...prev, plan]);
  };

  const addCareTeamNote = (note: CareTeamNote) => {
    storage.saveCareTeamNote(note);
    setCareTeamNotes(prev => [...prev, note]);
  };

  const refreshObservations = () => {
    setObservations(storage.getObservations());
  };

  const refreshCareEvents = () => {
    setCareEvents(storage.getCareEvents());
  };

  const refreshSignalEntries = () => {
    setSignalEntries(storage.getSignalEntries());
  };

  const refreshComfortPlans = () => {
    setComfortPlans(storage.getComfortPlans());
  };

  const refreshCareTeamNotes = () => {
    setCareTeamNotes(storage.getCareTeamNotes());
  };

  const refreshPatternInsights = () => {
    if (profile) {
      const patterns = runPatternAnalysis(profile.id);
      storage.updatePatternInsights(patterns);
      setPatternInsights(patterns);
    }
  };

  const updateSettings = (newSettings: AppSettings) => {
    storage.saveSettings(newSettings);
    setSettings(newSettings);
  };

  const refreshAll = () => {
    setProfileState(storage.getProfile());
    setObservations(storage.getObservations());
    setCareEvents(storage.getCareEvents());
    setSignalEntries(storage.getSignalEntries());
    setComfortPlans(storage.getComfortPlans());
    setCareTeamNotes(storage.getCareTeamNotes());
    setSettings(storage.getSettings());
    setIsFirstTime(storage.isFirstTimeUser());

    // Refresh patterns if profile exists
    const currentProfile = storage.getProfile();
    if (currentProfile) {
      const patterns = runPatternAnalysis(currentProfile.id);
      storage.updatePatternInsights(patterns);
      setPatternInsights(patterns);
    }
  };

  const clearAll = () => {
    storage.clearAllData();
    setProfileState(null);
    setObservations([]);
    setCareEvents([]);
    setSignalEntries([]);
    setComfortPlans([]);
    setCareTeamNotes([]);
    setPatternInsights([]);
    setSettings(storage.DEFAULT_SETTINGS);
    setIsFirstTime(true);
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        observations,
        addObservation,
        refreshObservations,
        careEvents,
        addCareEvent,
        refreshCareEvents,
        signalEntries,
        addSignalEntry,
        refreshSignalEntries,
        comfortPlans,
        addComfortPlan,
        refreshComfortPlans,
        careTeamNotes,
        addCareTeamNote,
        refreshCareTeamNotes,
        patternInsights,
        refreshPatternInsights,
        settings,
        updateSettings,
        isFirstTime,
        refreshAll,
        clearAll
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
// CareSense Mirror - Local Storage Utilities
import {
  PersonProfile,
  ObservationLog,
  CareEvent,
  SignalDictionaryEntry,
  ComfortPlan,
  CareTeamNote,
  PatternInsight,
  HandoffSummary,
  AppSettings
} from '../types';

const STORAGE_KEYS = {
  PROFILE: 'caresense_profile',
  OBSERVATIONS: 'caresense_observations',
  CARE_EVENTS: 'caresense_care_events',
  SIGNAL_DICTIONARY: 'caresense_signal_dictionary',
  COMFORT_PLANS: 'caresense_comfort_plans',
  CARE_TEAM_NOTES: 'caresense_care_team_notes',
  PATTERN_INSIGHTS: 'caresense_pattern_insights',
  HANDOFF_SUMMARIES: 'caresense_handoff_summaries',
  SETTINGS: 'caresense_settings'
} as const;

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Profile functions
export const saveProfile = (profile: PersonProfile): void => {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
};

export const getProfile = (): PersonProfile | null => {
  const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
  return data ? JSON.parse(data) : null;
};

export const deleteProfile = (): void => {
  localStorage.removeItem(STORAGE_KEYS.PROFILE);
};

// Observation functions
export const saveObservation = (observation: ObservationLog): void => {
  const observations = getObservations();
  observations.push(observation);
  localStorage.setItem(STORAGE_KEYS.OBSERVATIONS, JSON.stringify(observations));
};

export const getObservations = (): ObservationLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.OBSERVATIONS);
  return data ? JSON.parse(data) : [];
};

export const getObservationById = (id: string): ObservationLog | null => {
  const observations = getObservations();
  return observations.find(obs => obs.id === id) || null;
};

export const updateObservation = (id: string, updates: Partial<ObservationLog>): void => {
  const observations = getObservations();
  const index = observations.findIndex(obs => obs.id === id);
  if (index !== -1) {
    observations[index] = { ...observations[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.OBSERVATIONS, JSON.stringify(observations));
  }
};

export const deleteObservation = (id: string): void => {
  const observations = getObservations().filter(obs => obs.id !== id);
  localStorage.setItem(STORAGE_KEYS.OBSERVATIONS, JSON.stringify(observations));
};

// Care Event functions
export const saveCareEvent = (event: CareEvent): void => {
  const events = getCareEvents();
  events.push(event);
  localStorage.setItem(STORAGE_KEYS.CARE_EVENTS, JSON.stringify(events));
};

export const getCareEvents = (): CareEvent[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CARE_EVENTS);
  return data ? JSON.parse(data) : [];
};

export const deleteCareEvent = (id: string): void => {
  const events = getCareEvents().filter(evt => evt.id !== id);
  localStorage.setItem(STORAGE_KEYS.CARE_EVENTS, JSON.stringify(events));
};

export const updateCareEvent = (id: string, updates: Partial<CareEvent>): void => {
  const events = getCareEvents();
  const index = events.findIndex(evt => evt.id === id);
  if (index !== -1) {
    events[index] = { ...events[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.CARE_EVENTS, JSON.stringify(events));
  }
};

// Signal Dictionary functions
export const saveSignalEntry = (entry: SignalDictionaryEntry): void => {
  const entries = getSignalEntries();
  entries.push(entry);
  localStorage.setItem(STORAGE_KEYS.SIGNAL_DICTIONARY, JSON.stringify(entries));
};

export const getSignalEntries = (): SignalDictionaryEntry[] => {
  const data = localStorage.getItem(STORAGE_KEYS.SIGNAL_DICTIONARY);
  return data ? JSON.parse(data) : [];
};

export const updateSignalEntry = (id: string, updates: Partial<SignalDictionaryEntry>): void => {
  const entries = getSignalEntries();
  const index = entries.findIndex(entry => entry.id === id);
  if (index !== -1) {
    entries[index] = { ...entries[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.SIGNAL_DICTIONARY, JSON.stringify(entries));
  }
};

export const deleteSignalEntry = (id: string): void => {
  const entries = getSignalEntries().filter(entry => entry.id !== id);
  localStorage.setItem(STORAGE_KEYS.SIGNAL_DICTIONARY, JSON.stringify(entries));
};

// Comfort Plan functions
export const saveComfortPlan = (plan: ComfortPlan): void => {
  const plans = getComfortPlans();
  plans.push(plan);
  localStorage.setItem(STORAGE_KEYS.COMFORT_PLANS, JSON.stringify(plans));
};

export const getComfortPlans = (): ComfortPlan[] => {
  const data = localStorage.getItem(STORAGE_KEYS.COMFORT_PLANS);
  return data ? JSON.parse(data) : [];
};

export const updateComfortPlan = (id: string, updates: Partial<ComfortPlan>): void => {
  const plans = getComfortPlans();
  const index = plans.findIndex(plan => plan.id === id);
  if (index !== -1) {
    plans[index] = { ...plans[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.COMFORT_PLANS, JSON.stringify(plans));
  }
};

export const deleteComfortPlan = (id: string): void => {
  const plans = getComfortPlans().filter(plan => plan.id !== id);
  localStorage.setItem(STORAGE_KEYS.COMFORT_PLANS, JSON.stringify(plans));
};

// Care Team Notes functions
export const saveCareTeamNote = (note: CareTeamNote): void => {
  const notes = getCareTeamNotes();
  notes.push(note);
  localStorage.setItem(STORAGE_KEYS.CARE_TEAM_NOTES, JSON.stringify(notes));
};

export const getCareTeamNotes = (): CareTeamNote[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CARE_TEAM_NOTES);
  return data ? JSON.parse(data) : [];
};

export const deleteCareTeamNote = (id: string): void => {
  const notes = getCareTeamNotes().filter(note => note.id !== id);
  localStorage.setItem(STORAGE_KEYS.CARE_TEAM_NOTES, JSON.stringify(notes));
};

// Pattern Insights functions
export const savePatternInsight = (pattern: PatternInsight): void => {
  const patterns = getPatternInsights();
  patterns.push(pattern);
  localStorage.setItem(STORAGE_KEYS.PATTERN_INSIGHTS, JSON.stringify(patterns));
};

export const getPatternInsights = (): PatternInsight[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PATTERN_INSIGHTS);
  return data ? JSON.parse(data) : [];
};

export const updatePatternInsights = (patterns: PatternInsight[]): void => {
  localStorage.setItem(STORAGE_KEYS.PATTERN_INSIGHTS, JSON.stringify(patterns));
};

// Handoff Summary functions
export const saveHandoffSummary = (summary: HandoffSummary): void => {
  const summaries = getHandoffSummaries();
  summaries.push(summary);
  localStorage.setItem(STORAGE_KEYS.HANDOFF_SUMMARIES, JSON.stringify(summaries));
};

export const getHandoffSummaries = (): HandoffSummary[] => {
  const data = localStorage.getItem(STORAGE_KEYS.HANDOFF_SUMMARIES);
  return data ? JSON.parse(data) : [];
};

// Settings functions
export const DEFAULT_SETTINGS: AppSettings = {
  dark_mode: false,
  high_contrast: false,
  pin_enabled: false,
  pin_code: '',
  language: 'en'
};

export const saveSettings = (settings: AppSettings): void => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

export const getSettings = (): AppSettings => {
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data ? JSON.parse(data) : DEFAULT_SETTINGS;
};

// Clear all data
export const clearAllData = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

// Export data as JSON
export const exportAllData = (): string => {
  const data = {
    profile: getProfile(),
    observations: getObservations(),
    careEvents: getCareEvents(),
    signalDictionary: getSignalEntries(),
    comfortPlans: getComfortPlans(),
    careTeamNotes: getCareTeamNotes(),
    patternInsights: getPatternInsights(),
    handoffSummaries: getHandoffSummaries(),
    settings: getSettings(),
    exportedAt: new Date().toISOString()
  };
  return JSON.stringify(data, null, 2);
};

// Check if first time user
export const isFirstTimeUser = (): boolean => {
  return getProfile() === null;
};
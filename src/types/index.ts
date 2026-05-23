// CareSense Mirror - TypeScript Types

export interface PersonProfile {
  id: string;
  name: string;
  age_range: AgeRange;
  condition_notes: string;
  communication_ability: CommunicationAbility;
  mobility_ability: MobilityAbility;
  known_sensitivities: string;
  preferred_comfort_actions: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  care_plan_notes: string;
  created_at: string;
  updated_at: string;
}

export type AgeRange = '0-2' | '3-5' | '6-12' | '13-17' | '18-25' | '26-40' | '41-60' | '60+' | 'unknown';
export type CommunicationAbility = 'none' | 'minimal' | 'limited' | 'using_aac' | 'verbal' | 'unknown';
export type MobilityAbility = 'bedbound' | 'wheelchair' | 'limited_mobility' | 'mobile' | 'unknown';

export interface ObservationLog {
  id: string;
  profile_id: string;
  observed_signals: SignalCategory;
  face_signs: string[];
  eye_signs: string[];
  breathing_signs: string[];
  sound_signs: string[];
  body_tension_signs: string[];
  skin_temperature_signs: string[];
  alertness_level: AlertnessLevel;
  environment_factors: string[];
  recent_events: string[];
  caregiver_action_taken: string[];
  result: ObservationResult;
  improvement_time_minutes: number | null;
  caregiver_note: string;
  red_flag_selected: boolean;
  red_flag_types: string[];
  created_by: string;
  created_at: string;
}

export interface SignalCategory {
  face: string[];
  eyes: string[];
  breathing: string[];
  sounds: string[];
  body: string[];
  skin: string[];
  alertness: AlertnessLevel;
}

export type AlertnessLevel = 'very_alert' | 'alert' | 'drowsy' | 'sleepy' | 'unresponsive';
export type ObservationResult = 'improved' | 'no_change' | 'worse' | 'not_sure';

export interface CareEvent {
  id: string;
  profile_id: string;
  event_type: CareEventType;
  event_detail: string;
  event_time: string;
  caregiver_note: string;
  created_by: string;
  created_at: string;
}

export type CareEventType =
  | 'feeding'
  | 'medicine'
  | 'bathroom_diaper'
  | 'repositioning'
  | 'sleep'
  | 'therapy'
  | 'bathing'
  | 'environment_change'
  | 'visitor'
  | 'equipment_check'
  | 'other';

export interface SignalDictionaryEntry {
  id: string;
  profile_id: string;
  signal_name: string;
  signal_description: string;
  possible_meaning: string;
  confidence_level: ConfidenceLevel;
  what_helped_before: string;
  when_to_worry: string;
  caregiver_notes: string;
  created_at: string;
  updated_at: string;
}

export type ConfidenceLevel = 'new' | 'low' | 'moderate' | 'strong';

export interface ComfortPlan {
  id: string;
  profile_id: string;
  plan_name: string;
  trigger_signals: string[];
  steps: ComfortStep[];
  wait_time_between_steps: number;
  escalation_instruction: string;
  red_flag_instruction: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface ComfortStep {
  id: string;
  order: number;
  action: string;
  time_seconds: number;
}

export interface CareTeamNote {
  id: string;
  profile_id: string;
  note_type: NoteType;
  note_text: string;
  created_by: string;
  created_at: string;
}

export type NoteType = 'general' | 'signal' | 'comfort' | 'medical_care' | 'environment' | 'shift_handoff';

export interface PatternInsight {
  id: string;
  profile_id: string;
  pattern_type: PatternType;
  pattern_title: string;
  pattern_description: string;
  related_signal: string;
  related_trigger: string;
  related_action: string;
  occurrence_count: number;
  confidence_level: ConfidenceLevel;
  date_range: string;
  supporting_log_ids: string[];
  created_at: string;
  updated_at: string;
}

export type PatternType = 'signal_after_event' | 'comfort_action' | 'environmental_trigger' | 'new_pattern';

export interface HandoffSummary {
  id: string;
  profile_id: string;
  summary_text: string;
  date_range: string;
  key_observations: string[];
  red_flags: string[];
  what_helped: string[];
  what_did_not_help: string[];
  created_by: string;
  created_at: string;
}

export interface AppSettings {
  dark_mode: boolean;
  high_contrast: boolean;
  pin_enabled: boolean;
  pin_code: string;
  language: string;
}

// Signal options
export const FACE_SIGNS = [
  'Grimacing',
  'Tight mouth',
  'Crying',
  'Tears',
  'Looking uncomfortable',
  'Blank expression',
  'Frown',
  'Wrinkled forehead',
  'Red cheeks',
  'Clenched jaw'
] as const;

export const EYE_SIGNS = [
  'Looking away',
  'Eyes closed',
  'Eyes open wide',
  'Squinting',
  'Tears',
  'Rapid blinking',
  'Staring',
  'Darting eyes'
] as const;

export const BREATHING_SIGNS = [
  'Faster breathing',
  'Slower breathing',
  'Coughing',
  'Trouble breathing',
  'Gasping',
  'Wheezing',
  'Shallow breathing',
  'Deep sighs'
] as const;

export const SOUND_SIGNS = [
  'Moaning',
  'Crying',
  'Whimpering',
  'Groaning',
  'Screaming',
  'Quiet/whisper',
  'Repeated sound',
  'No sounds'
] as const;

export const BODY_SIGNS = [
  'Tense body',
  'Restless',
  'Stiff',
  'Limp',
  'Startled',
  'Shaking',
  'Trembling',
  'Arching back',
  'Fetal position',
  'Flailing'
] as const;

export const SKIN_SIGNS = [
  'Flushed/red',
  'Pale',
  'Sweating',
  'Clammy',
  'Blue tinge',
  'Mottled',
  'Hot to touch',
  'Cold to touch'
] as const;

export const ENVIRONMENT_FACTORS = [
  'Loud room',
  'Bright lights',
  'Hot temperature',
  'Cold temperature',
  'Crowded',
  'Quiet',
  'New place',
  'Wind/air current',
  'Strong smell',
  'Low lighting'
] as const;

export const RECENT_EVENTS = [
  'Feeding',
  'Medicine',
  'Repositioning',
  'Bathroom/diaper',
  'Sleep/wake',
  'Therapy',
  'Bathing',
  'Visitor',
  'Loud noise',
  'Equipment change',
  'Position change',
  'Meal time',
  'Medication time',
  'Outdoor time'
] as const;

export const CAREGIVER_ACTIONS = [
  'Repositioned',
  'Reduced noise',
  'Dimmed lights',
  'Checked temperature',
  'Checked diaper/bathroom',
  'Played calming sound',
  'Offered comfort touch',
  'Gave space',
  'Contacted caregiver/nurse',
  'Called doctor',
  'Adjusted room temperature',
  'Changed clothing',
  'Adjusted positioning',
  'Other'
] as const;

export const RED_FLAG_TYPES = [
  'trouble_breathing',
  'blue_pale_skin',
  'severe_pain',
  'sudden_alertness_change',
  'choking_coughing',
  'fever',
  'seizure_activity',
  'repeated_vomiting',
  'new_unusual_symptom'
] as const;

export const CARE_EVENT_TYPES: { value: CareEventType; label: string }[] = [
  { value: 'feeding', label: 'Feeding' },
  { value: 'medicine', label: 'Medicine' },
  { value: 'bathroom_diaper', label: 'Bathroom/Diaper' },
  { value: 'repositioning', label: 'Repositioning' },
  { value: 'sleep', label: 'Sleep' },
  { value: 'therapy', label: 'Therapy' },
  { value: 'bathing', label: 'Bathing' },
  { value: 'environment_change', label: 'Environment Change' },
  { value: 'visitor', label: 'Visitor' },
  { value: 'equipment_check', label: 'Equipment Check' },
  { value: 'other', label: 'Other' }
] as const;
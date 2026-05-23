// CareSense Mirror - Pattern Analysis Engine
import {
  ObservationLog,
  CareEvent,
  PatternInsight,
  PatternType,
  ConfidenceLevel
} from '../types';
import { generateId, getObservations, getCareEvents } from './storage';

const MIN_PATTERN_COUNT = 3;
const TIME_WINDOW_MINUTES = 60;

// Pattern Rule 1: Signal After Event
export const analyzeSignalAfterEvent = (
  observations: ObservationLog[],
  events: CareEvent[]
): PatternInsight[] => {
  const patterns: PatternInsight[] = [];

  observations.forEach(obs => {
    if (obs.observed_signals && obs.recent_events.length > 0) {
      obs.recent_events.forEach(event => {
        // Find events of this type that occurred within time window
        const relevantEvents = events.filter(e => {
          const eventTime = new Date(e.created_at).getTime();
          const obsTime = new Date(obs.created_at).getTime();
          return e.event_type === event &&
                 Math.abs(obsTime - eventTime) < TIME_WINDOW_MINUTES * 60 * 1000;
        });

        if (relevantEvents.length >= MIN_PATTERN_COUNT) {
          // Count signal occurrences
          const allSignals = [
            ...obs.face_signs,
            ...obs.eye_signs,
            ...obs.breathing_signs,
            ...obs.sound_signs,
            ...obs.body_tension_signs
          ];

          allSignals.forEach(signal => {
            const existingPattern = patterns.find(
              p => p.related_signal === signal &&
                   p.related_trigger === event &&
                   p.pattern_type === 'signal_after_event'
            );

            if (!existingPattern) {
              const matchingObs = observations.filter(o => {
                const oSignals = [
                  ...o.face_signs,
                  ...o.eye_signs,
                  ...o.breathing_signs,
                  ...o.sound_signs,
                  ...o.body_tension_signs
                ];
                const oEvents = o.recent_events;
                return oSignals.includes(signal) && oEvents.includes(event);
              });

              if (matchingObs.length >= MIN_PATTERN_COUNT) {
                patterns.push({
                  id: generateId(),
                  profile_id: obs.profile_id,
                  pattern_type: 'signal_after_event',
                  pattern_title: `${signal} often appears after ${event}`,
                  pattern_description: `Past logs show that "${signal}" has appeared ${matchingObs.length} times within ${TIME_WINDOW_MINUTES} minutes after ${event}. This may suggest a possible connection to that care activity.`,
                  related_signal: signal,
                  related_trigger: event,
                  related_action: '',
                  occurrence_count: matchingObs.length,
                  confidence_level: getConfidenceLevel(matchingObs.length),
                  date_range: getDateRange(matchingObs),
                  supporting_log_ids: matchingObs.map(o => o.id),
                  created_at: new Date().toISOString(),
                  updated_at: new Date().toISOString()
                });
              }
            }
          });
        }
      });
    }
  });

  return patterns;
};

// Pattern Rule 2: Comfort Action Helped
export const analyzeComfortActionHelped = (
  observations: ObservationLog[]
): PatternInsight[] => {
  const patterns: PatternInsight[] = [];

  observations
    .filter(obs => obs.result === 'improved' && obs.caregiver_action_taken.length > 0)
    .forEach(obs => {
      obs.caregiver_action_taken.forEach(action => {
        const existingPattern = patterns.find(
          p => p.related_action === action &&
               p.pattern_type === 'comfort_action' &&
               p.pattern_description.includes('improved')
        );

        if (!existingPattern) {
          const helpfulObs = observations.filter(
            o => o.result === 'improved' && o.caregiver_action_taken.includes(action)
          );

          if (helpfulObs.length >= MIN_PATTERN_COUNT) {
            const allSignals = helpfulObs.flatMap(o => [
              ...o.face_signs,
              ...o.eye_signs,
              ...o.breathing_signs,
              ...o.sound_signs,
              ...o.body_tension_signs
            ]);

            const uniqueSignals = [...new Set(allSignals)];

            patterns.push({
              id: generateId(),
              profile_id: obs.profile_id,
              pattern_type: 'comfort_action',
              pattern_title: `${action} has often helped`,
              pattern_description: `${action} has been marked as helpful ${helpfulObs.length} times. Past logs show it may help with: ${uniqueSignals.slice(0, 3).join(', ')}${uniqueSignals.length > 3 ? ', and others' : ''}. Consider this action when similar signals appear.`,
              related_signal: uniqueSignals[0] || '',
              related_trigger: '',
              related_action: action,
              occurrence_count: helpfulObs.length,
              confidence_level: getConfidenceLevel(helpfulObs.length),
              date_range: getDateRange(helpfulObs),
              supporting_log_ids: helpfulObs.map(o => o.id),
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            });
          }
        }
      });
    });

  return patterns;
};

// Pattern Rule 3: Environmental Trigger
export const analyzeEnvironmentalTrigger = (
  observations: ObservationLog[]
): PatternInsight[] => {
  const patterns: PatternInsight[] = [];

  observations.forEach(obs => {
    if (obs.environment_factors.length > 0) {
      const allSignals = [
        ...obs.face_signs,
        ...obs.eye_signs,
        ...obs.breathing_signs,
        ...obs.sound_signs,
        ...obs.body_tension_signs
      ];

      obs.environment_factors.forEach(env => {
        allSignals.forEach(signal => {
          const existingPattern = patterns.find(
            p => p.related_signal === signal &&
                 p.related_trigger === env &&
                 p.pattern_type === 'environmental_trigger'
          );

          if (!existingPattern) {
            const matchingObs = observations.filter(o => {
              const oSignals = [
                ...o.face_signs,
                ...o.eye_signs,
                ...o.breathing_signs,
                ...o.sound_signs,
                ...o.body_tension_signs
              ];
              return oSignals.includes(signal) && o.environment_factors.includes(env);
            });

            if (matchingObs.length >= MIN_PATTERN_COUNT) {
              patterns.push({
                id: generateId(),
                profile_id: obs.profile_id,
                pattern_type: 'environmental_trigger',
                pattern_title: `${signal} often appears in ${env} environment`,
                pattern_description: `Past logs show that "${signal}" has appeared ${matchingObs.length} times when the environment was ${env}. Consider checking environmental factors if this signal appears.`,
                related_signal: signal,
                related_trigger: env,
                related_action: '',
                occurrence_count: matchingObs.length,
                confidence_level: getConfidenceLevel(matchingObs.length),
                date_range: getDateRange(matchingObs),
                supporting_log_ids: matchingObs.map(o => o.id),
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
              });
            }
          }
        });
      });
    }
  });

  return patterns;
};

// Pattern Rule 4: New Pattern Detection
export const analyzeNewPatterns = (
  observations: ObservationLog[]
): PatternInsight[] => {
  const patterns: PatternInsight[] = [];
  const recentDate = new Date();
  recentDate.setDate(recentDate.getDate() - 7);

  const recentObs = observations.filter(
    o => new Date(o.created_at) >= recentDate
  );

  // Check for new signals not seen in older data
  recentObs.forEach(obs => {
    const allSignals = [
      ...obs.face_signs,
      ...obs.eye_signs,
      ...obs.breathing_signs,
      ...obs.sound_signs,
      ...obs.body_tension_signs
    ];

    allSignals.forEach(signal => {
      const olderObs = observations.filter(o => {
        const oSignals = [
          ...o.face_signs,
          ...o.eye_signs,
          ...o.breathing_signs,
          ...o.sound_signs,
          ...o.body_tension_signs
        ];
        return oSignals.includes(signal) && new Date(o.created_at) < recentDate;
      });

      if (olderObs.length === 0) {
        // New signal pattern
        patterns.push({
          id: generateId(),
          profile_id: obs.profile_id,
          pattern_type: 'new_pattern',
          pattern_title: `New signal: ${signal}`,
          pattern_description: `This signal "${signal}" appears new or unusual compared with previous logs. No similar observations were found in the past 7+ days. Consider adding this to the Signal Dictionary and monitor closely.`,
          related_signal: signal,
          related_trigger: '',
          related_action: '',
          occurrence_count: 1,
          confidence_level: 'new',
          date_range: getDateRange([obs]),
          supporting_log_ids: [obs.id],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });
      }
    });
  });

  return patterns;
};

// Get confidence level based on occurrence count
const getConfidenceLevel = (count: number): ConfidenceLevel => {
  if (count >= 10) return 'strong';
  if (count >= 5) return 'moderate';
  return 'low';
};

// Get date range string
const getDateRange = (observations: ObservationLog[]): string => {
  if (observations.length === 0) return '';

  const dates = observations.map(o => new Date(o.created_at).getTime());
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));

  const formatDate = (d: Date) => d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  return `${formatDate(minDate)} - ${formatDate(maxDate)}`;
};

// Run all pattern analyses
export const runPatternAnalysis = (profileId: string): PatternInsight[] => {
  const observations = getObservations().filter(o => o.profile_id === profileId);
  const events = getCareEvents().filter(e => e.profile_id === profileId);

  const signalAfterEventPatterns = analyzeSignalAfterEvent(observations, events);
  const comfortActionPatterns = analyzeComfortActionHelped(observations);
  const environmentalPatterns = analyzeEnvironmentalTrigger(observations);
  const newPatterns = analyzeNewPatterns(observations);

  return [
    ...signalAfterEventPatterns,
    ...comfortActionPatterns,
    ...environmentalPatterns,
    ...newPatterns
  ];
};

// Get pattern insights with explanations
export const getPatternWithExplanation = (pattern: PatternInsight): string => {
  let explanation = '';

  switch (pattern.pattern_type) {
    case 'signal_after_event':
      explanation = `This is shown because similar observations were logged ${pattern.occurrence_count} times in the past. The signal "${pattern.related_signal}" appeared within ${TIME_WINDOW_MINUTES} minutes after ${pattern.related_trigger}.`;
      break;
    case 'comfort_action':
      explanation = `This is shown because "${pattern.related_action}" was marked helpful ${pattern.occurrence_count} times for similar signals.`;
      break;
    case 'environmental_trigger':
      explanation = `This is shown because "${pattern.related_signal}" appeared ${pattern.occurrence_count} times when the environment was ${pattern.related_trigger}.`;
      break;
    case 'new_pattern':
      explanation = `This is shown because this signal appears new or unusual compared with previous logs. No similar observations were found in past records.`;
      break;
  }

  return explanation;
};
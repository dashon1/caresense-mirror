// CareSense Mirror - New Observation Log
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ObservationLog, ObservationResult, AlertnessLevel } from '../types';
import { generateId } from '../lib/storage';
import {
  Eye, ArrowRight, ArrowLeft, Check, AlertTriangle, Save
} from 'lucide-react';
import {
  FACE_SIGNS, EYE_SIGNS, BREATHING_SIGNS, SOUND_SIGNS,
  BODY_SIGNS, SKIN_SIGNS, ENVIRONMENT_FACTORS, RECENT_EVENTS,
  CAREGIVER_ACTIONS, RED_FLAG_TYPES
} from '../types';

const NewObservation = () => {
  const navigate = useNavigate();
  const { addObservation, profile, settings } = useApp();
  const isDark = settings.dark_mode;

  const [step, setStep] = useState(1);
  const [observation, setObservation] = useState({
    face_signs: [] as string[],
    eye_signs: [] as string[],
    breathing_signs: [] as string[],
    sound_signs: [] as string[],
    body_tension_signs: [] as string[],
    skin_temperature_signs: [] as string[],
    alertness_level: 'alert' as AlertnessLevel,
    environment_factors: [] as string[],
    recent_events: [] as string[],
    caregiver_action_taken: [] as string[],
    result: 'not_sure' as ObservationResult,
    improvement_time_minutes: null as number | null,
    caregiver_note: '',
    red_flag_selected: false,
    red_flag_types: [] as string[]
  });

  const totalSteps = 5;

  const toggleSelection = (category: keyof typeof observation, value: string) => {
    const currentValues = observation[category] as string[];
    if (currentValues.includes(value)) {
      setObservation({
        ...observation,
        [category]: currentValues.filter(v => v !== value)
      });
    } else {
      setObservation({
        ...observation,
        [category]: [...currentValues, value]
      });
    }
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSave = () => {
    if (!profile) return;

    const allSignals = [
      ...observation.face_signs,
      ...observation.eye_signs,
      ...observation.breathing_signs,
      ...observation.sound_signs,
      ...observation.body_tension_signs,
      ...observation.skin_temperature_signs
    ];

    const newObservation: ObservationLog = {
      id: generateId(),
      profile_id: profile.id,
      observed_signals: {
        face: observation.face_signs,
        eyes: observation.eye_signs,
        breathing: observation.breathing_signs,
        sounds: observation.sound_signs,
        body: observation.body_tension_signs,
        skin: observation.skin_temperature_signs,
        alertness: observation.alertness_level
      },
      face_signs: observation.face_signs,
      eye_signs: observation.eye_signs,
      breathing_signs: observation.breathing_signs,
      sound_signs: observation.sound_signs,
      body_tension_signs: observation.body_tension_signs,
      skin_temperature_signs: observation.skin_temperature_signs,
      alertness_level: observation.alertness_level,
      environment_factors: observation.environment_factors,
      recent_events: observation.recent_events,
      caregiver_action_taken: observation.caregiver_action_taken,
      result: observation.result,
      improvement_time_minutes: observation.improvement_time_minutes,
      caregiver_note: observation.caregiver_note,
      red_flag_selected: observation.red_flag_selected,
      red_flag_types: observation.red_flag_types,
      created_by: 'Caregiver',
      created_at: new Date().toISOString()
    };

    addObservation(newObservation);
    navigate('/');
  };

  const renderChip = (value: string, isSelected: boolean, onClick: () => void) => (
    <button
      key={value}
      onClick={onClick}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        isSelected
          ? isDark
            ? 'bg-teal-600 text-white'
            : 'bg-teal-500 text-white'
          : isDark
            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }`}
    >
      {value}
    </button>
  );

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-teal-900/50' : 'bg-teal-100'}`}>
            <Eye className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
          </div>
          <div>
            <h1 className="text-lg font-bold">New Observation</h1>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Step {step} of {totalSteps}
            </p>
          </div>
        </div>
        <div className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {Math.round((step / totalSteps) * 100)}% complete
        </div>
      </div>

      {/* Progress Bar */}
      <div className={`h-2 rounded-full mb-6 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}>
        <div
          className={`h-full rounded-full transition-all ${
            isDark ? 'bg-teal-500' : 'bg-teal-500'
          }`}
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step Content */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm mb-4`}>
        {/* Step 1: What do you see? */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">What signs do you see?</h2>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Face
              </h3>
              <div className="flex flex-wrap gap-2">
                {FACE_SIGNS.map(signal =>
                  renderChip(signal, observation.face_signs.includes(signal),
                    () => toggleSelection('face_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Eyes
              </h3>
              <div className="flex flex-wrap gap-2">
                {EYE_SIGNS.map(signal =>
                  renderChip(signal, observation.eye_signs.includes(signal),
                    () => toggleSelection('eye_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Breathing
              </h3>
              <div className="flex flex-wrap gap-2">
                {BREATHING_SIGNS.map(signal =>
                  renderChip(signal, observation.breathing_signs.includes(signal),
                    () => toggleSelection('breathing_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Sounds
              </h3>
              <div className="flex flex-wrap gap-2">
                {SOUND_SIGNS.map(signal =>
                  renderChip(signal, observation.sound_signs.includes(signal),
                    () => toggleSelection('sound_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Body
              </h3>
              <div className="flex flex-wrap gap-2">
                {BODY_SIGNS.map(signal =>
                  renderChip(signal, observation.body_tension_signs.includes(signal),
                    () => toggleSelection('body_tension_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Skin/Temperature
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKIN_SIGNS.map(signal =>
                  renderChip(signal, observation.skin_temperature_signs.includes(signal),
                    () => toggleSelection('skin_temperature_signs', signal))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Alertness Level
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(['very_alert', 'alert', 'drowsy', 'sleepy', 'unresponsive'] as AlertnessLevel[]).map(level => (
                  <button
                    key={level}
                    onClick={() => setObservation({ ...observation, alertness_level: level })}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      observation.alertness_level === level
                        ? isDark
                          ? 'bg-teal-600 text-white'
                          : 'bg-teal-500 text-white'
                        : isDark
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {level.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: What happened recently? */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">What happened recently?</h2>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Environment
              </h3>
              <div className="flex flex-wrap gap-2">
                {ENVIRONMENT_FACTORS.map(factor =>
                  renderChip(factor, observation.environment_factors.includes(factor),
                    () => toggleSelection('environment_factors', factor))
                )}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Recent Events
              </h3>
              <div className="flex flex-wrap gap-2">
                {RECENT_EVENTS.map(event =>
                  renderChip(event, observation.recent_events.includes(event),
                    () => toggleSelection('recent_events', event))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: What action did you take? */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">What action did you take?</h2>

            <div className="flex flex-wrap gap-2">
              {CAREGIVER_ACTIONS.map(action =>
                renderChip(action, observation.caregiver_action_taken.includes(action),
                  () => toggleSelection('caregiver_action_taken', action))
              )}
            </div>

            {observation.caregiver_action_taken.length > 0 && (
              <div className={`p-4 rounded-xl ${isDark ? 'bg-teal-900/30' : 'bg-teal-50'}`}>
                <p className={`text-sm ${isDark ? 'text-teal-300' : 'text-teal-700'}`}>
                  <Check className="w-4 h-4 inline mr-2" />
                  {observation.caregiver_action_taken.length} action(s) selected
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Did it help? */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Did it help?</h2>

            <div className="grid grid-cols-2 gap-3">
              {([
                { value: 'improved', label: 'Improved', color: 'green' },
                { value: 'no_change', label: 'No Change', color: 'gray' },
                { value: 'worse', label: 'Got Worse', color: 'red' },
                { value: 'not_sure', label: 'Not Sure', color: 'yellow' }
              ] as const).map(({ value, label, color }) => (
                <button
                  key={value}
                  onClick={() => setObservation({ ...observation, result: value })}
                  className={`p-4 rounded-xl font-medium transition-colors ${
                    observation.result === value
                      ? color === 'green'
                        ? isDark
                          ? 'bg-green-600 text-white'
                          : 'bg-green-500 text-white'
                        : color === 'red'
                          ? isDark
                            ? 'bg-red-600 text-white'
                            : 'bg-red-500 text-white'
                          : color === 'yellow'
                            ? isDark
                              ? 'bg-yellow-600 text-black'
                              : 'bg-yellow-500 text-black'
                            : isDark
                              ? 'bg-slate-500 text-white'
                              : 'bg-slate-500 text-white'
                      : isDark
                        ? 'bg-slate-700 text-slate-300'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {observation.result === 'improved' && (
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  How long to improve? (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  value={observation.improvement_time_minutes || ''}
                  onChange={(e) => setObservation({
                    ...observation,
                    improvement_time_minutes: e.target.value ? parseInt(e.target.value) : null
                  })}
                  placeholder="e.g., 10"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    isDark
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                  } focus:outline-none focus:ring-2 focus:ring-teal-500`}
                />
              </div>
            )}

            {/* Red Flag Checkbox */}
            <div className={`p-4 rounded-xl border-2 ${observation.red_flag_selected ? (isDark ? 'border-red-500 bg-red-900/30' : 'border-red-300 bg-red-50') : (isDark ? 'border-slate-600' : 'border-slate-200')}`}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={observation.red_flag_selected}
                  onChange={(e) => setObservation({ ...observation, red_flag_selected: e.target.checked })}
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-red-500 focus:ring-red-500"
                />
                <div className="flex-1">
                  <span className={`font-medium flex items-center gap-2 ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                    <AlertTriangle className="w-5 h-5" />
                    Red Flag
                  </span>
                  <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    This may need immediate attention. Select if signs are severe or unusual.
                  </p>
                </div>
              </label>

              {observation.red_flag_selected && (
                <div className="mt-4 space-y-2">
                  <p className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Select type(s):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {RED_FLAG_TYPES.map(flag =>
                      renderChip(
                        flag.replace(/_/g, ' '),
                        observation.red_flag_types.includes(flag),
                        () => toggleSelection('red_flag_types', flag)
                      )
                    )}
                  </div>
                  {observation.red_flag_types.length > 0 && (
                    <p className={`text-sm mt-2 ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                      This may need immediate caregiver or medical attention. Follow the person's care plan and contact appropriate help if needed.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 5: Add Note */}
        {step === 5 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Add a note (optional)</h2>

            <textarea
              value={observation.caregiver_note}
              onChange={(e) => setObservation({ ...observation, caregiver_note: e.target.value })}
              placeholder="Any additional observations or context..."
              rows={5}
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
            />

            {/* Summary */}
            <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Observation Summary
              </h3>
              <div className="space-y-2 text-sm">
                {observation.face_signs.length > 0 && (
                  <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Face:</span> {observation.face_signs.join(', ')}</p>
                )}
                {observation.body_tension_signs.length > 0 && (
                  <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Body:</span> {observation.body_tension_signs.join(', ')}</p>
                )}
                {observation.breathing_signs.length > 0 && (
                  <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Breathing:</span> {observation.breathing_signs.join(', ')}</p>
                )}
                {observation.recent_events.length > 0 && (
                  <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Recent:</span> {observation.recent_events.join(', ')}</p>
                )}
                {observation.caregiver_action_taken.length > 0 && (
                  <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Action:</span> {observation.caregiver_action_taken.join(', ')}</p>
                )}
                <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Result:</span> {observation.result}</p>
                {observation.red_flag_selected && (
                  <p className={isDark ? 'text-red-400' : 'text-red-600'}>Red Flag: Yes</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {step > 1 ? (
          <button
            onClick={handleBack}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium ${
              isDark
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            } transition-colors`}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        ) : <div />}

        {step < totalSteps ? (
          <button
            onClick={handleNext}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white ${
              isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'
            } transition-colors`}
          >
            Next
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleSave}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white ${
              isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'
            } transition-colors`}
          >
            <Save className="w-5 h-5" />
            Save Observation
          </button>
        )}
      </div>
    </div>
  );
};

export default NewObservation;
// CareSense Mirror - Red Flags
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Phone, Info, CheckCircle } from 'lucide-react';

const RED_FLAG_OPTIONS = [
  {
    id: 'trouble_breathing',
    title: 'Trouble Breathing',
    description: 'Labored breathing, wheezing, gasping, or breathing has stopped',
    icon: '🫁'
  },
  {
    id: 'blue_pale_skin',
    title: 'Blue or Pale Skin',
    description: 'Lips, fingernails, or skin appears blue, gray, or unusually pale',
    icon: '💙'
  },
  {
    id: 'severe_pain',
    title: 'Severe Pain Signs',
    description: 'Inconsolable crying, screaming, or extreme guarding of body',
    icon: '😣'
  },
  {
    id: 'sudden_alertness_change',
    title: 'Sudden Alertness Change',
    description: 'Suddenly unresponsive, extremely drowsy, or difficult to wake',
    icon: '⚠️'
  },
  {
    id: 'choking_coughing',
    title: 'Choking or Repeated Coughing',
    description: 'Unable to clear airway, coughing that won\'t stop, gagging',
    icon: '😷'
  },
  {
    id: 'fever',
    title: 'Fever',
    description: 'Temperature above normal range for the person\'s care plan',
    icon: '🌡️'
  },
  {
    id: 'seizure_activity',
    title: 'Seizure-like Activity',
    description: 'Uncontrolled jerking movements, loss of consciousness, stiffening',
    icon: '⚡'
  },
  {
    id: 'repeated_vomiting',
    title: 'Repeated Vomiting',
    description: 'Vomiting that continues after multiple attempts to help',
    icon: '🤮'
  },
  {
    id: 'new_unusual_symptom',
    title: 'New or Unusual Symptom',
    description: 'Something that hasn\'t been seen before or is outside normal patterns',
    icon: '❓'
  }
];

const RedFlags = () => {
  const navigate = useNavigate();
  const { profile, settings, observations, addObservation } = useApp();
  const isDark = settings.dark_mode;

  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const toggleFlag = (id: string) => {
    setSelectedFlags(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleLogRedFlag = () => {
    if (selectedFlags.length === 0) return;

    // Create an observation with red flag
    if (profile) {
      addObservation({
        id: `${Date.now()}-redflag`,
        profile_id: profile.id,
        observed_signals: {
          face: [],
          eyes: [],
          breathing: [],
          sounds: [],
          body: [],
          skin: [],
          alertness: 'unresponsive'
        },
        face_signs: [],
        eye_signs: [],
        breathing_signs: [],
        sound_signs: [],
        body_tension_signs: [],
        skin_temperature_signs: [],
        alertness_level: 'unresponsive',
        environment_factors: [],
        recent_events: [],
        caregiver_action_taken: [],
        result: 'not_sure',
        improvement_time_minutes: null,
        caregiver_note: `Red flag observation: ${selectedFlags.join(', ')}`,
        red_flag_selected: true,
        red_flag_types: selectedFlags,
        created_by: 'Caregiver',
        created_at: new Date().toISOString()
      });
    }

    setShowConfirmation(true);
  };

  const getRedFlagCount = (id: string) => {
    return observations.filter(obs =>
      obs.red_flag_selected && obs.red_flag_types.includes(id)
    ).length;
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-red-900/50' : 'bg-red-100'}`}>
          <AlertTriangle className={`w-6 h-6 text-red-500`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Red Flag Checklist</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Signs that may need immediate attention
          </p>
        </div>
      </div>

      {/* Warning Banner */}
      <div className={`rounded-xl p-4 mb-6 ${isDark ? 'bg-red-900/30 border border-red-800' : 'bg-red-50 border border-red-200'}`}>
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className={`font-medium ${isDark ? 'text-red-400' : 'text-red-700'}`}>
              This is not medical advice
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-slate-300' : 'text-red-800'}`}>
              If someone is in immediate danger, call emergency services (911 or your local emergency number) first. This checklist helps you recognize serious signs and communicate them to healthcare providers.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Screen */}
      {showConfirmation ? (
        <div className={`rounded-2xl p-6 text-center ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
          <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
            isDark ? 'bg-green-900' : 'bg-green-100'
          }`}>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h2 className="text-xl font-bold mb-2">Red Flag Logged</h2>
          <p className={`mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Your observation has been saved. Please follow the person's care plan and contact appropriate help if needed.
          </p>
          <div className={`p-4 rounded-xl mb-4 ${isDark ? 'bg-red-900/30' : 'bg-red-50'}`}>
            <p className={`text-sm ${isDark ? 'text-red-400' : 'text-red-700'}`}>
              This may need immediate caregiver or medical attention. Follow the person's care plan and contact appropriate help if needed.
            </p>
          </div>
          {profile?.emergency_contact_phone && (
            <a
              href={`tel:${profile.emergency_contact_phone}`}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-green-600 hover:bg-green-500 transition-colors`}
            >
              <Phone className="w-5 h-5" />
              Call {profile.emergency_contact_name || 'Emergency Contact'}
            </a>
          )}
          <button
            onClick={() => {
              setShowConfirmation(false);
              setSelectedFlags([]);
              navigate('/');
            }}
            className={`block w-full mt-4 px-4 py-3 rounded-xl font-medium ${
              isDark
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            } transition-colors`}
          >
            Back to Dashboard
          </button>
        </div>
      ) : (
        <>
          {/* Red Flag List */}
          <div className="space-y-3 mb-6">
            {RED_FLAG_OPTIONS.map(flag => {
              const count = getRedFlagCount(flag.id);
              return (
                <button
                  key={flag.id}
                  onClick={() => toggleFlag(flag.id)}
                  className={`w-full text-left p-4 rounded-xl transition-colors ${
                    selectedFlags.includes(flag.id)
                      ? isDark
                        ? 'bg-red-900/50 border-2 border-red-500'
                        : 'bg-red-50 border-2 border-red-400'
                      : isDark
                        ? 'bg-slate-800 border-2 border-transparent hover:border-slate-700'
                        : 'bg-white border-2 border-transparent hover:border-slate-300'
                  } shadow-sm`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedFlags.includes(flag.id)
                        ? 'border-red-500 bg-red-500'
                        : isDark
                          ? 'border-slate-600'
                          : 'border-slate-300'
                    }`}>
                      {selectedFlags.includes(flag.id) && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                          {flag.icon} {flag.title}
                        </h3>
                        {count > 0 && (
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            isDark ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {count} logged
                          </span>
                        )}
                      </div>
                      <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {flag.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Log Button */}
          {selectedFlags.length > 0 && (
            <button
              onClick={handleLogRedFlag}
              className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white transition-colors ${
                isDark
                  ? 'bg-red-600 hover:bg-red-500'
                  : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              Log {selectedFlags.length} Red Flag{selectedFlags.length > 1 ? 's' : ''}
            </button>
          )}

          {/* Emergency Contact */}
          {profile?.emergency_contact_phone && (
            <div className={`mt-6 p-4 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
              <p className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Emergency Contact
              </p>
              <a
                href={`tel:${profile.emergency_contact_phone}`}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  isDark ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-700'
                }`}
              >
                <span>{profile.emergency_contact_name || 'Emergency Contact'}</span>
                <Phone className="w-5 h-5" />
              </a>
            </div>
          )}

          {/* Safety Notice */}
          <div className={`mt-6 p-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
            <div className="flex items-start gap-3">
              <Info className={`w-5 h-5 mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
              <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                This app is a caregiver observation tool. It does not provide diagnosis, medical advice, or emergency services. Always follow the person's official care plan and contact qualified medical professionals when needed.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default RedFlags;
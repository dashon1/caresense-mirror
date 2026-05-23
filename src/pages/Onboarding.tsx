// CareSense Mirror - Onboarding / Profile Setup
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  PersonProfile,
  AgeRange,
  CommunicationAbility,
  MobilityAbility
} from '../types';
import { generateId } from '../lib/storage';
import { Heart, User, ArrowRight, ArrowLeft } from 'lucide-react';

const Onboarding = () => {
  const navigate = useNavigate();
  const { setProfile, settings } = useApp();
  const isDark = settings.dark_mode;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<PersonProfile>>({
    name: '',
    age_range: undefined,
    condition_notes: '',
    communication_ability: undefined,
    mobility_ability: undefined,
    known_sensitivities: '',
    preferred_comfort_actions: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    care_plan_notes: ''
  });

  const ageRanges: { value: AgeRange; label: string }[] = [
    { value: '0-2', label: '0-2 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '6-12', label: '6-12 years' },
    { value: '13-17', label: '13-17 years' },
    { value: '18-25', label: '18-25 years' },
    { value: '26-40', label: '26-40 years' },
    { value: '41-60', label: '41-60 years' },
    { value: '60+', label: '60+ years' },
    { value: 'unknown', label: 'Prefer not to say' }
  ];

  const communicationAbilities: { value: CommunicationAbility; label: string }[] = [
    { value: 'none', label: 'No communication' },
    { value: 'minimal', label: 'Minimal communication' },
    { value: 'limited', label: 'Limited communication' },
    { value: 'using_aac', label: 'Uses AAC device' },
    { value: 'verbal', label: 'Verbal communication' },
    { value: 'unknown', label: 'Not sure' }
  ];

  const mobilityAbilities: { value: MobilityAbility; label: string }[] = [
    { value: 'bedbound', label: 'Bedbound' },
    { value: 'wheelchair', label: 'Uses wheelchair' },
    { value: 'limited_mobility', label: 'Limited mobility' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'unknown', label: 'Not sure' }
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    const profile: PersonProfile = {
      id: generateId(),
      name: formData.name || 'My Care Person',
      age_range: formData.age_range || 'unknown',
      condition_notes: formData.condition_notes || '',
      communication_ability: formData.communication_ability || 'unknown',
      mobility_ability: formData.mobility_ability || 'unknown',
      known_sensitivities: formData.known_sensitivities || '',
      preferred_comfort_actions: formData.preferred_comfort_actions || '',
      emergency_contact_name: formData.emergency_contact_name || '',
      emergency_contact_phone: formData.emergency_contact_phone || '',
      care_plan_notes: formData.care_plan_notes || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setProfile(profile);
    navigate('/');
  };

  const isStep1Valid = formData.name?.trim() !== '';
  const isStep2Valid = formData.age_range !== undefined && formData.communication_ability !== undefined && formData.mobility_ability !== undefined;
  const isStep3Valid = true; // Optional fields
  const isStep4Valid = true; // Optional fields

  return (
    <div className="p-4 min-h-screen">
      {/* Logo */}
      <div className="flex justify-center mb-8 pt-4">
        <div className={`w-16 h-16 rounded-2xl ${isDark ? 'bg-teal-600' : 'bg-teal-500'} flex items-center justify-center`}>
          <Heart className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">Welcome to CareSense Mirror</h1>
        <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Let's set up the profile for the person you care for
        </p>
      </div>

      {/* Progress */}
      <div className="flex justify-center mb-8">
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`w-3 h-3 rounded-full transition-colors ${
                s <= step
                  ? isDark ? 'bg-teal-400' : 'bg-teal-500'
                  : isDark ? 'bg-slate-600' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <div className={`rounded-2xl p-6 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm mb-4`}>
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <User className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
              <h2 className="text-lg font-semibold">Basic Information</h2>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                What is the person's name? *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter name"
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Age range
              </label>
              <div className="grid grid-cols-3 gap-2">
                {ageRanges.map((age) => (
                  <button
                    key={age.value}
                    onClick={() => setFormData({ ...formData, age_range: age.value })}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.age_range === age.value
                        ? isDark
                          ? 'bg-teal-600 text-white'
                          : 'bg-teal-500 text-white'
                        : isDark
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {age.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Abilities */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <User className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
              <h2 className="text-lg font-semibold">Communication & Mobility</h2>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Communication ability
              </label>
              <div className="grid grid-cols-2 gap-2">
                {communicationAbilities.map((ability) => (
                  <button
                    key={ability.value}
                    onClick={() => setFormData({ ...formData, communication_ability: ability.value })}
                    className={`px-3 py-3 rounded-xl text-sm font-medium transition-colors text-left ${
                      formData.communication_ability === ability.value
                        ? isDark
                          ? 'bg-teal-600 text-white'
                          : 'bg-teal-500 text-white'
                        : isDark
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {ability.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Mobility ability
              </label>
              <div className="grid grid-cols-2 gap-2">
                {mobilityAbilities.map((mobility) => (
                  <button
                    key={mobility.value}
                    onClick={() => setFormData({ ...formData, mobility_ability: mobility.value })}
                    className={`px-3 py-3 rounded-xl text-sm font-medium transition-colors text-left ${
                      formData.mobility_ability === mobility.value
                        ? isDark
                          ? 'bg-teal-600 text-white'
                          : 'bg-teal-500 text-white'
                        : isDark
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {mobility.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Sensitivities & Comfort */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Heart className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
              <h2 className="text-lg font-semibold">Sensitivities & Comfort</h2>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Known sensitivities (optional)
              </label>
              <textarea
                value={formData.known_sensitivities}
                onChange={(e) => setFormData({ ...formData, known_sensitivities: e.target.value })}
                placeholder="e.g., sensitive to loud noises, prefers soft lighting"
                rows={3}
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Preferred comfort actions (optional)
              </label>
              <textarea
                value={formData.preferred_comfort_actions}
                onChange={(e) => setFormData({ ...formData, preferred_comfort_actions: e.target.value })}
                placeholder="e.g., soft music, gentle touch, quiet room"
                rows={3}
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
              />
            </div>
          </div>
        )}

        {/* Step 4: Emergency Contact */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <User className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
              <h2 className="text-lg font-semibold">Emergency Contact</h2>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Contact name (optional)
              </label>
              <input
                type="text"
                value={formData.emergency_contact_name}
                onChange={(e) => setFormData({ ...formData, emergency_contact_name: e.target.value })}
                placeholder="e.g., Dr. Smith"
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Contact phone (optional)
              </label>
              <input
                type="tel"
                value={formData.emergency_contact_phone}
                onChange={(e) => setFormData({ ...formData, emergency_contact_phone: e.target.value })}
                placeholder="e.g., (555) 123-4567"
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Care plan notes (optional)
              </label>
              <textarea
                value={formData.care_plan_notes}
                onChange={(e) => setFormData({ ...formData, care_plan_notes: e.target.value })}
                placeholder="Any important care instructions..."
                rows={3}
                className={`w-full px-4 py-3 rounded-xl border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {step > 1 && (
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
        )}
        <div className="flex-1" />
        {step < 4 ? (
          <button
            onClick={handleNext}
            disabled={
              (step === 1 && !isStep1Valid) ||
              (step === 2 && !isStep2Valid)
            }
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-colors ${
              (step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid)
                ? 'bg-slate-400 cursor-not-allowed'
                : isDark
                  ? 'bg-teal-600 hover:bg-teal-500'
                  : 'bg-teal-500 hover:bg-teal-600'
            }`}
          >
            Next
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white ${
              isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'
            } transition-colors`}
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Skip Option */}
      {step < 4 && (
        <p className={`text-center text-sm mt-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          You can add more details later in Profile settings
        </p>
      )}
    </div>
  );
};

export default Onboarding;
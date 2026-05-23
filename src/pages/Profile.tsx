// CareSense Mirror - Profile
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PersonProfile,
  AgeRange,
  CommunicationAbility,
  MobilityAbility
} from '../types';
import { User, Save, Phone, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { profile, setProfile, settings } = useApp();
  const isDark = settings.dark_mode;

  const [formData, setFormData] = useState<Partial<PersonProfile>>({
    name: profile?.name || '',
    age_range: profile?.age_range || 'unknown',
    condition_notes: profile?.condition_notes || '',
    communication_ability: profile?.communication_ability || 'unknown',
    mobility_ability: profile?.mobility_ability || 'unknown',
    known_sensitivities: profile?.known_sensitivities || '',
    preferred_comfort_actions: profile?.preferred_comfort_actions || '',
    emergency_contact_name: profile?.emergency_contact_name || '',
    emergency_contact_phone: profile?.emergency_contact_phone || '',
    care_plan_notes: profile?.care_plan_notes || ''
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

  const handleSave = () => {
    if (!profile) return;

    const updatedProfile: PersonProfile = {
      ...profile,
      ...formData,
      updated_at: new Date().toISOString()
    };

    setProfile(updatedProfile);
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
          <User className={`w-6 h-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Profile</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Manage the supported person's information
          </p>
        </div>
      </div>

      <div className={`rounded-2xl p-5 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm space-y-5`}>
        {/* Name */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border ${
              isDark
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            } focus:outline-none focus:ring-2 focus:ring-teal-500`}
          />
        </div>

        {/* Age Range */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Age Range
          </label>
          <div className="grid grid-cols-3 gap-2">
            {ageRanges.map((age) => (
              <button
                key={age.value}
                onClick={() => setFormData({ ...formData, age_range: age.value })}
                className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${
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

        {/* Communication Ability */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Communication Ability
          </label>
          <div className="grid grid-cols-2 gap-2">
            {communicationAbilities.map((ability) => (
              <button
                key={ability.value}
                onClick={() => setFormData({ ...formData, communication_ability: ability.value })}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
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

        {/* Mobility Ability */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Mobility Ability
          </label>
          <div className="grid grid-cols-2 gap-2">
            {mobilityAbilities.map((mobility) => (
              <button
                key={mobility.value}
                onClick={() => setFormData({ ...formData, mobility_ability: mobility.value })}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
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

        {/* Known Sensitivities */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Known Sensitivities
          </label>
          <textarea
            value={formData.known_sensitivities}
            onChange={(e) => setFormData({ ...formData, known_sensitivities: e.target.value })}
            placeholder="e.g., sensitive to loud noises, prefers soft lighting"
            rows={2}
            className={`w-full px-4 py-3 rounded-xl border ${
              isDark
                ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
            } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
          />
        </div>

        {/* Preferred Comfort Actions */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Preferred Comfort Actions
          </label>
          <textarea
            value={formData.preferred_comfort_actions}
            onChange={(e) => setFormData({ ...formData, preferred_comfort_actions: e.target.value })}
            placeholder="e.g., soft music, gentle touch, quiet room"
            rows={2}
            className={`w-full px-4 py-3 rounded-xl border ${
              isDark
                ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
            } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
          />
        </div>

        {/* Emergency Contact */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <Phone className="w-4 h-4" />
            Emergency Contact
          </h3>
          <div className="space-y-3">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Contact Name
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
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Contact Phone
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
          </div>
        </div>

        {/* Care Plan Notes */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Care Plan Notes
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

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white mt-4 ${
          isDark
            ? 'bg-teal-600 hover:bg-teal-500'
            : 'bg-teal-500 hover:bg-teal-600'
        } transition-colors`}
      >
        <Save className="w-5 h-5" />
        Save Profile
      </button>

      {/* Safety Notice */}
      <div className={`mt-6 p-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
        <div className="flex items-start gap-3">
          <AlertCircle className={`w-5 h-5 mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
          <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
            Medical details are optional and controlled by the caregiver. This app does not diagnose conditions or replace professional medical care.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
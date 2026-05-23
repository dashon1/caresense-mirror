// CareSense Mirror - Care Event Log
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CareEvent, CareEventType } from '../types';
import { generateId } from '../lib/storage';
import { ClipboardList, Calendar, Save, ArrowLeft } from 'lucide-react';
import { CARE_EVENT_TYPES } from '../types';

const CareEventLog = () => {
  const navigate = useNavigate();
  const { addCareEvent, profile, settings } = useApp();
  const isDark = settings.dark_mode;

  const [eventType, setEventType] = useState<CareEventType | null>(null);
  const [eventDetail, setEventDetail] = useState('');
  const [eventTime, setEventTime] = useState(new Date().toISOString().slice(0, 16));
  const [caregiverNote, setCaregiverNote] = useState('');

  const handleSave = () => {
    if (!profile || !eventType) return;

    const newEvent: CareEvent = {
      id: generateId(),
      profile_id: profile.id,
      event_type: eventType,
      event_detail: eventDetail,
      event_time: new Date(eventTime).toISOString(),
      caregiver_note: caregiverNote,
      created_by: 'Caregiver',
      created_at: new Date().toISOString()
    };

    addCareEvent(newEvent);
    navigate('/');
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-blue-900/50' : 'bg-blue-100'}`}>
          <ClipboardList className={`w-6 h-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Care Event</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Log a routine care activity
          </p>
        </div>
      </div>

      <div className={`rounded-2xl p-5 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm mb-4 space-y-5`}>
        {/* Event Type Selection */}
        <div>
          <label className={`block text-sm font-medium mb-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Event Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {CARE_EVENT_TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => setEventType(type.value)}
                className={`px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                  eventType === type.value
                    ? isDark
                      ? 'bg-teal-600 text-white'
                      : 'bg-teal-500 text-white'
                    : isDark
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Event Detail */}
        {eventType && (
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Details
            </label>
            <input
              type="text"
              value={eventDetail}
              onChange={(e) => setEventDetail(e.target.value)}
              placeholder={getDetailPlaceholder(eventType)}
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>
        )}

        {/* Event Time */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            <Calendar className="w-4 h-4 inline mr-2" />
            When did this happen?
          </label>
          <input
            type="datetime-local"
            value={eventTime}
            onChange={(e) => setEventTime(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border ${
              isDark
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            } focus:outline-none focus:ring-2 focus:ring-teal-500`}
          />
        </div>

        {/* Caregiver Note */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Note (optional)
          </label>
          <textarea
            value={caregiverNote}
            onChange={(e) => setCaregiverNote(e.target.value)}
            placeholder="Any additional notes..."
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
        disabled={!eventType}
        className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white transition-colors ${
          !eventType
            ? 'bg-slate-400 cursor-not-allowed'
            : isDark
              ? 'bg-teal-600 hover:bg-teal-500'
              : 'bg-teal-500 hover:bg-teal-600'
        }`}
      >
        <Save className="w-5 h-5" />
        Save Event
      </button>
    </div>
  );
};

const getDetailPlaceholder = (type: CareEventType): string => {
  const placeholders: Record<CareEventType, string> = {
    feeding: 'e.g., Full bottle, 6 oz',
    medicine: 'e.g., Antibiotic, 5ml',
    bathroom_diaper: 'e.g., Wet diaper, BM normal',
    repositioning: 'e.g., Turned to right side',
    sleep: 'e.g., Naptime, 2 hours',
    therapy: 'e.g., Physical therapy session',
    bathing: 'e.g., Bed bath completed',
    environment_change: 'e.g., Opened window, adjusted AC',
    visitor: 'e.g., Family visit',
    equipment_check: 'e.g., Wheelchair adjusted',
    other: 'Describe the event...'
  };
  return placeholders[type];
};

export default CareEventLog;
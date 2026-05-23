// CareSense Mirror - Signal Dictionary
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SignalDictionaryEntry, ConfidenceLevel } from '../types';
import { generateId } from '../lib/storage';
import { BookOpen, Plus, ChevronRight, Search, AlertCircle, Lightbulb, Clock } from 'lucide-react';

const SignalDictionary = () => {
  const navigate = useNavigate();
  const { signalEntries, addSignalEntry, profile, settings, observations } = useApp();
  const isDark = settings.dark_mode;

  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    signal_name: '',
    signal_description: '',
    possible_meaning: '',
    confidence_level: 'low' as ConfidenceLevel,
    what_helped_before: '',
    when_to_worry: '',
    caregiver_notes: ''
  });

  const filteredEntries = signalEntries.filter(entry =>
    entry.signal_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.signal_description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = () => {
    if (!profile || !formData.signal_name.trim()) return;

    const entry: SignalDictionaryEntry = {
      id: generateId(),
      profile_id: profile.id,
      signal_name: formData.signal_name,
      signal_description: formData.signal_description,
      possible_meaning: formData.possible_meaning,
      confidence_level: formData.confidence_level,
      what_helped_before: formData.what_helped_before,
      when_to_worry: formData.when_to_worry,
      caregiver_notes: formData.caregiver_notes,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    addSignalEntry(entry);
    setShowForm(false);
    setFormData({
      signal_name: '',
      signal_description: '',
      possible_meaning: '',
      confidence_level: 'low',
      what_helped_before: '',
      when_to_worry: '',
      caregiver_notes: ''
    });
  };

  const getConfidenceColor = (level: ConfidenceLevel) => {
    switch (level) {
      case 'strong': return 'bg-green-100 text-green-700';
      case 'moderate': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-slate-100 text-slate-600';
      case 'new': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getLastSeen = (signalName: string) => {
    const matchingObs = observations.filter(obs => {
      return [
        ...obs.face_signs,
        ...obs.eye_signs,
        ...obs.breathing_signs,
        ...obs.sound_signs,
        ...obs.body_tension_signs
      ].includes(signalName);
    });

    if (matchingObs.length === 0) return 'Never logged';

    const lastObs = matchingObs.sort((a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )[0];

    const date = new Date(lastObs.created_at);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-purple-900/50' : 'bg-purple-100'}`}>
          <BookOpen className={`w-6 h-6 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-bold">Signal Dictionary</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {signalEntries.length} signals recorded
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`p-3 rounded-xl ${isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'} text-white transition-colors`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-400'}`} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search signals..."
          className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
          } focus:outline-none focus:ring-2 focus:ring-teal-500`}
        />
      </div>

      {/* New Signal Form */}
      {showForm && (
        <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm space-y-4`}>
          <h2 className="text-lg font-semibold">Add New Signal</h2>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Signal Name *
            </label>
            <input
              type="text"
              value={formData.signal_name}
              onChange={(e) => setFormData({ ...formData, signal_name: e.target.value })}
              placeholder="e.g., Tight mouth"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Description
            </label>
            <textarea
              value={formData.signal_description}
              onChange={(e) => setFormData({ ...formData, signal_description: e.target.value })}
              placeholder="Describe what this signal looks like..."
              rows={2}
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Possible Meaning
            </label>
            <input
              type="text"
              value={formData.possible_meaning}
              onChange={(e) => setFormData({ ...formData, possible_meaning: e.target.value })}
              placeholder="e.g., Discomfort or pain"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              What helped before?
            </label>
            <input
              type="text"
              value={formData.what_helped_before}
              onChange={(e) => setFormData({ ...formData, what_helped_before: e.target.value })}
              placeholder="e.g., Repositioning, quiet room"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              When to worry?
            </label>
            <input
              type="text"
              value={formData.when_to_worry}
              onChange={(e) => setFormData({ ...formData, when_to_worry: e.target.value })}
              placeholder="e.g., If accompanied by vomiting"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Caregiver Notes
            </label>
            <textarea
              value={formData.caregiver_notes}
              onChange={(e) => setFormData({ ...formData, caregiver_notes: e.target.value })}
              placeholder="Any additional notes..."
              rows={2}
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none`}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowForm(false)}
              className={`flex-1 px-4 py-3 rounded-xl font-medium ${
                isDark
                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              } transition-colors`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!formData.signal_name.trim()}
              className={`flex-1 px-4 py-3 rounded-xl font-medium text-white transition-colors ${
                !formData.signal_name.trim()
                  ? 'bg-slate-400 cursor-not-allowed'
                  : isDark
                    ? 'bg-teal-600 hover:bg-teal-500'
                    : 'bg-teal-500 hover:bg-teal-600'
              }`}
            >
              Save Signal
            </button>
          </div>
        </div>
      )}

      {/* Signal List */}
      {filteredEntries.length === 0 && !showForm ? (
        <div className={`text-center py-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No signals recorded yet</p>
          <p className="text-sm mt-1">Add signals to build a personalized dictionary</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map(entry => (
            <div
              key={entry.id}
              className={`rounded-xl p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  {entry.signal_name}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full ${getConfidenceColor(entry.confidence_level)}`}>
                  {entry.confidence_level}
                </span>
              </div>

              {entry.signal_description && (
                <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {entry.signal_description}
                </p>
              )}

              <div className="space-y-1 text-sm">
                {entry.possible_meaning && (
                  <div className="flex items-start gap-2">
                    <AlertCircle className={`w-4 h-4 mt-0.5 ${isDark ? 'text-amber-400' : 'text-amber-500'}`} />
                    <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                      <span className="font-medium">Possible meaning:</span> {entry.possible_meaning}
                    </p>
                  </div>
                )}

                {entry.what_helped_before && (
                  <div className="flex items-start gap-2">
                    <Lightbulb className={`w-4 h-4 mt-0.5 ${isDark ? 'text-teal-400' : 'text-teal-500'}`} />
                    <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                      <span className="font-medium">What helped:</span> {entry.what_helped_before}
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Clock className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                  <p className={isDark ? 'text-slate-500' : 'text-slate-400'}>
                    Last seen: {getLastSeen(entry.signal_name)}
                  </p>
                </div>
              </div>

              {entry.caregiver_notes && (
                <p className={`text-sm mt-3 italic border-t pt-3 ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'}`}>
                  Note: {entry.caregiver_notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SignalDictionary;
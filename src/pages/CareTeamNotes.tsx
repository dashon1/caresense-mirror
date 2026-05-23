// CareSense Mirror - Care Team Notes
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CareTeamNote, NoteType } from '../types';
import { generateId } from '../lib/storage';
import { MessageSquare, Plus, ChevronRight, Clock, User } from 'lucide-react';

const NOTE_TYPES: { value: NoteType; label: string; color: string }[] = [
  { value: 'general', label: 'General', color: 'slate' },
  { value: 'signal', label: 'Signal', color: 'amber' },
  { value: 'comfort', label: 'Comfort', color: 'pink' },
  { value: 'medical_care', label: 'Medical Care', color: 'red' },
  { value: 'environment', label: 'Environment', color: 'blue' },
  { value: 'shift_handoff', label: 'Shift Handoff', color: 'green' }
];

const CareTeamNotes = () => {
  const { careTeamNotes, addCareTeamNote, profile, settings } = useApp();
  const isDark = settings.dark_mode;

  const [showForm, setShowForm] = useState(false);
  const [selectedType, setSelectedType] = useState<NoteType>('general');
  const [noteText, setNoteText] = useState('');

  const handleSave = () => {
    if (!profile || !noteText.trim()) return;

    const note: CareTeamNote = {
      id: generateId(),
      profile_id: profile.id,
      note_type: selectedType,
      note_text: noteText,
      created_by: 'Caregiver',
      created_at: new Date().toISOString()
    };

    addCareTeamNote(note);
    setShowForm(false);
    setNoteText('');
  };

  const getTypeColor = (type: NoteType) => {
    const typeInfo = NOTE_TYPES.find(t => t.value === type);
    switch (typeInfo?.color) {
      case 'amber': return isDark ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-700';
      case 'pink': return isDark ? 'bg-pink-900/50 text-pink-400' : 'bg-pink-100 text-pink-700';
      case 'red': return isDark ? 'bg-red-900/50 text-red-400' : 'bg-red-100 text-red-700';
      case 'blue': return isDark ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-700';
      case 'green': return isDark ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-700';
      default: return isDark ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-600';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const sortedNotes = [...careTeamNotes].sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-violet-900/50' : 'bg-violet-100'}`}>
          <MessageSquare className={`w-6 h-6 ${isDark ? 'text-violet-400' : 'text-violet-600'}`} />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-bold">Care Team Notes</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {careTeamNotes.length} notes
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`p-3 rounded-xl ${isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'} text-white transition-colors`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* New Note Form */}
      {showForm && (
        <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm space-y-4`}>
          <h2 className="text-lg font-semibold">Add Note</h2>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Note Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {NOTE_TYPES.map(type => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${
                    selectedType === type.value
                      ? getTypeColor(type.value)
                      : isDark
                        ? 'bg-slate-700 text-slate-400'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Note
            </label>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write your note..."
              rows={4}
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
              disabled={!noteText.trim()}
              className={`flex-1 px-4 py-3 rounded-xl font-medium text-white transition-colors ${
                !noteText.trim()
                  ? 'bg-slate-400 cursor-not-allowed'
                  : isDark
                    ? 'bg-teal-600 hover:bg-teal-500'
                    : 'bg-teal-500 hover:bg-teal-600'
              }`}
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {/* Notes List */}
      {sortedNotes.length === 0 && !showForm ? (
        <div className={`text-center py-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No notes yet</p>
          <p className="text-sm mt-1">Share observations with other caregivers</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedNotes.map(note => {
            const typeInfo = NOTE_TYPES.find(t => t.value === note.note_type);
            return (
              <div
                key={note.id}
                className={`rounded-xl p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(note.note_type)}`}>
                    {typeInfo?.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      {note.created_by}
                    </span>
                    <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      {formatDate(note.created_at)}
                    </span>
                  </div>
                </div>
                <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {note.note_text}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CareTeamNotes;
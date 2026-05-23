// CareSense Mirror - Handoff Summary
import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { exportAllData } from '../lib/storage';
import { FileText, Download, Share2, Eye, ClipboardList, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const HandoffSummary = () => {
  const { observations, careEvents, settings, profile, patternInsights } = useApp();
  const isDark = settings.dark_mode;

  const [showSummary, setShowSummary] = useState(false);
  const [dateFilter, setDateFilter] = useState<'today' | 'yesterday' | 'week'>('today');

  const summary = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    let startDate: Date;
    let endDate: Date;
    switch (dateFilter) {
      case 'today': startDate = today; endDate = now; break;
      case 'yesterday': startDate = yesterday; endDate = today; break;
      case 'week': startDate = weekAgo; endDate = now; break;
    }

    const filteredObs = observations.filter(o => {
      const date = new Date(o.created_at);
      return date >= startDate && date < endDate;
    });

    const filteredEvents = careEvents.filter(e => {
      const date = new Date(e.created_at);
      return date >= startDate && date < endDate;
    });

    // Count signals
    const signalCounts: { [key: string]: number } = {};
    filteredObs.forEach(obs => {
      const signals = [...obs.face_signs, ...obs.eye_signs, ...obs.breathing_signs, ...obs.sound_signs, ...obs.body_tension_signs];
      signals.forEach(s => {
        signalCounts[s] = (signalCounts[s] || 0) + 1;
      });
    });

    const topSignals = Object.entries(signalCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([signal]) => signal);

    // Count events
    const eventCounts: { [key: string]: number } = {};
    filteredEvents.forEach(e => {
      eventCounts[e.event_type] = (eventCounts[e.event_type] || 0) + 1;
    });

    // What helped
    const helpedActions: { [key: string]: number } = {};
    filteredObs.filter(o => o.result === 'improved').forEach(obs => {
      obs.caregiver_action_taken.forEach(a => {
        helpedActions[a] = (helpedActions[a] || 0) + 1;
      });
    });
    const topHelpedActions = Object.entries(helpedActions)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([action]) => action);

    // What didn't help
    const noChangeActions: { [key: string]: number } = {};
    filteredObs.filter(o => o.result === 'no_change').forEach(obs => {
      obs.caregiver_action_taken.forEach(a => {
        noChangeActions[a] = (noChangeActions[a] || 0) + 1;
      });
    });
    const topNoHelpActions = Object.entries(noChangeActions)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([action]) => action);

    // Red flags
    const redFlagObs = filteredObs.filter(o => o.red_flag_selected);

    return {
      filteredObs,
      filteredEvents,
      topSignals,
      eventCounts,
      topHelpedActions,
      topNoHelpActions,
      redFlagObs
    };
  }, [observations, careEvents, dateFilter]);

  const generateTextSummary = () => {
    const dateRangeLabel = dateFilter === 'today' ? 'Today' : dateFilter === 'yesterday' ? 'Yesterday' : 'Last 7 days';
    let text = `${profile?.name || 'Person'}'s Care Summary - ${dateRangeLabel}\n`;
    text += '='.repeat(40) + '\n\n';

    if (summary.filteredObs.length === 0 && summary.filteredEvents.length === 0) {
      text += 'No observations or care events logged for this period.\n';
    } else {
      if (summary.topSignals.length > 0) {
        text += 'OBSERVATIONS:\n';
        summary.filteredObs.forEach((obs, i) => {
          text += `${i + 1}. ${obs.face_signs.join(', ') || 'Signal observed'} - Result: ${obs.result}\n`;
        });
        text += '\n';
      }

      if (Object.keys(summary.eventCounts).length > 0) {
        text += 'CARE EVENTS:\n';
        Object.entries(summary.eventCounts).forEach(([type, count]) => {
          text += `- ${type}: ${count}\n`;
        });
        text += '\n';
      }

      if (summary.topHelpedActions.length > 0) {
        text += 'WHAT HELPED:\n';
        summary.topHelpedActions.forEach(action => {
          text += `- ${action}\n`;
        });
        text += '\n';
      }

      if (summary.topNoHelpActions.length > 0) {
        text += 'WHAT DID NOT HELP:\n';
        summary.topNoHelpActions.forEach(action => {
          text += `- ${action}\n`;
        });
        text += '\n';
      }

      if (summary.redFlagObs.length > 0) {
        text += `RED FLAGS: ${summary.redFlagObs.length} recorded\n`;
        summary.redFlagObs.forEach(obs => {
          text += `- ${obs.red_flag_types.join(', ')}\n`;
        });
        text += '\n';
      }
    }

    text += '\n---\n';
    text += 'Safety Notice: This is a caregiver observation tool. Follow the official care plan and contact qualified medical professionals when needed.\n';
    text += `Generated by CareSense Mirror on ${new Date().toLocaleDateString()}\n`;

    return text;
  };

  const handleShare = async () => {
    const text = generateTextSummary();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile?.name || 'Care'} Handoff Summary`,
          text: text
        });
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard.writeText(text);
        alert('Summary copied to clipboard');
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('Summary copied to clipboard');
    }
  };

  const handleDownload = () => {
    const text = generateTextSummary();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `handoff-summary-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-indigo-900/50' : 'bg-indigo-100'}`}>
          <FileText className={`w-6 h-6 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Handoff Summary</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Share care information with the next caregiver
          </p>
        </div>
      </div>

      {/* Date Filter */}
      <div className="flex gap-2 mb-4">
        {(['today', 'yesterday', 'week'] as const).map(filter => (
          <button
            key={filter}
            onClick={() => {
              setDateFilter(filter);
              setShowSummary(false);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              dateFilter === filter
                ? isDark
                  ? 'bg-teal-600 text-white'
                  : 'bg-teal-500 text-white'
                : isDark
                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Generate Button */}
      {!showSummary && (
        <button
          onClick={() => setShowSummary(true)}
          className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium text-white ${
            isDark
              ? 'bg-teal-600 hover:bg-teal-500'
              : 'bg-teal-500 hover:bg-teal-600'
          } transition-colors mb-4`}
        >
          <Eye className="w-5 h-5" />
          Generate Summary
        </button>
      )}

      {/* Summary Display */}
      {showSummary && (
        <div className={`rounded-2xl p-5 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm mb-4`}>
          <h2 className={`text-lg font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
            {dateFilter === 'today' ? 'Today' : dateFilter === 'yesterday' ? 'Yesterday' : 'Last 7 Days'} Summary
          </h2>

          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <p className={`text-2xl font-bold ${isDark ? 'text-teal-400' : 'text-teal-600'}`}>
                {summary.filteredObs.length}
              </p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Observations
              </p>
            </div>
            <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <p className={`text-2xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                {summary.filteredEvents.length}
              </p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Care Events
              </p>
            </div>
          </div>

          {/* Top Signals */}
          {summary.topSignals.length > 0 && (
            <div className="mb-4">
              <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Top Observed Signals
              </h3>
              <div className="flex flex-wrap gap-1">
                {summary.topSignals.map(signal => (
                  <span
                    key={signal}
                    className={`text-xs px-2 py-1 rounded-full ${
                      isDark ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* What Helped */}
          {summary.topHelpedActions.length > 0 && (
            <div className="mb-4">
              <h3 className={`text-sm font-medium mb-2 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <CheckCircle className="w-4 h-4 text-green-500" />
                What Helped
              </h3>
              <ul className={`text-sm space-y-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {summary.topHelpedActions.map(action => (
                  <li key={action} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* What Didn't Help */}
          {summary.topNoHelpActions.length > 0 && (
            <div className="mb-4">
              <h3 className={`text-sm font-medium mb-2 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <XCircle className="w-4 h-4 text-red-500" />
                What Didn't Help
              </h3>
              <ul className={`text-sm space-y-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {summary.topNoHelpActions.map(action => (
                  <li key={action} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Red Flags */}
          {summary.redFlagObs.length > 0 && (
            <div className={`p-3 rounded-lg ${isDark ? 'bg-red-900/30' : 'bg-red-50'}`}>
              <h3 className={`text-sm font-medium mb-2 flex items-center gap-2 ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                <AlertTriangle className="w-4 h-4" />
                Red Flags ({summary.redFlagObs.length})
              </h3>
              <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-red-600'}`}>
                {summary.redFlagObs.length} red flag observation(summary) logged. Review in Timeline for details.
              </p>
            </div>
          )}

          {/* No Data */}
          {summary.filteredObs.length === 0 && summary.filteredEvents.length === 0 && (
            <p className={`text-center py-8 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              No observations or care events for this period
            </p>
          )}
        </div>
      )}

      {/* Action Buttons */}
      {showSummary && (
        <div className="flex gap-3">
          <button
            onClick={handleShare}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-white ${
              isDark
                ? 'bg-teal-600 hover:bg-teal-500'
                : 'bg-teal-500 hover:bg-teal-600'
            } transition-colors`}
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
          <button
            onClick={handleDownload}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium ${
              isDark
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            } transition-colors`}
          >
            <Download className="w-5 h-5" />
            Download
          </button>
        </div>
      )}

      {/* Export All Data */}
      <div className={`mt-6 p-4 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
        <h3 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Export All Data
        </h3>
        <button
          onClick={() => {
            const data = exportAllData();
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `caresense-export-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium ${
            isDark
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          } transition-colors`}
        >
          <Download className="w-5 h-5" />
          Download All Data (JSON)
        </button>
      </div>
    </div>
  );
};

export default HandoffSummary;
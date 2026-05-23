// CareSense Mirror - Pattern Finder
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PatternType, ConfidenceLevel } from '../types';
import { getPatternWithExplanation } from '../lib/patterns';
import { Lightbulb, TrendingUp, RefreshCw, Info, AlertTriangle, Sparkles } from 'lucide-react';

const PatternFinder = () => {
  const navigate = useNavigate();
  const { patternInsights, settings, refreshPatternInsights } = useApp();
  const isDark = settings.dark_mode;

  const getPatternIcon = (type: PatternType) => {
    switch (type) {
      case 'signal_after_event': return TrendingUp;
      case 'comfort_action': return RefreshCw;
      case 'environmental_trigger': return AlertTriangle;
      case 'new_pattern': return Sparkles;
      default: return Lightbulb;
    }
  };

  const getPatternColor = (type: PatternType) => {
    switch (type) {
      case 'signal_after_event':
        return isDark ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-700';
      case 'comfort_action':
        return isDark ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-700';
      case 'environmental_trigger':
        return isDark ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-700';
      case 'new_pattern':
        return isDark ? 'bg-purple-900/50 text-purple-400' : 'bg-purple-100 text-purple-700';
      default:
        return isDark ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-600';
    }
  };

  const getTypeLabel = (type: PatternType) => {
    switch (type) {
      case 'signal_after_event': return 'After Event';
      case 'comfort_action': return 'Comfort Pattern';
      case 'environmental_trigger': return 'Environment';
      case 'new_pattern': return 'New Pattern';
      default: return 'Pattern';
    }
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

  const handleRefresh = () => {
    refreshPatternInsights();
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-amber-900/50' : 'bg-amber-100'}`}>
          <Lightbulb className={`w-6 h-6 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-bold">Pattern Finder</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {patternInsights.length} patterns found
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className={`p-3 rounded-xl ${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'} transition-colors`}
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Info Banner */}
      <div className={`rounded-xl p-4 mb-6 ${isDark ? 'bg-slate-800' : 'bg-teal-50'} border ${isDark ? 'border-slate-700' : 'border-teal-200'}`}>
        <div className="flex items-start gap-3">
          <Info className={`w-5 h-5 mt-0.5 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
          <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-teal-800'}`}>
            Patterns are generated from your logged observations. They show possible connections between signals, events, and actions. Always use your judgment and the person's care plan when making care decisions.
          </p>
        </div>
      </div>

      {/* Pattern List */}
      {patternInsights.length === 0 ? (
        <div className={`text-center py-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No patterns detected yet</p>
          <p className="text-sm mt-1">
            Log more observations to discover patterns
          </p>
          <button
            onClick={() => navigate('/new-observation')}
            className={`mt-4 px-4 py-2 rounded-lg text-sm font-medium ${
              isDark
                ? 'bg-teal-600 text-white hover:bg-teal-500'
                : 'bg-teal-500 text-white hover:bg-teal-600'
            } transition-colors`}
          >
            Log Observation
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Group by type */}
          {(['signal_after_event', 'comfort_action', 'environmental_trigger', 'new_pattern'] as PatternType[]).map(type => {
            const patternsOfType = patternInsights.filter(p => p.pattern_type === type);
            if (patternsOfType.length === 0) return null;

            return (
              <div key={type}>
                <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {getTypeLabel(type)} ({patternsOfType.length})
                </h3>
                <div className="space-y-3">
                  {patternsOfType.map(pattern => {
                    const Icon = getPatternIcon(pattern.pattern_type);
                    return (
                      <div
                        key={pattern.id}
                        className={`rounded-xl p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${getPatternColor(pattern.pattern_type)}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                                {pattern.pattern_title}
                              </h4>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${getConfidenceColor(pattern.confidence_level)}`}>
                                {pattern.confidence_level}
                              </span>
                            </div>
                            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                              {pattern.pattern_description}
                            </p>
                            <div className={`mt-3 p-3 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                <Info className="w-3 h-3 inline mr-1" />
                                {getPatternWithExplanation(pattern)}
                              </p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                {pattern.occurrence_count} occurrences • {pattern.date_range}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Safety Disclaimer */}
      <div className={`rounded-xl p-4 mt-6 ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
        <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          <strong>Safety Notice:</strong> This app is a caregiver observation and pattern-tracking tool. It does not provide diagnosis, medical advice, treatment, or emergency services. If symptoms are severe, new, unusual, or concerning, follow the person's care plan and contact a qualified medical professional or emergency service.
        </p>
      </div>
    </div>
  );
};

export default PatternFinder;
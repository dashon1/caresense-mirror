// CareSense Mirror - Home Dashboard
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  PlusCircle,
  ClipboardList,
  Clock,
  BookOpen,
  Lightbulb,
  Heart,
  AlertTriangle,
  MessageSquare,
  FileText,
  User,
  Settings,
  TrendingUp,
  Calendar,
  Eye,
  Activity
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { settings, profile, observations, careEvents, patternInsights, isFirstTime } = useApp();

  const isDark = settings.dark_mode;

  // Redirect to onboarding if first time
  if (isFirstTime) {
    navigate('/onboarding');
    return null;
  }

  // Get today's data
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayObservations = observations.filter(o => new Date(o.created_at) >= today);
  const todayCareEvents = careEvents.filter(e => new Date(e.created_at) >= today);

  // Get last observation
  const lastObservation = observations.length > 0
    ? [...observations].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
    : null;

  // Get recent patterns
  const recentPatterns = patternInsights
    .filter(p => p.confidence_level === 'strong' || p.confidence_level === 'moderate')
    .slice(0, 3);

  // Get red flag observations
  const redFlagObservations = observations.filter(o => o.red_flag_selected);

  // Format time ago
  const formatTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const quickActions = [
    { icon: PlusCircle, label: 'New Observation', path: '/new-observation', color: 'teal' },
    { icon: ClipboardList, label: 'Care Event', path: '/care-event', color: 'blue' },
    { icon: AlertTriangle, label: 'Red Flag', path: '/red-flags', color: 'red' },
    { icon: MessageSquare, label: 'Quick Note', path: '/notes', color: 'purple' }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-gradient-to-br from-teal-900 to-slate-800' : 'bg-gradient-to-br from-teal-500 to-cyan-500'} text-white`}>
        <h2 className="text-xl font-bold mb-1">
          Hello, Caregiver
        </h2>
        <p className="text-white/80 text-sm">
          {profile?.name ? `Caring for ${profile.name}` : 'Welcome to CareSense Mirror'}
        </p>
        <div className="flex gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            <span>{todayObservations.length} observations today</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{todayCareEvents.length} care events</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const colorClasses = {
              teal: isDark ? 'bg-teal-900/50 text-teal-400' : 'bg-teal-100 text-teal-600',
              blue: isDark ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-600',
              red: isDark ? 'bg-red-900/50 text-red-400' : 'bg-red-100 text-red-600',
              purple: isDark ? 'bg-purple-900/50 text-purple-400' : 'bg-purple-100 text-purple-600'
            };
            return (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl ${colorClasses[action.color as keyof typeof colorClasses]} transition-transform active:scale-95`}
              >
                <Icon className="w-8 h-8" />
                <span className="text-sm font-medium">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Last Observation */}
      {lastObservation && (
        <div>
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Last Observation
          </h3>
          <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-teal-900/50' : 'bg-teal-100'}`}>
                <Eye className={`w-5 h-5 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {formatTimeAgo(lastObservation.created_at)}
                  </span>
                  {lastObservation.red_flag_selected && (
                    <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                      Red Flag
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  {lastObservation.face_signs.slice(0, 2).map(signal => (
                    <span key={signal} className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                      {signal}
                    </span>
                  ))}
                  {lastObservation.body_tension_signs.slice(0, 2).map(signal => (
                    <span key={signal} className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                      {signal}
                    </span>
                  ))}
                </div>
                <p className={`text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lastObservation.result === 'improved' ? 'Improved' : lastObservation.result === 'no_change' ? 'No change' : lastObservation.result === 'worse' ? 'Got worse' : 'Not sure'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Patterns */}
      {recentPatterns.length > 0 && (
        <div>
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Recent Patterns
          </h3>
          <div className="space-y-2">
            {recentPatterns.map((pattern) => (
              <button
                key={pattern.id}
                onClick={() => navigate('/patterns')}
                className={`w-full text-left p-4 rounded-xl ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-50'} shadow-sm transition-colors`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${isDark ? 'bg-amber-900/50' : 'bg-amber-100'}`}>
                    <TrendingUp className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                      {pattern.pattern_title}
                    </p>
                    <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {pattern.confidence_level === 'strong' ? 'Strong pattern' : 'Moderate pattern'} • {pattern.occurrence_count} occurrences
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Red Flag Alert */}
      {redFlagObservations.length > 0 && (
        <div>
          <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Red Flag Alerts
          </h3>
          <div className={`rounded-xl p-4 ${isDark ? 'bg-red-900/20 border border-red-800' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className={`font-medium ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                  {redFlagObservations.length} red flag observation{redFlagObservations.length > 1 ? 's' : ''} recorded
                </p>
                <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Review in Timeline for details
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Safety Disclaimer */}
      <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
        <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          <strong>Safety Notice:</strong> This app is a caregiver observation and pattern-tracking tool. It does not provide diagnosis, medical advice, treatment, or emergency services. If symptoms are severe, new, unusual, or concerning, follow the person's care plan and contact a qualified medical professional or emergency service.
        </p>
      </div>
    </div>
  );
};

export default Home;
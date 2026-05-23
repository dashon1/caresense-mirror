// CareSense Mirror - Timeline
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ObservationLog, CareEvent } from '../types';
import { Clock, Eye, ClipboardList, Filter, ChevronDown, AlertTriangle } from 'lucide-react';
import { CARE_EVENT_TYPES } from '../types';

type FilterOption = 'all' | 'today' | 'yesterday' | 'week' | 'custom';

interface TimelineItem {
  id: string;
  type: 'observation' | 'event';
  time: Date;
  data: ObservationLog | CareEvent;
}

const Timeline = () => {
  const navigate = useNavigate();
  const { observations, careEvents, settings } = useApp();
  const isDark = settings.dark_mode;

  const [filter, setFilter] = useState<FilterOption>('all');
  const [customDateStart, setCustomDateStart] = useState('');
  const [customDateEnd, setCustomDateEnd] = useState('');

  const filteredItems = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    let startDate: Date | null = null;
    let endDate: Date | null = null;

    switch (filter) {
      case 'today':
        startDate = today;
        break;
      case 'yesterday':
        startDate = yesterday;
        endDate = today;
        break;
      case 'week':
        startDate = weekAgo;
        break;
      case 'custom':
        if (customDateStart) startDate = new Date(customDateStart);
        if (customDateEnd) endDate = new Date(customDateEnd);
        break;
    }

    const items: TimelineItem[] = [];

    observations.forEach(obs => {
      const obsDate = new Date(obs.created_at);
      if (startDate && obsDate < startDate) return;
      if (endDate && obsDate >= endDate) return;
      items.push({ id: obs.id, type: 'observation', time: obsDate, data: obs });
    });

    careEvents.forEach(event => {
      const eventDate = new Date(event.created_at);
      if (startDate && eventDate < startDate) return;
      if (endDate && eventDate >= endDate) return;
      items.push({ id: event.id, type: 'event', time: eventDate, data: event });
    });

    return items.sort((a, b) => b.time.getTime() - a.time.getTime());
  }, [observations, careEvents, filter, customDateStart, customDateEnd]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  const groupByDate = (items: TimelineItem[]) => {
    const groups: { [key: string]: TimelineItem[] } = {};
    items.forEach(item => {
      const dateKey = item.time.toDateString();
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(item);
    });
    return groups;
  };

  const groupedItems = groupByDate(filteredItems);

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-teal-900/50' : 'bg-teal-100'}`}>
          <Clock className={`w-6 h-6 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Timeline</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {filteredItems.length} events
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {([
            { value: 'all', label: 'All' },
            { value: 'today', label: 'Today' },
            { value: 'yesterday', label: 'Yesterday' },
            { value: 'week', label: 'Last 7 Days' },
            { value: 'custom', label: 'Custom' }
          ] as { value: FilterOption; label: string }[]).map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                filter === option.value
                  ? isDark
                    ? 'bg-teal-600 text-white'
                    : 'bg-teal-500 text-white'
                  : isDark
                    ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option.label}
              {option.value === 'custom' && <ChevronDown className="w-4 h-4" />}
            </button>
          ))}
        </div>

        {filter === 'custom' && (
          <div className="flex gap-2 mt-2">
            <input
              type="date"
              value={customDateStart}
              onChange={(e) => setCustomDateStart(e.target.value)}
              className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
            <span className="self-center">to</span>
            <input
              type="date"
              value={customDateEnd}
              onChange={(e) => setCustomDateEnd(e.target.value)}
              className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>
        )}
      </div>

      {/* Timeline Content */}
      {filteredItems.length === 0 ? (
        <div className={`text-center py-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No events found</p>
          <p className="text-sm mt-1">Start logging observations and care events</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([dateKey, items]) => (
            <div key={dateKey}>
              <h3 className={`text-sm font-semibold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {formatDate(new Date(dateKey))}
              </h3>
              <div className="relative">
                {/* Timeline Line */}
                <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 relative">
                      {/* Icon */}
                      <div className={`z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                        item.type === 'observation'
                          ? isDark
                            ? 'bg-teal-900 text-teal-400'
                            : 'bg-teal-100 text-teal-600'
                          : isDark
                            ? 'bg-blue-900 text-blue-400'
                            : 'bg-blue-100 text-blue-600'
                      }`}>
                        {item.type === 'observation' ? (
                          <Eye className="w-5 h-5" />
                        ) : (
                          <ClipboardList className="w-5 h-5" />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`flex-1 rounded-xl p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-sm font-medium ${
                            item.type === 'observation'
                              ? isDark ? 'text-teal-400' : 'text-teal-600'
                              : isDark ? 'text-blue-400' : 'text-blue-600'
                          }`}>
                            {item.type === 'observation' ? 'Observation' : 'Care Event'}
                          </span>
                          <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                            {formatTime(item.time)}
                          </span>
                        </div>

                        {item.type === 'observation' ? (
                          <ObservationCard obs={item.data as ObservationLog} isDark={isDark} />
                        ) : (
                          <EventCard event={item.data as CareEvent} isDark={isDark} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ObservationCard = ({ obs, isDark }: { obs: ObservationLog; isDark: boolean }) => {
  const signals = [
    ...obs.face_signs,
    ...obs.eye_signs,
    ...obs.breathing_signs,
    ...obs.sound_signs,
    ...obs.body_tension_signs
  ];

  return (
    <div className="space-y-2">
      {signals.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {signals.slice(0, 4).map(signal => (
            <span
              key={signal}
              className={`text-xs px-2 py-1 rounded-full ${
                isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {signal}
            </span>
          ))}
          {signals.length > 4 && (
            <span className={`text-xs px-2 py-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              +{signals.length - 4} more
            </span>
          )}
        </div>
      )}

      {obs.recent_events.length > 0 && (
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          After: {obs.recent_events.join(', ')}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <span className={`text-xs px-2 py-1 rounded-full ${
            obs.result === 'improved'
              ? 'bg-green-100 text-green-700'
              : obs.result === 'worse'
                ? 'bg-red-100 text-red-700'
                : 'bg-slate-100 text-slate-600'
          }`}>
            {obs.result === 'improved' ? 'Improved' : obs.result === 'no_change' ? 'No change' : obs.result === 'worse' ? 'Worse' : 'Not sure'}
          </span>
          {obs.red_flag_selected && (
            <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              Red Flag
            </span>
          )}
        </div>
      </div>

      {obs.caregiver_note && (
        <p className={`text-sm mt-2 italic ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          "{obs.caregiver_note}"
        </p>
      )}
    </div>
  );
};

const EventCard = ({ event, isDark }: { event: CareEvent; isDark: boolean }) => {
  const typeLabel = CARE_EVENT_TYPES.find(t => t.value === event.event_type)?.label || event.event_type;

  return (
    <div>
      <p className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
        {typeLabel}
      </p>
      {event.event_detail && (
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {event.event_detail}
        </p>
      )}
      {event.caregiver_note && (
        <p className={`text-sm mt-1 italic ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          "{event.caregiver_note}"
        </p>
      )}
    </div>
  );
};

export default Timeline;
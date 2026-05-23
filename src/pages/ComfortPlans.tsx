// CareSense Mirror - Comfort Plans
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ComfortPlan, ComfortStep } from '../types';
import { generateId } from '../lib/storage';
import { Heart, Plus, ChevronRight, ChevronDown, Play, Trash2, Save } from 'lucide-react';

const ComfortPlans = () => {
  const { comfortPlans, addComfortPlan, profile, settings, observations } = useApp();
  const isDark = settings.dark_mode;

  const [showForm, setShowForm] = useState(false);
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    plan_name: '',
    trigger_signals: '',
    steps: [] as { id: string; action: string; time_seconds: number }[],
    escalation_instruction: '',
    red_flag_instruction: ''
  });

  const [newStep, setNewStep] = useState({ action: '', time_seconds: 300 });

  const handleAddStep = () => {
    if (!newStep.action.trim()) return;
    setFormData({
      ...formData,
      steps: [...formData.steps, { ...newStep, id: generateId() }]
    });
    setNewStep({ action: '', time_seconds: 300 });
  };

  const handleRemoveStep = (index: number) => {
    setFormData({
      ...formData,
      steps: formData.steps.filter((_, i) => i !== index)
    });
  };

  const handleSave = () => {
    if (!profile || !formData.plan_name.trim()) return;

    const plan: ComfortPlan = {
      id: generateId(),
      profile_id: profile.id,
      plan_name: formData.plan_name,
      trigger_signals: formData.trigger_signals.split(',').map(s => s.trim()).filter(Boolean),
      steps: formData.steps.map((step, index) => ({
        id: generateId(),
        order: index + 1,
        action: step.action,
        time_seconds: step.time_seconds
      })),
      wait_time_between_steps: 300,
      escalation_instruction: formData.escalation_instruction,
      red_flag_instruction: formData.red_flag_instruction,
      created_by: 'Caregiver',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    addComfortPlan(plan);
    setShowForm(false);
    setFormData({
      plan_name: '',
      trigger_signals: '',
      steps: [],
      escalation_instruction: '',
      red_flag_instruction: ''
    });
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    return `${mins}min`;
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-pink-900/50' : 'bg-pink-100'}`}>
          <Heart className={`w-6 h-6 ${isDark ? 'text-pink-400' : 'text-pink-600'}`} />
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-bold">Comfort Plans</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {comfortPlans.length} plans created
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`p-3 rounded-xl ${isDark ? 'bg-teal-600 hover:bg-teal-500' : 'bg-teal-500 hover:bg-teal-600'} text-white transition-colors`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* New Plan Form */}
      {showForm && (
        <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm space-y-4`}>
          <h2 className="text-lg font-semibold">Create Comfort Plan</h2>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Plan Name *
            </label>
            <input
              type="text"
              value={formData.plan_name}
              onChange={(e) => setFormData({ ...formData, plan_name: e.target.value })}
              placeholder="e.g., General Distress Protocol"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Trigger Signals (comma separated)
            </label>
            <input
              type="text"
              value={formData.trigger_signals}
              onChange={(e) => setFormData({ ...formData, trigger_signals: e.target.value })}
              placeholder="e.g., Grimacing, Fast breathing"
              className={`w-full px-4 py-3 rounded-xl border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>

          {/* Steps */}
          <div>
            <label className={`block text-sm font-medium mb-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Steps
            </label>
            <div className="space-y-2 mb-3">
              {formData.steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 p-3 rounded-lg ${
                    isDark ? 'bg-slate-700' : 'bg-slate-100'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    isDark ? 'bg-teal-600 text-white' : 'bg-teal-500 text-white'
                  }`}>
                    {index + 1}
                  </span>
                  <span className={`flex-1 text-sm ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                    {step.action}
                  </span>
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {formatTime(step.time_seconds)}
                  </span>
                  <button
                    onClick={() => handleRemoveStep(index)}
                    className={`p-1 rounded ${isDark ? 'hover:bg-slate-600 text-slate-400' : 'hover:bg-slate-200 text-slate-500'}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newStep.action}
                onChange={(e) => setNewStep({ ...newStep, action: e.target.value })}
                placeholder="Add a step..."
                className={`flex-1 px-3 py-2 rounded-lg border text-sm ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
              <select
                value={newStep.time_seconds}
                onChange={(e) => setNewStep({ ...newStep, time_seconds: parseInt(e.target.value) })}
                className={`px-3 py-2 rounded-lg border text-sm ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              >
                <option value={60}>1 min</option>
                <option value={300}>5 min</option>
                <option value={600}>10 min</option>
                <option value={900}>15 min</option>
              </select>
              <button
                onClick={handleAddStep}
                className={`px-3 py-2 rounded-lg ${isDark ? 'bg-slate-600 hover:bg-slate-500' : 'bg-slate-200 hover:bg-slate-300'} text-sm font-medium transition-colors`}
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Escalation Instructions
            </label>
            <textarea
              value={formData.escalation_instruction}
              onChange={(e) => setFormData({ ...formData, escalation_instruction: e.target.value })}
              placeholder="If no improvement, contact nurse/doctor..."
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
              disabled={!formData.plan_name.trim()}
              className={`flex-1 px-4 py-3 rounded-xl font-medium text-white transition-colors ${
                !formData.plan_name.trim()
                  ? 'bg-slate-400 cursor-not-allowed'
                  : isDark
                    ? 'bg-teal-600 hover:bg-teal-500'
                    : 'bg-teal-500 hover:bg-teal-600'
              }`}
            >
              <Save className="w-4 h-4 inline mr-2" />
              Save Plan
            </button>
          </div>
        </div>
      )}

      {/* Plan List */}
      {comfortPlans.length === 0 && !showForm ? (
        <div className={`text-center py-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <Heart className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No comfort plans yet</p>
          <p className="text-sm mt-1">Create personalized comfort plans</p>
        </div>
      ) : (
        <div className="space-y-3">
          {comfortPlans.map(plan => (
            <div
              key={plan.id}
              className={`rounded-xl overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}
            >
              <button
                onClick={() => setExpandedPlan(expandedPlan === plan.id ? null : plan.id)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <div>
                  <h3 className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                    {plan.plan_name}
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.steps.length} steps
                  </p>
                </div>
                {expandedPlan === plan.id ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>

              {expandedPlan === plan.id && (
                <div className={`px-4 pb-4 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                  {plan.trigger_signals.length > 0 && (
                    <div className="mt-4 mb-3">
                      <p className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Trigger Signals
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {plan.trigger_signals.map(signal => (
                          <span
                            key={signal}
                            className={`text-xs px-2 py-1 rounded-full ${
                              isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {signal}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <p className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      Steps
                    </p>
                    <div className="space-y-2">
                      {plan.steps.map((step, index) => (
                        <div
                          key={step.id}
                          className={`flex items-center gap-3 p-3 rounded-lg ${
                            isDark ? 'bg-slate-700/50' : 'bg-slate-50'
                          }`}
                        >
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                            isDark ? 'bg-teal-600 text-white' : 'bg-teal-500 text-white'
                          }`}>
                            {index + 1}
                          </span>
                          <span className={`flex-1 text-sm ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                            {step.action}
                          </span>
                          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {formatTime(step.time_seconds)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {plan.escalation_instruction && (
                    <div className="mt-4">
                      <p className={`text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Escalation
                      </p>
                      <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {plan.escalation_instruction}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComfortPlans;
// CareSense Mirror - Settings
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AppSettings } from '../types';
import { exportAllData, clearAllData } from '../lib/storage';
import { Settings as SettingsIcon, Moon, Sun, Eye, Lock, Trash2, Download, Info, CheckCircle } from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();
  const { settings, updateSettings, clearAll } = useApp();
  const isDark = settings.dark_mode;

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinEnabled, setPinEnabled] = useState(settings.pin_enabled);

  const handleToggleDarkMode = () => {
    updateSettings({ ...settings, dark_mode: !settings.dark_mode });
  };

  const handleToggleHighContrast = () => {
    updateSettings({ ...settings, high_contrast: !settings.high_contrast });
  };

  const handleTogglePin = () => {
    if (!pinEnabled && !pinInput) {
      setPinEnabled(true);
      updateSettings({ ...settings, pin_enabled: true, pin_code: '1234' }); // Default PIN
    } else if (pinEnabled) {
      setPinEnabled(false);
      updateSettings({ ...settings, pin_enabled: false, pin_code: '' });
    }
  };

  const handleExportData = () => {
    const data = exportAllData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `caresense-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    clearAll();
    navigate('/');
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
          <SettingsIcon className={`w-6 h-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`} />
        </div>
        <div>
          <h1 className="text-lg font-bold">Settings</h1>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Customize your experience
          </p>
        </div>
      </div>

      {/* Appearance */}
      <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
        <h2 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          APPEARANCE
        </h2>

        <div className="space-y-4">
          {/* Dark Mode */}
          <button
            onClick={handleToggleDarkMode}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              ) : (
                <Sun className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              )}
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  Dark Mode
                </p>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Use dark colors for the app
                </p>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full relative transition-colors ${
              isDark ? 'bg-teal-500' : 'bg-slate-300'
            }`}>
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                isDark ? 'left-6' : 'left-1'
              }`} />
            </div>
          </button>

          {/* High Contrast */}
          <button
            onClick={handleToggleHighContrast}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Eye className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  High Contrast
                </p>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Increase visual contrast
                </p>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full relative transition-colors ${
              settings.high_contrast ? 'bg-teal-500' : 'bg-slate-300'
            }`}>
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                settings.high_contrast ? 'left-6' : 'left-1'
              }`} />
            </div>
          </button>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
        <h2 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          PRIVACY & SECURITY
        </h2>

        <div className="space-y-4">
          {/* PIN Lock */}
          <button
            onClick={handleTogglePin}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Lock className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              <div className="text-left">
                <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  PIN Lock
                </p>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Require PIN to open the app
                </p>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full relative transition-colors ${
              pinEnabled ? 'bg-teal-500' : 'bg-slate-300'
            }`}>
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                pinEnabled ? 'left-6' : 'left-1'
              }`} />
            </div>
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className={`rounded-2xl p-5 mb-4 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
        <h2 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          DATA MANAGEMENT
        </h2>

        <div className="space-y-3">
          <button
            onClick={handleExportData}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'
            } transition-colors`}
          >
            <Download className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
            <div className="text-left">
              <p className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                Export All Data
              </p>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Download a backup of all your data
              </p>
            </div>
          </button>

          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg ${
                isDark ? 'bg-red-900/30 hover:bg-red-900/50' : 'bg-red-50 hover:bg-red-100'
              } transition-colors`}
            >
              <Trash2 className="w-5 h-5 text-red-500" />
              <div className="text-left">
                <p className="font-medium text-red-500">Clear All Data</p>
                <p className={`text-sm ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                  Delete all observations and settings
                </p>
              </div>
            </button>
          ) : (
            <div className={`p-4 rounded-lg ${isDark ? 'bg-red-900/30 border border-red-800' : 'bg-red-50 border border-red-200'}`}>
              <p className={`text-sm mb-3 ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                Are you sure? This will permanently delete all your data.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium ${
                    isDark
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  } transition-colors`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearData}
                  className="flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
                >
                  Delete All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About */}
      <div className={`rounded-2xl p-5 ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
        <h2 className={`text-sm font-semibold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          ABOUT
        </h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Version
            </p>
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              1.0.0
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Build
            </p>
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              MVP
            </p>
          </div>
        </div>

        <div className={`mt-4 p-3 rounded-lg ${isDark ? 'bg-teal-900/30' : 'bg-teal-50'}`}>
          <div className="flex items-start gap-2">
            <Info className={`w-5 h-5 mt-0.5 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />
            <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-teal-800'}`}>
              CareSense Mirror helps caregivers understand the silent signals of someone who cannot move or speak. This is a caregiver observation and pattern-tracking tool.
            </p>
          </div>
        </div>
      </div>

      {/* Safety Disclaimer */}
      <div className={`mt-4 p-4 rounded-xl ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
        <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          <strong>Safety Notice:</strong> This app is a caregiver observation and pattern-tracking tool. It does not provide diagnosis, medical advice, treatment, or emergency services. If symptoms are severe, new, unusual, or concerning, follow the person's care plan and contact a qualified medical professional or emergency service.
        </p>
      </div>
    </div>
  );
};

export default Settings;
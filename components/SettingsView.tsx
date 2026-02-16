import React, { useState } from 'react';
import { AppState, UserSettings } from '../types';
import { User, Bell, CreditCard, HelpCircle, FileText, ChevronRight, LogOut, DollarSign, Clock, Repeat } from 'lucide-react';
import { Button } from './Button';

interface SettingsViewProps {
  state: AppState;
  onUpgrade: () => void;
  onReset: () => void;
  onSettingsChange: (updates: Partial<UserSettings>) => void;
}

type EditingField = 'avgOrderCost' | 'orderFrequency' | 'checkInTime' | null;

export const SettingsView: React.FC<SettingsViewProps> = ({ state, onUpgrade, onReset, onSettingsChange }) => {
  const [editing, setEditing] = useState<EditingField>(null);
  const [editValue, setEditValue] = useState<string>('');

  const startEditing = (field: EditingField) => {
    if (!field) return;
    if (field === 'avgOrderCost') setEditValue(state.settings.avgOrderCost.toString());
    else if (field === 'orderFrequency') setEditValue(state.settings.orderFrequency.toString());
    else if (field === 'checkInTime') setEditValue(state.settings.checkInTime);
    setEditing(field);
  };

  const saveEdit = () => {
    if (!editing) return;
    if (editing === 'avgOrderCost') {
      const val = parseFloat(editValue);
      if (!isNaN(val) && val > 0) onSettingsChange({ avgOrderCost: val });
    } else if (editing === 'orderFrequency') {
      const val = parseFloat(editValue);
      if (!isNaN(val) && val > 0) onSettingsChange({ orderFrequency: val });
    } else if (editing === 'checkInTime') {
      if (editValue.match(/^\d{2}:\d{2}$/)) onSettingsChange({ checkInTime: editValue });
    }
    setEditing(null);
  };

  const toggleNotifications = () => {
    onSettingsChange({ notificationsEnabled: !state.settings.notificationsEnabled });
  };

  const trialDaysLeft = (() => {
    if (!state.settings.trialStartDate || state.settings.isPro) return null;
    const start = new Date(state.settings.trialStartDate);
    const now = new Date();
    const diff = 7 - Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : null;
  })();

  const SettingsItem = ({ icon: Icon, label, value, onClick, isDanger = false, toggle, toggleValue }: any) => (
    <button
      onClick={toggle ? toggle : onClick}
      className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 first:rounded-t-2xl last:rounded-b-2xl hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${isDanger ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`font-medium ${isDanger ? 'text-red-600' : 'text-gray-900'}`}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {toggle ? (
          <div className={`w-12 h-7 rounded-full relative transition-colors ${toggleValue ? 'bg-green-500' : 'bg-gray-300'}`}>
            <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${toggleValue ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
        ) : (
          <>
            {value && <span className="text-sm text-gray-400">{value}</span>}
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </>
        )}
      </div>
    </button>
  );

  return (
    <div className="space-y-8 pt-6 pb-24 animate-fade-in">
      <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between shadow-sm">
        <div>
          <h2 className="font-bold text-lg text-gray-900">Plan Status</h2>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-2 h-2 rounded-full ${state.settings.isPro ? 'bg-orange-500' : 'bg-gray-400'}`}></div>
            <span className="text-sm text-gray-600">
              {state.settings.isPro ? 'Pro Active' : trialDaysLeft ? `Pro Trial — ${trialDaysLeft} days left` : 'Free Plan'}
            </span>
          </div>
        </div>
        {!state.settings.isPro && (
          <button onClick={onUpgrade} className="px-4 py-2 bg-black text-white text-sm font-bold rounded-xl shadow-lg">
            Upgrade
          </button>
        )}
      </div>

      <div className="space-y-1">
        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Preferences</p>
        <div className="rounded-2xl shadow-sm overflow-hidden">
          <SettingsItem
            icon={Bell}
            label="Notifications"
            toggle={toggleNotifications}
            toggleValue={state.settings.notificationsEnabled}
          />
          <SettingsItem
            icon={DollarSign}
            label="Order Cost"
            value={`$${state.settings.avgOrderCost}`}
            onClick={() => startEditing('avgOrderCost')}
          />
          <SettingsItem
            icon={Repeat}
            label="Frequency"
            value={`${state.settings.orderFrequency}/wk`}
            onClick={() => startEditing('orderFrequency')}
          />
          <SettingsItem
            icon={Clock}
            label="Check-in Time"
            value={formatTime(state.settings.checkInTime)}
            onClick={() => startEditing('checkInTime')}
          />
        </div>
      </div>

      <div className="space-y-1">
        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Support</p>
        <div className="rounded-2xl shadow-sm overflow-hidden">
          <SettingsItem icon={CreditCard} label="Manage Subscription" onClick={() => {}} />
          <SettingsItem icon={HelpCircle} label="Contact Support" onClick={() => window.open('mailto:support@nodelivery.app')} />
          <SettingsItem icon={FileText} label="Privacy Policy" onClick={() => {}} />
        </div>
      </div>

      <div className="rounded-2xl shadow-sm overflow-hidden mt-8">
        <SettingsItem icon={LogOut} label="Reset Streak" isDanger onClick={onReset} />
      </div>

      <p className="text-center text-xs text-gray-300 pt-4">Version 1.0.0 (MVP)</p>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold mb-4">
              {editing === 'avgOrderCost' ? 'Average Order Cost' :
                editing === 'orderFrequency' ? 'Orders Per Week' :
                'Check-in Time'}
            </h3>
            {editing === 'checkInTime' ? (
              <input
                type="time"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none text-lg mb-4"
              />
            ) : (
              <div className="relative mb-4">
                {editing === 'avgOrderCost' && (
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">$</span>
                )}
                <input
                  type="number"
                  min="1"
                  step={editing === 'avgOrderCost' ? '1' : '0.5'}
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className={`w-full p-3 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none text-lg ${editing === 'avgOrderCost' ? 'pl-8' : ''}`}
                />
              </div>
            )}
            <div className="flex gap-3">
              <Button variant="secondary" fullWidth onClick={() => setEditing(null)}>Cancel</Button>
              <Button fullWidth onClick={saveEdit}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function formatTime(time24: string): string {
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

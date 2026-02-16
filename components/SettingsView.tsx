import React from 'react';
import { AppState } from '../types';
import { User, Bell, CreditCard, HelpCircle, FileText, ChevronRight, LogOut } from 'lucide-react';

interface SettingsViewProps {
  state: AppState;
  onUpgrade: () => void;
  onReset: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ state, onUpgrade, onReset }) => {
  
  const SettingsItem = ({ icon: Icon, label, value, onClick, isDanger = false }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 first:rounded-t-2xl last:rounded-b-2xl hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${isDanger ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`font-medium ${isDanger ? 'text-red-600' : 'text-gray-900'}`}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-gray-400">{value}</span>}
        <ChevronRight className="w-4 h-4 text-gray-300" />
      </div>
    </button>
  );

  return (
    <div className="space-y-8 pt-6 pb-24 animate-fade-in">
       
       {/* User Profile */}
       <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between shadow-sm">
          <div>
            <h2 className="font-bold text-lg text-gray-900">Plan Status</h2>
            <div className="flex items-center gap-2 mt-1">
               <div className={`w-2 h-2 rounded-full ${state.settings.isPro ? 'bg-orange-500' : 'bg-gray-400'}`}></div>
               <span className="text-sm text-gray-600">{state.settings.isPro ? 'Pro Active' : 'Free Plan'}</span>
            </div>
          </div>
          {!state.settings.isPro && (
            <button onClick={onUpgrade} className="px-4 py-2 bg-black text-white text-sm font-bold rounded-xl shadow-lg">
              Upgrade
            </button>
          )}
       </div>

       {/* Preferences Group */}
       <div className="space-y-1">
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Preferences</p>
          <div className="rounded-2xl shadow-sm overflow-hidden">
            <SettingsItem icon={Bell} label="Notifications" value={state.settings.notificationsEnabled ? "On" : "Off"} />
            <SettingsItem icon={User} label="Order Cost" value={`$${state.settings.avgOrderCost}`} />
            <SettingsItem icon={User} label="Frequency" value={`${state.settings.orderFrequency}/wk`} />
          </div>
       </div>

       {/* Support Group */}
       <div className="space-y-1">
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Support</p>
          <div className="rounded-2xl shadow-sm overflow-hidden">
            <SettingsItem icon={CreditCard} label="Manage Subscription" onClick={() => {}} />
            <SettingsItem icon={HelpCircle} label="Contact Support" onClick={() => window.open('mailto:support@nodelivery.app')} />
            <SettingsItem icon={FileText} label="Privacy Policy" onClick={() => {}} />
          </div>
       </div>

       {/* Danger Zone */}
       <div className="rounded-2xl shadow-sm overflow-hidden mt-8">
          <SettingsItem icon={LogOut} label="Reset Streak" isDanger onClick={onReset} />
       </div>
       
       <p className="text-center text-xs text-gray-300 pt-4">Version 1.0.0 (MVP)</p>
    </div>
  );
};

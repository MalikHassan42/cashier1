import React from 'react';
import { Moon, Sun, Globe, Check } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme, language, setLanguage, t } = useSettings();

  return (
    <div className="h-full bg-gray-50 dark:bg-gray-900 p-6 overflow-y-auto transition-colors">
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="mb-8 border-b dark:border-gray-700 pb-4">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{t('settingsTitle')}</h2>
        </div>

        {/* Appearance Section */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
              {isDarkMode ? <Moon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> : <Sun className="w-6 h-6 text-orange-500" />}
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('appearance')}</h3>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{t('darkMode')}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('darkModeDesc')}</p>
            </div>
            <button 
              onClick={toggleTheme}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                isDarkMode ? 'bg-brand-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                isDarkMode ? 'translate-x-1' : 'translate-x-7' /* Reversed logic due to RTL if arabic, handled by dir? No, transform needs specific handling or LTR css */
              } ${language === 'ar' ? (isDarkMode ? '-translate-x-7' : '-translate-x-1') : (isDarkMode ? 'translate-x-7' : 'translate-x-1')}`} 
              />
            </button>
          </div>
        </section>

        {/* Language Section */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg">
              <Globe className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('language')}</h3>
          </div>

          <div>
             <p className="font-medium text-gray-900 dark:text-white mb-4">{t('languageDesc')}</p>
             <div className="grid grid-cols-2 gap-4">
               <button 
                 onClick={() => setLanguage('ar')}
                 className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                   language === 'ar' 
                     ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' 
                     : 'border-gray-100 dark:border-gray-700 hover:border-brand-200 dark:hover:border-gray-600'
                 }`}
               >
                 <span className="font-bold">العربية</span>
                 {language === 'ar' && <Check className="w-5 h-5" />}
               </button>

               <button 
                 onClick={() => setLanguage('en')}
                 className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                   language === 'en' 
                     ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300' 
                     : 'border-gray-100 dark:border-gray-700 hover:border-brand-200 dark:hover:border-gray-600'
                 }`}
               >
                 <span className="font-bold">English</span>
                 {language === 'en' && <Check className="w-5 h-5" />}
               </button>
             </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Settings;

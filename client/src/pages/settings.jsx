import React, { useState } from 'react';
import { useLanguage } from '../store/language';

// --- Reusable Toggle Switch Component (Included here to resolve import error) ---
const ToggleSwitch = ({ checked, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer">
        <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-green-300 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
    </label>
);


export const Settings = () => {
    // Get translations (T), current language, and the language setter
    const { T, language, setLanguage } = useLanguage();

    // States for toggles and dropdowns
    const [tfa, setTfa] = useState(true);
    const [units, setUnits] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [smsNotifications, setSmsNotifications] = useState(false);
    
    // NOTE: The language state is now managed by the context,
    // but the dropdown needs to call setLanguage to update the context state.
    
    // Mock renewal date for use in the translation function
    const renewalDate = "Oct 21, 2026";

    return (
        <main className="min-h-screen bg-green-50 p-6 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Account Settings Card */}
                    <section className="bg-white rounded-xl shadow-md p-6">
                        {/* Use translation for title */}
                        <h2 className="text-xl font-semibold mb-2 text-gray-800">{T.settings.accountSettings}</h2>
                        <div className="divide-y divide-gray-200">
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.changePassword}</span>
                                <button className="px-4 py-1.5 text-sm font-semibold bg-gray-100 text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-200">
                                    {/* Use translation for button text */}
                                    {T.settings.change}
                                </button>
                            </div>
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.twoFactorAuth}</span>
                                <ToggleSwitch checked={tfa} onChange={() => setTfa(!tfa)} />
                            </div>
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.deleteAccount}</span>
                                <button className="px-4 py-1.5 text-sm font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700">
                                    {/* Use translation for button text */}
                                    {T.settings.delete}
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Preferences Card */}
                    <section className="bg-white rounded-xl shadow-md p-6">
                        {/* Use translation for title */}
                        <h2 className="text-xl font-semibold mb-2 text-gray-800">{T.settings.preferences}</h2>
                        <div className="divide-y divide-gray-200">
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.language}</span>
                                {/* Connect dropdown to language context setter */}
                                <select 
                                    value={language} 
                                    onChange={(e) => setLanguage(e.target.value)} 
                                    className="form-select text-sm rounded-lg border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                                >
                                    <option value="en">English</option>
                                    <option value="hi">हिन्दी</option>
                                    <option value="or">ଓଡ଼ିଆ</option>
                                </select>
                            </div>
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.units}</span>
                                <ToggleSwitch checked={units} onChange={() => setUnits(!units)} />
                            </div>
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.emailNotifications}</span>
                                <ToggleSwitch checked={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} />
                            </div>
                            <div className="flex justify-between items-center py-4">
                                {/* Use translation for label */}
                                <span className="font-medium text-gray-700">{T.settings.smsNotifications}</span>
                                <ToggleSwitch checked={smsNotifications} onChange={() => setSmsNotifications(!smsNotifications)} />
                            </div>
                        </div>
                    </section>

                    {/* Subscription & Billing Card */}
                    <section className="bg-white rounded-xl shadow-md p-6 lg:col-span-2">
                            {/* Use translation for title */}
                           <h2 className="text-xl font-semibold mb-4 text-gray-800">{T.settings.subscriptionBilling}</h2>
                           <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    {/* Use translation for label */}
                                    <p className="font-semibold text-gray-700">{T.settings.currentPlan}</p>
                                    {/* Use translation for plan name */}
                                    <p className="text-2xl font-bold text-green-700">{T.settings.planName}</p>
                                    {/* Use translation function for date */}
                                    <p className="text-sm text-gray-500 mt-1">{T.settings.renewsOn(renewalDate)}</p>
                                </div>
                                <div className="flex space-x-2 mt-2 sm:mt-0">
                                    <button className="px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700">
                                        {/* Use translation for button text */}
                                        {T.settings.manageSubscription}
                                    </button>
                                    <button className="px-4 py-2 text-sm font-semibold bg-gray-100 text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-200">
                                        {/* Use translation for button text */}
                                        {T.settings.viewBillingHistory}
                                    </button>
                                </div>
                            </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default Settings;
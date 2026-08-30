import { useState } from 'react';
import { Upload, CheckCircle2, Diamond } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState<'General' | 'Shipping'>('General');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [generalSettings, setGeneralSettings] = useState({
    storeName: 'Aura Jewels',
    contactEmail: 'hello@aurajewels.com',
    currency: 'INR (₹) - Indian Rupee',
    timezone: '(GMT+05:30) Asia/Kolkata',
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 999,
    flatRate: 80,
    codEnabled: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-serif">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your store preferences and settings</p>
      </div>

      {/* Success Notification Banner */}
      {savedSuccess && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-600 p-4 rounded-r-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-green-900">
              Settings updated successfully!
            </span>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-2">
        <button
          onClick={() => setActiveTab('General')}
          className={`px-4 py-2 text-sm font-semibold transition-colors relative ${
            activeTab === 'General'
              ? 'text-amber-700 bg-amber-50/70 rounded-lg'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          General
        </button>
        <button
          onClick={() => setActiveTab('Shipping')}
          className={`px-4 py-2 text-sm font-semibold transition-colors relative ${
            activeTab === 'Shipping'
              ? 'text-amber-700 bg-amber-50/70 rounded-lg'
              : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Shipping
        </button>
      </div>

      {/* Form Container */}
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column: General Information */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              General Information
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">
                Store Name
              </label>
              <input
                type="text"
                value={generalSettings.storeName}
                onChange={(e) =>
                  setGeneralSettings({ ...generalSettings, storeName: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">
                Logo
              </label>
              <div className="border-2 border-dashed border-amber-300 bg-amber-50/30 rounded-xl p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-white border border-amber-200 rounded-lg flex flex-col items-center justify-center p-2 shadow-xs">
                    <Diamond className="w-8 h-8 text-amber-600 mb-1" />
                    <span className="text-[8px] font-serif font-bold text-amber-900 tracking-widest text-center uppercase">
                      AURA JEWELS
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-700 block">Upload logo</span>
                    <span className="text-xs text-gray-400">PNG, JPG or SVG.</span>
                  </div>
                </div>

                <label className="cursor-pointer px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-2">
                  <Upload className="w-3.5 h-3.5 text-gray-500" />
                  Change Logo
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                value={generalSettings.contactEmail}
                onChange={(e) =>
                  setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Right Column: Store & Shipping Settings */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              Store Settings
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">
                Default Currency
              </label>
              <select
                value={generalSettings.currency}
                onChange={(e) =>
                  setGeneralSettings({ ...generalSettings, currency: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              >
                <option value="INR (₹) - Indian Rupee">INR (₹) - Indian Rupee</option>
                <option value="USD ($) - US Dollar">USD ($) - US Dollar</option>
                <option value="EUR (€) - Euro">EUR (€) - Euro</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-2">
                Store Timezone
              </label>
              <select
                value={generalSettings.timezone}
                onChange={(e) =>
                  setGeneralSettings({ ...generalSettings, timezone: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              >
                <option value="(GMT+05:30) Asia/Kolkata">(GMT+05:30) Asia/Kolkata</option>
                <option value="(GMT+00:00) UTC">(GMT+00:00) UTC</option>
                <option value="(GMT-05:00) Eastern Time">(GMT-05:00) Eastern Time</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-1">
                Free Shipping Threshold
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  value={shippingSettings.freeShippingThreshold}
                  onChange={(e) =>
                    setShippingSettings({
                      ...shippingSettings,
                      freeShippingThreshold: Number(e.target.value),
                    })
                  }
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-8 pr-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Orders above this amount will get free shipping.</p>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700 mb-1">
                Flat Shipping Rate
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  value={shippingSettings.flatRate}
                  onChange={(e) =>
                    setShippingSettings({
                      ...shippingSettings,
                      flatRate: Number(e.target.value),
                    })
                  }
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-8 pr-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Flat rate shipping for orders below threshold.</p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-gray-700">
                  Cash on Delivery (COD)
                </label>
                <p className="text-xs text-gray-400">Enable COD for customers.</p>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                onClick={() =>
                  setShippingSettings({
                    ...shippingSettings,
                    codEnabled: !shippingSettings.codEnabled,
                  })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  shippingSettings.codEnabled ? 'bg-amber-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    shippingSettings.codEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div>
          <button
            type="submit"
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs uppercase tracking-wider font-bold shadow-md transition-colors"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;

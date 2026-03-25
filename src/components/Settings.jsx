import { useState, useEffect } from 'react';

const Settings = () => {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    chrome.storage.sync.get('apiKey', (data) => {
      if (data.apiKey) {
        setApiKey(data.apiKey);
      }
    });
  }, []);

  const handleSave = () => {
    chrome.storage.sync.set({ apiKey }, () => {
      alert('API key saved!');
    });
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Settings</h2>
      <div className="flex items-center">
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="w-full p-2 border rounded-l-lg"
          placeholder="Enter your Gemini API key"
        />
        <button onClick={handleSave} className="bg-blue-500 text-white p-2 rounded-r-lg">
          Save
        </button>
      </div>
    </div>
  );
};

export default Settings;

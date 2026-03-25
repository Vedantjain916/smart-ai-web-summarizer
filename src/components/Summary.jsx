import { useState } from 'react';
import { generateContent } from '../ai';
import { db } from '../db';

const Summary = () => {
  const [summary, setSummary] = useState('');
  const [mode, setMode] = useState('TL;DR');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSummarize = async () => {
    setLoading(true);
    setError(null);
    try {
      chrome.runtime.sendMessage({ action: 'extractText' }, async (response) => {
        const prompt = `You are an intelligent assistant that summarizes and explains web content. 
        Instructions: 
        Provide clear, concise, human-like summaries. 
        Do NOT copy text directly. 
        Rewrite content in your own words. 
        Highlight key ideas and insights. 
        Use bullet points when helpful. 
        Mode: ${mode}. 
        Content: ${response.text}`;

        const result = await generateContent(prompt);
        setSummary(result);
      });
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (summary) {
      await db.embeddings.add({ embedding: summary, createdAt: new Date() });
      alert('Summary saved!');
    }
  };

  return (
    <div>
      <div className="flex items-center mb-4">
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="TL;DR">TL;DR</option>
          <option value="Detailed">Detailed</option>
          <option value="Insights">Key Insights</option>
        </select>
        <button
          onClick={handleSummarize}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 ml-2"
          disabled={loading}
        >
          {loading ? 'Summarizing...' : 'Summarize'}
        </button>
      </div>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      <textarea
        value={summary}
        readOnly
        className="w-full h-48 mt-4 p-2 border rounded"
        placeholder="Summary will appear here..."
      ></textarea>
      <button
        onClick={handleSave}
        className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 mt-2"
        disabled={!summary}
      >
        Save
      </button>
    </div>
  );
};

export default Summary;

import { useState, useEffect } from 'react';
import { db } from '../db';

const Saved = () => {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const fetchSaved = async () => {
      const allSaved = await db.embeddings.toArray();
      setSaved(allSaved);
    };

    fetchSaved();
  }, []);

  const handleDelete = async (id) => {
    await db.embeddings.delete(id);
    setSaved(saved.filter((item) => item.id !== id));
  };

  return (
    <div>
      {saved.length === 0 ? (
        <p>No saved summaries yet.</p>
      ) : (
        <ul>
          {saved.map((item) => (
            <li key={item.id} className="mb-4 p-4 bg-white rounded-lg shadow">
              <p className="text-sm text-gray-500">{new Date(item.createdAt).toLocaleString()}</p>
              <p className="mt-2">{item.embedding}</p>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-500 hover:underline mt-2"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Saved;

import Dexie from 'dexie';

export const db = new Dexie('SmartAIWebSummarizer');
db.version(1).stores({
  embeddings: '++id, &embedding',
});

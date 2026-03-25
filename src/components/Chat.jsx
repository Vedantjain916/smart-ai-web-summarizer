import { useState } from 'react';
import { generateEmbeddings, findSimilarChunks, generateContent } from '../ai';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const queryEmbedding = await generateEmbeddings([input]);
      const similarChunks = await findSimilarChunks(queryEmbedding[0]);

      const context = similarChunks.map((chunk) => chunk.embedding).join('\n\n');

      const prompt = `You are an intelligent assistant that answers questions about web content.
      Answer the following question based on the provided context. If the answer is not in the context, say "Not mentioned in the content".
      Context: ${context}
      Question: ${input}`;

      const response = await generateContent(prompt);

      setMessages([...newMessages, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: 'Sorry, something went wrong.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-96">
      <div className="flex-1 overflow-y-auto p-4 bg-white rounded-lg">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`p-2 rounded-lg inline-block ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-center">Thinking...</div>}
      </div>
      <div className="mt-4 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          className="w-full p-2 border rounded-l-lg"
          placeholder="Ask a question..."
        />
        <button onClick={handleSend} className="bg-blue-500 text-white p-2 rounded-r-lg">
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;

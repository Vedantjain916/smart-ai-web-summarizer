import Tabs from './components/Tabs';
import Summary from './components/Summary';
import Chat from './components/Chat';
import Saved from './components/Saved';
import Settings from './components/Settings';

function App() {
  const tabs = [
    { label: 'Summary', content: <Summary /> },
    { label: 'Chat', content: <Chat /> },
    { label: 'Saved', content: <Saved /> },
    { label: 'Settings', content: <Settings /> },
  ];

  return (
    <div className="w-80 p-4 bg-gray-100">
      <h1 className="text-xl font-bold mb-4">Smart AI Web Summarizer</h1>
      <Tabs tabs={tabs} />
    </div>
  );
}

export default App;

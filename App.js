import { PollProvider } from './context/PollContext.js';
import Layout from './components/Layout.js';
import PollList from './components/PollList.js';
import CreatePoll from './components/CreatePoll.js';
import PollDetail from './components/PollDetail.js';

const { useState } = React;

const App = () => {
    const [view, setView] = useState('dashboard'); // dashboard, create, poll
    const [activePollId, setActivePollId] = useState(null);

    return (
        <PollProvider>
            <Layout setView={setView}>
                {view === 'dashboard' && <PollList setView={setView} setActivePollId={setActivePollId} />}
                {view === 'create' && <CreatePoll setView={setView} />}
                {view === 'poll' && <PollDetail pollId={activePollId} setView={setView} />}
            </Layout>
        </PollProvider>
    );
};

// Mount the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

import { getVoterId } from '../api/voteHub.js';

const { createContext, useState, useEffect, useContext } = React;

const PollContext = createContext();

export const usePolls = () => useContext(PollContext);

export const PollProvider = ({ children }) => {
    const [polls, setPolls] = useState([]);
    const [voterId, setVoterId] = useState(null);

    // Initialize Voter ID
    useEffect(() => {
        const initVoter = async () => {
            let storedId = localStorage.getItem('votehub_voter_id');
            if (!storedId) {
                storedId = await getVoterId();
                localStorage.setItem('votehub_voter_id', storedId);
            }
            setVoterId(storedId);
        };
        initVoter();
    }, []);

    // Load Polls from Storage
    useEffect(() => {
        const storedPolls = JSON.parse(localStorage.getItem('votehub_polls') || '[]');
        setPolls(storedPolls);
    }, []);

    // Save Polls to Storage whenever they change
    useEffect(() => {
        localStorage.setItem('votehub_polls', JSON.stringify(polls));
    }, [polls]);

    const createPoll = (question, options) => {
        const newPoll = {
            id: Date.now().toString(),
            question,
            options: options.map(opt => ({ text: opt, votes: 0 })),
            createdAt: new Date().toISOString(),
            voters: [] // list of voterIds who voted
        };
        setPolls(prev => [newPoll, ...prev]);
    };

    const vote = (pollId, optionIndex) => {
        if (!voterId) return;

        setPolls(prev => prev.map(poll => {
            if (poll.id !== pollId) return poll;

            // Check if already voted
            if (poll.voters.includes(voterId)) {
                alert("You have already voted in this poll!");
                return poll;
            }

            const newOptions = [...poll.options];
            newOptions[optionIndex].votes += 1;

            return {
                ...poll,
                options: newOptions,
                voters: [...poll.voters, voterId]
            };
        }));
    };

    const hasVoted = (pollId) => {
        const poll = polls.find(p => p.id === pollId);
        return poll && poll.voters.includes(voterId);
    };

    return (
        <PollContext.Provider value={{ polls, voterId, createPoll, vote, hasVoted }}>
            {children}
        </PollContext.Provider>
    );
};

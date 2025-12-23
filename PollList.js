import { usePolls } from '../context/PollContext.js';

const PollList = ({ setView, setActivePollId }) => {
    const { polls } = usePolls();

    if (polls.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
                <div className="text-6xl mb-4">🗳️</div>
                <h3 className="text-xl font-medium text-gray-900">No polls yet</h3>
                <p className="text-gray-500 mt-1 mb-6">Create your first poll to get started.</p>
                <button
                    onClick={() => setView('create')}
                    className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    Create Poll
                </button>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Active Polls</h1>
                <span className="text-gray-500 text-sm bg-gray-100 px-3 py-1 rounded-full">{polls.length} Total</span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {polls.map(poll => {
                    const totalVotes = poll.options.reduce((acc, curr) => acc + curr.votes, 0);
                    return (
                        <div
                            key={poll.id}
                            onClick={() => {
                                setActivePollId(poll.id);
                                setView('poll');
                            }}
                            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-brand-300 transition-all cursor-pointer group"
                        >
                            <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-brand-600 transition-colors line-clamp-2">
                                {poll.question}
                            </h3>
                            <div className="text-sm text-gray-500 flex items-center gap-2 mb-4">
                                <span>{new Date(poll.createdAt).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>{totalVotes} votes</span>
                            </div>
                            <div className="space-y-2">
                                {poll.options.slice(0, 3).map((opt, i) => (
                                    <div key={i} className="bg-gray-50 rounded px-3 py-2 text-sm text-gray-600 truncate border border-gray-100">
                                        {opt.text}
                                    </div>
                                ))}
                                {poll.options.length > 3 && (
                                    <div className="text-xs text-gray-400 pl-1">
                                        + {poll.options.length - 3} more options
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PollList;

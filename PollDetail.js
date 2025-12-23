import { usePolls } from '../context/PollContext.js';

const { useState, useEffect, useRef } = React;

const PollDetail = ({ pollId, setView }) => {
    const { polls, vote, hasVoted } = usePolls();
    const poll = polls.find(p => p.id === pollId);
    const [selectedOption, setSelectedOption] = useState(null);
    const userHasVoted = hasVoted(pollId);
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    // Redirect if poll not found
    if (!poll) {
        setTimeout(() => setView('dashboard'), 0);
        return null;
    }

    // Chart.js Effect
    useEffect(() => {
        if (userHasVoted && chartRef.current) {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }

            const ctx = chartRef.current.getContext('2d');
            chartInstance.current = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: poll.options.map(o => o.text),
                    datasets: [{
                        label: '# of Votes',
                        data: poll.options.map(o => o.votes),
                        backgroundColor: '#0ea5e9',
                        borderRadius: 6,
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { precision: 0 }
                        }
                    },
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }
        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [userHasVoted, poll]);

    const handleVote = () => {
        if (selectedOption === null) return;
        vote(pollId, selectedOption);
    };

    return (
        <div className="max-w-3xl mx-auto">
            <button
                onClick={() => setView('dashboard')}
                className="mb-6 flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
            >
                ← Back to Dashboard
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-8 border-b border-gray-100">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{poll.question}</h1>
                    <div className="text-gray-500 text-sm">
                        Created {new Date(poll.createdAt).toLocaleDateString()}
                    </div>
                </div>

                <div className="p-8">
                    {!userHasVoted ? (
                        // Voting View
                        <div className="space-y-4">
                            {poll.options.map((option, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedOption(index)}
                                    className={`
                                        p-4 rounded-lg border-2 cursor-pointer transition-all flex items-center gap-4
                                        ${selectedOption === index
                                            ? 'border-brand-500 bg-brand-50'
                                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
                                    `}
                                >
                                    <div className={`
                                        w-6 h-6 rounded-full border-2 flex items-center justify-center
                                        ${selectedOption === index ? 'border-brand-500' : 'border-gray-300'}
                                    `}>
                                        {selectedOption === index && <div className="w-3 h-3 rounded-full bg-brand-500" />}
                                    </div>
                                    <span className={`font-medium ${selectedOption === index ? 'text-brand-900' : 'text-gray-700'}`}>
                                        {option.text}
                                    </span>
                                </div>
                            ))}
                            <button
                                onClick={handleVote}
                                disabled={selectedOption === null}
                                className={`
                                    w-full py-3 rounded-lg font-bold text-white transition-all mt-6 shadow-md
                                    ${selectedOption !== null
                                        ? 'bg-brand-600 hover:bg-brand-700 transform active:scale-[0.99]'
                                        : 'bg-gray-300 cursor-not-allowed'}
                                `}
                            >
                                Submit Vote
                            </button>
                        </div>
                    ) : (
                        // Results View
                        <div>
                            <div className="mb-8">
                                <canvas ref={chartRef}></canvas>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="font-semibold text-gray-900 mb-4">Results Breakdown</h3>
                                <div className="space-y-3">
                                    {poll.options.map((opt, i) => {
                                        const total = poll.options.reduce((acc, curr) => acc + curr.votes, 0);
                                        const percentage = total === 0 ? 0 : Math.round((opt.votes / total) * 100);
                                        return (
                                            <div key={i} className="flex items-center justify-between text-sm">
                                                <span className="text-gray-700 font-medium">{opt.text}</span>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-brand-500"
                                                            style={{ width: `${percentage}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-gray-500 w-12 text-right">{percentage}%</span>
                                                    <span className="text-gray-900 font-bold w-8 text-right">{opt.votes}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="mt-6 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
                                    Total Votes: {poll.options.reduce((acc, curr) => acc + curr.votes, 0)}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PollDetail;

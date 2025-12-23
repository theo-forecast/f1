const Layout = ({ children, setView }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setView('dashboard')}
                    >
                        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">
                            V
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight">VoteHub</span>
                    </div>
                    <button
                        onClick={() => setView('create')}
                        className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
                    >
                        + New Poll
                    </button>
                </div>
            </header>
            <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full">
                {children}
            </main>
            <footer className="bg-white border-t border-gray-200 py-6">
                <div className="max-w-5xl mx-auto px-4 text-center text-gray-500 text-sm">
                    Powered by VoteHub API • Built with No-Build React
                </div>
            </footer>
        </div>
    );
};

export default Layout;

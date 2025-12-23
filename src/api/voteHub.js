
export const getVoterId = async () => {
    try {
        const response = await fetch('https://vote-hub.app/api/voter');
        if (!response.ok) {
            throw new Error('Failed to fetch voter ID');
        }
        const data = await response.json();
        return data.voter;
    } catch (error) {
        console.error("Error fetching voter ID:", error);
        // Fallback for dev if API fails or CORS issues arise (though VoteHub is public)
        return `fallback-${Date.now()}-${Math.random()}`;
    }
};

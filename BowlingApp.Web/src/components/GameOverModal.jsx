import React from 'react';

const GameOverModal = ({ isOpen, players, onRestart }) => {
    if (!isOpen || !players.length) return null;

    // Helper to get final score safely
    const getFinalScore = (player) => {
        const frames = player.frames || [];
        return frames.length > 0 ? frames[frames.length - 1].score || 0 : 0;
    };

    // Sort players by score (descending)
    const sortedPlayers = [...players].sort((a, b) => getFinalScore(b) - getFinalScore(a));

    // Get the winner's name
    const winnerName = sortedPlayers[0].name;

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full animate-bounce-in">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-blue-900 mb-2">Game Over! 🎳</h2>

                    {/* Dynamic Winner Announcement */}
                    <div className="bg-blue-50 py-4 px-2 rounded-xl mb-6 border-2 border-blue-100">
                        <p className="text-sm uppercase tracking-widest text-blue-500 font-bold">Winner</p>
                        <p className="text-2xl font-black text-blue-800">{winnerName} Won!</p>
                    </div>

                    <p className="text-gray-500 mb-4 text-sm font-medium uppercase tracking-tighter">Final Standings</p>

                    <div className="space-y-3 mb-8">
                        {sortedPlayers.map((player, index) => {
                            const finalScore = getFinalScore(player);
                            const isWinner = index === 0;

                            return (
                                <div
                                    key={player.id || index}
                                    className={`flex justify-between items-center p-3 rounded-lg transition-all
                                        ${isWinner ? 'bg-yellow-100 border-2 border-yellow-400 scale-105 shadow-sm' : 'bg-gray-50 border border-gray-100'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`font-bold text-xl ${isWinner ? 'text-yellow-600' : 'text-gray-400'}`}>
                                            {isWinner ? '👑' : `#${index + 1}`}
                                        </span>
                                        <span className={`font-semibold ${isWinner ? 'text-yellow-900' : 'text-gray-800'}`}>
                                            {player.name}
                                        </span>
                                    </div>
                                    <span className={`font-bold text-2xl ${isWinner ? 'text-yellow-700' : 'text-blue-600'}`}>
                                        {finalScore}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <button
                        onClick={onRestart}
                        className="w-full py-4 bg-gray-800 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all transform active:scale-95 flex flex-col items-center justify-center leading-tight"
                    >
                        <span className="text-lg">Play Again</span>
                        
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GameOverModal;
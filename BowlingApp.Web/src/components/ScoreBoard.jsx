import React from 'react';

const ScoreBoard = ({ gameData, activePlayerIndex, onFrameClick }) => {
    const players = gameData?.players || [];

    return (
        <div className="mt-8 overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300 shadow-sm">
                <thead className="bg-gray-800 text-white">
                    <tr>
                        <th className="p-3 text-left w-48">Player</th>
                        {Array.from({ length: 10 }).map((_, i) => (
                            <th key={i} className="p-3 border-l border-gray-600 w-20 text-center">
                                {i + 1}
                            </th>
                        ))}
                        <th className="p-3 border-l border-gray-600 w-24 text-center">Total</th>
                    </tr>
                </thead>
                <tbody className="bg-white">
                    {players.length > 0 ? (
                        players.map((player, pIdx) => {
                            const isActivePlayer = pIdx === activePlayerIndex;

                            // Calculate current frame index for highlighting
                            let currentFrameIndex = player.frames ? player.frames.length : 0;
                            if (currentFrameIndex > 0 && currentFrameIndex < 10) {
                                const lastFrame = player.frames[currentFrameIndex - 1];
                                // If frame is incomplete (not a strike and missing roll 2), stay on it
                                if (lastFrame && lastFrame.roll2 === null && lastFrame.roll1 !== 10) {
                                    currentFrameIndex = currentFrameIndex - 1;
                                }
                            }

                            return (
                                <tr
                                    key={player.id || pIdx}
                                    className={`border-b border-gray-200 transition-colors duration-200 
                                        ${isActivePlayer ? 'bg-blue-50 ring-2 ring-blue-500 ring-inset' : 'hover:bg-gray-50'}`}
                                >
                                    <td className="p-3 font-semibold text-gray-800 border-r border-gray-200">
                                        <div className="flex items-center gap-2">
                                            {player.name}
                                            {isActivePlayer && <span className="text-blue-600 animate-pulse text-xs">● Active</span>}
                                        </div>
                                    </td>

                                    {Array.from({ length: 10 }).map((_, fIdx) => {
                                        const frame = player.frames?.[fIdx] || {};
                                        const isCurrentFrame = isActivePlayer && fIdx === currentFrameIndex;
                                        const isTenthFrame = fIdx === 9;

                                        // Render Logic for Roll 1
                                        const renderRoll1 = () => {
                                            if (frame.roll1 === 10) return 'X';
                                            return frame.roll1 ?? '';
                                        };

                                        // Render Logic for Roll 2
                                        const renderRoll2 = () => {
                                            if (frame.roll2 === null || frame.roll2 === undefined) return '';
                                            if (!isTenthFrame && frame.roll1 + frame.roll2 === 10) return '/';
                                            if (isTenthFrame && frame.roll2 === 10) return 'X';
                                            return frame.roll2;
                                        };

                                        return (
                                            <td
                                                key={fIdx}
                                                className={`p-0 border-r border-gray-200 align-top min-w-[70px]
                                                    ${isActivePlayer ? 'cursor-pointer hover:bg-blue-100' : ''}
                                                    ${isCurrentFrame ? 'bg-yellow-50 ring-2 ring-yellow-400 ring-inset z-10' : ''}`}
                                                onClick={() => isActivePlayer && onFrameClick?.(pIdx, fIdx + 1)}
                                            >
                                                <div className="flex flex-col h-full">
                                                    <div className="flex h-8 border-b border-gray-100">
                                                        {/* Roll 1 */}
                                                        <span className="flex-1 flex items-center justify-center border-r border-gray-100 text-sm">
                                                            {renderRoll1()}
                                                        </span>
                                                        {/* Roll 2 */}
                                                        <span className="flex-1 flex items-center justify-center text-sm bg-gray-50 border-r border-gray-100">
                                                            {renderRoll2()}
                                                        </span>
                                                        {/* Roll 3 (10th Frame Only) */}
                                                        {isTenthFrame && (
                                                            <span className="flex-1 flex items-center justify-center text-sm bg-gray-100">
                                                                {frame.roll3 === 10 ? 'X' : (frame.roll3 ?? '')}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {/* Frame Score */}
                                                    <div className="h-8 flex items-center justify-center font-bold text-gray-900">
                                                        {frame.score ?? ''}
                                                    </div>
                                                </div>
                                            </td>
                                        );
                                    })}

                                    <td className="p-3 text-center font-bold text-xl text-blue-600">
                                        {player.frames?.length > 0 ? player.frames[player.frames.length - 1]?.score : 0}
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan="12" className="p-4 text-center text-gray-400 italic">
                                No players added yet.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ScoreBoard;
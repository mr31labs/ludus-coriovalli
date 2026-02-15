import React from 'react';
import type { Player } from '../game/types';
import './GameControls.css';

interface GameControlsProps {
    turn: Player;
    moveCount: number;
    winner: Player | 'draw' | null;
    onReset: () => void;
    playerRole: Player;
    onRoleChange: (role: Player) => void;
    round: number; // if we implement rounds later, for now just 1
}

export const GameControls: React.FC<GameControlsProps> = ({
    turn,
    moveCount,
    winner,
    onReset,
    playerRole,
    onRoleChange
}) => {
    return (
        <div className="status-area">
            <div className={`player-badge ${turn === 'dog' ? 'active' : ''}`}>
                <div className="badge-icon dog"></div>
                <span className="badge-label">Canes (Dogs)</span>
            </div>

            <div className={`player-badge ${turn === 'hare' ? 'active' : ''}`}>
                <div className="badge-icon hare"></div>
                <span className="badge-label">Lepores (Hares)</span>
            </div>

            <div className="game-info">
                <div className="move-ct">Move {moveCount}</div>
                <div className="turn-msg">
                    {winner ? (
                        <span className="winner-text">
                            {winner === 'dog' ? 'Dogs Triumph!' : winner === 'hare' ? 'Hares Escaped!' : 'Draw!'}
                        </span>
                    ) : (
                        <span>
                            {turn === 'dog' ? 'Dogs to move' : 'Hares to move'}
                            {turn !== playerRole && " (AI thinking...)"}
                        </span>
                    )}
                </div>
            </div>

            <div className="controls">
                <button className="btn" onClick={onReset}>Nova Ludus</button>

                <div className="role-selector">
                    <span className="sc-label">Play as:</span>
                    <button
                        className={`btn sm ${playerRole === 'dog' ? 'active' : ''}`}
                        onClick={() => onRoleChange('dog')}
                        disabled={moveCount > 0}
                    >Dog</button>
                    <button
                        className={`btn sm ${playerRole === 'hare' ? 'active' : ''}`}
                        onClick={() => onRoleChange('hare')}
                        disabled={moveCount > 0}
                    >Hare</button>
                </div>
            </div>
        </div>
    );
};

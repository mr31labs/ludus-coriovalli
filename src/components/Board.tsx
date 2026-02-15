import React from 'react';
import type { BoardState, Player } from '../game/types';
import { POINTS, EDGES } from '../game/constants';
import { Piece } from './Piece';
import './Board.css';

interface BoardProps {
    board: BoardState;
    onCellClick: (index: number) => void;
    selectedCell: number | null;
    validTargets: number[];
    turn: Player;
}

export const Board: React.FC<BoardProps> = ({
    board,
    onCellClick,
    selectedCell,
    validTargets
}) => {
    return (
        <div className="board-wrap">
            <div className="stone">
                <svg className="board-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Grooves */}
                    {EDGES.map(([a, b], i) => (
                        <React.Fragment key={i}>
                            {/* Shadow */}
                            <line
                                x1={POINTS[a].x} y1={POINTS[a].y + 0.5}
                                x2={POINTS[b].x} y2={POINTS[b].y + 0.5}
                                className="groove-shadow"
                            />
                            {/* Main Groove */}
                            <line
                                x1={POINTS[a].x} y1={POINTS[a].y}
                                x2={POINTS[b].x} y2={POINTS[b].y}
                                className="groove-main"
                            />
                            {/* Highlight */}
                            <line
                                x1={POINTS[a].x} y1={POINTS[a].y - 0.2}
                                x2={POINTS[b].x} y2={POINTS[b].y - 0.2}
                                className="groove-light"
                            />
                        </React.Fragment>
                    ))}

                    {/* Intersections */}
                    {POINTS.map((p, i) => (
                        <circle key={i} cx={p.x} cy={p.y} r={1.5} className="intersection-dot" />
                    ))}
                </svg>

                {/* Points & Pieces */}
                {POINTS.map((p, i) => {
                    const content = board[i];
                    const isSelected = selectedCell === i;
                    const isValidTarget = validTargets.includes(i);
                    const isClickable = content !== null || isValidTarget;

                    return (
                        <div
                            key={i}
                            className={`point ${isSelected ? 'selected' : ''} ${isValidTarget ? 'valid-target' : ''} ${isClickable ? 'clickable' : ''}`}
                            style={{ left: `${p.x}%`, top: `${p.y}%` }}
                            onClick={() => onCellClick(i)}
                        >
                            <div className="wear" />
                            {content && (
                                <Piece type={content} selected={isSelected} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

import React from 'react';
import type { Player } from '../game/types';
import './Piece.css';

interface PieceProps {
    type: Player;
    onClick?: () => void;
    selected?: boolean;
}

export const Piece: React.FC<PieceProps> = ({ type, onClick, selected }) => {
    return (
        <div
            className={`piece ${type} ${selected ? 'selected' : ''}`}
            onClick={onClick}
        />
    );
};

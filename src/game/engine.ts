import type { BoardState, Player, Move } from './types';
import { INITIAL_DOGS, INITIAL_HARES } from './types';
import { ADJ as ADJ_CONST } from './constants';

export const getInitialBoard = (): BoardState => {
    const board: BoardState = Array(9).fill(null);
    INITIAL_DOGS.forEach(i => board[i] = 'dog');
    INITIAL_HARES.forEach(i => board[i] = 'hare');
    return board;
};

export const getValidMoves = (board: BoardState, player: Player): Move[] => {
    const moves: Move[] = [];
    board.forEach((cell, idx) => {
        if (cell === player) {
            const neighbors = ADJ_CONST[idx];
            neighbors.forEach(n => {
                if (board[n] === null) {
                    moves.push({ from: idx, to: n, player });
                }
            });
        }
    });
    return moves;
};

export const isPlayerStuck = (board: BoardState, player: Player): boolean => {
    return getValidMoves(board, player).length === 0;
};

export const checkWinner = (board: BoardState): Player | null => {
    // If Hares blocked, Dogs win.
    if (isPlayerStuck(board, 'hare')) {
        return 'dog';
    }

    // If Dogs are stuck (very rare), Hares win?
    if (isPlayerStuck(board, 'dog')) {
        return 'hare';
    }

    return null;
};

export const makeMove = (board: BoardState, move: Move): BoardState => {
    const newBoard = [...board];
    newBoard[move.from] = null;
    newBoard[move.to] = move.player;
    return newBoard;
};

export const getOpponent = (player: Player): Player => {
    return player === 'dog' ? 'hare' : 'dog';
};

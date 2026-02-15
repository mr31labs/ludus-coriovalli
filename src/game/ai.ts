import type { BoardState, Move, Player } from './types';
import { getValidMoves, makeMove, checkWinner } from './engine';

const MAX_DEPTH = 6;

// Heuristic: Positive = Good for Hare, Negative = Good for Dog
export const evaluateBoard = (board: BoardState): number => {
    const dogMoves = getValidMoves(board, 'dog').length;
    const hareMoves = getValidMoves(board, 'hare').length;

    if (hareMoves === 0) return -10000;

    return (hareMoves * 10) - dogMoves;
};

export const minimax = (
    board: BoardState,
    depth: number,
    isMaximizing: boolean,
    alpha: number,
    beta: number
): number => {
    // Check terminal based on whose turn it effectively is (Maximizer=Hare, Minimizer=Dog)
    const winner = checkWinner(board);

    // Scoring:
    // If Dog wins: Negative score (favored by Minimizer)
    // If Hare wins: Positive score (favored by Maximizer)
    if (winner === 'dog') return -10000 + (MAX_DEPTH - depth);
    if (winner === 'hare') return 10000 - (MAX_DEPTH - depth);

    if (depth === 0) {
        return evaluateBoard(board);
    }

    // Determine current turn based on Maximizing flag
    const currentTurn = isMaximizing ? 'hare' : 'dog';
    const validMoves = getValidMoves(board, currentTurn);

    if (isMaximizing) {
        let maxEval = -Infinity;
        for (const move of validMoves) {
            const newBoard = makeMove(board, move);
            const evalScore = minimax(newBoard, depth - 1, false, alpha, beta);
            maxEval = Math.max(maxEval, evalScore);
            alpha = Math.max(alpha, evalScore);
            if (beta <= alpha) break;
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (const move of validMoves) {
            const newBoard = makeMove(board, move);
            const evalScore = minimax(newBoard, depth - 1, true, alpha, beta);
            minEval = Math.min(minEval, evalScore);
            beta = Math.min(beta, evalScore);
            if (beta <= alpha) break;
        }
        return minEval;
    }
};

export const getBestMove = (board: BoardState, player: Player): Move | null => {
    const validMoves = getValidMoves(board, player);
    if (validMoves.length === 0) return null;

    let bestMove: Move | null = null;
    const isHare = player === 'hare';

    // Initialize bestValue based on role
    let bestValue = isHare ? -Infinity : Infinity;

    // Randomize to avoid repetition
    const shuffledMoves = validMoves.sort(() => Math.random() - 0.5);

    for (const move of shuffledMoves) {
        const newBoard = makeMove(board, move);
        // If player is Hare (Max), next is Dog (Min) -> isMaximizing=false
        // If player is Dog (Min), next is Hare (Max) -> isMaximizing=true
        const moveValue = minimax(
            newBoard,
            MAX_DEPTH - 1,
            !isHare,
            -Infinity,
            Infinity
        );

        if (isHare) {
            if (moveValue > bestValue) {
                bestValue = moveValue;
                bestMove = move;
            }
        } else {
            if (moveValue < bestValue) {
                bestValue = moveValue;
                bestMove = move;
            }
        }
    }

    return bestMove;
};

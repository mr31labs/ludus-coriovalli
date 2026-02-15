import { useState, useCallback, useEffect } from 'react';
import type { BoardState, Player, Move } from '../game/types';
import { getInitialBoard, getValidMoves, makeMove, checkWinner, getOpponent } from '../game/engine';
import { getBestMove } from '../game/ai';

export const useGame = () => {
    const [board, setBoard] = useState<BoardState>(getInitialBoard());
    const [turn, setTurn] = useState<Player>('dog');
    const [moveCount, setMoveCount] = useState(0);
    const [winner, setWinner] = useState<Player | 'draw' | null>(null);
    const [selectedCell, setSelectedCell] = useState<number | null>(null);
    const [validTargets, setValidTargets] = useState<number[]>([]);
    const [isAiThinking, setIsAiThinking] = useState(false);

    // Config
    const [playerRole, setPlayerRole] = useState<Player>('dog');

    // Initialize
    useEffect(() => {
        resetGame();
    }, []);

    const resetGame = useCallback(() => {
        setBoard(getInitialBoard());
        setTurn('dog');
        setMoveCount(0);
        setWinner(null);
        setSelectedCell(null);
        setValidTargets([]);
        setIsAiThinking(false);
    }, []);

    // Check game over
    useEffect(() => {
        const win = checkWinner(board);
        if (win) {
            setWinner(win);
        }
    }, [board, turn]);

    // AI Turn
    useEffect(() => {
        if (!winner && turn !== playerRole && !isAiThinking) {
            // It's AI's turn
            setIsAiThinking(true);

            // Delay for realism
            setTimeout(() => {
                const bestMove = getBestMove(board, turn);
                if (bestMove) {
                    executeMove(bestMove);
                } else {
                    // AI stuck? Should have been caught by checkWinner
                    console.warn('AI has no moves!');
                }
                setIsAiThinking(false);
            }, 800);
        }
    }, [turn, winner, playerRole, board, isAiThinking]);

    const executeMove = (move: Move) => {
        const newBoard = makeMove(board, move);
        setBoard(newBoard);
        setTurn(getOpponent(turn));
        setMoveCount((prev: number) => prev + 1);
        setSelectedCell(null);
        setValidTargets([]);
    };

    const handleCellClick = (index: number) => {
        if (winner || isAiThinking || turn !== playerRole) return;

        const cell = board[index];

        // Select own piece
        if (cell === turn) {
            setSelectedCell(index);
            const moves = getValidMoves(board, turn);
            const targets = moves.filter((m: Move) => m.from === index).map((m: Move) => m.to);
            setValidTargets(targets);
            return;
        }

        // Move to empty cell
        if (selectedCell !== null && validTargets.includes(index)) {
            executeMove({
                from: selectedCell,
                to: index,
                player: turn
            });
        } else {
            // Deselect
            setSelectedCell(null);
            setValidTargets([]);
        }
    };

    return {
        board,
        turn,
        moveCount,
        winner,
        selectedCell,
        validTargets,
        isAiThinking,
        playerRole,
        setPlayerRole,
        resetGame,
        handleCellClick
    };
};

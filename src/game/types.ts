export type Player = 'dog' | 'hare';
export type Cell = Player | null;
export type BoardState = Cell[];

export interface Position {
    x: number;
    y: number;
}

export interface Move {
    from: number;
    to: number;
    player: Player;
}

export interface GameState {
    board: BoardState;
    turn: Player;
    moveCount: number;
    winner: Player | 'draw' | null;
    history: Move[];
    isGameOver: boolean;
}

export const BOARD_SIZE = 9;
export const INITIAL_DOGS = [0, 1, 3, 6];
export const INITIAL_HARES = [5, 8];

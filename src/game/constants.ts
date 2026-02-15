import type { Position } from './types';

// Percentage positions for oblong layout (0-100)
export const POINTS: Position[] = [
    { x: 16, y: 18 }, // 0 top-left
    { x: 50, y: 18 }, // 1 top-center
    { x: 84, y: 18 }, // 2 top-right
    { x: 16, y: 50 }, // 3 mid-left
    { x: 50, y: 50 }, // 4 center
    { x: 84, y: 50 }, // 5 mid-right
    { x: 16, y: 82 }, // 6 bot-left
    { x: 50, y: 82 }, // 7 bot-center
    { x: 84, y: 82 }, // 8 bot-right
];

// Graph edges
export const EDGES: [number, number][] = [
    [0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8],
    [0, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8],
    [0, 4], [4, 8], [2, 4], [4, 6],
    [1, 3], [1, 5], [3, 7], [5, 7]
];

// Helper to build adjacency map
export const buildAdjacency = (): number[][] => {
    const adj: number[][] = Array(9).fill(null).map(() => []);
    EDGES.forEach(([a, b]) => {
        adj[a].push(b);
        adj[b].push(a);
    });
    return adj.map(n => n.sort((a, b) => a - b));
};

export const ADJ = buildAdjacency();

export const INITIAL_DOGS = [0, 1, 3, 6];
export const INITIAL_HARES = [5, 8];

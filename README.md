# Ludus Coriovalli AI

A modern web implementation of the ancient Roman game **Ludus Coriovalli**, featuring a single-player mode against an AI opponent.

## History

**Ludus Coriovalli** is a newly reconstructed ancient Roman board game, whose rules have been illuminated by modern artificial intelligence. The game board was discovered on a limestone slab in **Heerlen, Netherlands** (the ancient Roman settlement of *Coriovallum*), dating back to **AD 250–476**.

For decades, the specific rules of the game remained a mystery. In 2026, archaeologist **Walter Crist** and his team used the AI-driven *Ludii* game system to analyze the wear patterns on the original stone artifact. By simulating thousands of games with varying rule sets and comparing the resulting wear to the physical abrasions on the stone, they identified the most likely ruleset: an asymmetric "blocking game" similar to the "Fox and Geese" family.

This discovery pushes back the known history of such asymmetrical blocking games in Europe by several centuries, revealing a pastime that amused Roman soldiers and civilians nearly two millennia ago.

## The Game

**Ludus Coriovalli** is an asymmetric strategy game for two sides:
*   **The Dogs (Canes)**: 4 pieces, controlled by one player.
*   **The Hares (Lepores)**: 2 pieces, controlled by the opponent.

### Objective
*   **Dogs**: The goal is to **block** the Hares so they have no valid moves left.
*   **Hares**: The goal is to **survive** as long as possible. In this implementation, the game tracks the number of moves the Hares survive.

### Rules
1.  **Map**: The board is a specific grid of lines and intersections.
2.  **Movement**: Players take turns moving one piece to an adjacent empty point along a line.
3.  **Capture**: There is no capturing or jumping. Strategic blocking is the only weapon.

## What to Expect in this App

This application provides a fully interactive version of the game:
*   **Single Player vs AI**: Challenge a computer opponent powered by a Minimax algorithm with Alpha-Beta pruning.
*   **Play as Both Sides**: You can choose to play as the Dogs (trying to trap) or the Hares (trying to escape).
*   **Authentic Atmosphere**: The UI is designed to replicate the look and feel of the original Roman limestone tablet, with sound-design inspired visuals.
*   **Move History**: The game tracks the number of moves to measure the Hares' survival time.

## How to Run

### Prerequisites
*   Node.js installed on your machine.

### Installation
1.  Clone the repository:
    ```bash
    git clone git@github.com:mr31labs/ludus-coriovalli.git
    cd ludus-coriovalli
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally
To start the development server:
```bash
npm run dev
```
Open your browser and navigate to the URL shown (usually `http://localhost:5173`).

### Building for Production
To create a production build:
```bash
npm run build
```
The output will be in the `dist/` directory.

---
*Based on research by W. Crist et al., published in Antiquity (2026).*

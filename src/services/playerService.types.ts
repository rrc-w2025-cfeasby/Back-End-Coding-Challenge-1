/**
 * Player interface representing a player's statistics.
 */
export interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

/**
 * PlayerPerformance interface representing a player's rating
 */
export interface PlayerPerformance {
    id: number;
    name: string;
    rating: number;
    gamesPlayed: number;
}

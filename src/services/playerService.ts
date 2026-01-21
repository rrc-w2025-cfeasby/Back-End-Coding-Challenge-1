import { Player, PlayerPerformance } from "./playerService.types";

/**
 * In-memory array of player data, from the instructions
 * 
 * All players must have an id, name, wins, losses, and totalScore
 */
const players: Player[] = [
    { id: 1, name: "ShadowStrike", wins: 15, losses: 5, totalScore: 28500 },
    { id: 2, name: "NoobMaster", wins: 3, losses: 12, totalScore: 4200 },
    { id: 3, name: "ProGamer99", wins: 0, losses: 0, totalScore: 0 } 
];

/**
 * get player by ID
 * 
 * @param id - the player_id sent in
 * 
 * @returns Player object or undefined if not found
 */
export function getPlayerById(id: number): Player | undefined {
    return players.find(player => player.id === id);
}

/**
 * get all players
 * 
 * @returns Player object of all the players
 */
export function getAllPlayers(): Player[] {
    return players;
}

/**
 * Calculate Rating for a Player
 * 
 * @param player - the player object
 * 
 * @returns PlayerPerformance type with rating and gamesPlayed
 */
export function calculatePerformanceRating(player: Player): PlayerPerformance {
    const totalGames = player.wins + player.losses;

    if (totalGames === 0) {
        return {
            id: player.id,
            name: player.name,
            rating: 0,
            gamesPlayed: 0
        };
    }

    const rating = (player.wins / totalGames) * 100 + (player.totalScore / totalGames);

    return {
        id: player.id,
        name: player.name,
        rating: Number(rating.toFixed(2)),
        gamesPlayed: totalGames
    };
}
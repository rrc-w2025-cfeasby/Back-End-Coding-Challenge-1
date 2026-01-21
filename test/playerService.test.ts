/** Tests for playerService.ts */
import { getPlayerById, getAllPlayers, calculatePerformanceRating } from "../src/services/playerService";
import { Player, PlayerPerformance } from "../src/services/playerService.types";

describe("Rating calculations", () => {
    // Test case: Normal case with wins and losses
    test("Normal case", () => {
        const player: Player = { id: 1, name: "TestPlayer", wins: 10, losses: 5, totalScore: 2000 };
        const performance: PlayerPerformance = calculatePerformanceRating(player);
        
        expect(performance.rating).toBeCloseTo(200.00);
        expect(performance.gamesPlayed).toBe(15);
    });

    // Test case: No games played
    test("No games played", () => {
        const player: Player = { id: 2, name: "NoGames", wins: 0, losses: 0, totalScore: 0 };
        const performance: PlayerPerformance = calculatePerformanceRating(player);

        expect(performance.rating).toBe(0);
        expect(performance.gamesPlayed).toBe(0);
    });

    // Test case: All wins
    test("All wins", () => {
        const player: Player = { id: 3, name: "AllWins", wins: 20, losses: 0, totalScore: 4000 };
        const performance: PlayerPerformance = calculatePerformanceRating(player);

        expect(performance.rating).toBeCloseTo(300.00);
        expect(performance.gamesPlayed).toBe(20);
    });

    // Test case: Verify rounding of rating to two decimal places
    test("Rounding of rating", () => {
        const player: Player = { id: 4, name: "RoundingTest", wins: 7, losses: 3, totalScore: 1234 };
        const performance: PlayerPerformance = calculatePerformanceRating(player); 

        expect(performance.rating).toBeCloseTo(193.40);
        expect(performance.gamesPlayed).toBe(10);
    });
});

describe("Player lookup", () => {
    // Test case: Finding a player that exists
    test("Find existing player", () => {
        const player: Player | undefined = getPlayerById(1);

        expect(player).toBeDefined();
        expect(player?.name).toBe("ShadowStrike");
    });

    // Returning null/undefined for a non-existing player
    test("Find non-existing player", () => {
        const player: Player | undefined = getPlayerById(24);
        
        expect(player).toBeUndefined();
    });
});
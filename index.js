/**
 * Max Profit Problem
 * Input: n (total time units)
 * Output: Number of Theatres, Pubs, Commercial Parks
 */

function maxProfit(n) {
    let T = 0; // Theatre count
    let P = 0; // Pub count
    let C = 0; // Commercial Park count

    // Strategy:
    // Theatre gives best profit per unit time
    // So build as many theatres as possible

    while (n >= 5) {
        T++;
        n -= 5;
    }

    // Remaining time can be used for pubs if possible
    while (n >= 4) {
        P++;
        n -= 4;
    }

    // Commercial Park is least efficient, rarely optimal,
    // but we include logic for completeness
    while (n >= 10) {
        C++;
        n -= 10;
    }

    return `T: ${T} P: ${P} C: ${C}`;
}

// ---- Test Cases (from PDF) ----
console.log("Time = 7  ->", maxProfit(7));   // Expected: T:1 P:0 C:0
console.log("Time = 8  ->", maxProfit(8));   // Expected: T:1 P:0 C:0
console.log("Time = 13 ->", maxProfit(13));  // Expected: T:2 P:0 C:0

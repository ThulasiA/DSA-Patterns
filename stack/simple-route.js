// https://cassidoo.co/newsletter/2026-11-29/

function simplifyRoute(directions) {
    let dirMap = new Map();

    dirMap.set("N", "S");
    dirMap.set("S", "N");
    dirMap.set("E", "W");
    dirMap.set("W", "E");

    let simpleRoute = [];
    for (let step of directions) {
        let lastStep = simpleRoute[simpleRoute.length - 1];
        if (lastStep && dirMap.get(lastStep) === step) {
            simpleRoute.pop();
        } else {
            simpleRoute.push(step);
        }
    }
    return simpleRoute;
}

console.log(simplifyRoute(["N", "E", "W", "S", "W"]));
// ["W"]
console.log(simplifyRoute(["N", "N", "S", "E", "W", "W"]));
// ["N", "W"]

console.log(simplifyRoute(["N", "E", "W", "S"]));
// []

console.log(simplifyRoute(["N", "E", "S", "W"]));
// ["N", "E", "S", "W"]

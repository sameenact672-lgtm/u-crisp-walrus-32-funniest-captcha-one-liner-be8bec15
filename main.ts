import { mkdirSync, writeFileSync } from "node:fs";

const captchaLine = "Thank you for your patience; now prove you're not a robot by solving this puzzle I, a robot, could finish in 0.003 seconds. No pressure.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", captchaLine + "\n", "utf8");
console.log(captchaLine);

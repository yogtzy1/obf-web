const fs = require("fs");
const Obfuscator = require("javascript-obfuscator");

const code =
  fs.readFileSync("src/anti.js", "utf8") +
  fs.readFileSync("src/app.js", "utf8");

const obf = Obfuscator.obfuscate(code, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 1,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 1,
  stringArray: true,
  stringArrayEncoding: ["rc4"],
  rotateStringArray: true,
  selfDefending: true,
  debugProtection: true,
  debugProtectionInterval: true,
  disableConsoleOutput: true
});

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/app.js", obf.getObfuscatedCode());

console.log("Build & obfuscation complete");

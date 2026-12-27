import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);

for (let i = 0; i < data.length; i++) {
  const letter = data[i] | 32;
  if (letter >= 97 && letter <= 122) {
    data[i] ^= 32;
  }
}

writeFileSync(output + "/" + name.replace(/in$/, "out"), data);

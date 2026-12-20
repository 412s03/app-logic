import { balance } from "./src/balance.mjs";
import { analyze } from "./src/group.mjs";
import { mutualPairs } from "./src/votes.mjs";
const entries = [
  { payer: "a", amount: 3600, share: "half" },
  { payer: "b", amount: 600, share: "full" },
];
console.log("精算額（BからAへ）", balance(entries), "円");
const members = [
  "INTJ",
  "ESFP",
  "INFP",
  "ENFJ",
  "ENTJ",
  "ESTP",
  "ISTP",
  "ISFJ",
].map((t, i) => ({ t, id: String(i), n: "参加者" + (i + 1) }));
const result = analyze({ members, mode: "friend" });
console.log(
  "8人の組み合わせ",
  result.pairs.length,
  "組 / グループスコア",
  result.group,
);
const votes = [
  { voter: "A", target: "B" },
  { voter: "B", target: "A" },
  { voter: "C", target: "B" },
];
console.log(
  "相互投票のみ",
  mutualPairs(votes).map((p) => p.voter + " ↔ " + p.target),
);

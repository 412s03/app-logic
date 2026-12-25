import test from "node:test";
import assert from "node:assert/strict";
import { balance } from "../src/balance.mjs";
import { BASE, analyze, friendScore, groupScore } from "../src/group.mjs";
import {
  gameSelectionLimit,
  mutualPairs,
  votableTargets,
} from "../src/votes.mjs";
const pay = (payer, amount, share = "half") => ({ payer, amount, share });
test("明細なしは精算不要", () => assert.equal(balance([]), 0));
test("割り勘と全額立て替えを相殺", () =>
  assert.equal(balance([pay("a", 3600), pay("b", 600, "full")]), 1200));
test("支払う側が入れ替わると符号が変わる", () =>
  assert.equal(balance([pay("b", 3600), pay("a", 600, "full")]), -1200));
test("精算済みの記録を二重計上しない", () =>
  assert.equal(
    balance([{ ...pay("a", 1000), settlement_id: "done" }, pay("b", 200)]),
    -100,
  ));
test("奇数円は合計後に丸める", () =>
  assert.equal(balance([pay("a", 101), pay("a", 101)]), 101));
test("半端の丸めは、どちらが払っても同じ金額", () =>
  assert.equal(balance([pay("b", 101)]), -51));
const members = [
  "INTJ",
  "ESFP",
  "INFP",
  "ENFJ",
  "ENTJ",
  "ESTP",
  "ISTP",
  "ISFJ",
].map((t, i) => ({ id: String(i), t, n: "参加者" + i, g: i % 2 ? "f" : "m" }));
test("2〜8人で全組み合わせを重複なく一度だけ生成", () => {
  for (let n = 2; n <= 8; n++) {
    const { pairs } = analyze({ mode: "friend", members: members.slice(0, n) });
    const ids = pairs.map(({ a, b }) => [a.id, b.id].sort().join("/"));
    assert.equal(ids.length, (n * (n - 1)) / 2);
    assert.equal(new Set(ids).size, ids.length);
    assert(pairs.every((p) => p.a.id !== p.b.id && p.love === null));
  }
});
test("入力順を逆にしても友情スコアは同じ", () => {
  for (const a of members)
    for (const b of members)
      assert.equal(friendScore(a.t, b.t), friendScore(b.t, a.t));
});
test("8人に各1件の称号と個別平均を割り当てる", () => {
  const r = analyze({ mode: "friend", members });
  assert.equal(Object.keys(r.titles).length, 8);
  assert.equal(r.per.length, 8);
  assert.equal(r.group, groupScore(r.fAvg, BASE.friend, 8));
});
test("両方のスコアを使うモードでは対象の16組だけを別集計", () => {
  const r = analyze({ mode: "gokon", members });
  assert.equal(r.lv.length, 16);
  assert.equal(
    r.group,
    groupScore(
      0.6 * r.fAvg + 0.4 * r.lAvg,
      0.6 * BASE.friend + 0.4 * BASE.love,
      8,
    ),
  );
});
test("一方向の投票は結果に含めず、相互投票を1組として返す", () => {
  const ab = { voter: "A", target: "B" };
  assert.deepEqual(mutualPairs([ab]), []);
  assert.deepEqual(
    mutualPairs([ab, { voter: "B", target: "A" }, { voter: "C", target: "A" }]),
    [ab],
  );
});
test("自分と同じチームを候補から外す", () => {
  const people = [
    { id: 1, team: "A" },
    { id: 2, team: "A" },
    { id: 3, team: "B" },
  ];
  assert.deepEqual(votableTargets(people[0], people), [people[2]]);
});
test("人数差があるときは少ない側を基準に投票上限を決める", () => {
  for (const [size, max] of [
    [3, 1],
    [4, 2],
    [9, 2],
    [10, 3],
  ]) {
    assert.equal(
      gameSelectionLimit({ choiceMode: "free", teamSize: 12, teamBSize: size }),
      max,
    );
    assert.equal(
      gameSelectionLimit({ choiceMode: "free", teamSize: size, teamBSize: 12 }),
      max,
    );
  }
});
test("単独投票と旧データの人数設定", () => {
  assert.equal(gameSelectionLimit({ choiceMode: "single", teamSize: 12 }), 1);
  assert.equal(gameSelectionLimit({ choiceMode: "free", teamSize: 12 }), 3);
});

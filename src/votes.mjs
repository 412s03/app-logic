// スキバレのクライアント側ヘルパーから型注釈を除いたもの。
// 入力は検証済みの参加者と、重複のない投票を想定。
export function selectionLimit(mode, size) {
  return mode === "single" || size <= 3 ? 1 : size <= 9 ? 2 : 3;
}
export function gameSelectionLimit(game) {
  return selectionLimit(
    game.choiceMode,
    Math.min(game.teamSize, game.teamBSize ?? game.teamSize),
  );
}
export function votableTargets(voter, people) {
  return people.filter((p) => p.id !== voter.id && p.team !== voter.team);
}
export function mutualPairs(votes) {
  const edges = new Set(votes.map((v) => `${v.voter}:${v.target}`));
  return votes.filter(
    (v) => v.voter < v.target && edges.has(`${v.target}:${v.voter}`),
  );
}

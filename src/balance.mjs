// おあいこ。画面の状態に依存していた明細を引数に変更。
function credit(e) {
  return (
    (e.share === "full" ? e.amount : e.amount / 2) * (e.payer === "a" ? 1 : -1)
  );
}
// 四捨五入を正負で対称にし、どちらが払っても同じ金額になるようにする。
function rnd(x) {
  return (x < 0 ? -1 : 1) * Math.round(Math.abs(x)) || 0;
}
// 未精算分を合計した後で円単位に丸める。
export function balance(entries) {
  return rnd(
    entries
      .filter((e) => !e.settlement_id)
      .reduce((sum, e) => sum + credit(e), 0),
  );
}

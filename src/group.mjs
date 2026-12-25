// MBTI相性診断で使っている計算をそのまま収録。画面には触らない。娯楽用の独自ルール。
var MAX = 12, NAME_MAX = 10;

/* ===================== types ===================== */
var GROUPS = [
  { id: 'NT', name: 'ひらめき・戦略タイプ', color: '#7cc4ff', pastel: '#d8e9ff', types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'] },
  { id: 'NF', name: 'こころ・理想タイプ', color: '#f39ae6', pastel: '#f8dcf3', types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'] },
  { id: 'SJ', name: 'まじめ・安定タイプ', color: '#6fe0b8', pastel: '#d5f3e6', types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'] },
  { id: 'SP', name: 'ノリ・行動タイプ', color: '#ffb38a', pastel: '#ffe5d6', types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'] }
];
// Original nicknames (this app's own words — not any other service's type names).
var NICK = {
  INTJ: '計画の鬼', INTP: '考えごと職人', ENTJ: '生まれつきの司令塔', ENTP: '議論の花火師',
  INFJ: '静かな見透かし屋', INFP: '心の詩人', ENFJ: 'みんなの応援団長', ENFP: '好奇心モンスター',
  ISTJ: '約束の番人', ISFJ: 'そっと気づく人', ESTJ: '段取り隊長', ESFJ: '気配りの達人',
  ISTP: '黙って直す職人', ISFP: '感性のひと', ESTP: '即決アクション派', ESFP: 'その場の主役'
};
var ROLE = {
  INTJ: '作戦参謀', INTP: '深掘り担当', ENTJ: '決断係', ENTP: '話題の発火点', INFJ: '見透かし役', INFP: '癒やし担当', ENFJ: '声かけ上手', ENFP: 'エンジン担当',
  ISTJ: '段取りの番人', ISFJ: '気配り担当', ESTJ: '進行役', ESFJ: 'ムード調整役', ISTP: 'ぼそっと名言担当', ISFP: '空気やわらげ係', ESTP: '乾杯の音頭係', ESFP: 'お祭り隊長'
};
var ADVICE = {
  INTJ: '静かに場を観察しているけど、ひとことのツッコミがいちばんウケる。出し惜しみしないで。',
  INTP: '気になった話題には、質問をひとつ多めに。相手が一気に心を開く。',
  ENTJ: '仕切り役が似合う。たまに人に任せると、場がもっと回る。',
  ENTP: '話題を投げる係。反論は笑いに変えれば、みんなが得をする。',
  INFJ: '相手の気持ちを読むのが得意。聞き役のあとに、自分の話も少しだけ。',
  INFP: '好きな作品の話を、ひとつだけしてみて。そこから一気に距離が縮まる。',
  ENFJ: '輪に入れていない人を見つける天才。声をかけるだけで場の温度が上がる。',
  ENFP: '楽しそうにしているだけで、場が明るくなる。静かな人にも話を振ると最強。',
  ISTJ: '次の店や時間の確認役で、一気に頼られる。たまには予定外も楽しんで。',
  ISFJ: 'グラスが空いている人に気づくのは、だいたいあなた。自分の分も忘れずに。',
  ESTJ: 'ゲームや席替えを提案すると盛り上がる。遠慮なく仕切って大丈夫。',
  ESFJ: '全員が楽しめているかに目が届く人。写真係を引き受けると喜ばれる。',
  ISTP: '口数は少なくても、ひとことが刺さる。手を動かす遊びで本領発揮。',
  ISFP: 'おすすめの店や音楽の話をすると、距離が縮まる。写真もきっと上手。',
  ESTP: '次の一杯も、次の店も、迷ったら決めてしまおう。みんな助かっている。',
  ESFP: '全員を巻き込むと、今日いちばんの思い出が生まれる。写真を撮る合図も、あなたから。'
};
// まわりの人に向けた「この人と仲よくなるコツ」
var TIP = {
  INTJ: 'いきなり本題でOK。「それ、どう思う？」と意見を聞くと話し出す。',
  INTP: '最近ハマっていることを聞く。くわしすぎても、止めずに聞く。',
  ENTJ: 'これからやりたいことの話を振る。質問で返すと喜ぶ。',
  ENTP: 'ちょっと変な質問を投げる。ツッコミを入れると、もっと乗ってくる。',
  INFJ: '大勢の前より、2人のときに話しかける。ゆっくりで大丈夫。',
  INFP: '好きな作品を聞く。急かさず待つと、いい話が出てくる。',
  ENFJ: '「助かった、ありがとう」を口に出す。それだけで距離が縮まる。',
  ENFP: 'リアクションは大きめに。思いつきには、まず「いいね」。',
  ISTJ: '具体的な話から入る。約束の時間を守ると、一気に信頼される。',
  ISFJ: '気配りに気づいて、お礼を言う。相手が話す番もつくってあげて。',
  ESTJ: '返事ははっきり。店選びや幹事の話を振ると、頼もしさ全開。',
  ESFJ: '前に話したことを覚えておいて、また聞く。これがいちばん効く。',
  ISTP: '質問攻めにしない。一緒に何かしながら話すのが近道。',
  ISFP: '服や音楽のセンスをほめる。予定は軽めに誘うと来てくれる。',
  ESTP: '迷ったら「やってみよう」。勝負ごとに誘うと、すぐ打ち解ける。',
  ESFP: '一緒に笑って、一緒に撮る。楽しんでいるのが伝わればOK。'
};
var PHRASE = {
  INTJ: 'その考え方、好き', INTP: 'もっと聞かせて', ENTJ: '一緒にいると、がんばれる', ENTP: '次は何をたくらんでるの？',
  INFJ: 'ちゃんと見てくれてるよね', INFP: 'そのままでいいと思う', ENFJ: '今日は、そっちの話を聞かせて', ENFP: '一緒だと、ずっと楽しい',
  ISTJ: '頼りにしてる', ISFJ: 'いつも気づいてくれるね', ESTJ: '任せてよかった', ESFJ: 'いてくれてよかった',
  ISTP: 'さりげなく助けてくれるよね', ISFP: 'センスいいね', ESTP: '一緒にいると退屈しない', ESFP: '今日いちばん笑ったかも'
};
var ALL_TYPES = GROUPS.reduce(function (a, g) { return a.concat(g.types); }, []);
function groupOf(t) { return GROUPS.filter(function (g) { return g.types.indexOf(t) > -1; })[0] || GROUPS[0]; }
function colorOf(t) { return groupOf(t).color; }
function pastelOf(t) { return groupOf(t).pastel; }

/* ===================== scoring (fixed rules, no randomness) ===================== */
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function spice(a, b, salt) { var k = [a, b].sort().join('|') + salt; return (hash(k) % 11) - 5; }
function same(a, b, i) { return a.charAt(i) === b.charAt(i); }
// 文字ごとの加点。4文字のどれか1つだけで決まらないように、差をそろえてある
function friendScore(a, b) {
  var s = 55 + (same(a, b, 1) ? 14 : 0) + (same(a, b, 2) ? 10 : 0) + (same(a, b, 3) ? 9 : 0) + (same(a, b, 0) ? 0 : 5) + spice(a, b, 'f');
  return Math.min(99, s);
}
function loveScore(a, b) {
  var s = 50 + (same(a, b, 1) ? 15 : 0) + (same(a, b, 0) ? 0 : 10) + (same(a, b, 2) ? 0 : 8) + (same(a, b, 3) ? 0 : 9) + spice(a, b, 'l');
  return Math.min(99, s);
}
function band(s) { return s >= 90 ? '運命級' : s >= 80 ? 'かなりいい' : s >= 70 ? 'いい感じ' : s >= 60 ? '伸びしろあり' : '刺激的'; }
var BASE = (function () { var f = 0, l = 0, n = 0; ALL_TYPES.forEach(function (a) { ALL_TYPES.forEach(function (b) { f += friendScore(a, b); l += loveScore(a, b); n++; }); }); return { friend: f / n, love: l / n }; })();
// グループの点数：全ペアの平均は人数が増えるほど真ん中に寄って差が見えなくなる。
// そこで「いつもの平均からの差」を人数に合わせて広げ、78点をまんなかにした100点満点にする。
// 最初に出る点数なので、下がるほうはゆるやかにして、場が冷えないようにする
function groupScore(avg, base, n) { var d = (avg - base) * n; return Math.max(55, Math.min(99, Math.round(78 + d * (d > 0 ? .55 : .45)))); }
function canLove(a, b) { return (a.g === 'm' && b.g === 'f') || (a.g === 'f' && b.g === 'm'); }
function commonLetters(a, b) { var n = 0; for (var i = 0; i < 4; i++) if (same(a, b, i)) n++; return n; }

// 2人の関係。4文字のうちどこが違うか（E/I・S/N・T/F・J/P の順に、違えば1）で16通り
var RELATION = {
  '0000': ['うり二つ', '考えることも、間の取り方もほぼ同じ。説明がいらない2人。'],
  '1000': ['話し上手と聞き上手', '中身はそっくり。片方が話して、片方が受けとめる。'],
  '0100': ['現実担当と空想担当', 'ノリは近いのに、見ているものが違う。話題が倍になる2人。'],
  '0010': ['ハートと頭脳', '好きな話もペースも同じ。悩んだときだけ、出す答えが変わる。'],
  '0001': ['しっかり係とノリ係', 'よく似ているのに、予定の立て方だけ逆。2人そろえば旅行は成功。'],
  '1100': ['新しい扉', 'にぎやかさも、見ている世界も違う。相手の話が新鮮に聞こえる。'],
  '1010': ['アクセルとハンドル', '好きな話は同じ。勢いと冷静さを、2人で分け合える。'],
  '1001': ['凸と凹', '大事にすることは同じで、動き方が逆。足りないところがぴったりはまる。'],
  '0110': ['遊び仲間', '考え方は違っても、テンポは同じ。一緒に遊ぶと一気に仲が深まる。'],
  '0101': ['しおりと寄り道', 'ノリも感じ方も近いのに、話題と予定の立て方は逆。寄り道が楽しくなる2人。'],
  '0011': ['同じ山、別の道', '話題はぴったり、やり方は違う。相談すると、いい答えが出る。'],
  '1110': ['スルメコンビ', '最初は接点が少なめ。でも予定の立て方が合うから、長くいるほど味が出る。'],
  '1101': ['根っこが同じ', '話し方も話題も違うのに、大事にすることは同じ。じっくり話すと気づく。'],
  '1011': ['打てば響く', '性格はほぼ逆なのに、話題だけはばっちり合う。会話が止まらない2人。'],
  '0111': ['いいライバル', '考え方はほぼ逆なのに、ノリは同じ。ゲームも議論も、いい勝負になる。'],
  '1111': ['磁石の2人', '4文字が全部逆。わからないから、もっと聞きたくなる。']
};
function relation(t1, t2) { var k = ''; for (var i = 0; i < 4; i++) k += same(t1, t2, i) ? '0' : '1'; return { name: RELATION[k][0], text: RELATION[k][1] }; }
// そっくりさんの発表では、違うところではなく、同じところを言う
function twinText(t1, t2) {
  var W = ['ノリ', '好きな話題', '考え方', '予定の立て方'], s = W.filter(function (_, i) { return same(t1, t2, i); });
  return s.length === 4 ? RELATION['0000'][1] : s.join('も、') + 'も同じ。「わかる」が何度も出てくる2人。';
}
// いちばん相性のいい8通りの組は、運命ペアの発表でよく出る。毎回同じ文にならないよう、組ごとに書き分ける。{E}＝Eの人、{I}＝Iの人
var GOLDEN = {
  'ENFP|INTJ': '{E}の思いつきを、{I}が計画に変える。旅行は、この2人に任せよう。',
  'ENTP|INFJ': '{E}の冗談の奥まで、{I}には届いている。話し出すと、終電を忘れる2人。',
  'ENFJ|INTP': '{E}が聞き出すと、{I}の話は止まらない。気づけば、2人だけの世界。',
  'ENTJ|INFP': '{E}が引っぱって、{I}が心をほどく。弱音も見せられる相手になりそう。',
  'ESFJ|ISTP': '{E}が世話をやいて、{I}がさりげなく助ける。言葉がいらない2人。',
  'ESTJ|ISFP': '{E}が決めて、{I}がなごませる。休日の予定で、もめることがない2人。',
  'ESFP|ISTJ': '{E}が楽しませて、{I}がちゃんと覚えている。記念日が充実しそう。',
  'ESTP|ISFJ': '{E}が連れ出して、{I}が帰る場所になる。どこへ行っても安心な2人。'
};
function loveLine(a, b) {
  var s = GOLDEN[[a.t, b.t].sort().join('|')]; if (!s) return relation(a.t, b.t).text;
  var e = a.t.charAt(0) === 'E' ? a : b, i = e === a ? b : a; return s.split('{E}').join(e.n).split('{I}').join(i.n);
}
// 4文字を1つずつくらべて、名前入りの説明にする
var AXES = [
  ['話し方', 'E', '{1}が話して、{2}が深いひとことで返す。この形がいちばんラク。', '2人とも話したい派。相手の番もつくると、もっと盛り上がる。', '2人とも静かな時間が平気。無理に話さなくても気まずくならない。'],
  ['話題', 'S', '{1}は実際にあった話、{2}は「もしも」の話が得意。交代で話すと広がる。', 'おいしい店や最近の出来事。身近な話ですぐ盛り上がる。', '「もし〜だったら」の話をはじめると、止まらなくなる。'],
  ['相談', 'T', '悩みごとは、{1}が解決策を、{2}が気持ちを受けもつ。', 'はっきり言い合っても、あとに残らない。', 'お互いの気持ちに気づくのが早い。'],
  ['予定', 'J', '段取りは{1}に、当日の寄り道は{2}に任せるとうまくいく。', '時間も約束も、安心して任せ合える。', '「いまから行く？」がいちばん楽しい2人。']
];
function axes(a, b) {
  return AXES.map(function (x, i) {
    var la = a.t.charAt(i), lb = b.t.charAt(i), eq = la === lb, first = la === x[1] ? a : b, second = first === a ? b : a;
    return { k: x[0], la: la, lb: lb, same: eq, s: eq ? (la === x[1] ? x[3] : x[4]) : x[2].split('{1}').join(first.n).split('{2}').join(second.n) };
  });
}

// 2人で答えるお題。組で決まるので、同じ2人には同じお題が出る
var TOPICS = {
  love: ['2人で行くなら、水族館？ 夜景？ ラーメン屋？', '好きになると、態度に出る？ 隠す？', '初デートの待ち合わせ、何分前に着く？', '返信は早いほう？ あとでまとめて？', 'お互いの第一印象をひとことで。', '理想の休日デートを、朝から順番に。', '相手の好きそうな食べものを当ててみて。', 'ドキッとするのは、声？ 手？ 笑い方？', '告白はする派？ 待つ派？', '記念日は覚えている派？ 忘れる派？', '2人で写真を撮るなら、どこで撮る？', 'けんかしたら、すぐ話す？ 一晩おく？', '相手を動物にたとえると？', '恋人にされたら、いちばんうれしいことは？'],
  same: ['2人とも「わかる」と言いそうなことを3つ。', '苦手な食べものを、せーので言ってみて。', '最近いちばん笑ったことは？', '休みが1週間とれたら、何する？', 'ひそかに自慢できることは？', '子どものころ、何になりたかった？', '無人島に1つだけ持っていくなら？', '一生それしか聴けないなら、どの曲？', 'おすすめの映画かドラマを1本ずつ。', '2人でお店を開くなら、何屋さん？'],
  diff: ['旅行の荷物は多い？ 少ない？', '朝型？ 夜型？ 相手はどっちだと思う？', '宝くじで100万円当たったら、まず何を買う？', '最後の晩ごはん、何を食べたい？', '相手の得意そうなことを1つ当ててみて。', '犬？ 猫？ その理由まで。', '買いものは即決？ 3回は迷う？', '休みの日、昼まで寝る？ 朝から動く？', 'もし1日だけ入れ替われたら、何をする？', '海？ 山？ 家？ 2人で1つに決めて。']
};
// used に入っているお題は避ける（同じ発表の中で、同じお題が2回出ないように）
function topic(p, kind, used) {
  var list = TOPICS[kind === 'love' ? 'love' : commonLetters(p.a.t, p.b.t) >= 2 ? 'same' : 'diff'], h = hash([p.a.t + p.a.n, p.b.t + p.b.n].sort().join('|') + kind), i = 0;
  while (used && i < list.length - 1 && used[list[(h + i) % list.length]]) i++;
  var t = list[(h + i) % list.length]; if (used) used[t] = 1; return t;
}

// グループの総評。偏りがいちばん大きい2つの特徴を選んで書く（毎回同じ文にならないように）
function mix(ms) { return [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']].map(function (d, i) { var c = ms.filter(function (m) { return m.t.charAt(i) === d[0]; }).length; return { l: d[0], r: d[1], a: c, b: ms.length - c }; }); }
function groupText(ms) {
  var lines = [['よくしゃべる人が多く、話題が途切れません。', '落ち着いた人が多く、ゆっくり話せる集まり。'], ['最近あったことや、おいしいものの話が弾みます。', '「もしも」の話で盛り上がれます。'], ['率直に言い合えるので、相談ごとにも強い。', '気づかい上手がそろっていて、居心地がいい。'], ['次の予定まで、この場で決まりそう。', 'その場のノリで、予定にない楽しいことが起きそう。']];
  var even = ['タイプがきれいに分かれた集まり。誰と話しても、違う発見があります。', '得意なことがばらばらの集まり。困ったときに強いメンバーです。', '話す人も聞く人も、ちゃんといる集まり。会話のバランスは抜群です。', 'いろんなタイプがそろいました。席を替えるたびに、話題も変わりそう。', '意見が割れるほど面白くなる集まり。まずは多数決で遊んでみて。'];
  var h = hash(ms.map(function (m) { return m.t; }).sort().join()), d = mix(ms).map(function (x, i) { return { k: Math.abs(x.a - x.b) / ms.length, z: (i + h) % 4, s: lines[i][x.a >= x.b ? 0 : 1] }; }).sort(function (x, y) { return y.k - x.k || x.z - y.z; });
  if (d[0].k < .3) return even[h % even.length];
  return d[0].s + (d[1].k >= .4 ? d[1].s : '');
}
// この場で足りないものを1つだけ。すぐできることに言いかえる
function groupTip(ms) {
  var m = mix(ms), T = [['全員が聞き上手。最初に話す人は、じゃんけんで決めるとラク。', '全員が話し好き。1人ずつ話す番をつくると、全員の話が聞ける。'], ['空想好きがそろった。店や時間みたいな現実の話は、先に決めておこう。', '現実派がそろった。「もし1億円あったら？」を投げると、意外な一面が出る。'], ['やさしい人がそろった。迷ったら多数決。遠慮の押し合いが終わる。', '頭で考える人がそろった。「それ、うれしかった」を口に出すと空気がやわらかくなる。'], ['決める人がいない。次の予定は、いまここで決めてしまおう。', 'きっちり派がそろった。今日は1つだけ、予定にないことをしてみて。']];
  for (var i of [3, 0, 2, 1]) { if (!m[i].a) return T[i][0]; if (!m[i].b) return T[i][1]; }
  var few = m.map(function (x, k) { return { k: k, x: x, n: Math.min(x.a, x.b) }; }).filter(function (x) { return x.n === 1; })[0];
  if (few && ms.length >= 4) { var L1 = few.x.a === 1 ? few.x.l : few.x.r, who = ms.filter(function (p) { return p.t.charAt(few.k) === L1; })[0].n; return { E: '話を回してくれるのは' + who + '。疲れていたら、誰かが交代して。', I: who + 'は、この場でただ1人の聞き上手。ときどき話を振ってみて。', S: '現実的に考えてくれるのは' + who + '。店選びは任せて正解。', N: 'とっぴな話ができるのは' + who + '。「もしも」の話を振ってみて。', T: '冷静に見ているのは' + who + '。迷ったら、意見を聞いてみて。', F: 'みんなの気持ちに気づくのは' + who + '。「助かってる」と伝えて。', J: '時間を見てくれるのは' + who + '。終電だけは、みんなでも気にしよう。', P: '予定外を楽しめるのは' + who + '。行き先に迷ったら任せてみて。' }[L1]; }
  return '得意なことがばらけた集まり。困ったら、得意そうな人に任せるのがいちばん早い。';
}

// 席順：テーブルをはさんで2列に座る形。となり・向かいの相性が高くなる並びを探す
function seatLinks(n) {
  var top = Math.ceil(n / 2), low = n - top, shift = (top - low) / 2, out = [], i, j;
  for (i = 0; i + 1 < top; i++) out.push([i, i + 1, .8, 'となり']);
  for (j = 0; j + 1 < low; j++) out.push([top + j, top + j + 1, .8, 'となり']);
  for (i = 0; i < top; i++) for (j = 0; j < low; j++) { var d = Math.abs(i - j - shift); if (d <= .5) out.push([i, top + j, 1, '向かい']); else if (d <= 1) out.push([i, top + j, .4, 'ななめ']); }
  return out;
}
function seats(st, R) {
  var n = st.members.length, gokon = st.mode === 'gokon'; if (n < 4) return null;
  function pt(p) { return p.love == null ? p.friend : Math.max(p.love, p.friend); } // その2人の、高いほうの点
  // 入れた順番に左右されないよう、名前の順にそろえてから探す
  var base = st.members.slice().sort(function (x, y) { return hash(x.n) - hash(y.n) || (x.n < y.n ? -1 : 1); }), links = seatLinks(n), V = base.map(function () { return []; }), P = base.map(function () { return []; });
  R.pairs.forEach(function (p) { var i = base.indexOf(p.a), j = base.indexOf(p.b); P[i][j] = P[j][i] = p; V[i][j] = V[j][i] = pt(p); });
  // 合コンでは、向かいの席をなるべく男女にする（点数より先に決める）
  function total(o) { var s = 0; for (var k = 0; k < links.length; k++) { var i = o[links[k][0]], j = o[links[k][1]]; s += links[k][2] * V[i][j]; if (gokon && P[i][j].love != null) s += links[k][3] === '向かい' ? 200 : 8; } return s; }
  var best = null, bs = -1;
  for (var r = 0; r < 20; r++) {
    var o = base.map(function (_, i) { return i; }).sort(function (x, y) { return r ? hash(r + '*' + x) - hash(r + '*' + y) : x - y; }), cur = total(o), moved = true;
    while (moved) { moved = false; for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) { var t = o[i]; o[i] = o[j]; o[j] = t; var v = total(o); if (v > cur + 1e-9) { cur = v; moved = true; } else { o[j] = o[i]; o[i] = t; } } }
    if (cur > bs + 1e-9) { bs = cur; best = o.slice(); }
  }
  var near = links.filter(function (l) { return l[2] >= .8; }).map(function (l) { var p = P[best[l[0]]][best[l[1]]]; return { p: p, how: l[3], v: pt(p) }; }).sort(function (x, y) { return y.v - x.v || y.p.tie - x.p.tie; });
  return { top: best.slice(0, Math.ceil(n / 2)).map(function (i) { return base[i]; }), low: best.slice(Math.ceil(n / 2)).map(function (i) { return base[i]; }), near: near, avg: Math.round(near.reduce(function (s, x) { return s + x.v; }, 0) / near.length), all: Math.round(R.pairs.reduce(function (s, p) { return s + pt(p); }, 0) / R.pairs.length) };
}
function groupWord(s) { return s >= 88 ? '今夜は長くなりそう。' : s >= 80 ? 'かなりいいメンバー。' : s >= 72 ? '話すほど、仲よくなれそう。' : '違いを楽しむメンバー。'; }

function analyze(st) {
  var ms = st.members, any = st.mode === 'any', gokon = st.mode === 'gokon', pairs = [];
  // 同点のときの並びは、入れた順番に左右されないように名前の組から決める
  function tie(a, b) { return hash([a.n, b.n].sort().join('|')); }
  for (var i = 0; i < ms.length; i++) for (var j = i + 1; j < ms.length; j++) {
    var a = ms[i], b = ms[j];
    pairs.push({ a: a, b: b, friend: friendScore(a.t, b.t), love: any || (gokon && canLove(a, b)) ? loveScore(a.t, b.t) : null, tie: tie(a, b) });
  }
  function byF(x, y) { return y.friend - x.friend || y.tie - x.tie; }
  function byL(x, y) { return y.love - x.love || y.tie - x.tie; }
  function avg(list, key) { return list.length ? list.reduce(function (s, p) { return s + p[key]; }, 0) / list.length : null; }
  function byAvg(key) { return function (x, y) { return y[key] - x[key] || hash(y.m.n) - hash(x.m.n); }; }
  // 平均の1位を1人選ぶ。同じ点の人がもう1人いるときは tie に入れ、3人以上なら誰も選ばない
  function topOne(list, key, min) { var s = list.filter(function (x) { return Math.round(x[key]) === Math.round(list[0][key]); }); return s.length && s.length < 3 && s[0][key] >= min ? { m: s[0].m, fAvg: s[0].fAvg, lAvg: s[0].lAvg, lCount: s[0].lCount, tie: s[1] ? s[1].m : null } : null; }
  // タイプがいちばん違う人。2文字以上違う人がいないとき、友情の1位と同じ人のときは出さない
  function farOf(m, mine) { var f = mine.slice().sort(function (x, y) { return commonLetters(x.a.t, x.b.t) - commonLetters(y.a.t, y.b.t) || x.friend - y.friend || y.tie - x.tie; })[0]; return f && f !== mine[0] && commonLetters(f.a.t, f.b.t) <= 2 ? f : null; }
  var fr = pairs.slice().sort(byF), lv = pairs.filter(function (p) { return p.love != null; }).sort(byL);
  var per = ms.map(function (m) {
    var mine = pairs.filter(function (p) { return p.a === m || p.b === m; }).sort(byF);
    var ml = mine.filter(function (p) { return p.love != null; }).sort(byL);
    return { m: m, fAvg: avg(mine, 'friend'), lAvg: avg(ml, 'love'), lCount: ml.length, best: mine[0], far: farOf(m, mine), bestL: ml[0] };
  });
  var fAvg = avg(pairs, 'friend'), lAvg = avg(lv, 'love');
  var mixed = lAvg != null ? fAvg * .6 + lAvg * .4 : fAvg, mixedBase = lAvg != null ? BASE.friend * .6 + BASE.love * .4 : BASE.friend;
  var R = { pairs: pairs, fr: fr, lv: lv, per: per, group: groupScore(mixed, mixedBase, ms.length), gokon: gokon, fAvg: fAvg, lAvg: lAvg };
  R.bestFriend = fr[0];
  R.destiny = lv[0] || null;
  // 同じ点数で1位になった組（自分を除く）。発表では「同率1位」と出す
  R.destinyTies = R.destiny ? lv.filter(function (p) { return p !== R.destiny && p.love === R.destiny.love; }) : [];
  R.friendTies = fr.filter(function (p) { return p !== R.bestFriend && p.friend === R.bestFriend.friend; });
  if (ms.length >= 3) {
    // 火花ペアは「いつもより低めで、タイプも違う」ときだけ。全員似た者どうしの集まりでは出さない
    // 運命ペアは最後のお楽しみなので、先に火花ペアやそっくりさんとして出さない
    var low = fr.filter(function (p) { return p !== R.destiny && p !== R.bestFriend; }).pop();
    R.spark = low && low.friend < BASE.friend - 4 && commonLetters(low.a.t, low.b.t) <= 2 ? low : null;
    R.twins = pairs.filter(function (p) { return commonLetters(p.a.t, p.b.t) >= 3 && p !== R.bestFriend && p !== R.spark && p !== R.destiny; })
      .sort(function (x, y) { return commonLetters(y.a.t, y.b.t) - commonLetters(x.a.t, x.b.t) || y.tie - x.tie; })[0] || null;
    // 「誰とでも仲よし」と言えるのは、平均より上の人がいるときだけ
    R.sun = topOne(per.slice().sort(byAvg('fAvg')), 'fAvg', BASE.friend);
    // 相手が2人以上いて、平均より上の人だけがモテ枠になれる
    R.mote = topOne(per.filter(function (p) { return p.lCount >= 2; }).sort(byAvg('lAvg')), 'lAvg', BASE.love);
  }
  // 称号は1人に1つ。上から順に決めて、残った人にはタイプごとの役割を渡す
  var titles = {};
  // pair = 2人でもらう称号。1人用のカードでは、相手がいないと意味が通じないのでタイプの称号を主役にする
  function give(m, t, why, pair) { if (!titles[m.id]) titles[m.id] = { t: t, why: why, pair: !!pair }; }
  function both(p, t, why) { give(p.a, t, why(p.b), true); give(p.b, t, why(p.a), true); }
  if (R.destiny && ms.length >= 3) both(R.destiny, '運命ペア', function (o) { return o.n + 'との恋愛相性が' + R.destiny.love + '点で、この場の1位。'; });
  if (ms.length >= 3) both(R.bestFriend, '名コンビ', function (o) { return o.n + 'との友情相性が' + R.bestFriend.friend + '点で、この場の1位。'; });
  if (R.sun) give(R.sun.m, 'この場の太陽', '友情相性の平均が' + Math.round(R.sun.fAvg) + '点で、この場の1位。');
  if (R.mote) give(R.mote.m, 'モテ枠', '恋愛相性の平均が' + Math.round(R.mote.lAvg) + '点。平均で見ると、恋愛相性が高い人。');
  if (R.spark) both(R.spark, '火花ペア', function (o) { return o.n + 'とは、違うからこそ話が尽きない関係。'; });
  if (R.twins) both(R.twins, 'そっくりさん', function (o) { return o.n + 'と考え方がよく似ている。'; });
  ms.forEach(function (m) { give(m, ROLE[m.t], ''); });
  R.titles = titles;
  // 発表に出る組から先にお題を配り、重ならないようにする
  var used = {}; [R.destiny, R.bestFriend, R.spark, R.twins].concat(pairs).forEach(function (p, i) { if (!p || p.topic) return; p.topic = topic(p, p.love != null && (p === R.destiny || i > 3) ? 'love' : 'friend', i < 4 ? used : null); });
  // 発表で一度も出番がない人。称号カードで1回は登場してもらう
  var seen = [R.destiny, ms.length >= 3 ? R.bestFriend : null, R.spark, R.twins].filter(Boolean).reduce(function (s, p) { return s.concat(p.a.id, p.b.id); }, []).concat(R.sun ? R.sun.m.id : [], R.mote ? R.mote.m.id : []);
  R.unseen = ms.length >= 3 ? ms.filter(function (m) { return seen.indexOf(m.id) < 0; }) : [];
  return R;
}

/* ===================== 共有リンク ===================== */
function b64urlEncode(str) { var bytes = new TextEncoder().encode(str), bin = ''; bytes.forEach(function (b) { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64urlDecode(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), bytes = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return new TextDecoder().decode(bytes); }
// Short share format keeps the QR code coarse enough to scan in a dark bar: "2g|4mたくみ|6fあやか"
function encodeShare(st) {
  return b64urlEncode('2' + ({ gokon: 'g', any: 'a' }[st.mode] || 'f') + '|' + st.members.map(function (m) { return ALL_TYPES.indexOf(m.t).toString(16) + (m.g || 'x') + m.n.replace(/\|/g, ''); }).join('|'));
}
function decodeShare(s) {
  try {
    var raw = b64urlDecode(s), parts = raw.split('|'), head = parts.shift();
    if (head.charAt(0) !== '2') return null;
    var ms = parts.slice(0, MAX).map(function (x) {
      var t = ALL_TYPES[parseInt(x.charAt(0), 16)], g = x.charAt(1);
      return { id: uid(), n: cleanName(x.slice(2)).trim(), t: t || '', g: ['m', 'f', 'x'].indexOf(g) > -1 ? g : 'x' };
    }).filter(function (m) { return m.n.replace(/[\u200d\ufe0f]/g, '') && m.t; });
    if (ms.length < 2) return null;
    return { mode: { g: 'gokon', a: 'any' }[head.charAt(1)] || 'friends', members: ms };
  } catch (e) { return null; }
}

// 名前：区切りに使う「|」と、目に見えない文字・文字の向きを逆にする文字を取りのぞく（絵文字をつなぐ文字は残す）
function cleanName(s) { return Array.from(String(s).replace(/[|\u0000-\u001f\u200b\u200c\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')).slice(0, NAME_MAX).join(''); }
// 保存データや共有リンクから読んだものを、画面で安全に使える形にそろえる
function cleanState(s) {
  if (!s || !Array.isArray(s.members)) return null;
  var ms = s.members.filter(function (m) { return m && typeof m === 'object'; }).slice(0, MAX).map(function (m) {
    return { id: uid(), n: cleanName(m.n == null ? '' : m.n), t: ALL_TYPES.indexOf(m.t) > -1 ? m.t : '', g: ['m', 'f', 'x'].indexOf(m.g) > -1 ? m.g : '' };
  });
  return ms.length ? { mode: ['any', 'friends'].indexOf(s.mode) > -1 ? s.mode : 'gokon', members: ms } : null;
}
function uid() { return Math.random().toString(36).slice(2, 9); }

export { ALL_TYPES, BASE, analyze, friendScore, groupScore, loveScore };

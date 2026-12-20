// 手元のグループ診断版から集計部分を抜粋。娯楽用の固定ルール。
var GROUPS = [
  {
    id: "NT",
    name: "ひらめき・戦略タイプ",
    color: "#7cc4ff",
    pastel: "#d8e9ff",
    types: ["INTJ", "INTP", "ENTJ", "ENTP"],
  },
  {
    id: "NF",
    name: "こころ・理想タイプ",
    color: "#f39ae6",
    pastel: "#f8dcf3",
    types: ["INFJ", "INFP", "ENFJ", "ENFP"],
  },
  {
    id: "SJ",
    name: "まじめ・安定タイプ",
    color: "#6fe0b8",
    pastel: "#d5f3e6",
    types: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"],
  },
  {
    id: "SP",
    name: "ノリ・行動タイプ",
    color: "#ffb38a",
    pastel: "#ffe5d6",
    types: ["ISTP", "ISFP", "ESTP", "ESFP"],
  },
];
// Original nicknames (this app's own words — not any other service's type names).
var NICK = {
  INTJ: "計画の鬼",
  INTP: "考えごと職人",
  ENTJ: "生まれつきの司令塔",
  ENTP: "議論の花火師",
  INFJ: "静かな見透かし屋",
  INFP: "心の詩人",
  ENFJ: "みんなの応援団長",
  ENFP: "好奇心モンスター",
  ISTJ: "約束の番人",
  ISFJ: "そっと気づく人",
  ESTJ: "段取り隊長",
  ESFJ: "気配りの達人",
  ISTP: "黙って直す職人",
  ISFP: "感性のひと",
  ESTP: "即決アクション派",
  ESFP: "その場の主役",
};
var ROLE = {
  INTJ: "作戦参謀",
  INTP: "深掘り担当",
  ENTJ: "司令塔",
  ENTP: "話題の発火点",
  INFJ: "見透かし役",
  INFP: "癒やし担当",
  ENFJ: "応援団長",
  ENFP: "エンジン担当",
  ISTJ: "段取りの番人",
  ISFJ: "気配り担当",
  ESTJ: "進行役",
  ESFJ: "ムード調整役",
  ISTP: "ぼそっと名言担当",
  ISFP: "空気やわらげ係",
  ESTP: "乾杯の音頭係",
  ESFP: "今夜の主役",
};
var ADVICE = {
  INTJ: "静かに場を観察しているけど、ひとことのツッコミがいちばんウケる。出し惜しみしないで。",
  INTP: "気になった話題を深掘りすると、相手が一気に心を開く。質問をひとつ多めに。",
  ENTJ: "仕切り役が似合う。たまに人に任せると、場がもっと回る。",
  ENTP: "話題を投げる係。反論は笑いに変えれば、みんなが得をする。",
  INFJ: "相手の気持ちを読むのが得意。聞き役のあとに、自分の話も少しだけ。",
  INFP: "好きなものの話をすると目が輝くタイプ。好きな作品の話を振ってみて。",
  ENFJ: "輪に入れていない人を見つける天才。声をかけるだけで場の温度が上がる。",
  ENFP: "この場のエンジン。静かな人にも話を振ると最強。",
  ISTJ: "約束と段取りの安心感。次の店や時間の確認役で一気に頼られる。",
  ISFJ: "細かい気配りが光る。グラスが空いている人に気づくのは、だいたいあなた。",
  ESTJ: "進行役にぴったり。ゲームや席替えを提案すると盛り上がる。",
  ESFJ: "全員が楽しめているかに目が届く人。写真係を引き受けると喜ばれる。",
  ISTP: "口数は少なくても、ぼそっと言うひとことが刺さる。手を動かす遊びで本領発揮。",
  ISFP: "雰囲気をやわらかくする人。おすすめの店や音楽の話で距離が縮まる。",
  ESTP: "即決で場を動かす人。乾杯の音頭や次の一杯の提案はお任せ。",
  ESFP: "その場の主役。全員を巻き込むと、今日いちばんの思い出が生まれる。",
};
var ALL_TYPES = GROUPS.reduce(function (a, g) {
  return a.concat(g.types);
}, []);
function hash(s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function spice(a, b, salt) {
  var k = [a, b].sort().join("|") + salt;
  return (hash(k) % 11) - 5;
}
function same(a, b, i) {
  return a.charAt(i) === b.charAt(i);
}
function friendScore(a, b) {
  var s =
    58 +
    (same(a, b, 1) ? 15 : -8) +
    (same(a, b, 2) ? 9 : -3) +
    (same(a, b, 3) ? 6 : 0) +
    (same(a, b, 0) ? 3 : 5) +
    spice(a, b, "f");
  return Math.max(35, Math.min(99, s));
}
function loveScore(a, b) {
  var s =
    55 +
    (same(a, b, 1) ? 16 : -10) +
    (same(a, b, 0) ? 2 : 8) +
    (same(a, b, 2) ? 1 : 7) +
    (same(a, b, 3) ? 0 : 6) +
    (a === b ? -4 : 0) +
    spice(a, b, "l");
  return Math.max(35, Math.min(99, s));
}
function band(s) {
  return s >= 90
    ? "運命級"
    : s >= 80
      ? "かなりいい"
      : s >= 70
        ? "いい感じ"
        : s >= 60
          ? "伸びしろあり"
          : "火花系";
}
var BASE = (function () {
  var f = 0,
    l = 0,
    n = 0;
  ALL_TYPES.forEach(function (a) {
    ALL_TYPES.forEach(function (b) {
      f += friendScore(a, b);
      l += loveScore(a, b);
      n++;
    });
  });
  return { friend: Math.round(f / n), love: Math.round(l / n) };
})();
function canLove(a, b) {
  return (a.g === "m" && b.g === "f") || (a.g === "f" && b.g === "m");
}
function commonLetters(a, b) {
  var n = 0;
  for (var i = 0; i < 4; i++) if (same(a, b, i)) n++;
  return n;
}

export function analyze(st) {
  var ms = st.members,
    gokon = st.mode === "gokon",
    pairs = [];
  for (var i = 0; i < ms.length; i++)
    for (var j = i + 1; j < ms.length; j++) {
      var a = ms[i],
        b = ms[j];
      pairs.push({
        a: a,
        b: b,
        friend: friendScore(a.t, b.t),
        love: gokon && canLove(a, b) ? loveScore(a.t, b.t) : null,
        tie: hash(a.n + "|" + b.n) % 1000,
      });
    }
  function byF(x, y) {
    return y.friend - x.friend || y.tie - x.tie;
  }
  function byL(x, y) {
    return y.love - x.love || y.tie - x.tie;
  }
  var fr = pairs.slice().sort(byF),
    lv = pairs
      .filter(function (p) {
        return p.love != null;
      })
      .sort(byL);
  function avg(list, key) {
    return list.length
      ? list.reduce(function (s, p) {
          return s + p[key];
        }, 0) / list.length
      : null;
  }
  var per = ms.map(function (m) {
    var mine = pairs.filter(function (p) {
      return p.a === m || p.b === m;
    });
    var ml = mine.filter(function (p) {
      return p.love != null;
    });
    return {
      m: m,
      fAvg: avg(mine, "friend"),
      lAvg: avg(ml, "love"),
      best: mine.slice().sort(byF)[0],
      worst: mine.slice().sort(byF).reverse()[0],
      bestL: ml.slice().sort(byL)[0],
    };
  });
  var fAvg = avg(pairs, "friend"),
    lAvg = avg(lv, "love");
  var group = Math.round(lAvg != null ? fAvg * 0.6 + lAvg * 0.4 : fAvg);
  var R = {
    pairs: pairs,
    fr: fr,
    lv: lv,
    per: per,
    group: group,
    gokon: gokon,
    fAvg: fAvg,
    lAvg: lAvg,
    base:
      lAvg != null
        ? Math.round(BASE.friend * 0.6 + BASE.love * 0.4)
        : BASE.friend,
  };
  if (ms.length >= 3) {
    R.bestFriend = fr[0];
    R.spark = fr[fr.length - 1];
    var tw = pairs
      .filter(function (p) {
        return (
          commonLetters(p.a.t, p.b.t) >= 3 &&
          p !== R.bestFriend &&
          p !== R.spark
        );
      })
      .sort(function (x, y) {
        return (
          commonLetters(y.a.t, y.b.t) - commonLetters(x.a.t, x.b.t) ||
          y.tie - x.tie
        );
      });
    R.twins = tw[0] || null;
    R.sun = per.slice().sort(function (x, y) {
      return y.fAvg - x.fAvg || hash(y.m.n) - hash(x.m.n);
    })[0];
    var motes = per
      .filter(function (p) {
        return p.lAvg != null;
      })
      .sort(function (x, y) {
        return y.lAvg - x.lAvg || hash(y.m.n) - hash(x.m.n);
      });
    R.mote = gokon && motes.length >= 2 ? motes[0] : null;
  } else {
    R.bestFriend = fr[0];
  }
  R.destiny = lv[0] || null;
  // one title per person, by priority
  var titles = {};
  function give(m, t, why) {
    if (!titles[m.id]) titles[m.id] = { t: t, why: why };
  }
  if (R.destiny) {
    give(
      R.destiny.a,
      "運命ペア",
      R.destiny.b.n + "との恋愛相性が" + R.destiny.love + "点で、この場の1位。",
    );
    give(
      R.destiny.b,
      "運命ペア",
      R.destiny.a.n + "との恋愛相性が" + R.destiny.love + "点で、この場の1位。",
    );
  }
  if (R.bestFriend && ms.length >= 3) {
    give(
      R.bestFriend.a,
      "名コンビ",
      R.bestFriend.b.n + "との友情相性がこの場の1位。",
    );
    give(
      R.bestFriend.b,
      "名コンビ",
      R.bestFriend.a.n + "との友情相性がこの場の1位。",
    );
  }
  if (R.sun)
    give(
      R.sun.m,
      "この場の太陽",
      "友情相性の平均が" +
        Math.round(R.sun.fAvg) +
        "点。誰とでも仲よくなれる人。",
    );
  if (R.mote)
    give(
      R.mote.m,
      "モテ枠",
      "恋愛相性の平均が" + Math.round(R.mote.lAvg) + "点でいちばん高い。",
    );
  if (R.spark && ms.length >= 3) {
    give(R.spark.a, "火花ペア", R.spark.b.n + "とは、ぶつかるほど燃える関係。");
    give(R.spark.b, "火花ペア", R.spark.a.n + "とは、ぶつかるほど燃える関係。");
  }
  if (R.twins) {
    give(R.twins.a, "そっくりさん", R.twins.b.n + "と考え方がよく似ている。");
    give(R.twins.b, "そっくりさん", R.twins.a.n + "と考え方がよく似ている。");
  }
  ms.forEach(function (m) {
    give(m, ROLE[m.t], NICK[m.t] + "タイプ。" + ADVICE[m.t]);
  });
  R.titles = titles;
  return R;
}
export { friendScore };

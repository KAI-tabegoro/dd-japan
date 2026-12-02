"use strict";
(function(){
"use strict";

/* ---------- 定義 ---------- */
const TYPES=[
 {k:"日本酒",en:"Sake",img:"cat-sake",c:"--c-sake",icon:'<path d="M14 8h8v6c5 3 6 8 6 14v12H10V28c0-6 1-11 4-14z"/><path d="M30 32h10l-1 8h-8z"/>'},
 {k:"焼酎",en:"Shochu",img:"cat-shochu",c:"--c-shochu",icon:'<path d="M14 12h20l-2 5c4 3 6 8 6 13 0 7-6 12-14 12S10 37 10 30c0-5 2-10 6-13z"/><path d="M14 12c0-3 4-4 10-4s10 1 10 4"/><path d="M12 26h24"/>'},
 {k:"泡盛",en:"Awamori",img:"cat-awamori",c:"--c-awamori",icon:""},
 {k:"ウイスキー",en:"Whisky",img:"cat-whisky",c:"--c-whisky",icon:'<path d="M10 10h28l-3 30H13z"/><path d="M12 22h24"/><path d="M17 26l6 6m0-6-6 6M25 28l5 5"/>'},
 {k:"スピリッツ",en:"Spirits",img:"cat-spirits",c:"--c-spirits",icon:""},
 {k:"ビール",en:"Beer",img:"cat-beer",c:"--c-beer",icon:""},
 {k:"ワイン",en:"Wine",img:"cat-wine",c:"--c-wine",icon:""},
 {k:"リキュール・その他",en:"Liqueur & Others",img:"cat-liq",c:"--c-liq",icon:'<circle cx="24" cy="24" r="5"/><circle cx="24" cy="12" r="6"/><circle cx="35" cy="21" r="6"/><circle cx="31" cy="34" r="6"/><circle cx="17" cy="34" r="6"/><circle cx="13" cy="21" r="6"/>'}
];
const TYPE_ALIASES={"日本酒":"日本酒","清酒":"日本酒","sake":"日本酒","焼酎":"焼酎","本格焼酎":"焼酎","泡盛":"泡盛","awamori":"泡盛","shochu":"焼酎","ウイスキー":"ウイスキー","ウィスキー":"ウイスキー","whisky":"ウイスキー","whiskey":"ウイスキー","スピリッツ":"スピリッツ","spirits":"スピリッツ","ジン":"スピリッツ","クラフトジン":"スピリッツ","gin":"スピリッツ","ラム":"スピリッツ","rum":"スピリッツ","vodka":"スピリッツ","リキュール":"リキュール・その他","梅酒":"リキュール・その他","リキュール・その他":"リキュール・その他","その他":"リキュール・その他","その他酒類":"リキュール・その他","ウォッカ":"スピリッツ","ブランデー":"スピリッツ","brandy":"スピリッツ","グラッパ":"スピリッツ","grappa":"スピリッツ","ビール":"ビール","発泡酒":"ビール","クラフトビール":"ビール","beer":"ビール","ワイン":"ワイン","wine":"ワイン"};
/* ---------- 種類の移行（2026/11：ジン・ラム・ウォッカ→スピリッツ、泡盛を独立） ---------- */
const SPIRIT_CLS={"スピリッツ":"スピリッツ","spirits":"スピリッツ","ジン":"スピリッツ","クラフトジン":"スピリッツ","gin":"スピリッツ","ラム":"スピリッツ","rum":"スピリッツ","vodka":"スピリッツ","ウォッカ":"ウォッカ","vodka":"ウォッカ"};
function migrateP(p){
  if(!p) return p;
  if(p.type==="ジン"||p.type==="ラム"){ const c=p.type; p.type="スピリッツ"; if(!p.cls) p.cls=c; }
  else if(p.type==="リキュール・その他"&&(p.cls==="ウォッカ"||p.cls==="グラッパ"||p.cls==="ブランデー")){ p.type="スピリッツ"; if(p.cls!=="ウォッカ") p.typeFix="スピリッツ"; }
  else if(p.type==="焼酎"&&p.cls==="泡盛"){ p.type="泡盛"; p.cls=""; }
  if(p.typeFix==="ジン"||p.typeFix==="ラム"){ const c=p.typeFix; p.typeFix="スピリッツ"; if(p.clsFix==null) p.clsFix=p.cls||c; }
  return p;
}
function migrateDoc(d){ if(d&&d.products) d.products.forEach(migrateP); return d; }
const REGIONS=[
 {k:"北海道",img:"r-hokkaido",en:"Hokkaido",sky:["#2F5A41","#A8C87A"],hill:"#23402F",prefs:["北海道"]},
 {k:"東北",img:"r-tohoku",en:"Tohoku",sky:["#4E6582","#D3DDE8"],hill:"#E9EEF3",prefs:["青森","岩手","宮城","秋田","山形","福島"]},
 {k:"関東",img:"r-kanto",en:"Kanto",sky:["#5A4433","#C29A63"],hill:"#3A2B20",prefs:["茨城","栃木","群馬","埼玉","千葉","東京","神奈川"]},
 {k:"中部",img:"r-chubu",en:"Chubu",sky:["#7E2C1C","#E7843E"],hill:"#3B1A12",prefs:["新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知"]},
 {k:"近畿",img:"r-kinki",en:"Kinki",sky:["#3A2F24","#9A774D"],hill:"#211912",prefs:["三重","滋賀","京都","大阪","兵庫","奈良","和歌山"]},
 {k:"中国・四国",img:"r-chushi",en:"Chugoku & Shikoku",sky:["#2A3B58","#EBA15E"],hill:"#1C2436",prefs:["鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知"]},
 {k:"九州・沖縄",img:"r-kyuoki",en:"Kyushu & Okinawa",sky:["#1C4A66","#5BB0C2"],hill:"#173246",prefs:["福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]}
];
// 味わいの軸はお酒の種類ごとに変える（1〜5）。地図は TMAP の2軸（横・縦）で描く。
const A_=(k,ja,en,lo,hi)=>({k,ja,en,lo,hi});
const TAX={
 "日本酒":[A_("sweet","甘辛","Sweetness",["辛口","Dry"],["甘口","Sweet"]),A_("body","濃淡","Body",["軽快","Light"],["濃醇","Rich"]),A_("aroma","香り","Aroma",["穏やか","Subtle"],["華やか","Aromatic"]),A_("age","熟成感","Maturity",["フレッシュ","Fresh"],["熟成","Aged"])],
 "焼酎":[A_("base","原料の風味","Base character",["穏やか","Gentle"],["力強い","Robust"]),A_("sweet","甘み","Sweetness",["ドライ","Dry"],["甘い","Sweet"]),A_("aroma","香り","Aroma",["すっきり","Clean"],["芳醇","Rich aroma"]),A_("finish","余韻","Finish",["キレ","Crisp"],["長い","Long"])],
 "泡盛":[A_("base","風味","Character",["穏やか","Gentle"],["力強い","Robust"]),A_("sweet","甘み","Sweetness",["ドライ","Dry"],["甘い","Sweet"]),A_("aroma","香り","Aroma",["すっきり","Clean"],["芳醇","Rich aroma"]),A_("age","熟成感","Maturity",["一般酒","Young"],["古酒","Kusu (aged)"])],
 "ウイスキー":[A_("smoky","スモーキー","Smokiness",["なし","None"],["強い","Heavy"]),A_("sweet","甘み","Sweetness",["ドライ","Dry"],["バニラ・はちみつ","Vanilla & honey"]),A_("body","ボディ","Body",["軽い","Light"],["重厚","Full"]),A_("fruit","果実感","Fruitiness",["控えめ","Subtle"],["フルーティー","Fruity"])],
 "スピリッツ":[A_("aroma","香りの強さ","Aroma intensity",["控えめ","Subtle"],["華やか","Aromatic"]),A_("citrus","柑橘感","Citrus",["控えめ","Low"],["強い","High"]),A_("herb","スパイス・ハーブ","Spice & herbs",["控えめ","Low"],["強い","High"]),A_("sweet","甘み","Sweetness",["ドライ","Dry"],["甘い","Sweet"])],
 "ビール":[A_("bitter","苦味","Bitterness",["弱い","Low"],["強い","High"]),A_("body","ボディ","Body",["軽い","Light"],["濃い","Full"]),A_("aroma","香り","Aroma",["控えめ","Subtle"],["ホップ香","Hoppy"]),A_("malt","モルト感・甘み","Malt & sweetness",["控えめ","Low"],["豊か","Rich"])],
 "ワイン":[A_("sweet","甘辛","Sweetness",["辛口","Dry"],["甘口","Sweet"]),A_("body","ボディ","Body",["軽い","Light"],["重い","Full"]),A_("acid","酸味","Acidity",["穏やか","Soft"],["爽やか","Bright"]),A_("fruit","果実味","Fruitiness",["控えめ","Subtle"],["豊か","Rich"])],
 "リキュール・その他":[A_("sweet","甘さ","Sweetness",["控えめ","Low"],["甘い","Sweet"]),A_("fruit","素材感","Ingredient character",["控えめ","Subtle"],["素材そのもの","Pronounced"]),A_("acid","酸味","Acidity",["穏やか","Soft"],["爽やか","Bright"]),A_("strength","アルコール感","Strength",["軽い","Light"],["しっかり","Strong"])]
};
const axOf=type=>TAX[type]||TAX["リキュール・その他"];
const TMAP={"日本酒":["sweet","body"],"焼酎":["sweet","base"],"泡盛":["base","age"],"ウイスキー":["sweet","smoky"],"スピリッツ":["citrus","herb"],"ビール":["bitter","body"],"ワイン":["sweet","body"],"リキュール・その他":["sweet","strength"]};
const P_=(ja,en,v)=>({ja,en,v});
const TPRESETS={
 "日本酒":[P_("華やかな吟醸系","Fragrant ginjo style",{sweet:3,body:2.5,aroma:5,age:1.5}),P_("すっきり辛口","Crisp & dry",{sweet:1.5,body:2,aroma:2,age:2}),P_("コクのある純米","Rich junmai",{sweet:2.5,body:4.5,aroma:2.5,age:3}),P_("熟成した古酒","Aged koshu",{sweet:3.5,body:4.5,aroma:3,age:5}),P_("甘口でやさしい","Sweet & gentle",{sweet:4.5,body:3,aroma:3.5,age:2})],
 "焼酎":[P_("芋の力強さ","Bold sweet potato",{base:5,sweet:3.5,aroma:4.5,finish:4}),P_("麦の香ばしさ","Toasty barley",{base:3,sweet:2,aroma:3.5,finish:2.5}),P_("米のやわらかさ","Soft rice",{base:2,sweet:3,aroma:2.5,finish:2}),P_("すっきり飲みやすい","Clean & easy",{base:1.5,sweet:2,aroma:1.5,finish:1.5}),P_("個性派（黒糖・栗など）","Distinctive (brown sugar, chestnut…)",{base:3.5,sweet:4.5,aroma:4,finish:3.5})],
 "泡盛":[P_("すっきり飲める","Clean & easy",{base:2,sweet:2,aroma:2,age:1.5}),P_("力強い一般酒","Bold young awamori",{base:4.5,sweet:2.5,aroma:3.5,age:2}),P_("古酒のまろやかさ","Mellow kusu",{base:3.5,sweet:3.5,aroma:4,age:5})],
 "ウイスキー":[P_("軽やか","Light & easy",{smoky:1,sweet:2.5,body:2,fruit:3}),P_("甘くまろやか","Sweet & mellow",{smoky:1.5,sweet:4.5,body:3.5,fruit:3.5}),P_("スモーキー","Smoky",{smoky:5,sweet:2.5,body:4,fruit:2}),P_("フルーティー","Fruity",{smoky:1.5,sweet:3.5,body:3,fruit:5})],
 "スピリッツ":[P_("柑橘系のジン","Citrus gin",{aroma:4,citrus:5,herb:2.5,sweet:2}),P_("ハーブ・スパイス系","Herbal & spicy",{aroma:4,citrus:2,herb:5,sweet:1.5}),P_("まろやかなラム","Mellow rum",{aroma:3.5,citrus:1,herb:2,sweet:4.5}),P_("クリアでドライ","Clear & dry",{aroma:1.5,citrus:1.5,herb:1.5,sweet:1})],
 "ビール":[P_("ゴクゴク飲める","Easy drinking",{bitter:2,body:1.5,aroma:2,malt:2}),P_("香り豊か","Aromatic",{bitter:3.5,body:3,aroma:5,malt:2.5}),P_("苦味しっかり","Bitter & bold",{bitter:5,body:3.5,aroma:4,malt:2.5}),P_("黒ビール・濃厚","Dark & rich",{bitter:3.5,body:5,aroma:3,malt:5})],
 "ワイン":[P_("辛口すっきり","Dry & crisp",{sweet:1.5,body:2,acid:4.5,fruit:2.5}),P_("果実味たっぷり","Fruit-forward",{sweet:3,body:3.5,acid:3,fruit:5}),P_("甘口","Sweet",{sweet:5,body:3,acid:3,fruit:4}),P_("重厚","Full-bodied",{sweet:1.5,body:5,acid:2.5,fruit:4})],
 "リキュール・その他":[P_("果実たっぷり","Fruit-packed",{sweet:4,fruit:5,acid:3,strength:2}),P_("甘さ控えめ","Less sweet",{sweet:2,fruit:3.5,acid:3.5,strength:2.5}),P_("軽く飲める","Light & easy",{sweet:3,fruit:3,acid:3,strength:1}),P_("しっかり濃厚","Rich & strong",{sweet:4.5,fruit:4,acid:2,strength:4})]
};
// 学ぶページの軸の説明（種類ごと）
const TNOTE={
 "日本酒":["香りと熟成の度合いで、華やかな吟醸系からコクのある純米、熟成古酒まで見分けます。","Aroma and maturity separate fragrant ginjo, rich junmai and aged koshu."],
 "焼酎":["芋・麦・米など原料の風味の強さと、香りの立ち方、余韻の長さで表します。","How strongly the base ingredient shows, how aromatic it is, and how long it lingers."],
 "泡盛":["一般酒か、3年以上寝かせた古酒（クース）かで味わいが大きく変わります。","Young awamori and kusu (aged three years or more) taste very different."],
 "ウイスキー":["ピートのスモーキーさ、樽由来の甘み、果実のような香りで表します。","Peat smoke, cask sweetness and fruit-like aromas."],
 "スピリッツ":["ジンは柑橘やハーブの香り、ラムは甘みのまろやかさが手がかりになります。","Citrus and herbs for gin; mellow sweetness for rum."],
 "ビール":["ホップの苦味と香り、麦芽のコクと甘みで表します。","Hop bitterness and aroma, malt depth and sweetness."],
 "ワイン":["甘辛と酸味、果実味の豊かさで表します。","Sweetness, acidity and fruit."],
 "リキュール・その他":["甘さと素材の感じ方、酸味、アルコールの強さで表します。","Sweetness, how the fruit or botanical comes through, acidity and strength."]
};


// 種類別の詳しい情報（スペック表）。値は p.sx（日本語）と p.sxEn（英語）。p.spec（取引データから自動で読んだ値）より sx が優先。
const S_=(k,ja,en)=>({k,ja,en});
const SPEC={
 "日本酒":[S_("rice","原料米","Rice"),S_("polish","精米歩合","Polishing ratio"),S_("smv","日本酒度","Sake Meter Value"),S_("acid","酸度","Acidity"),S_("amino","アミノ酸度","Amino acidity"),S_("yeast","酵母","Yeast"),S_("water","仕込み水","Brewing water"),S_("method","造り","Brewing method")],
 "焼酎":[S_("base","主原料・品種","Main ingredient"),S_("koji","麹","Koji"),S_("still","蒸留","Distillation"),S_("aging","貯蔵・熟成","Aging")],
 "泡盛":[S_("rice","原料米","Rice"),S_("koji","麹","Koji"),S_("aging","熟成年数・貯蔵","Aging"),S_("still","蒸留","Distillation")],
 "ウイスキー":[S_("wtype","タイプ","Type"),S_("cask","樽","Casks"),S_("age","熟成年数","Age"),S_("peat","ピート","Peat")],
 "スピリッツ":[S_("base","ベース・原料","Base"),S_("botanicals","ボタニカル","Botanicals"),S_("still","蒸留","Distillation"),S_("aging","熟成","Aging")],
 "ビール":[S_("style","スタイル","Style"),S_("malt","麦芽","Malt"),S_("hops","ホップ","Hops"),S_("ibu","IBU（苦味の数値）","IBU (bitterness)")],
 "ワイン":[S_("grape","ぶどう品種","Grape variety"),S_("color","色","Color"),S_("sweetness","甘辛","Sweetness"),S_("oak","樽熟成","Oak aging"),S_("vintage","収穫年","Vintage")],
 "リキュール・その他":[S_("base","ベースのお酒","Base"),S_("ingredient","主な素材・産地","Key ingredients"),S_("sugar","糖類","Sugar"),S_("juice","果汁","Juice content")]
};
const specOf=p=>({...(p.spec||{}),...(p.sx||{})});
// 値の表示：日本語はそのまま。英語は sxEn。中国語は訳がなければ日本語（漢字）、韓国語・スペイン語は訳がなければ英語。
function specVal(p,k){
  const ja=String(specOf(p)[k]??""), en=String((p.sxEn||{})[k]??"");
  if(!ja) return "";
  if(lang==="ja") return ja;
  if(lang==="en") return en||ja;
  const zh=lang==="zh"||lang==="zht"; if(!en) return ja;
  const d=TRX.ui[en]; if(d&&d[lang]) return d[lang];
  // 「A, B」のような組み合わせは1つずつ訳す。中国語で訳がないものは日本語（漢字）のまま
  const parts=en.split(/, (?![^()]*\))/).map(t=>{ const x=TRX.ui[t]; return x&&x[lang]||(zh?null:t); });
  if(parts.every(Boolean)) return parts.join(zh?"・":", ");
  return zh?ja:en;
}
const SERVE_EN={"冷酒":"Chilled","冷や":"Chilled","花冷え":"Chilled","雪冷え":"Well chilled","常温":"Room temperature","ぬる燗":"Warm","人肌燗":"Lukewarm","上燗":"Warm","熱燗":"Hot","燗":"Warm","ストレート":"Neat","ロック":"On the rocks","水割り":"With water","お湯割り":"With hot water","ソーダ割り":"With soda","炭酸割り":"With soda","ハイボール":"Highball","前割り":"Pre-diluted","カクテル":"Cocktails","トニック割り":"With tonic"};
const serveStr=p=>(p.serve||[]).map(x=>T(x,SERVE_EN[x]||x)).join(lang==="ja"||lang==="zh"||lang==="zht"?"、":", ");

/* ---------- 言語 ---------- */
const I18N={
 en:{"regions.p":"Choose a region to read about its drinks, history, breweries and distilleries.","nav.products":"Products","nav.breweries":"Breweries","nav.finder":"Taste Finder","nav.regions":"Regions","nav.learn":"Learn","nav.import":"Import",
  "hero.title":"Japanese craft spirits,<br>to tables around the world.","hero.lead":"Sake, shochu, whisky, gin and rum from small breweries and distilleries across Japan. Explore the makers' stories and flavor profiles to find a bottle that suits you.",
  "hero.cta1":"Start the taste finder","hero.cta2":"Browse spirits","st.b":"breweries","st.p":"labels","st.r":"prefectures",
  "finder.h":"Taste Finder","finder.p":"Choose a type, then pick a style or move the sliders. Bottles are ranked by how closely they match. Each dot on the map is one bottle.","finder.types":"1. Choose a type","finder.style":"2. Pick a style, or adjust the sliders","finder.best":"Recommended for you",
  "regions.h":"Find by Region",
  "home.h1":"Japanese spirits,<br>to tables around the world.","home.lead":"Sake, shochu, whisky, gin, rum and more. We share the many spirits made across Japan, together with the stories of the people who make them.","home.cta":"Find a bottle",
  "home.bh":"The Spirit of Japan","home.bp":"Ingredients shaped by the land, refined brewing and distilling, and drinking cultures that differ from region to region. Discover the depth of Japanese spirits.","home.bcta":"Learn about Japanese spirits",
  "home.f1":"How It's Made","home.f1s":"Production methods and styles","home.f2":"Visit the Makers","home.f2s":"The people and their craft","home.f3":"Food Pairing","home.f3s":"Spirits that bring out the best in food","products.h":"Browse Spirits","products.clear":"Clear filters","products.note":"Items marked SAMPLE are fictional placeholders shown until the first brewery is published.",
  "brew.h":"Visit the Makers","brew.p":"Breweries and distilleries that make drinks rooted in their land, with local rice, water and fruit.","learn.h":"Know Japanese Spirits",
  "imp.h":"Import","imp.p":"Load the data sheets filled in by breweries. Brewery profiles and product pages update instantly.","imp.drop":"Drop Excel files here","imp.drop2":"or click to choose (.xlsx, multiple OK)","imp.how":"Import rules","imp.reset":"Restore sample data",
  "foot":"Please drink responsibly. Must be of legal drinking age."},
 ja:{}
};
const LANGS=["ja","en","zh","zht","ko","es"];
const LANG_HTML={ja:"ja",en:"en",zh:"zh-Hans",zht:"zh-Hant",ko:"ko",es:"es"};
const LANG_LABEL={ja:"JP",en:"EN",zh:"简",zht:"繁",ko:"KO",es:"ES"};
function detectLang(){ const n=(navigator.language||"ja").toLowerCase(); if(n.startsWith("ja")) return "ja"; if(/^zh-(tw|hk|mo|hant)/.test(n)) return "zht"; if(n.startsWith("zh")) return "zh"; if(n.startsWith("ko")) return "ko"; if(n.startsWith("es")) return "es"; return "en"; }
let lang=(()=>{ try{ const q=new URLSearchParams(location.search).get("lang"); if(LANGS.includes(q)) return q; const s=localStorage.getItem("kuranowa.lang"); if(LANGS.includes(s)) return s; return detectLang(); }catch(_){ return "ja"; } })();
let TRX={ui:{},desc:{},hans:{},brew:{}};   // data/translations.json
const T=(ja,en)=>{ if(lang==="ja") return ja; if(lang==="en") return en||ja; const d=en!=null&&TRX.ui[en]; return (d&&d[lang])||en||ja; };
const TN=(ja,en,n)=>String(T(ja,en)).replace("{n}",n);
// 商品の項目（name・desc・material・storage）を表示中の言語で
function D(o,k){ if(!o) return ""; const ja=o[k]||"", en=o[k+"En"]||"";
  if(lang==="ja") return ja; if(lang==="en") return en||ja;
  const zh=o[k+"Zh"]; if(lang==="zht"&&zh) return zh; if(lang==="zh"&&zh) return TRX.hans[zh]||zh;
  if(k==="desc"&&en){ const t=TRX.desc[en]; if(t&&t[lang]) return t[lang]; }
  const u=en&&TRX.ui[en]; return (u&&u[lang])||en||ja; }
// 酒蔵の紹介文とキャッチ
function BT(b,i){ const t=b&&TRX.brew[b.id]; return t&&t[lang]&&t[lang][i]||""; }
function BI(b){ if(!b) return ""; if(lang==="ja") return b.intro||""; if(lang==="en") return b.introEn||b.intro||""; return BT(b,1)||b.introEn||b.intro||""; }
function BC(b){ if(!b) return ""; if(lang==="ja") return b.catch||""; return BT(b,0)||(b.introEn||"").split(/(?<=\.)\s/)[0]; }
function applyI18n(){
  document.querySelectorAll("[data-i]").forEach(el=>{
    const k=el.dataset.i;
    if(!el.dataset.ja) el.dataset.ja=el.innerHTML;
    el.innerHTML = lang!=="ja" && I18N.en[k] ? T(el.dataset.ja,I18N.en[k]) : el.dataset.ja;
  });
  document.documentElement.lang=LANG_HTML[lang]||lang;
  $("#q").placeholder=T("銘柄・酒蔵・香り・料理で検索","Search name, maker, aroma, food");
  try{ localStorage.setItem("kuranowa.lang",lang); }catch(_){}
  LANGS.forEach(l=>{ const b=document.getElementById("lang-"+l); if(b) b.setAttribute("aria-pressed",lang===l); });
  { const lc=document.getElementById("langCur"); if(lc) lc.textContent=LANG_LABEL[lang]||"JP"; }
}

/* ---------- サンプルデータ（架空） ---------- */
const SAMPLE={breweries:[
 {id:"fujinoi",name:"藤ノ井酒造",nameEn:"Fujinoi Shuzo",pref:"新潟県",city:"魚沼市",founded:1868,maker:"杜氏 北村 進",kinds:"日本酒",catch:"雪室が育てる、澄んだ淡麗の酒",intro:"豪雪地の山あいで150年余り。冬に積もった雪を蔵の雪室に貯え、一年を通して低温で酒を寝かせています。仕込み水は裏山の伏流水。地元農家と育てた五百万石だけで醸す、穏やかで澄んだ味わいが身上です。",introEn:"For over 150 years in deep snow country, this brewery stores winter snow in a snow-room to age sake at low temperature year-round, using local Gohyakumangoku rice and mountain spring water.",points:["自家雪室での低温熟成","地元契約栽培米100%"],visit:"予約制",web:"",sample:true},
 {id:"aomine",name:"青嶺酒造",nameEn:"Aomine Shuzo",pref:"岩手県",city:"遠野市",founded:1921,maker:"南部杜氏 佐々木 光",kinds:"日本酒",catch:"南部杜氏の技で醸す、山廃の旨み",intro:"南部杜氏の故郷にある、家族四人の小さな蔵です。手間のかかる山廃仕込みを守り続け、乳酸の厚みと米の旨みがのった酒を造っています。燗をつけると表情が大きく開きます。",introEn:"A family-run brewery of four in the homeland of the Nanbu toji guild, keeping the labor-intensive yamahai method alive for deep, savory sake that blossoms when warmed.",points:["山廃仕込み","燗酒に合う設計"],visit:"可",web:"",sample:true},
 {id:"shiomi",name:"汐見蒸溜所",nameEn:"Shiomi Distillery",pref:"鹿児島県",city:"南さつま市",founded:1902,maker:"杜氏 前田 健一",kinds:"焼酎",catch:"海風と甕が育てる芋焼酎",intro:"東シナ海を望む高台で、和甕仕込みを続ける芋焼酎蔵。自家畑のさつまいもを朝掘りし、その日のうちに仕込みます。黒麹の力強さと、紅はるかの蜜のような甘さ、二つの顔を持つ蔵です。",introEn:"A hilltop distillery facing the East China Sea, fermenting in clay pots and processing sweet potatoes on the same morning they are dug.",points:["甕仕込み","自家畑の芋を当日仕込み"],visit:"予約制",web:"",sample:true},
 {id:"kuragamori",name:"蔵ヶ森蒸溜所",nameEn:"Kuragamori Distillery",pref:"北海道",city:"厚岸郡",founded:2018,maker:"ディスティラー 高橋 誠",kinds:"ウイスキー、ジン",catch:"霧と潮の町から生まれる新しいモルト",intro:"霧の多い海辺の町で2018年に創業した小さな蒸溜所。冷涼な気候と潮風の中で熟成させたモルトウイスキーと、白樺や北海道ハッカを使ったクラフトジンを造っています。",introEn:"A small distillery founded in 2018 in a foggy seaside town, producing malt whisky matured in cool salty air and craft gin with local birch and mint.",points:["海霧の中での熟成","道産ボタニカル"],visit:"可",web:"",sample:true},
 {id:"aonami",name:"碧波蒸留所",nameEn:"Aonami Distillery",pref:"沖縄県",city:"南大東村",founded:2015,maker:"代表 金城 悠",kinds:"ラム",catch:"島のサトウキビ、搾りたてから",intro:"サトウキビの島で、収穫したての搾り汁から造るアグリコールラムと、島の黒糖を使った樽熟成ラムを手がけています。島の人たちと一緒に育てる、南の島の蒸留酒です。",introEn:"On a sugarcane island, this distillery makes agricole rum from fresh-pressed juice and barrel-aged rum from local brown sugar.",points:["搾りたて果汁から蒸留","島内産サトウキビ"],visit:"予約制",web:"",sample:true},
 {id:"kinoume",name:"紀ノ梅蔵",nameEn:"Kinoume-gura",pref:"和歌山県",city:"みなべ町",founded:1950,maker:"代表 山本 千佳",kinds:"梅酒、リキュール",catch:"完熟南高梅だけで漬ける梅酒",intro:"梅の里で三代続く梅農家が営む小さな蔵。木で熟して自然に落ちた南高梅だけを拾い、一粒ずつ手で選んで漬け込みます。とろりとした甘さと、後に残る爽やかな酸が特徴です。",introEn:"Run by third-generation plum farmers, the brewery picks only tree-ripened Nanko plums that fall naturally, sorting each by hand.",points:["自家農園の完熟梅","無香料・無着色"],visit:"可",web:"",sample:true},
 {id:"senba",name:"千波酒造",nameEn:"Senba Shuzo",pref:"高知県",city:"須崎市",founded:1895,maker:"杜氏 岡林 大地",kinds:"日本酒",catch:"かつおに負けない、土佐の辛口",intro:"太平洋に面した港町の酒蔵。地元の漁師たちに愛されてきた、キレのある辛口が看板です。料理の脂を流し、次の一口を誘う「食中酒」にこだわっています。",introEn:"A port-town brewery whose crisp, dry sake has long been loved by local fishermen, designed to cut through rich food.",points:["日本酒度+10前後の辛口","食中酒設計"],visit:"不可",web:"",sample:true},
 {id:"koedo",name:"小江戸醸造",nameEn:"Koedo Jozo",pref:"埼玉県",city:"入間市",founded:1931,maker:"蒸留責任者 内田 彩",kinds:"ジン、焼酎",catch:"茶畑の香りを閉じ込めたジン",intro:"茶どころ狭山の小さな蔵元。麦焼酎の蔵として歩み、近年は地元の狭山茶と山椒を使ったクラフトジンにも挑戦しています。焼酎造りで培った蒸留の技が、香りの輪郭を支えています。",introEn:"A small maker in the Sayama tea region, known for barley shochu and now craft gin with local tea and sansho pepper.",points:["狭山茶のボタニカル","常圧・減圧の二種蒸留"],visit:"予約制",web:"",sample:true}
],products:[
 {breweryId:"fujinoi",name:"藤ノ井 純米吟醸 雪椿",nameEn:"Fujinoi Junmai Ginjo Yukitsubaki",type:"日本酒",cls:"純米吟醸",material:"五百万石（新潟県産）",abv:15.5,ml:720,t:{sweet:2,body:2,aroma:4,char:2},tags:["白桃","メロン","すっきり"],serve:["冷酒"],food:"白身魚の刺身、カルパッチョ",desc:"雪解け水で仕込んだ、白桃を思わせる穏やかな香りの純米吟醸。軽やかな口当たりで、後味はすっと消えます。",descEn:"A gentle junmai ginjo with a white-peach nose, light on the palate with a clean, quick finish."},
 {breweryId:"fujinoi",name:"藤ノ井 特別本醸造",nameEn:"Fujinoi Tokubetsu Honjozo",type:"日本酒",cls:"特別本醸造",material:"五百万石",abv:15,ml:1800,t:{sweet:1,body:2,aroma:2,char:1},tags:["米","キレ","淡麗"],serve:["燗","常温"],food:"湯豆腐、焼き魚",desc:"地元で毎日の晩酌に飲まれてきた定番。冷やでも燗でも崩れない、淡麗辛口の見本のような一本です。",descEn:"The local everyday favorite: light, dry and steady whether chilled or warmed."},
 {breweryId:"aomine",name:"青嶺 山廃純米",nameEn:"Aomine Yamahai Junmai",type:"日本酒",cls:"山廃純米",material:"ぎんおとめ（岩手県産）",abv:16,ml:720,t:{sweet:3,body:5,aroma:2,char:4},tags:["乳酸","米の旨み","ナッツ"],serve:["燗","常温"],food:"鴨のロースト、熟成チーズ",desc:"山廃らしい酸と厚みのある旨み。ぬる燗にすると、ナッツのような香ばしさと甘みがふくらみます。",descEn:"Yamahai acidity and deep umami; warmed, it opens into nutty sweetness."},
 {breweryId:"aomine",name:"青嶺 純米大吟醸 星",nameEn:"Aomine Junmai Daiginjo Hoshi",type:"日本酒",cls:"純米大吟醸",material:"結の香（岩手県産）",abv:15,ml:720,t:{sweet:4,body:3,aroma:5,char:2},tags:["洋梨","花","蜜"],serve:["冷酒","ワイングラス"],food:"生ハムとフルーツ、白身のムニエル",desc:"洋梨や白い花の華やかな香りと、蜜のようなやわらかい甘み。ワイングラスで香りを楽しんでください。",descEn:"Pear and white-flower aromatics with a soft, honeyed sweetness. Best from a wine glass."},
 {breweryId:"shiomi",name:"汐見 黒麹仕込み",nameEn:"Shiomi Kuro-koji",type:"焼酎",cls:"芋焼酎",material:"黄金千貫、黒麹",abv:25,ml:900,t:{sweet:3,body:4,aroma:3,char:4},tags:["焼き芋","土","黒糖"],serve:["お湯割り","ロック"],food:"黒豚しゃぶしゃぶ、さつま揚げ",desc:"黒麹由来の力強いコクと、焼き芋のような香ばしさ。お湯割りにすると甘みが立ちます。",descEn:"Bold black-koji depth with roasted sweet-potato notes; sweetness rises when mixed with hot water."},
 {breweryId:"shiomi",name:"汐見 紅はるか 華",nameEn:"Shiomi Beniharuka Hana",type:"焼酎",cls:"芋焼酎",material:"紅はるか、白麹",abv:25,ml:720,t:{sweet:4,body:3,aroma:5,char:2},tags:["焼き芋","蜜","花"],serve:["ロック","ソーダ割り"],food:"豚の角煮、スイートポテト",desc:"熟成させた紅はるかを使い、花のような香りと蜜の甘さを引き出しました。芋焼酎が初めての方にも。",descEn:"Aged Beniharuka potatoes give floral aromas and honeyed sweetness. A friendly first shochu."},
 {breweryId:"kuragamori",name:"蔵ヶ森 シングルモルト 初留",nameEn:"Kuragamori Single Malt First Release",type:"ウイスキー",cls:"シングルモルト",material:"大麦麦芽（ピーテッド）",abv:46,ml:700,t:{sweet:3,body:4,aroma:3,char:5},tags:["ピート","潮","バニラ"],serve:["ストレート","水割り"],food:"燻製、生牡蠣",desc:"海霧の中で熟成した最初のシングルモルト。ピートの煙と潮気の奥に、バニラの甘さが顔を出します。",descEn:"The first single malt matured in sea fog: peat smoke and brine over a core of vanilla."},
 {breweryId:"kuragamori",name:"蔵ヶ森 クラフトジン 白樺",nameEn:"Kuragamori Craft Gin Shirakaba",type:"スピリッツ",cls:"クラフトジン",material:"白樺樹液、北海道ハッカ、ジュニパー",abv:45,ml:500,t:{sweet:2,body:2,aroma:4,char:3},tags:["白樺","ジュニパー","ハッカ"],serve:["ジントニック","ソーダ割り"],food:"鮭のマリネ、ジンギスカン",desc:"白樺の樹液と北海道ハッカの涼やかな香り。トニックで割ると森の空気のような清涼感が広がります。",descEn:"Cool notes of birch sap and Hokkaido mint; with tonic it tastes like forest air."},
 {breweryId:"aonami",name:"碧波 アグリコール ホワイト",nameEn:"Aonami Agricole Blanc",type:"スピリッツ",cls:"ホワイトラム",material:"サトウキビ搾り汁",abv:40,ml:700,t:{sweet:2,body:2,aroma:4,char:4},tags:["サトウキビ","青草","柑橘"],serve:["ソーダ割り","カクテル"],food:"ゴーヤーチャンプルー、島らっきょう",desc:"搾りたてのサトウキビ果汁から造る、青草と柑橘の香りが弾けるラム。シークヮーサーを搾ったソーダ割りがおすすめです。",descEn:"Made from fresh cane juice, bursting with grassy, citrus notes. Try it with soda and shikuwasa."},
 {breweryId:"aonami",name:"碧波 黒糖ラム 樽熟成",nameEn:"Aonami Kokuto Rum Cask Aged",type:"スピリッツ",cls:"ダークラム",material:"島黒糖",abv:43,ml:700,t:{sweet:5,body:5,aroma:4,char:4},tags:["黒糖","バニラ","スパイス"],serve:["ストレート","ロック"],food:"ラフテー、ビターチョコレート",desc:"島の黒糖を樽で寝かせた、深い甘さとスパイスの余韻。食後の一杯にどうぞ。",descEn:"Island brown sugar rum rested in casks: deep sweetness and a spiced finish. A fine after-dinner pour."},
 {breweryId:"kinoume",name:"紀ノ梅 南高梅酒 完熟",nameEn:"Kinoume Nanko Umeshu Kanjuku",type:"リキュール・その他",cls:"梅酒",material:"南高梅、氷砂糖、醸造アルコール",abv:12,ml:720,t:{sweet:5,body:3,aroma:4,char:1},tags:["完熟梅","蜂蜜","杏"],serve:["ロック","ソーダ割り"],food:"食前酒に、バニラアイスにかけて",desc:"木で熟して落ちた梅だけで漬けた、杏のような香りの梅酒。とろりとした甘さのあとに爽やかな酸が残ります。",descEn:"Made only with tree-ripened plums: apricot aromas, rich sweetness, refreshing acidity."},
 {breweryId:"kinoume",name:"紀ノ梅 ゆず酒",nameEn:"Kinoume Yuzushu",type:"リキュール・その他",cls:"柚子酒",material:"柚子果汁（和歌山県産）",abv:8,ml:500,t:{sweet:4,body:1,aroma:4,char:1},tags:["柚子","爽快"],serve:["ソーダ割り"],food:"天ぷら、白和え",desc:"果汁をたっぷり使った軽やかな柚子酒。ソーダで割ると、皮の香りがふわっと立ちます。",descEn:"A light yuzu liqueur full of juice; soda lifts the zest aroma."},
 {breweryId:"senba",name:"千波 純米 超辛口",nameEn:"Senba Junmai Super Dry",type:"日本酒",cls:"純米",material:"吟の夢（高知県産）",abv:16,ml:720,t:{sweet:1,body:3,aroma:2,char:2},tags:["キレ","ドライ","米"],serve:["冷や","燗"],food:"かつおのたたき、焼き鳥（塩）",desc:"かつおの脂をすっと流す、切れ味鋭い超辛口。冷やでも燗でも食事が進みます。",descEn:"Razor-dry junmai that cuts through rich bonito; great chilled or warm with food."},
 {breweryId:"koedo",name:"小江戸 ジン 茶と山椒",nameEn:"Koedo Gin Tea & Sansho",type:"スピリッツ",cls:"クラフトジン",material:"狭山茶、山椒、ジュニパー",abv:47,ml:700,t:{sweet:2,body:3,aroma:3,char:4},tags:["緑茶","山椒","ジュニパー"],serve:["ロック","ジントニック"],food:"焼き鳥（塩）、鰻",desc:"狭山茶の渋みと山椒のしびれるような香りが重なる、和のスパイスを感じるジン。",descEn:"Sayama green tea and tingling sansho pepper make a gin with Japanese spice."},
 {breweryId:"koedo",name:"小江戸 麦焼酎 長期貯蔵",nameEn:"Koedo Mugi Shochu Aged",type:"焼酎",cls:"麦焼酎",material:"大麦、麦麹",abv:25,ml:720,t:{sweet:2,body:2,aroma:3,char:2},tags:["香ばしい麦","バニラ"],serve:["水割り","ロック"],food:"唐揚げ、餃子",desc:"三年以上寝かせた麦焼酎。香ばしい麦の香りに、ほんのりバニラのような甘さが重なります。",descEn:"Barley shochu aged three years or more: toasty grain with a hint of vanilla."}
]};

/* ---------- 状態 ---------- */
const st={type:"",sub:"",region:"",q:"",sort:"type",ftype:"日本酒",prefs:{},touched:false};
const prefOf=type=>st.prefs[type]||(st.prefs[type]=Object.fromEntries(axOf(type).map(a=>[a.k,3])));
function withIds(db){ db.products.forEach((p,i)=>{ if(!p.id) p.id=p.breweryId+"-"+i; }); return db; }
const sampleDB=()=>withIds(JSON.parse(JSON.stringify(SAMPLE)));
let DB=sampleDB();
let PUB={}, DRAFT={};            // 共有DBの公開分・下書き分（id → 文書）
let BASE=null;   // サイトに公開中の breweries.json
const visibleP=ps=>(ps||[]).filter(p=>p&&!p.hidden);
const OTHERML={};   // 残した商品ID → 非表示にした容量違いの容量（ml の配列）
function buildOtherMl(docs){
  for(const k in OTHERML) delete OTHERML[k];
  docs.forEach(d=>{ const ps=d.products||[]; const own={}; ps.forEach(p=>{ if(p&&!p.hidden) own[p.id]=p.ml; });
    ps.forEach(p=>{ if(p&&p.hidden&&p.dupOf&&(p.dupOf in own)&&p.ml&&p.ml!==own[p.dupOf]){ const a=OTHERML[p.dupOf]||(OTHERML[p.dupOf]=[]); if(!a.includes(p.ml)) a.push(p.ml); } }); });
  for(const k in OTHERML) OTHERML[k].sort((a,b)=>a-b);
}
function rebuildPublic(){
  const docs=Object.values(PUB).filter(d=>d&&d.brewery);
  buildOtherMl(docs);
  if(docs.length){ DB={breweries:docs.map(d=>d.brewery),products:docs.flatMap(d=>visibleP(d.products))}; }
  else DB=sampleDB();
}

/* ---------- ヘルパ ---------- */
const DUMMY=document.createElement("div");
const $=s=>document.querySelector(s)||DUMMY;   // ページにない要素への描画は何もしない
const PAGE=document.body.dataset.page||"home";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const typeOf=k=>TYPES.find(t=>t.k===k)||TYPES.find(t=>t.k==="リキュール・その他");
const ccVar=k=>"var("+typeOf(k).c+")";
const brewOf=id=>DB.breweries.find(b=>b.id===id)||Object.values(DRAFT).map(d=>d.brewery).find(b=>b&&b.id===id)||Object.values(PUB).map(d=>d.brewery).find(b=>b&&b.id===id);
const findProduct=id=>DB.products.find(x=>x.id===id)||Object.values(DRAFT).flatMap(d=>d.products||[]).find(x=>x.id===id)||Object.values(PUB).flatMap(d=>d.products||[]).find(x=>x.id===id);
function regionOf(pref){ const p=String(pref||"").replace(/[都府県]$/,""); const r=REGIONS.find(r=>r.prefs.includes(p)||p==="北海道"&&r.k==="北海道"); return r?r.k:""; }
const yen=n=>n?"¥"+Number(n).toLocaleString("ja-JP"):"—";
const hasT=p=>!!(p&&p.t&&axOf(p.type).every(a=>typeof p.t[a.k]==="number"));
const CORP=/(株式会社|有限会社|合資会社|合名会社|合同会社|[(（]株[)）]|[(（]有[)）])/g;
const bshort=b=>b?(b.short||String(b.name||"").normalize("NFKC").replace(CORP,"").replace(/\s+/g,"").trim()||b.name):"";
const abvStr=p=>p.abvText||(p.abv?p.abv+"%":"");
function score(p){
  if(!hasT(p)) return null;
  const pf=prefOf(p.type); let d=0; axOf(p.type).forEach(a=>{ const x=p.t[a.k]-pf[a.k]; d+=x*x; });
  return Math.max(0,Math.round(100-Math.sqrt(d)/8*100));
}
const CLS_EN={"純米大吟醸":"Junmai Daiginjo","純米吟醸":"Junmai Ginjo","特別純米":"Tokubetsu Junmai","純米":"Junmai","山廃純米":"Yamahai Junmai","大吟醸":"Daiginjo","吟醸":"Ginjo","特別本醸造":"Tokubetsu Honjozo","本醸造":"Honjozo","清酒":"Seishu","スパークリング":"Sparkling","にごり":"Nigori (cloudy)","古酒":"Koshu (aged)","芋焼酎":"Imo (sweet potato)","麦焼酎":"Mugi (barley)","米焼酎":"Kome (rice)","黒糖焼酎":"Kokuto (brown sugar)","米":"Kome (rice)","黒糖":"Kokuto (brown sugar)","玄米":"Brown rice","酒粕":"Kasutori (sake lees)","そば":"Soba (buckwheat)","栗":"Chestnut","ごま":"Sesame","じゃがいも":"Potato","にんじん":"Carrot","かぼちゃ":"Pumpkin","ピーマン":"Green pepper","わさび":"Wasabi","ジンジャー":"Ginger","黒豆":"Black soybean","ブレンド":"Blend","牛乳":"Milk","珈琲":"Coffee","緑茶":"Green tea","スピリッツ":"Spirits","ジン":"Gin","クラフトジン":"Craft gin","ラム":"Rum","ホワイトラム":"White rum","ダークラム":"Dark rum","ウォッカ":"Vodka","グラッパ":"Grappa","ブランデー":"Brandy","シングルモルト":"Single malt","リキュール":"Liqueur","梅酒":"Umeshu (plum)","スパークリング梅酒":"Sparkling umeshu","柚子酒":"Yuzushu","ゆず":"Yuzu","みかん":"Mikan (mandarin)","レモン":"Lemon","いちご":"Strawberry","かぼす":"Kabosu citrus","じゃばら":"Jabara citrus","すもも":"Sumomo plum","たんかん":"Tankan orange","へべす":"Hebesu citrus","文旦":"Buntan pomelo","河内晩柑":"Kawachi bankan citrus","もも":"Peach","りんご":"Apple","ぶどう":"Grape","ブルーベリー":"Blueberry","マンゴー":"Mango","山桃":"Yamamomo (bayberry)","はちみつ":"Honey","ほうじ茶":"Hojicha","紅茶":"Black tea","抹茶":"Matcha","生姜":"Ginger","カルダモン":"Cardamom","キャラメル":"Caramel","ヨーグルト":"Yogurt","乳酸菌":"Lactic drink","ソフトクリーム":"Soft-serve","タピオカ":"Tapioca","サングリア":"Sangria","チューハイ":"Chuhai","どぶろく":"Doburoku (unfiltered)","保命酒":"Homeishu (herbal)","味醂":"Mirin","樽熟成焼酎":"Cask-aged shochu","山河":"Sanga","ノンアルコール":"Non-alcoholic","赤":"Red","白":"White","ロゼ":"Rosé"};
const clsName=c=>T(c,CLS_EN[c]);
const PREF_EN={"北海道":"Hokkaido","青森":"Aomori","岩手":"Iwate","宮城":"Miyagi","秋田":"Akita","山形":"Yamagata","福島":"Fukushima","茨城":"Ibaraki","栃木":"Tochigi","群馬":"Gunma","埼玉":"Saitama","千葉":"Chiba","東京":"Tokyo","神奈川":"Kanagawa","新潟":"Niigata","富山":"Toyama","石川":"Ishikawa","福井":"Fukui","山梨":"Yamanashi","長野":"Nagano","岐阜":"Gifu","静岡":"Shizuoka","愛知":"Aichi","三重":"Mie","滋賀":"Shiga","京都":"Kyoto","大阪":"Osaka","兵庫":"Hyogo","奈良":"Nara","和歌山":"Wakayama","鳥取":"Tottori","島根":"Shimane","岡山":"Okayama","広島":"Hiroshima","山口":"Yamaguchi","徳島":"Tokushima","香川":"Kagawa","愛媛":"Ehime","高知":"Kochi","福岡":"Fukuoka","佐賀":"Saga","長崎":"Nagasaki","熊本":"Kumamoto","大分":"Oita","宮崎":"Miyazaki","鹿児島":"Kagoshima","沖縄":"Okinawa"};
const prefKey=p=>String(p||"").normalize("NFKC").trim().replace(/(?<!^)[都府県]$/,"");
const prefName=p=>p?T(p,PREF_EN[prefKey(p)]):"";
const regionName=pref=>{ const k=regionOf(pref), r=REGIONS.find(x=>x.k===k); return r?T(r.k,r.en):""; };
function pname(p){ return D(p,"name"); }
function bname(b){ return b?((lang==="zh"||lang==="zht")?bshort(b):T(bshort(b),b.nameEn)):""; }

/* ---------- 部品 ---------- */
function labelHTML(p,big){
  const inner = lang==="en" && p.nameEn ? `<span class="en">${esc(p.nameEn)}</span>` : `<span class="vt">${esc(p.name.replace(/\s+/g,"　"))}</span>`;
  const NOIMG=`<div class="noimg" role="img" aria-label="NO IMAGE"><svg viewBox="0 0 40 80" aria-hidden="true"><path d="M15 4h10v16c6 4 9 9 9 16v38a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V36c0-7 3-12 9-16z"/><path d="M6 44h28M6 62h28"/></svg><span>NO IMAGE</span></div>`;
  const face = p.photo ? `<img class="ph" src="img/products/${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">` : brewOf(p.breweryId)?.sample ? `<div class="paper">${inner}</div>` : NOIMG;
  return `<div class="label" style="--cc:${ccVar(p.type)}">${face}${!big&&st.touched&&hasT(p)?`<span class="match">${T("相性","Match")} ${score(p)}%</span>`:""}${brewOf(p.breweryId)?.sample&&!big?`<span class="sample">SAMPLE</span>`:""}</div>`;
}
// 味わいの目盛り：左端・右端に意味（辛口…甘口など）を書き、位置を点で示す（2026/11/19）
function tWord(a,v){
  const lc=x=>lang==="en"||lang==="es"?x.charAt(0).toLowerCase()+x.slice(1):x;
  if(v<=1.5) return T(...a.lo);
  if(v<=2.5) return TN("やや{n}","Slightly {n}",lc(T(...a.lo)));
  if(v<3.5) return T("中くらい","Medium");
  if(v<4.5) return TN("やや{n}","Slightly {n}",lc(T(...a.hi)));
  return T(...a.hi);
}
function tTrack(v){ const x=Math.max(0,Math.min(100,(v-1)/4*100)); return `<span class="trk" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b><i style="left:${x}%"></i></span>`; }
function tScale(p,big){
  return `<div class="tscale${big?" big":""}">`+axOf(p.type).map(a=>{ const v=p.t[a.k], nm=T(a.ja,a.en), w=tWord(a,v);
    return (big?`<span class="nm">${esc(nm)}<em>${esc(w)}</em></span>`:`<span class="nm">${esc(nm)}</span>`)+`<span class="lo">${esc(T(...a.lo))}</span>${tTrack(v)}<span class="hi" title="${esc(nm+"："+w)}">${esc(T(...a.hi))}</span>`; }).join("")+`</div>`;
}
function dots(v){ let h=""; for(let i=1;i<=5;i++) h+=`<i class="${i<=Math.round(v)?"on":""}"></i>`; return `<span class="dots">${h}</span>`; }
function cardHTML(p){
  const b=brewOf(p.breweryId), ty=typeOf(p.type);
  return `<button class="card" type="button" data-p="${esc(p.id)}" style="--cc:${ccVar(p.type)}">
    ${labelHTML(p)}
    <div class="body">
      <span class="typetag">${esc(T(ty.k,ty.en))}${p.cls?" · "+esc(clsName(p.cls)):""}</span>
      <h3>${esc(pname(p))}</h3>
      <span class="brew">${esc(bname(b))}${b&&b.pref?"｜"+esc(prefName(b.pref)):""}</span>
      ${hasT(p)?tScale(p,false):`<div class="mini pending">${T("味わいの情報は準備中です","Tasting notes coming soon")}</div>`}
      <div class="meta"><span>${esc(abvStr(p))}${p.ml?(abvStr(p)?" / ":"")+p.ml+"ml":""}${OTHERML[p.id]?`<span class="moreml">${esc(T("他の容量あり","More sizes"))}</span>`:""}</span><span>${esc(T(b?.pref||"",regionName(b?.pref)))}</span></div>
    </div></button>`;
}

/* ---------- 描画 ---------- */
function renderStats(){}
function renderCats(){
  const SHORT={"リキュール・その他":["リキュール","Liqueur"]};
  $("#cats").innerHTML=TYPES.map(t=>{
    const [ja,en]=SHORT[t.k]||[t.k,t.en];
    return `<a class="tile" href="products.html?type=${encodeURIComponent(t.k)}" data-type="${esc(t.k)}"><img src="img/t-${t.img.replace("cat-","")}.jpg" width="195" height="251" alt="" loading="lazy"><span class="tt"><b>${esc(en)}</b><small>${esc(lang==="ja"||lang==="en"?ja:T(ja,en))} <svg class="arw" viewBox="0 0 26 10" aria-hidden="true"><path d="M0 5h24M19 1l5 4-5 4"/></svg></small></span></a>`;
  }).join("");
}
function renderFinderControls(){
  const ft=st.ftype, pf=prefOf(ft);
  $("#ftypes").innerHTML=TYPES.map(t=>`<button class="chip" type="button" data-ft="${esc(t.k)}" aria-pressed="${st.ftype===t.k}">${esc(T(t.k,t.en))}</button>`).join("");
  $("#presets").innerHTML=(TPRESETS[ft]||[]).map((p,i)=>`<button class="chip" type="button" data-preset="${i}">${esc(T(p.ja,p.en))}</button>`).join("");
  $("#sliders").innerHTML=axOf(ft).map(a=>`<div class="slider"><label for="s-${a.k}">${T(a.ja,a.en)}</label>
     <input type="range" id="s-${a.k}" min="1" max="5" step="0.5" value="${pf[a.k]}" data-ax="${a.k}">
     <div class="ends"><span>${T(...a.lo)}</span><span>${T(...a.hi)}</span></div></div>`).join("");
  $("#legend").innerHTML=`<span><i style="background:${ccVar(ft)}"></i>${esc(T(typeOf(ft).k,typeOf(ft).en))}</span><span><i style="background:transparent;border:2px solid var(--gold-hi)"></i>${T("あなたの好み","You")}</span><span>${T("※味わいは目安です","Flavor values are estimates")}</span>`;
}
function finderPool(){ return DB.products.filter(p=>hasT(p)&&p.type===st.ftype); }
function renderMap(){
  const W=420,H=380,L=46,R=20,TOP=24,B=44, iw=W-L-R, ih=H-TOP-B;
  const X=v=>L+(v-1)/4*iw, Y=v=>TOP+ih-(v-1)/4*ih;
  const ft=st.ftype, ax=axOf(ft), [kx,ky]=TMAP[ft]||[ax[0].k,ax[1].k], axX=ax.find(a=>a.k===kx), axY=ax.find(a=>a.k===ky), pf=prefOf(ft);
  const pool=finderPool(), ranked=[...pool].sort((a,b)=>score(b)-score(a)), top=new Set(ranked.slice(0,3).map(p=>p.id));
  let g="";
  for(let i=1;i<=5;i++){ g+=`<line x1="${X(i)}" y1="${TOP}" x2="${X(i)}" y2="${TOP+ih}" stroke="var(--line)"/><line x1="${L}" y1="${Y(i)}" x2="${L+iw}" y2="${Y(i)}" stroke="var(--line)"/>`; }
  g+=`<line x1="${X(3)}" y1="${TOP}" x2="${X(3)}" y2="${TOP+ih}" stroke="var(--line-strong)"/><line x1="${L}" y1="${Y(3)}" x2="${L+iw}" y2="${Y(3)}" stroke="var(--line-strong)"/>`;
  const lab=(x,y,t,anchor)=>`<text x="${x}" y="${y}" fill="var(--mute)" font-size="12" text-anchor="${anchor||"middle"}" font-family="var(--f-body)">${esc(t)}</text>`;
  g+=lab(L,H-14,"← "+T(...axX.lo),"start")+lab(L+iw,H-14,T(...axX.hi)+" →","end")+lab(X(3),H-14,T(axX.ja,axX.en));
  g+=`<text x="14" y="${TOP+6}" fill="var(--mute)" font-size="12" font-family="var(--f-body)" writing-mode="tb">${esc(T(...axY.hi))}</text>`;
  g+=`<text x="14" y="${TOP+ih}" fill="var(--mute)" font-size="12" font-family="var(--f-body)" writing-mode="tb" text-anchor="end">${esc(T(...axY.lo))}</text>`;
  const cl=(x,y,t,an)=>`<text x="${x}" y="${y}" fill="var(--mute)" font-size="11" text-anchor="${an}" font-family="var(--f-body)" stroke="var(--bg2,#fff)" stroke-width="3" paint-order="stroke">${esc(t)}</text>`, sep=lang==="ja"||lang==="zh"||lang==="zht"?"・":" / ";
  g+=cl(L+6,TOP+15,T(...axX.lo)+sep+T(...axY.hi),"start")+cl(L+iw-6,TOP+15,T(...axX.hi)+sep+T(...axY.hi),"end")+cl(L+6,TOP+ih-7,T(...axX.lo)+sep+T(...axY.lo),"start")+cl(L+iw-6,TOP+ih-7,T(...axX.hi)+sep+T(...axY.lo),"end");
  // 同じ位置のお酒は、その位置を中心にひまわり状に広げる（枠の外には出さない）
  const cnt={}, seen={}; pool.forEach(p=>{ const k=p.t[kx]+"_"+p.t[ky]; cnt[k]=(cnt[k]||0)+1; });
  const pts=pool.map(p=>{
    const key=p.t[kx]+"_"+p.t[ky]; const n=seen[key]=(seen[key]||0)+1, N=cnt[key];
    const Rmax=N>1?Math.min(iw/9,5*Math.sqrt(N)):0, ang=n*2.39996, rad=N>1?Rmax*Math.sqrt((n-.5)/N):0;
    const cx=Math.max(L+4,Math.min(L+iw-4,X(p.t[kx])+Math.cos(ang)*rad)), cy=Math.max(TOP+4,Math.min(TOP+ih-4,Y(p.t[ky])+Math.sin(ang)*rad));
    const isTop=top.has(p.id);
    return `<g class="pt" data-p="${esc(p.id)}" style="cursor:pointer" opacity="${st.touched&&!isTop?.55:1}"><title>${esc(pname(p))}（${score(p)}%）</title>
      ${isTop&&st.touched?`<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="var(--gold-hi)" stroke-width="1.5"/>`:""}
      <circle cx="${cx}" cy="${cy}" r="4.5" fill="${ccVar(p.type)}" stroke="var(--bg)" stroke-width="1"/></g>`;
  }).join("");
  const ux=X(pf[kx]), uy=Y(pf[ky]);
  if(!pool.length) g+=`<text x="${X(3)}" y="${TOP+30}" fill="var(--mute)" font-size="13" text-anchor="middle" font-family="var(--f-body)">${esc(T("味わいの情報が届いたお酒から、ここに表示されます","Bottles appear here once tasting notes arrive"))}</text>`;
  const you=`<g pointer-events="none"><circle cx="${ux}" cy="${uy}" r="22" fill="rgba(232,204,142,.08)" stroke="var(--gold-hi)" stroke-dasharray="3 3"/><circle cx="${ux}" cy="${uy}" r="3" fill="var(--gold-hi)"/></g>`;
  $("#map").innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T("味マップ","Flavor map")+"："+T(axX.ja,axX.en)+" × "+T(axY.ja,axY.en))}">${g}${pts}${you}</svg>`;
  $("#matches").innerHTML = ranked.length ? ranked.slice(0,8).map(p=>cardHTML(p)).join("") : `<div class="taste-wait" style="grid-column:1/-1">${T("この種類には、味わいの情報があるお酒がまだありません。","No bottles of this type have tasting notes yet.")}</div>`;
}
let RINFO=null, RINFO_LOADING=false;
function renderRegions(){
  const el=document.getElementById("regionTiles"); if(!el) return;
  const onPage=PAGE==="regions"&&document.getElementById("regionInfo");
  el.innerHTML=REGIONS.map((r,i)=>{
    const n=DB.products.filter(p=>regionOf(brewOf(p.breweryId)?.pref)===r.k).length;
    const inner=`<img src="img/${r.img}.jpg" width="162" height="55" alt="" loading="lazy"><b>${esc(T(r.k,r.en))}</b><i>${n}</i>`;
    return onPage?`<a class="region2" href="#r${i}">${inner}</a>`:`<button class="region2" type="button" data-region="${esc(r.k)}">${inner}</button>`;
  }).join("");
  if(!onPage) return;
  if(!RINFO){ if(!RINFO_LOADING){ RINFO_LOADING=true; fetch("data/regions.json",{cache:"no-cache"}).then(r=>r.json()).then(j=>{ RINFO=j; renderRegions(); }).catch(()=>{}); } return; }
  const L=x=>x&&(x[lang]||x.en||x.ja)||{};
  const bn=b=>(lang==="ja"||lang==="zh"||lang==="zht")?bshort(b):(b.nameEn||bshort(b));
  const H=(ja,en)=>`<h4>${esc(T(ja,en))}</h4>`;
  $("#regionInfo").innerHTML=REGIONS.map((r,i)=>{
    const x=L(RINFO[r.k]); if(!x.feature) return "";
    const bs=DB.breweries.filter(b=>regionOf(b.pref)===r.k&&DB.products.some(p=>p.breweryId===b.id)).sort((a,b)=>String(a.pref).localeCompare(String(b.pref),"ja")||bn(a).localeCompare(bn(b),LANG_HTML[lang]));
    const n=DB.products.filter(p=>regionOf(brewOf(p.breweryId)?.pref)===r.k).length;
    return `<article class="rinfo" id="r${i}">
      <div class="rhead" style="background-image:url(img/${r.img}.jpg)"><div><span class="latin">${esc(r.en)}</span><h3>${esc(T(r.k,r.en))}</h3><p>${esc(x.catch||"")}</p></div></div>
      <div class="rbody">
        <div>${H("特徴","Features")}<p>${esc(x.feature)}</p>${H("歴史","History")}<p>${esc(x.history)}</p></div>
        <div>${H("知られた酒蔵・酒どころ","Notable breweries & places")}<ul>${(x.notable||[]).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
          ${bs.length?H("このサイトで紹介している造り手","Makers on this site")+`<div class="rmakers">${bs.map(b=>`<button class="chip sm" type="button" data-b="${esc(b.id)}">${esc(bn(b))}<small>${esc(prefName(b.pref))}</small></button>`).join("")}</div>`:""}
          <a class="btn" href="products.html?region=${encodeURIComponent(r.k)}">${esc(TN("この地方のお酒を見る（{n}）","See drinks from this region ({n})",n))}</a></div>
      </div></article>`;
  }).join("");
  if(location.hash&&/^#r\d$/.test(location.hash)){ const t=document.querySelector(location.hash); t&&t.scrollIntoView(); }
}
function renderFoods(){
  const F=[["刺身","sashimi"],["焼き鳥","yakitori"],["チーズ","cheese"],["豚","pork"],["天ぷら","tempura"],["燻製","smoked"],["デザート・アイス","dessert"]];
  const terms=["刺身","焼き鳥","チーズ","豚","天ぷら","燻製","アイス"];
  $("#foods").innerHTML=`<span>${T("料理から探す","By food")}</span>`+F.map((f,i)=>`<button class="chip sm" type="button" data-food="${esc(terms[i])}" aria-pressed="${st.q===terms[i]}">${esc(T(f[0],f[1]))}</button>`).join("");
}
/* ---------- 第2カテゴリ（種類ごとの小分類。2026/11/19） ---------- */
// m：分類（cls）がこれに当たれば該当。n：分類が空のとき商品名にこの語があれば該当。最後の1つは「その他」（どれにも当たらないもの）
const SUBCATS={
 "日本酒":[{k:"純米大吟醸",en:"Junmai Daiginjo",m:["純米大吟醸"]},{k:"純米吟醸",en:"Junmai Ginjo",m:["純米吟醸"]},{k:"特別純米",en:"Tokubetsu Junmai",m:["特別純米"]},{k:"純米",en:"Junmai",m:["純米","山廃純米"]},{k:"大吟醸",en:"Daiginjo",m:["大吟醸"]},{k:"吟醸",en:"Ginjo",m:["吟醸"]},{k:"本醸造",en:"Honjozo",m:["本醸造","特別本醸造"]},{k:"スパークリング",en:"Sparkling",m:["スパークリング"]},{k:"にごり",en:"Nigori (cloudy)",m:["にごり"],n:["にごり"]},{k:"古酒",en:"Koshu (aged)",m:["古酒"]},{k:"普通酒・その他",en:"Futsushu & others"}],
 "焼酎":[{k:"芋焼酎",en:"Imo (sweet potato)",m:["芋焼酎","芋"]},{k:"麦焼酎",en:"Mugi (barley)",m:["麦焼酎","麦"]},{k:"米焼酎",en:"Kome (rice)",m:["米焼酎","米","玄米"]},{k:"黒糖焼酎",en:"Kokuto (brown sugar)",m:["黒糖焼酎","黒糖"]},{k:"粕取焼酎",en:"Kasutori (sake lees)",m:["酒粕"]},{k:"その他の原料",en:"Other ingredients"}],
 "泡盛":[{k:"古酒",en:"Kusu (aged)",n:["古酒"]},{k:"一般酒",en:"Ippanshu (young)"}],
 "スピリッツ":[{k:"ジン",en:"Gin",m:["ジン","クラフトジン"]},{k:"ラム",en:"Rum",m:["ラム","ホワイトラム","ダークラム"]},{k:"ウォッカ",en:"Vodka",m:["ウォッカ"]},{k:"ブランデー・グラッパ",en:"Brandy & Grappa"}],
 "ワイン":[{k:"赤",en:"Red",m:["赤"]},{k:"白",en:"White",m:["白"]},{k:"その他",en:"Others"}],
 "リキュール・その他":[{k:"梅酒",en:"Umeshu (plum)",m:["梅酒","スパークリング梅酒"]},{k:"柑橘",en:"Citrus fruits",m:["ゆず","柚子酒","みかん","レモン","じゃばら","かぼす","へべす","たんかん","文旦","河内晩柑"]},{k:"果実",en:"Fruit",m:["ぶどう","もも","いちご","りんご","ブルーベリー","マンゴー","山桃","すもも"]},{k:"茶・コーヒー",en:"Tea & coffee",m:["紅茶","ほうじ茶","珈琲","抹茶","緑茶"]},{k:"ヨーグルト・ミルク",en:"Yogurt & milk",m:["ヨーグルト","ソフトクリーム","乳酸菌","牛乳"]},{k:"チューハイ・スパークリング",en:"Chu-hi & sparkling",m:["チューハイ","スパークリング"]},{k:"どぶろく",en:"Doburoku (unfiltered)",m:["どぶろく"]},{k:"その他",en:"Others"}]
};
function subOf(p){
  const g=SUBCATS[p.type]; if(!g) return "";
  const c=p.cls||"";
  for(const x of g){ if(x.m&&c&&x.m.includes(c)) return x.k; if(x.n&&(!c||!x.m)&&x.n.some(w=>(p.name||"").includes(w))) return x.k; }
  return g[g.length-1].k;
}
/* ---------- 検索候補（2026/12/02） ---------- */
// 読みの比較用：全角半角・大小文字をそろえ、カタカナ→ひらがな、濁点・半濁点と空白を取る（「へ」で「べに…」にも当たる）
const yomiN=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).normalize("NFD").replace(/[\u3099\u309a\u309b\u309c]/g,"").replace(/[\s・･\-ー_]/g,"").normalize("NFC");
const HIRA_ONLY=/^[\u3041-\u309f]+$/;
function yHit(q,arr){ // 先頭一致は常に。途中一致は、ひらがな2文字以上か、漢字・英字を含むとき
  let best=0; for(const x of arr){ const n=yomiN(x); if(!n) continue; if(n.startsWith(q)) return 2; if((q.length>=2||!HIRA_ONLY.test(q))&&n.includes(q)) best=1; } return best;
}
let SG={items:[],i:-1};
const sgBrew=b=>!b?"":(lang==="ja"||lang==="zh"||lang==="zht"?bshort(b):(b.nameEn||bshort(b)));
function buildSugg(raw){
  const q=yomiN(raw); if(!q) return [];
  const brs=DB.breweries.map(b=>({b,h:yHit(q,[bshort(b),b.name,b.nameEn,b.kana])})).filter(x=>x.h).sort((a,c)=>c.h-a.h).slice(0,5);
  const seen=new Set(), bds=[];
  DB.breweries.forEach(b=>(b.brands||[]).forEach(x=>{ const h=yHit(q,[x.n,x.k,x.r]); const key=x.n+"|"+b.id; if(h&&!seen.has(key)&&DB.products.some(p=>p.breweryId===b.id&&(p.name||"").includes(x.n))){ seen.add(key); bds.push({x,b,h}); } }));
  bds.sort((a,c)=>c.h-a.h);
  let pds=(q.length>=2||!HIRA_ONLY.test(q))?DB.products.map(p=>({p,h:yHit(q,[p.name,p.nameEn])})).filter(x=>x.h).sort((a,c)=>c.h-a.h).slice(0,6):[];
  // 読みで銘柄に当たったときは、その銘柄のお酒も候補に出す
  if(pds.length<6&&q.length>=2){ const have=new Set(pds.map(x=>x.p.id)); for(const {x,b} of bds){ for(const p of DB.products){ if(pds.length>=6) break; if(p.breweryId===b.id&&(p.name||"").includes(x.n)&&!have.has(p.id)){ have.add(p.id); pds.push({p,h:1}); } } } }
  const out=[];
  if(brs.length) out.push({head:T("酒蔵・蒸溜所","Breweries")},...brs.map(({b})=>({t:"b",id:b.id,label:bname(b),sub:prefName(b.pref)})));
  if(bds.length) out.push({head:T("銘柄","Brands")},...bds.slice(0,6).map(({x,b})=>({t:"k",id:x.n,label:lang==="ja"||lang==="zh"||lang==="zht"||/^[\x20-\x7e]+$/.test(x.n)?x.n:(x.r.charAt(0).toUpperCase()+x.r.slice(1)+"（"+x.n+"）"),sub:sgBrew(b)})));
  if(pds.length) out.push({head:T("お酒","Drinks")},...pds.map(({p})=>({t:"p",id:p.id,label:pname(p),sub:sgBrew(brewOf(p.breweryId))})));
  return out;
}
function renderSugg(){
  const box=document.getElementById("sugg"), qi=document.getElementById("q"); if(!box||!qi) return;
  const items=buildSugg(qi.value); SG={items:items.filter(x=>!x.head),i:-1};
  if(!items.length||document.activeElement!==qi){ box.hidden=true; box.innerHTML=""; qi.setAttribute("aria-expanded","false"); return; }
  let n=0; box.innerHTML=items.map(x=>x.head?`<div class="sg-h">${esc(x.head)}</div>`:`<button type="button" class="sg-i" role="option" data-sg="${n++}" data-sgt="${x.t}"><span>${esc(x.label)}</span><small>${esc(x.sub||"")}</small></button>`).join("");
  box.hidden=false; qi.setAttribute("aria-expanded","true");
}
function hideSugg(){ const box=document.getElementById("sugg"); if(box){ box.hidden=true; box.innerHTML=""; } SG={items:[],i:-1}; const qi=document.getElementById("q"); if(qi) qi.setAttribute("aria-expanded","false"); }
function pickSugg(k){
  const x=SG.items[k]; if(!x) return; hideSugg();
  if(x.t==="b") openBrewery(x.id);
  else if(x.t==="p") openProduct(x.id);
  else { st.q=x.id; $("#q").value=x.id; renderProducts(); }
}
function moveSugg(d){
  const btns=[...document.querySelectorAll("#sugg .sg-i")]; if(!btns.length) return false;
  SG.i=(SG.i+d+btns.length)%btns.length; btns.forEach((b,j)=>b.classList.toggle("on",j===SG.i)); btns[SG.i].scrollIntoView({block:"nearest"}); return true;
}
function filtered(ignoreSub){
  const q=st.q.trim().toLowerCase();
  let list=DB.products.filter(p=>{
    const b=brewOf(p.breweryId);
    if(st.type&&p.type!==st.type) return false;
    if(st.sub&&!ignoreSub&&subOf(p)!==st.sub) return false;
    if(st.region&&regionOf(b?.pref)!==st.region) return false;
    if(q){ const hay=[p.name,p.nameEn,p.nameZh,p.cls,p.material,p.food,p.desc,(p.tags||[]).join(" "),b?.name,bshort(b),b?.nameEn,b?.pref,PREF_EN[prefKey(b?.pref)]].join(" ").normalize("NFKC").toLowerCase(); if(!hay.includes(q.normalize("NFKC"))){
      // ひらがな・カタカナ・ローマ字の読みでも探す（酒蔵の読み、商品名に入っている銘柄の読み）
      const qn=yomiN(q), rd=[b?.kana,...(b?.brands||[]).filter(x=>(p.name||"").includes(x.n)).flatMap(x=>[x.k,x.r])].map(yomiN).filter(Boolean);
      if(!qn||!rd.some(t=>qn.length>=2?t.includes(qn):t.startsWith(qn))) return false; } }
    return true;
  });
  const s=st.sort;
  if(s==="match") list.sort((a,b)=>(score(b)??-1)-(score(a)??-1));
  else if(s==="name") list.sort((a,b)=>pname(a).localeCompare(pname(b),LANG_HTML[lang]));
  else if(s==="type"){ const ti=k=>TYPES.findIndex(t=>t.k===k); list.sort((a,b)=>ti(a.type)-ti(b.type)||bshort(brewOf(a.breweryId)).localeCompare(bshort(brewOf(b.breweryId)),"ja")||pname(a).localeCompare(pname(b),LANG_HTML[lang])); }
  else if(s==="abv") list.sort((a,b)=>(a.abv||0)-(b.abv||0));
  return list;
}
function renderToolbar(){
  $("#fType").innerHTML=`<option value="">${T("すべての種類","All types")}</option>`+TYPES.map(t=>`<option value="${esc(t.k)}"${st.type===t.k?" selected":""}>${esc(T(t.k,t.en))}</option>`).join("");
  $("#fRegion").innerHTML=`<option value="">${T("すべての地方","All regions")}</option>`+REGIONS.map(r=>`<option value="${esc(r.k)}"${st.region===r.k?" selected":""}>${esc(T(r.k,r.en))}</option>`).join("");
  const sorts=[["type","種類順","By type"],...(DB.products.some(hasT)?[["match","味わい診断の相性順","Best match"]]:[]),["name","名前順","Name"],["abv","度数の低い順","ABV: low to high"]];
  $("#sort").innerHTML=sorts.map(s=>`<option value="${s[0]}"${st.sort===s[0]?" selected":""}>${T(s[1],s[2])}</option>`).join("");
}
let lastKey="";
function renderSubs(){
  const el=document.getElementById("subs"); if(!el) return;
  const g=st.type&&SUBCATS[st.type];
  if(!g){ el.hidden=true; el.innerHTML=""; st.sub=""; return; }
  const cnt={}; filtered(true).forEach(p=>{ const k=subOf(p); cnt[k]=(cnt[k]||0)+1; });
  const use=g.filter(x=>cnt[x.k]);
  if(use.length<2&&!st.sub){ el.hidden=true; el.innerHTML=""; return; }
  const all=Object.values(cnt).reduce((a,b)=>a+b,0);
  el.hidden=false;
  el.innerHTML=`<button class="chip sm" type="button" data-sub="" aria-pressed="${!st.sub}">${esc(T("すべて","All"))}<small>${all}</small></button>`+
    g.filter(x=>cnt[x.k]||st.sub===x.k).map(x=>`<button class="chip sm" type="button" data-sub="${esc(x.k)}" aria-pressed="${st.sub===x.k}">${esc(T(x.k,x.en))}<small>${cnt[x.k]||0}</small></button>`).join("");
}
function renderProducts(){
  if(st.sub&&!(SUBCATS[st.type]||[]).some(x=>x.k===st.sub)) st.sub="";
  renderSubs();
  const list=filtered();
  const k=[st.type,st.sub,st.region,st.q,st.sort].join("|"); if(k!==lastKey){ st.limit=60; lastKey=k; }
  const parts=[]; if(st.type) parts.push(T(st.type,typeOf(st.type).en)); if(st.sub){ const x=SUBCATS[st.type].find(y=>y.k===st.sub); parts.push(T(x.k,x.en)); } if(st.region) parts.push(T(st.region,REGIONS.find(r=>r.k===st.region).en));
  $("#count").textContent=(parts.length?parts.join("・")+"　":"")+list.length+T(" 銘柄"," labels");
  const shown=list.slice(0,st.limit||60);
  const mb=document.getElementById("moreBtn");
  if(mb){ mb.hidden=list.length<=shown.length; mb.textContent=TN("もっと見る（残り {n} 銘柄）","Show more ({n} left)",list.length-shown.length); }
  $("#plist").innerHTML=list.length?shown.map(cardHTML).join(""):`<div class="empty" style="grid-column:1/-1">${T("条件に合うお酒が見つかりません。条件をゆるめてみてください。","No matches. Try loosening the filters.")}</div>`;
  $("#sampleNote").hidden=!DB.breweries.some(b=>b.sample);
  renderFoods();
}
function renderBreweries(){
  const kn=b=>b.kana||bshort(b);
  const bs=[...DB.breweries].sort((a,b)=>kn(a).localeCompare(kn(b),"ja"));
  const cnt={},kinds={}; DB.products.forEach(p=>{ cnt[p.breweryId]=(cnt[p.breweryId]||0)+1; (kinds[p.breweryId]=kinds[p.breweryId]||new Set()).add(p.type); });
  $("#blist").innerHTML=bs.map(b=>{
    const n=cnt[b.id]||0, ks=[...(kinds[b.id]||[])];
    const where=[prefName(b.pref),lang==="ja"?b.city:""].filter(Boolean).join(" ")+(b.founded?"｜"+T("創業 ","Est. ")+b.founded:"");
    return `<button class="bcard" type="button" data-b="${esc(b.id)}"><span class="seal" aria-hidden="true">${esc(bshort(b).charAt(0)||"蔵")}</span>
      <span class="where">${esc(where)||"&nbsp;"}</span>
      <h3>${esc(bshort(b))}${bshort(b)!==b.name?`<small>${esc(b.name)}</small>`:""}</h3>${b.nameEn?`<span class="latin" style="color:var(--gold);font-size:15px;margin-top:-6px">${esc(b.nameEn)}</span>`:""}
      <span class="catch">${esc(BC(b))}</span>
      <span class="foot">${ks.map(k=>`<span class="pill" style="border-color:${ccVar(k)}">${esc(T(k,typeOf(k).en))}</span>`).join("")}<span class="pill">${n}${T(" 銘柄"," labels")}</span>${b.sample?`<span class="pill" style="color:var(--mute)">SAMPLE</span>`:""}</span></button>`;
  }).join("") || `<div class="empty">${T("酒蔵データがありません","No breweries yet")}</div>`;
}
function renderLearn(){
  const L=[
   ["日本酒","Sake","米と麹と水を発酵させて造る醸造酒。精米歩合や製法で「吟醸」「純米」などに分かれ、冷やから熱燗まで温度で表情が変わります。","Brewed from rice, koji and water. Grades such as ginjo and junmai reflect polishing and method; serving temperature changes its character."],
   ["焼酎","Shochu","芋・麦・米・黒糖などを原料にした蒸留酒。一度だけ蒸留する本格焼酎は、原料の香りがはっきり残るのが魅力です。","A distilled spirit from sweet potato, barley, rice or brown sugar. Single-distilled honkaku shochu keeps the raw material's aroma."],
   ["泡盛","Awamori","沖縄で造られる、タイ米と黒麹を使った蒸留酒。全量を麹にして仕込み、甕などで長く寝かせた「古酒（クース）」はまろやかで深い香りになります。","Okinawa's distilled spirit, made entirely from rice koji (usually Thai rice and black koji). Long-aged kusu develops a mellow, deep aroma."],
   ["ウイスキー","Whisky","大麦麦芽などを蒸留し、樽で熟成させた酒。日本の四季の寒暖差が、樽との対話を深めます。","Distilled from malted barley and aged in casks; Japan's seasonal swings deepen cask maturation."],
   ["スピリッツ","Spirits","ジン・ラム・ウォッカ・ブランデーなどの蒸留酒。柚子・山椒・緑茶といった日本の植物で香りづけしたジンや、沖縄・奄美などの島で造られるラムなど、小さな蒸溜所の個性が光る分野です。","Distilled spirits such as gin, rum, vodka and brandy: gins flavored with Japanese botanicals like yuzu, sansho and green tea, and rums from Okinawa, Amami and other islands."],
   ["ビール","Beer","麦芽とホップを発酵させた醸造酒。地域の果実や米を使ったクラフトビールなど、小さな醸造所ならではの一杯があります。","Brewed from malt and hops; small Japanese breweries add local fruit, rice and more."],
   ["ワイン","Wine","ぶどうや果実を発酵させた醸造酒。日本固有の品種や、梅などの果実を合わせたものも造られています。","Fermented from grapes and other fruit, including native Japanese varieties."],
   ["リキュール・その他","Liqueur & Others","梅酒や柚子酒など、果実や植物を漬け込んだ酒。食前酒やデザートの一杯にも向きます。","Fruit and botanical liqueurs such as umeshu and yuzushu, ideal before or after a meal."]
  ];
  const LIMG={"日本酒":"c-sake.jpg","焼酎":"c-shochu.jpg","ウイスキー":"c-whisky.jpg","泡盛":"c-awamori.jpg","スピリッツ":"c-spirits.jpg","ビール":"i-beer.png","ワイン":"i-wine.png","リキュール・その他":"c-liq.jpg"};
  $("#learnCards").innerHTML=L.map(l=>{ const im=learnImg(l[0],LIMG[l[0]]); return `<button type="button" class="lcard" data-learn="${esc(l[0])}" style="--cc:${ccVar(l[0])}"><img class="lphoto${im.startsWith("i-")?" icon":""}" src="img/${im}" alt="" width="254" height="150" loading="lazy"><div class="lbody"><div class="bar"></div><h3>${esc(T(l[0],l[1]))}${lang==="ja"?`<span>${l[1]}</span>`:""}</h3><p>${esc(T(l[2],l[3]))}</p><span class="lmore">${esc(T("製法・歴史を詳しく","Read the full story"))} →</span></div></button>`; }).join("");
  $("#scales").innerHTML=TYPES.map(t=>`<div class="scale" style="--cc:${ccVar(t.k)}"><b>${esc(T(t.k,t.en))}</b><p>${esc(T(...(TNOTE[t.k]||["",""])))}</p><ul>${axOf(t.k).map(a=>`<li><span>${T(a.ja,a.en)}</span><small>1 ${T(...a.lo)} ⇔ 5 ${T(...a.hi)}</small></li>`).join("")}</ul></div>`).join("");
}
// 解説の写真：img/l-<slug>.jpg が届いた種類だけ LREADY に入れる
const LSLUG={"日本酒":"sake","焼酎":"shochu","泡盛":"awamori","ウイスキー":"whisky","スピリッツ":"spirits","ビール":"beer","ワイン":"wine","リキュール・その他":"liq"};
const LREADY=new Set(["sake","shochu","awamori","whisky","spirits","beer","wine","liq"]);
const learnImg=(k,fallback)=>LREADY.has(LSLUG[k])?`l-${LSLUG[k]}.jpg`:fallback;
let LEARN=null;
async function openLearn(k){
  if(!LEARN){ try{ LEARN=await (await fetch("data/learn.json",{cache:"no-cache"})).json(); }catch(_){ return; } }
  const d=LEARN[k]; if(!d) return; const x=d[lang]||d.en||d.ja, ty=typeOf(k);
  const LIMG2={"日本酒":"c-sake.jpg","焼酎":"c-shochu.jpg","ウイスキー":"c-whisky.jpg","泡盛":"c-awamori.jpg","スピリッツ":"c-spirits.jpg","ビール":"","ワイン":"","リキュール・その他":"c-liq.jpg"};
  const img=learnImg(k,LIMG2[k]);
  const H=(ja,en)=>`<h3 class="lh">${esc(T(ja,en))}</h3>`;
  const keys=Object.keys(LEARN), i=keys.indexOf(k), prev=keys[(i+keys.length-1)%keys.length], next=keys[(i+1)%keys.length];
  const tn=t=>{ const y=typeOf(t); return esc(T(t,y?y.en:t)); };
  const n=DB.products.filter(p=>p.type===k).length;
  openDlg(`<article class="learnx" style="--cc:${ccVar(k)}">
    <div class="lhero" style="${img?`background-image:url(img/${img})`:`background:linear-gradient(120deg,${ccVar(k)},#1c1712)`}"><div><span class="latin">${esc(ty?ty.en:k)}</span><h2>${esc(T(k,ty?ty.en:k))}</h2></div></div>
    <p class="llead">${esc(x.lead)}</p>
    ${H("製法","How it's made")}<ol class="lsteps">${x.steps.map(s=>`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("")}</ol>
    ${H("種類","Styles")}<dl class="lkinds">${x.kinds.map(s=>`<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl>
    ${H("歴史","History")}<ol class="ltime">${x.history.map(s=>`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("")}</ol>
    ${H("代表的な銘柄・産地","Notable names & places")}<ul class="lfam">${x.famous.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
    ${H("楽しみ方","How to enjoy")}<p class="lenjoy">${esc(x.enjoy)}</p>
    <div class="lfoot">${n?`<a class="btn" href="products.html?type=${encodeURIComponent(k)}">${esc(TN("このサイトの{n}本を見る","See {n} bottles on this site",n))}</a>`:""}
      <span class="lnav"><button type="button" class="chip sm" data-learn="${esc(prev)}">← ${tn(prev)}</button><button type="button" class="chip sm" data-learn="${esc(next)}">${tn(next)} →</button></span></div>
  </article>`,{t:"l",id:k});
  $("#dlgBody").scrollTop=0; dlg.scrollTop=0;
}
document.addEventListener("click",e=>{ const l=e.target.closest("[data-learn]"); if(l){ e.preventDefault(); openLearn(l.dataset.learn); } });
function renderImportRules(){
  const R=lang==="en"?[
   "One file per brewery. Sheets named 酒蔵情報 (brewery) and 商品情報 (products) are read.",
   "Re-importing the same brewery replaces its profile and all its products.",
   "Rows missing required items, or with flavor values outside 1–5, are skipped and listed below.",
   "Rows starting with 例 and grey help rows are ignored. Contact name and email are never shown.",
   "Imported data becomes a draft. It appears on the site only after you publish it.",
   "The trading-system product list (one product per row) can also be imported. Brewery-entered tasting notes are kept; prices are not imported."
  ]:[
   "1酒蔵につき1ファイル。「酒蔵情報」「商品情報」シートを読み込みます。",
   "同じ酒蔵のファイルをもう一度取り込むと、その酒蔵の内容が新しいものに置き換わります。",
   "必須項目が空欄の行、味わいが1〜5以外の行は取り込まず、下に行番号つきで表示します。",
   "「例」で始まる行と灰色の説明行は無視します。担当者名・連絡先は表示しません。",
   "取り込んだ内容は、「公開用データを保存」で書き出したファイルをGitHubに上げるまでサイトには出ません。作業中の内容はこのブラウザに残るので、途中で閉じても続きから作業できます。",
   "取引システムの仕入元一覧を取り込むと、酒蔵の都道府県・市区町村・創業年・Webサイトを反映します（担当者の連絡先は取り込みません）。",
   "取引システムの商品一覧（1行1商品のExcel）もそのまま取り込めます。酒蔵さんが入力した味わい・紹介文は残したまま、商品名・度数・容量などを更新します。価格は取り込みません。"
  ];
  $("#impRules").innerHTML=R.map(r=>`<li>${esc(r)}</li>`).join("");
}
function renderAll(){
  applyI18n();
  renderStats(); renderCats(); renderFinderControls(); renderMap(); renderRegions(); renderToolbar(); renderProducts(); renderBreweries(); renderLearn();
  renderAdmin();
}

/* ---------- 詳細ダイアログ ---------- */
const dlg=$("#dlg");
// 詳細画面の行き来：酒蔵 → 商品 と進んだときは、× で酒蔵の一覧に戻る
let dlgView=null, dlgBack=null;
function openDlg(html,view){
  dlgView=view||null;
  $("#dlgBody").innerHTML=`<button class="close" type="button" aria-label="${T("閉じる","Close")}" data-close>×</button>`+html;
  if(typeof dlg.showModal==="function"){ if(!dlg.open) dlg.showModal(); } else dlg.setAttribute("open","");
  // iPhone の Safari は、ダイアログの中の loading="lazy" の画像を読み込まないことがあるので、ダイアログ内はすぐ読み込む（2026/11/18）
  $("#dlgBody").querySelectorAll('img[loading="lazy"]').forEach(i=>{ i.loading="eager"; });
  $("#dlgBody").scrollTop=0;
}
function radar(p){
  const c=100,R=70, AX=axOf(p.type), n=AX.length;
  const pt=(i,v)=>{ const a=-Math.PI/2+i*2*Math.PI/n; return [c+Math.cos(a)*R*v/5, c+Math.sin(a)*R*v/5]; };
  let g="";
  for(let s=1;s<=5;s++){ g+=`<polygon points="${AX.map((_,i)=>pt(i,s).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`; }
  AX.forEach((a,i)=>{ const [x,y]=pt(i,5); g+=`<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const [lx,ly]=pt(i,6.6); g+=`<text x="${lx}" y="${ly+4}" text-anchor="middle" fill="var(--ink)" font-size="12" font-family="var(--f-body)">${esc(T(a.ja,a.en))} ${p.t[a.k]}</text>`; });
  g+=`<polygon points="${AX.map((a,i)=>pt(i,p.t[a.k]).join(",")).join(" ")}" fill="color-mix(in srgb, var(--gold) 30%, transparent)" stroke="var(--gold-hi)" stroke-width="2"/>`;
  return `<svg viewBox="-45 0 290 200">${g}</svg>`;
}
function openProduct(id){
  const p=findProduct(id); if(!p) return; const b=brewOf(p.breweryId), ty=typeOf(p.type);
  if(dlg.open&&dlgView&&dlgView.t==="b") dlgBack={...dlgView,scroll:[$("#dlgBody").scrollTop,dlg.scrollTop]};
  else if(!(dlg.open&&dlgView&&dlgView.t==="p")) dlgBack=null;
  const bk=dlgBack&&brewOf(dlgBack.id);
  openDlg(`${bk?`<button class="dback" type="button" data-back>‹ ${esc(TN("{n} のお酒一覧に戻る","Back to {n}",bshort(bk)))}</button>`:""}<div class="pd">
    ${labelHTML(p,true)}
    <div>
      <span class="typetag" style="--cc:${ccVar(p.type)}">${esc(T(ty.k,ty.en))}${p.cls?" · "+esc(clsName(p.cls)):""}</span>
      <h2>${esc(p.name)}</h2>${(()=>{ const s=lang==="ja"?p.nameEn:D(p,"name"); return s&&s!==p.name?`<div class="en-name">${esc(s)}</div>`:""; })()}
      <div class="specs">
        <div><small>${T("アルコール度数","ABV")}</small>${esc(abvStr(p))||"—"}</div>
        <div><small>${T("容量","Volume")}</small>${p.ml?p.ml+"ml":"—"}${OTHERML[p.id]?`<span class="moreml">${esc(TN("ほかに {n}","Also in {n}",OTHERML[p.id].map(v=>v+"ml").join(" / ")))}</span>`:""}</div>
        ${hasT(p)?`<div><small>${T("味わい診断の相性","Your match")}</small>${score(p)}%</div>`:""}
      </div>
      ${D(p,"desc")?`<p class="desc">${esc(D(p,"desc"))}</p>`:""}
    </div>
    <div class="pd-more">
      <div class="two">
        <div class="radar">${hasT(p)?`<h4 class="tsh">${T("味わい","Flavor profile")}</h4>`+tScale(p,true)+(p.tEst?`<small class="t-est">${T("※味わいは商品情報からの目安です","Flavor values are estimates based on product information")}</small>`:""):`<div class="taste-wait">${T("味わいの情報は準備中です","Tasting notes coming soon")}</div>`}</div>
        <dl class="kv">
          ${p.material?`<dt>${T("原料","Ingredients")}</dt><dd>${esc(D(p,"material"))}</dd>`:""}
          ${(SPEC[p.type]||[]).map(f=>{ const v=specVal(p,f.k); return v?`<dt>${T(f.ja,f.en)}</dt><dd>${esc(v)}</dd>`:""; }).join("")}
          ${p.storage?`<dt>${T("保存方法","Storage")}</dt><dd>${esc(D(p,"storage"))}</dd>`:""}
          ${p.tags?.length?`<dt>${T("香味","Notes")}</dt><dd class="tags">${p.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join("")}</dd>`:""}
          ${p.serve?.length?`<dt>${T(p.type==="日本酒"?"おすすめの温度":"おすすめの飲み方",p.type==="日本酒"?"Serving temperature":"Serve")}</dt><dd>${esc(serveStr(p))}</dd>`:""}
          ${p.food?`<dt>${T("合う料理","Pairing")}</dt><dd>${esc(p.food)}</dd>`:""}
        </dl>
      </div>
      ${/^https:\/\//.test(p.buyUrl||"")?`<a class="btn solid" style="margin-top:16px" href="${esc(p.buyUrl)}" target="_blank" rel="noopener">${T("酒蔵の販売ページで見る","View on the maker's shop")} ›</a>`:""}
      ${b?`<button class="brewlink" type="button" data-b="${esc(b.id)}"><span><small style="color:var(--gold);display:block;font-size:11px">${T("造り手","Made by")}</small><b style="font-family:var(--f-display);font-size:17px">${esc(bname(b))}</b> <span style="color:var(--mute);font-size:12px">${esc(prefName(b.pref))}</span>${BC(b)?`<small style="display:block;color:var(--ink);font-size:13px;margin-top:4px;line-height:1.6">${esc(BC(b))}</small>`:""}</span><span>›</span></button>`:""}
    </div></div>`,{t:"p",id});
}
function openBrewery(id,src){
  dlgBack=null;
  const doc=src==="draft"?DRAFT[id]:src==="pub"?PUB[id]:null;
  const b=doc?doc.brewery:brewOf(id); if(!b) return; const list=doc?visibleP(doc.products):DB.products.filter(p=>p.breweryId===id);
  const pre=src==="draft"?`<p class="notice" style="margin:0 0 14px">${T("下書きのプレビューです。まだサイトには公開されていません。","Draft preview — not published yet.")}</p>`:"";
  openDlg(pre+`<span class="where" style="color:var(--gold);font-size:12px;letter-spacing:.1em">${b.pref?esc(prefName(b.pref))+(b.city&&lang==="ja"?" "+esc(b.city):"")+"　"+esc(T("地方：","Region: "))+esc(regionName(b.pref)):"&nbsp;"}</span>
    <h2 style="font-size:clamp(24px,3.4vw,32px);margin:4px 0 0">${esc(bshort(b))}</h2>${bshort(b)!==b.name?`<div style="color:var(--mute);font-size:13px">${esc(b.name)}</div>`:""}${b.nameEn?`<div class="latin" style="color:var(--gold);font-size:18px">${esc(b.nameEn)}</div>`:""}
    ${lang!=="en"&&BC(b)?`<p style="font-family:var(--f-display);font-size:18px;margin:14px 0 4px">${esc(BC(b))}</p>`:""}
    ${BI(b)?`<p class="desc" style="max-width:44em">${esc(BI(b))}</p>`:`<p class="taste-wait" style="text-align:left;margin:14px 0">${T("酒蔵の紹介は準備中です。","The brewery profile is coming soon.")}</p>`}
    <div class="specs">
      <div><small>${T("創業","Founded")}</small>${esc(b.founded||"—")}</div>
      <div><small>${T("造り手","Maker")}</small>${esc(b.maker||"—")}</div>
      <div><small>${T("酒蔵見学","Visits")}</small>${esc(b.visit||"—")}</div>
      <div><small>${T("掲載銘柄","Labels")}</small>${list.length}</div>
    </div>
    ${b.points?.length?`<div class="tags" style="margin-bottom:16px">${b.points.map(t=>`<span class="pill" style="font-size:12.5px;padding:2px 12px">${esc(t)}</span>`).join("")}</div>`:""}
    ${/^https?:\/\//.test(b.web||"")?`<p style="margin:0 0 6px"><a class="btn" href="${esc(b.web)}" target="_blank" rel="noopener">${T("公式サイト","Official website")} ↗</a> <span style="color:var(--mute);font-size:12px;margin-left:6px;word-break:break-all">${esc(b.web.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""))}</span></p>`:""}
    <h3 style="font-size:17px;margin:22px 0 12px">${T("この蔵のお酒","Bottles from this maker")}</h3>
    <div class="grid">${list.slice(0,120).map(cardHTML).join("")}</div>${list.length>120?`<p style="color:var(--mute);font-size:13px;margin-top:12px">${TN("ほか {n} 銘柄は「お酒を探す」で酒蔵名を検索してください。","{n} more: search this maker on the Browse page.",list.length-120)}</p>`:""}`,src?null:{t:"b",id});
}
function dlgGoBack(){
  const v=dlgBack; dlgBack=null; openBrewery(v.id);
  requestAnimationFrame(()=>{ $("#dlgBody").scrollTop=v.scroll[0]; dlg.scrollTop=v.scroll[1]; });
}
dlg.addEventListener("click",e=>{
  if(e.target===dlg){ dlg.close(); return; }
  if(e.target.closest("[data-back]")||(e.target.closest("[data-close]")&&dlgBack&&dlgView&&dlgView.t==="p")){ dlgGoBack(); return; }
  if(e.target.closest("[data-close]")) dlg.close();
});
dlg.addEventListener("close",()=>{ dlgBack=null; dlgView=null; });

/* ---------- Excel 取込 ---------- */
const N=s=>String(s??"").normalize("NFKC").replace(/\s|　/g,"").replace(/\*?必須/,"").replace(/[*＊]/g,"");
function num(v){ if(v===""||v==null) return null; const s=String(v).normalize("NFKC").replace(/[,%円¥\s]/g,""); const n=parseFloat(s); return isNaN(n)?NaN:n; }
const list=v=>String(v??"").split(/[、,，\/／\n]/).map(s=>s.trim()).filter(Boolean);
const BREW_MAP=[["酒蔵コード","code"],["酒蔵名（英語）","nameEn"],["酒蔵名","name"],["都道府県","pref"],["市区町村","city"],["創業年","founded"],["杜氏・造り手","maker"],["主な酒類","kinds"],["キャッチコピー","catch"],["酒蔵紹介文（英語）","introEn"],["酒蔵紹介文","intro"],["こだわり","points"],["酒蔵見学","visit"],["Webサイト","web"]];
const PROD_MAP=[["商品名（英語）","nameEn"],["商品名","name"],["種類","type"],["分類・特定名称","cls"],["主な原料","material"],["アルコール度数","abv"],["容量","ml"],["購入ページURL","buyUrl"],["甘辛","sweet"],["濃淡","body"],["香り","aroma"],["個性","char"],["香味タグ","tags"],["おすすめの飲み方","serve"],["合う料理","food"],["商品説明（英語）","descEn"],["商品説明","desc"],["画像ファイル名","img"]];
const PREF_LIST=REGIONS.flatMap(r=>r.prefs);
function slug(s){ const a=String(s||"").normalize("NFKC").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); if(a) return a; let h=0; for(const ch of String(s)) h=(h*31+ch.codePointAt(0))>>>0; return "b"+h.toString(36); }
function findSheet(wb,name){ const k=wb.SheetNames.find(n=>N(n)===N(name)); return k?wb.Sheets[k]:null; }

function parseWorkbook(wb){
  const errors=[], warns=[];
  const ws1=findSheet(wb,"酒蔵情報"), ws2=findSheet(wb,"商品情報");
  if(!ws1||!ws2){ errors.push(T("「酒蔵情報」または「商品情報」シートが見つかりません。テンプレートのシート名を変えずにご提出いただいてください。","Sheets 酒蔵情報 / 商品情報 not found.")); return {errors}; }
  // 酒蔵（縦型フォーム）
  const b={}; XLSX.utils.sheet_to_json(ws1,{header:1,defval:""}).forEach(row=>{
    const lab=N(row[0]); if(!lab) return;
    const hit=BREW_MAP.find(([k])=>lab===N(k)); if(hit) b[hit[1]]=String(row[1]??"").trim();
  });
  if(!b.name) errors.push(T("酒蔵情報：酒蔵名が空欄です。","Brewery name is empty."));
  let pref=String(b.pref||"").normalize("NFKC").trim();
  if(!pref) errors.push(T("酒蔵情報：都道府県が空欄です。","Prefecture is empty."));
  else if(!regionOf(pref)) errors.push(T(`酒蔵情報：都道府県「${pref}」を認識できません。`,`Unknown prefecture: ${pref}`));
  else if(pref!=="北海道"&&!/[都府県]$/.test(pref)) pref+=(pref==="東京"?"都":(pref==="大阪"||pref==="京都")?"府":"県");
  if(!b.intro) warns.push(T("酒蔵紹介文が空欄です（掲載は可能）。","Brewery introduction is empty."));
  if(errors.length) return {errors};
  const brewery={id:b.code?slug(b.code):slug(b.nameEn||b.name),name:b.name,nameEn:b.nameEn||"",pref,city:b.city||"",founded:b.founded||"",maker:b.maker||"",kinds:b.kinds||"",catch:b.catch||"",intro:b.intro||"",introEn:b.introEn||"",points:list(b.points),visit:b.visit||"",web:/^https?:\/\//.test(b.web||"")?b.web:"",sample:false};

  // 商品（横型）
  const rows=XLSX.utils.sheet_to_json(ws2,{header:1,defval:""});
  const head=(rows[0]||[]).map(N); const col={};
  PROD_MAP.forEach(([k,key])=>{ const i=head.findIndex((h,idx)=>h.startsWith(N(k))&&!Object.values(col).includes(idx)); if(i>=0) col[key]=i; });
  ["name","type","sweet","body","aroma","char"].forEach(k=>{ if(col[k]==null) errors.push(T(`商品情報：列「${PROD_MAP.find(m=>m[1]===k)[0]}」が見つかりません。`,`Missing column: ${k}`)); });
  if(errors.length) return {errors};
  const products=[], rowErrors=[];
  rows.slice(1).forEach((r,idx)=>{
    const excelRow=idx+2, get=k=>col[k]==null?"":r[col[k]];
    const first=String(r[0]??"").trim();
    if(r.every(c=>String(c).trim()==="")) return;
    if(first.startsWith("【")||first.startsWith("例")) return;
    const e=[];
    const name=String(get("name")).trim(); if(!name) e.push(T("商品名が空欄","name missing"));
    const tRaw=String(get("type")).normalize("NFKC").trim(); const type=TYPE_ALIASES[tRaw]||TYPE_ALIASES[tRaw.toLowerCase()];
    if(!tRaw) e.push(T("種類が空欄","type missing")); else if(!type) e.push(T(`種類「${tRaw}」はリストにありません`,`unknown type ${tRaw}`));
    const t={};
    const OLDK=["sweet","body","aroma","char"]; (type?axOf(type):[]).forEach((a,ai)=>{ const v=num(get(OLDK[ai])); if(v==null) e.push(T(`${a.ja}が空欄`,`${a.en} missing`)); else if(isNaN(v)||v<1||v>5) e.push(T(`${a.ja}は1〜5で入力（現在：${get(a.k)}）`,`${a.en} must be 1–5`)); else t[a.k]=Math.round(v*2)/2; });
    const abv=num(get("abv")); if(abv==null) e.push(T("アルコール度数が空欄","ABV missing")); else if(isNaN(abv)||abv<0||abv>100) e.push(T("アルコール度数が数字ではありません","ABV invalid"));
    const desc=String(get("desc")).trim(); if(!desc) e.push(T("商品説明が空欄","description missing"));
    if(e.length){ rowErrors.push({row:excelRow,name:name||"（無題）",msgs:e}); return; }
    const ml=num(get("ml")), buy=String(get("buyUrl")).trim();
    products.push({id:brewery.id+"-"+products.length,breweryId:brewery.id,name,nameEn:String(get("nameEn")).trim(),type,cls:String(get("cls")).trim()||SPIRIT_CLS[tRaw]||SPIRIT_CLS[tRaw.toLowerCase()]||"",material:String(get("material")).trim(),
      abv,ml:isNaN(ml)?null:ml,buyUrl:/^https:\/\//.test(buy)?buy:"",t,tags:list(get("tags")),serve:list(get("serve")),food:String(get("food")).trim(),desc,descEn:String(get("descEn")).trim(),img:String(get("img")).trim()});
  });
  return {brewery,products,rowErrors,warns,errors:[]};
}
function saveDraft(res,fileName){
  const id=res.brewery.id, existed=!!DRAFT[id];
  DRAFT[id]={brewery:res.brewery,products:res.products,fileName,importedAt:new Date().toISOString(),skipped:res.rowErrors.length};
  saveWork(); return existed;
}

/* ---------- 取引データ（商品マスタ）の取り込み ---------- */
// 取引システムから書き出した一覧（1行1商品・仕入元＝酒蔵）を読み込む。価格・入数などの取引条件は取り込まない。
const SUBCAT={"日本酒":["日本酒",""],"焼酎（芋）":["焼酎","芋焼酎"],"焼酎（麦）":["焼酎","麦焼酎"],"焼酎（米）":["焼酎","米焼酎"],"焼酎（黒糖）":["焼酎","黒糖焼酎"],"焼酎（その他）":["焼酎",""],"泡盛":["泡盛",""],
  "ウイスキー":["ウイスキー",""],"ジン":["スピリッツ","ジン"],"ラム":["スピリッツ","ラム"],"リキュール":["リキュール・その他","リキュール"],"ウォッカ":["スピリッツ","ウォッカ"],"ブランデー":["スピリッツ","ブランデー"],"グラッパ":["スピリッツ","グラッパ"],"ブランデー":["スピリッツ","ブランデー"],"グラッパ":["スピリッツ","グラッパ"],"その他酒類":["リキュール・その他",""],"ビール":["ビール",""],"ワイン":["ワイン",""]};
const SAKE_CLS=["純米大吟醸","純米吟醸","特別純米","純米","大吟醸","特別本醸造","本醸造","吟醸"];
function isMaster(wb){ const ws=wb.Sheets[wb.SheetNames[0]]; if(!ws) return false; const h=(XLSX.utils.sheet_to_json(ws,{header:1,range:0,defval:""})[0]||[]).map(N); return h.includes(N("仕入元事業者名"))&&h.includes(N("JANコード"))&&h.includes(N("商品名")); }
function parseAbv(src){
  const s=String(src||"").normalize("NFKC");
  let m=s.match(/ALC\.?\s*(\d+(?:\.\d+)?)\s*(?:%|度)?\s*(?:[~〜\-]\s*(?:ALC\.?\s*)?(\d+(?:\.\d+)?)\s*(?:%|度)?)?/i)
      || s.match(/アルコール(?:分|度数)?\s*[:：]?\s*(\d+(?:\.\d+)?)\s*(?:%|度)(?:\s*[~〜\-]\s*(\d+(?:\.\d+)?))?/);
  if(!m) return null;
  const a=parseFloat(m[1]), b=m[2]?parseFloat(m[2]):null;
  if(!(a>0&&a<=96)) return null;
  return {abv:a,text:(b&&b!==a&&b<=96)?`${a}〜${b}%`:`${a}%`};
}
function parseMl(spec){ const m=String(spec||"").normalize("NFKC").match(/(\d+(?:\.\d+)?)\s*(ml|l)(?![a-z])/i); if(!m) return null; const v=parseFloat(m[1])*(m[2].toLowerCase()==="l"?1000:1); return v>0?Math.round(v):null; }
function parseSpec(src){
  const s=String(src||"").normalize("NFKC"), o={};
  let m=s.match(/精米歩合\s*[:：]?\s*(\d+(?:\.\d+)?)\s*%/); if(m) o.polish=m[1]+"%";
  m=s.match(/使用米\s*[:：]\s*([^／/\n、,]+)/); if(m) o.rice=m[1].trim();
  m=s.match(/日本酒度\s*[:：]?\s*([+\-±]?\s*\d+(?:\.\d+)?)/); if(m) o.smv=m[1].replace(/\s/g,"");
  m=s.match(/酸度\s*[:：]?\s*(\d+(?:\.\d+)?)/); if(m) o.acid=m[1];
  return Object.keys(o).length?o:null;
}
function parseMaster(wb){
  const ws=wb.Sheets[wb.SheetNames[0]];
  const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:""});
  const H=(rows[0]||[]).map(N);
  const col=(...keys)=>H.findIndex(h=>keys.every(k=>h.includes(N(k))));
  const C={id:H.indexOf("ID"),sup:col("仕入元事業者名"),supId:col("仕入元事業者ID"),sub:col("小分類"),photo:col("商品写真"),name:H.indexOf(N("商品名")),jan:col("JANコード"),spec:col("規格"),
    mat:H.indexOf(N("原材料名")),sales:H.indexOf(N("セールスポイント")),note:H.indexOf(N("備考")),store:H.indexOf(N("保存方法")),temp:H.indexOf(N("輸送温度帯")),pub:col("この商品の情報を公開"),
    nameEn:col("英語","商品名"),salesEn:col("英語","セールスポイント"),matEn:col("英語","原材料名"),storeEn:col("英語","保存方法"),
    nameZh:col("中国語","商品名"),salesZh:col("中国語","セールスポイント")};
  const get=(r,k)=>C[k]>=0?String(r[C[k]]??"").replace(/_x000D_/g,"").trim():"";
  const groups=new Map(), stats={rows:0,skipped:0,dup:0,noAbv:0,other:0}, unknownSub=new Set();
  rows.slice(1).forEach(r=>{
    if(!r.some(v=>String(v).trim()!=="")) return;
    stats.rows++;
    if(C.pub>=0&&String(r[C.pub]).trim()!==""&&String(r[C.pub]).trim()!=="1"){ stats.skipped++; return; }
    const supName=get(r,"sup").replace(/[\s　]+/g," "), supId=get(r,"supId");
    const name=get(r,"name").replace(/[\s　]+/g," ");
    if(!supName||!name){ stats.skipped++; return; }
    const short=supName.normalize("NFKC").replace(CORP,"").replace(/\s+/g,"");
    let g=groups.get(short);
    if(!g){ g={brewery:{id:"m"+(supId||slug(short)),name:supName,short,srcIds:[]},products:[],seen:new Set()}; groups.set(short,g); }
    if(supId&&!g.brewery.srcIds.includes(supId)) g.brewery.srcIds.push(supId);
    const sub=get(r,"sub"); const tc=SUBCAT[sub]||(TYPE_ALIASES[sub]?[TYPE_ALIASES[sub],""]:null);
    if(!tc){ unknownSub.add(sub); }
    const type=tc?tc[0]:"リキュール・その他";
    let cls=tc?tc[1]:"";
    if(type==="日本酒"){ const nn=name.normalize("NFKC"); cls=SAKE_CLS.find(c=>nn.includes(c))||""; }
    const ml=parseMl(get(r,"spec"));
    const key=name.normalize("NFKC").replace(/\s/g,"")+"|"+ml;
    if(g.seen.has(key)){ stats.dup++; return; } g.seen.add(key);
    const note=get(r,"note"), sales=get(r,"sales");
    const a=parseAbv(note)||parseAbv(sales)||(()=>{ const m=name.normalize("NFKC").match(/(\d{2}(?:\.\d)?)\s*(度|%)/); return m?{abv:parseFloat(m[1]),text:m[1]+"%"}:null; })();
    if(!a) stats.noAbv++;
    if(type==="ビール"||type==="ワイン") stats.other++;
    const storage=get(r,"store")||(get(r,"temp")==="冷蔵"?"要冷蔵":"");
    const p={mid:get(r,"id"),name,nameEn:get(r,"nameEn"),nameZh:get(r,"nameZh"),type,cls,material:get(r,"mat"),materialEn:get(r,"matEn"),
      abv:a?a.abv:null,abvText:a?a.text:"",ml,spec:parseSpec(note+"\n"+sales),storage,storageEn:get(r,"storeEn")||(storage==="要冷蔵"?"Keep refrigerated":""),
      desc:sales,descEn:get(r,"salesEn"),descZh:get(r,"salesZh"),jan:/^\d{8,14}$/.test(get(r,"jan"))?get(r,"jan"):"",imgSrc:get(r,"photo"),t:null,tags:[],serve:[],food:"",src:"master"};
    g.products.push(p);
  });
  groups.forEach(g=>{ const id=g.brewery.id; g.brewery.srcIds.sort((a,b)=>a-b); g.brewery.id="m"+g.brewery.srcIds[0]; g.products.forEach(p=>{ p.breweryId=g.brewery.id; p.id=g.brewery.id+"-"+p.mid; }); delete g.seen; });
  return {groups:[...groups.values()],stats,unknownSub:[...unknownSub]};
}
// 既にある内容（酒蔵さんが入力した味わい・紹介文など）を残して、取引データの項目だけを更新する
const KEEP_P=["dupOf","sx","sxEn","sxSrc","t","tEst","tags","serve","food","buyUrl","photo","hidden","ord","typeFix","clsFix"];
let PHOTOS=new Set();
function photoKey(src){ const m=String(src||"").match(/^\/uploads\/maker\/([^/]*)\/([^/]+)$/); return m?`${m[1]||"_root"}/${m[2].replace(/\.[^.]+$/,"")}.webp`:""; }
async function loadPhotos(){ try{ const r=await fetch("img/products/index.json",{cache:"no-cache"}); if(r.ok) PHOTOS=new Set(await r.json()); }catch(_){} }
function mergeMaster(g,old){
  const ob=old?old.brewery:null, oldP=new Map(((old&&old.products)||[]).filter(p=>p.mid).map(p=>[p.mid,p]));
  const brewery=ob?{...ob,name:ob.nameFix?ob.name:g.brewery.name,short:ob.short||g.brewery.short,srcIds:g.brewery.srcIds}:{...g.brewery,nameEn:"",pref:"",city:"",founded:"",maker:"",catch:"",intro:"",introEn:"",points:[],visit:"",web:"",sample:false};
  let kept=0;
  const products=g.products.map(p=>{
    const pk=photoKey(p.imgSrc); if(pk&&PHOTOS.has(pk)) p.photo=pk;
    const o=oldP.get(p.mid); if(!o) return p; kept++;
    const n={...p}; KEEP_P.forEach(k=>{ if(o[k]!=null&&!(Array.isArray(o[k])&&!o[k].length)&&o[k]!=="") n[k]=o[k]; });
    if(o.descSrc==="brewery"){ n.desc=o.desc; n.descEn=o.descEn; n.descSrc="brewery"; }
    if(n.typeFix) n.type=n.typeFix; if(n.clsFix!=null) n.cls=n.clsFix;   // 管理画面で直した種類・分類は取り込み直しても残す
    return n;
  });
  const own=((old&&old.products)||[]).filter(p=>!p.mid);          // 酒蔵さんが直接入力した銘柄は残す
  const removed=((old&&old.products)||[]).filter(p=>p.mid&&!g.products.some(x=>x.mid===p.mid)).length;
  const all=[...products,...own].map((p,i)=>[p,i]).sort((a,b)=>((a[0].ord??1e6+a[1])-(b[0].ord??1e6+b[1]))).map(x=>x[0]);
  return {doc:{brewery,products:all,importedAt:new Date().toISOString()},kept,removed,isNew:!old};
}
async function handleMaster(wb,fileName){
  await loadPhotos();
  const res=parseMaster(wb);
  let add=0,upd=0,rem=0,items=0;
  res.groups.forEach(g=>{
    const id=g.brewery.id, old=DRAFT[id];
    const m=mergeMaster(g,old); m.doc.fileName=fileName;
    DRAFT[id]=m.doc; items+=g.products.length; rem+=m.removed; m.isNew?add++:upd++;
  });
  if(typeof saveWork==="function") saveWork();
  const S=res.stats, noPref=res.groups.filter(g=>!(DRAFT[g.brewery.id].brewery.pref)).length;
  const notes=[
    `酒蔵 ${res.groups.length}（新規 ${add}・更新 ${upd}）、銘柄 ${items}`,
    S.dup?`同じ酒蔵・同じ商品名・同じ容量の重複 ${S.dup} 件は1つにまとめました（入数違いなど）`:"",
    rem?`取引データから外れた銘柄 ${rem} 件を掲載から外しました`:"",
    `商品写真をひも付けた銘柄 ${res.groups.reduce((n,g)=>n+g.products.filter(p=>p.photo).length,0)}（写真がない銘柄はラベル風の表示）`,
    S.noAbv?`アルコール度数が読み取れなかった銘柄 ${S.noAbv} 件（度数欄は空で掲載）`:"",
    noPref?`都道府県が未入力の酒蔵 ${noPref}（「産地から探す」には表示されません）`:"",
    res.unknownSub.length?`未対応の小分類「${res.unknownSub.join("、")}」は「リキュール・その他」に入れました`:"",
    "価格・入数・取引条件は取り込んでいません"
  ].filter(Boolean);
  logItem(`<div class="ttl">取引データを取り込みました（まだ公開されていません）</div><div class="sub">${esc(fileName)}｜${S.rows} 行</div><ul style="color:var(--ink)">${notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`,false);
  if(typeof renderAdmin==="function") renderAdmin();
}

/* ---------- 仕入元一覧（酒蔵の所在地など）の取り込み ---------- */
// 取引システムの仕入元一覧から、サイトに出してよい項目だけを読む。担当者の氏名・電話・メール・品質管理などは読まない。
function isSupplier(wb){ const ws=wb.Sheets[wb.SheetNames[0]]; if(!ws) return false; const h=(XLSX.utils.sheet_to_json(ws,{header:1,range:0,defval:""})[0]||[]).map(N); return h.includes(N("事業者名"))&&h.includes(N("地域"))&&h.includes("ID"); }
const KANA_CORP=/(カブシキ[カガ]イシャ|ユウゲン[カガ]イシャ|ゴウシ[カガ]イシャ|ゴウメイ[カガ]イシャ|ゴウドウ[カガ]イシャ)/g;
function cityOf(addr,pref){
  let a=String(addr||"").normalize("NFKC").replace(/^〒?\d{3}-?\d{4}\s*/,"").trim();
  if(pref&&a.startsWith(pref)) a=a.slice(pref.length); else a=a.replace(/^.{2,3}?[都道府県]/,"");
  const m=a.match(/^(.+?郡.+?[町村]|.+?市|.+?区|.+?[町村])/); return m?m[1]:"";
}
async function handleSupplier(wb,fileName){
  const ws=wb.Sheets[wb.SheetNames[0]];
  const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:""}); const H=(rows[0]||[]).map(N);
  const ix=(...k)=>H.findIndex(h=>k.every(x=>h.includes(N(x))));
  const C={id:H.indexOf("ID"),type:ix("仕入タイプ"),pref:H.indexOf(N("地域")),name:H.indexOf(N("事業者名")),kana:ix("事業者名","フリガナ"),addr:H.indexOf(N("会社住所")),
    founded:H.indexOf(N("創業")),msg:H.indexOf(N("メッセージ")),web:H.indexOf(N("ホームページ")),nameEn:ix("英語","事業者名"),pub:H.indexOf(N("公開"))};
  const val=(r,k)=>{ if(C[k]<0) return ""; const v=String(r[C[k]]??"").replace(/_x000D_/g,"").trim(); return /^(0|\.|-|ー|なし)$/.test(v)?"":v; };
  const docs=Object.values(DRAFT); let hit=0, miss=[], hidden=[];
  rows.slice(1).forEach(r=>{
    const id=val(r,"id"), name=val(r,"name"); if(!id&&!name) return;
    const short=name.normalize("NFKC").replace(CORP,"").replace(/\s+/g,"");
    const d=docs.find(x=>(x.brewery.srcIds||[]).includes(id))||docs.find(x=>bshort(x.brewery)===short);
    if(!d){ miss.push(name); return; }
    hit++;
    const b=d.brewery, pref=val(r,"pref").normalize("NFKC");
    if(pref&&regionOf(pref)) b.pref=pref;
    const city=cityOf(val(r,"addr"),b.pref); if(city) b.city=city;
    const kana=val(r,"kana").normalize("NFKC").replace(KANA_CORP,"").replace(/\s+/g,""); if(kana) b.kana=kana;
    const fy=(val(r,"founded").normalize("NFKC").match(/(1[5-9]\d\d|20\d\d)/)||[])[1]; if(fy&&!b.founded) b.founded=fy;
    const web=val(r,"web"); if(/^https?:\/\//.test(web)&&!b.web) b.web=web;
    const en=val(r,"nameEn"); if(en&&!b.nameEn) b.nameEn=en;
    const msg=val(r,"msg"); if(msg&&!b.intro) b.intro=msg;
    b.supType=val(r,"type");
    if(C.pub>=0&&String(r[C.pub]).trim()==="0") hidden.push(bshort(b));
    d.importedAt=new Date().toISOString();
  });
  if(typeof saveWork==="function") saveWork();
  const noPref=docs.filter(x=>!x.brewery.pref).map(x=>bshort(x.brewery));
  const notes=[`所在地などを反映した酒蔵 ${hit}`,
    miss.length?`掲載中の銘柄がないため使わなかった仕入元 ${miss.length}（${miss.slice(0,5).join("、")}${miss.length>5?" ほか":""}）`:"",
    noPref.length?`都道府県がまだ分からない酒蔵 ${noPref.length}（${noPref.slice(0,5).join("、")}）`:"",
    hidden.length?`仕入元一覧で「公開」が0の酒蔵：${hidden.join("、")}（銘柄は掲載中のままです。外す場合は一覧の「掲載をやめる」で）`:"",
    "担当者の氏名・電話番号・メールアドレスは取り込んでいません"].filter(Boolean);
  logItem(`<div class="ttl">仕入元一覧を取り込みました（まだ公開されていません）</div><div class="sub">${esc(fileName)}</div><ul style="color:var(--ink)">${notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`,false);
  if(typeof renderAdmin==="function") renderAdmin();
}

function logItem(html,bad){ const d=document.createElement("div"); d.className="item"+(bad?" bad":""); d.innerHTML=html; $("#log").prepend(d); }
async function handleFiles(files){
  if(typeof XLSX==="undefined"){ logItem(`<div class="ttl">Excel読込の準備ができていません。ページを再読み込みしてください。</div>`,true); return; }
  for(const f of files){
    try{
      const buf=await f.arrayBuffer();
      const wb=XLSX.read(buf,{type:"array"});
      if(isMaster(wb)){ await handleMaster(wb,f.name); continue; }
      if(isSupplier(wb)){ await handleSupplier(wb,f.name); continue; }
      const res=parseWorkbook(wb);
      if(res.errors.length){ logItem(`<div class="ttl">${esc(f.name)}：取り込めませんでした</div><ul>${res.errors.map(e=>`<li>${esc(e)}</li>`).join("")}</ul>`,true); continue; }
      // 同名の酒蔵が別IDで登録済みなら、そのIDに合わせる
      const known=[...Object.values(PUB),...Object.values(DRAFT)].map(d=>d.brewery).find(b=>b&&b.name===res.brewery.name);
      if(known&&known.id!==res.brewery.id){ res.brewery.id=known.id; res.products.forEach((p,i)=>{p.breweryId=known.id;p.id=known.id+"-"+i;}); }
      let upd;
      upd=saveDraft(res,f.name); renderAdmin();
      const errs=res.rowErrors.map(r=>`<li>${r.row}行目「${esc(r.name)}」：${esc(r.msgs.join("、"))}</li>`).join("")+res.warns.map(w=>`<li style="color:var(--mute)">${esc(w)}</li>`).join("");
      logItem(`<div class="ttl">${esc(res.brewery.name)}　を${upd?"更新":"追加"}しました（まだ公開されていません）</div>
        <div class="sub">${esc(f.name)}｜取り込んだ銘柄 ${res.products.length}${res.rowErrors.length?`｜スキップ ${res.rowErrors.length}`:""}</div>${errs?`<ul>${errs}</ul>`:""}`,res.rowErrors.length>0);
    }catch(err){
      logItem(`<div class="ttl">${esc(f.name)}：ファイルを読み込めませんでした</div><ul><li>Excel形式（.xlsx）か確認してください。</li></ul>`,true);
    }
  }
}
const drop=$("#drop");
$("#file").addEventListener("change",e=>{ if(e.target.files.length) handleFiles([...e.target.files]); e.target.value=""; });
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.add("over"); }));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{ e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop",e=>{ const fs=[...(e.dataTransfer?.files||[])].filter(f=>/\.xlsx?$/i.test(f.name)); if(fs.length) handleFiles(fs); });



/* ---------- 管理画面（公開用データの書き出し方式） ---------- */
const WORK_KEY="kuranowa.admin.work";
const fmtDate=s=>{ if(!s) return "—"; const d=new Date(s); return isNaN(d)?"—":`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`; };
const clone=o=>JSON.parse(JSON.stringify(o));
const same=(a,b)=>JSON.stringify(a&&{b:a.brewery,p:a.products})===JSON.stringify(b&&{b:b.brewery,p:b.products});
let confirmDel=null;
function saveWork(){ try{ localStorage.setItem(WORK_KEY,JSON.stringify({base:BASE&&BASE.updatedAt||null,items:DRAFT})); }catch(_){} }
function loadWork(){
  try{ const w=JSON.parse(localStorage.getItem(WORK_KEY)||"null"); if(w&&w.items) return w; }catch(_){}
  return null;
}
function changes(){
  const ids=new Set([...Object.keys(PUB),...Object.keys(DRAFT)]); let add=0,upd=0,del=0;
  ids.forEach(id=>{ if(!PUB[id]) add++; else if(!DRAFT[id]) del++; else if(!same(PUB[id],DRAFT[id])) upd++; });
  return {add,upd,del,total:add+upd+del};
}
function adminMsg(t,bad){ const m=$("#admMsg"); m.textContent=t||""; m.className="admmsg"+(bad?" bad":""); }
function renderAdmin(){
  if(PAGE!=="admin") return;
  renderImportRules();
  const c=changes(), bar=$("#pubbar");
  bar.classList.toggle("dirty",c.total>0);
  $("#exportBtn").disabled=c.total===0; $("#discardBtn").hidden=c.total===0;
  $("#pubState").textContent = c.total ? `公開前の変更が ${c.total} 件あります` : "変更はありません";
  $("#pubSub").textContent = c.total ? [c.add&&`追加 ${c.add}`,c.upd&&`更新 ${c.upd}`,c.del&&`掲載終了 ${c.del}`].filter(Boolean).join("・")+"　「公開用データを保存」してGitHubに上げると反映されます。" : (BASE&&BASE.updatedAt?`公開中のデータ：${fmtDate(BASE.updatedAt)} 更新`:"サイトに公開中のデータと同じです。");
  const ids=[...new Set([...Object.keys(PUB),...Object.keys(DRAFT)])];
  const rows=ids.map(id=>{ const p=PUB[id], d=DRAFT[id]; return {id,p,d,b:(d||p).brewery,at:(d||p).importedAt||""}; })
    .sort((a,b)=>String(b.at).localeCompare(String(a.at)));
  $("#admRows").innerHTML = rows.length ? rows.map(r=>{
    const status = !r.p ? `<span class="st new">新規（未公開）</span>` : !r.d ? `<span class="st del">掲載終了（未公開）</span>` : same(r.p,r.d) ? `<span class="st pub">公開中</span>` : `<span class="st both">更新あり（未公開）</span>`;
    const ps=(r.d||r.p).products||[], n=ps.length, nh=ps.filter(p=>p.hidden).length;
    let acts;
    if(confirmDel===r.id) acts=`<span style="font-size:12.5px;color:var(--err)">${r.p?"サイトから外します":"取り込みを取り消します"}</span><button class="abtn danger" type="button" data-act="del-yes" data-id="${esc(r.id)}">はい</button><button class="abtn" type="button" data-act="del-no">やめる</button>`;
    else if(!r.d) acts=`<button class="abtn" type="button" data-act="restore" data-id="${esc(r.id)}">元に戻す</button>`;
    else acts=`<button class="abtn" type="button" data-act="edit" data-id="${esc(r.id)}">銘柄の編集</button><button class="abtn" type="button" data-act="preview" data-id="${esc(r.id)}">確認</button>${r.p&&!same(r.p,r.d)?`<button class="abtn" type="button" data-act="restore" data-id="${esc(r.id)}">変更を戻す</button>`:""}<button class="abtn danger" type="button" data-act="del" data-id="${esc(r.id)}">${r.p?"掲載をやめる":"取り消す"}</button>`;
    return `<tr><td class="nm"><b>${esc(r.b.name)}</b><small>${esc(r.b.nameEn||"")}</small></td><td>${esc(r.b.pref)}</td><td class="num">${n-nh}${nh?`<small style="display:block;color:var(--mute)">非表示 ${nh}</small>`:""}</td><td>${status}</td>
      <td style="font-size:12.5px">${fmtDate(r.at)}<small style="display:block;color:var(--mute)">${esc((r.d||r.p).fileName||"")}</small></td><td><div class="acts">${acts}</div></td></tr>`;
  }).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--mute);padding:28px">まだ酒蔵がありません。上の枠に、酒蔵さんから届いたExcelを取り込んでください。</td></tr>`;
}
function buildExport(){
  const list=Object.values(DRAFT).sort((a,b)=>String(a.brewery.name).localeCompare(String(b.brewery.name),"ja"));
  return {updatedAt:new Date().toISOString(),breweries:list};
}
function adminAct(act,id){
  if(act==="preview"){ openBrewery(id,"draft"); return; }
  if(act==="edit"){ edState={id,q:"",t:"",del:null}; renderEditor(); return; }
  if(act==="del"){ confirmDel=id; renderAdmin(); return; }
  if(act==="del-no"){ confirmDel=null; renderAdmin(); return; }
  const name=(DRAFT[id]||PUB[id])?.brewery?.name||"";
  if(act==="del-yes"){ delete DRAFT[id]; confirmDel=null; saveWork(); adminMsg(PUB[id]?`${name} をサイトから外します（公開用データを保存すると反映）。`:`${name} の取り込みを取り消しました。`); }
  if(act==="restore"&&PUB[id]){ DRAFT[id]=clone(PUB[id]); saveWork(); adminMsg(`${name} を公開中の内容に戻しました。`); }
  renderAdmin();
}
/* ---------- 銘柄の編集（非表示・削除・並べ替え） ---------- */
let edState=null;
function renderEditor(flash){
  const doc=DRAFT[edState.id]; if(!doc){ dlg.open&&dlg.close(); return; }
  const ps=doc.products||[], q=N(edState.q||"");
  const nh=ps.filter(p=>p.hidden).length;
  const rows=ps.map((p,i)=>{
    if(q&&!N(p.name+(p.nameEn||"")).includes(q)) return "";
    if(edState.t&&p.type!==edState.t) return "";
    const img=p.photo?`<img src="img/products/${esc(encodeURI(p.photo))}" alt="">`:`<span class="ni"></span>`;
    const meta=[p.ml?p.ml+"ml":"",p.abv?p.abv+"%":""].filter(Boolean).join("・");
    const cat=`<div class="pcat"><select data-edf="type" data-i="${i}" aria-label="種類">${TYPES.map(t=>`<option value="${esc(t.k)}"${t.k===p.type?" selected":""}>${esc(t.k)}</option>`).join("")}</select><input data-edf="cls" data-i="${i}" list="clsList" value="${esc(p.cls||"")}" placeholder="分類（例：純米吟醸）" aria-label="分類">${p.typeFix||p.clsFix!=null?`<span class="fx">変更済み</span>`:""}</div>`;
    const ops = edState.del===p.id
      ? `<span style="font-size:12.5px;color:var(--err)">${p.mid?"取引データを取り込み直すと戻ります。削除しますか？":"削除しますか？"}</span><button class="abtn danger" type="button" data-ed="del-yes" data-i="${i}">はい</button><button class="abtn" type="button" data-ed="del-no">やめる</button>`
      : `<button class="abtn" type="button" data-ed="top" data-i="${i}" title="いちばん上へ" ${i===0?"disabled":""}>⤒</button><button class="abtn" type="button" data-ed="up" data-i="${i}" title="1つ上へ" ${i===0?"disabled":""}>↑</button><button class="abtn" type="button" data-ed="down" data-i="${i}" title="1つ下へ" ${i===ps.length-1?"disabled":""}>↓</button><button class="abtn" type="button" data-ed="hide" data-i="${i}">${p.hidden?"表示する":"非表示"}</button><button class="abtn danger" type="button" data-ed="del" data-i="${i}">削除</button>`;
    return `<li class="${p.hidden?"off":""}${flash===p.id?" moved":""}" data-pid="${esc(p.id)}"><span class="no">${i+1}</span>${img}<div class="pn"><b>${esc(p.name)}${p.hidden?`<span class="tag">非表示</span>`:""}</b><small>${esc(meta)}</small>${cat}</div><div class="ops">${ops}</div></li>`;
  }).join("");
  const keep=dlg.open?[$("#dlgBody").scrollTop,dlg.scrollTop]:[0,0];
  openDlg(`<div class="ped-head"><h2>${esc(doc.brewery.short||doc.brewery.name)}</h2><span style="font-size:13px;color:var(--mute)">${ps.length} 銘柄${nh?`（うち非表示 ${nh}）`:""}</span></div>
    <p class="ped-note">ここで並べた順番が、酒蔵のページに出る順番になります。「非表示」にした銘柄はサイトに出ませんが、取引データを取り込み直しても非表示のまま残ります。完全に消したい場合も、取引データにある銘柄は「非表示」がおすすめです（「削除」は取り込み直すと戻ります）。<br>変更は「公開用データを保存」してGitHubに上げるとサイトに反映されます。</p>
    <div class="ped-tools"><input type="search" id="edQ" placeholder="銘柄名で絞り込む" value="${esc(edState.q||"")}"><select id="edT" aria-label="種類で絞り込む"><option value="">すべての種類</option>${TYPES.map(t=>`<option${t.k===edState.t?" selected":""}>${esc(t.k)}</option>`).join("")}</select><button class="abtn" type="button" data-ed="showall">すべて表示にする</button></div>
    <datalist id="clsList">${[...new Set(Object.values(DRAFT).flatMap(d=>(d.products||[]).map(p=>p.cls)).filter(Boolean))].sort().map(c=>`<option value="${esc(c)}">`).join("")}</datalist>
    <ul class="ped-list">${rows||`<li style="display:block;color:var(--mute);padding:16px">該当する銘柄がありません</li>`}</ul>`);
  $("#dlgBody").scrollTop=keep[0]; dlg.scrollTop=keep[1];
  $("#edT").addEventListener("change",e=>{ edState.t=e.target.value; renderEditor(); });
  const qi=$("#edQ"); qi.addEventListener("input",()=>{ edState.q=qi.value; const pos=qi.selectionStart; renderEditor(); const n=$("#edQ"); n.focus(); n.setSelectionRange(pos,pos); });
}
function edAct(act,i){
  const doc=DRAFT[edState.id], ps=doc.products; const p=ps[i]; let flash=p&&p.id;
  const mv=(from,to)=>{ const [x]=ps.splice(from,1); ps.splice(to,0,x); };
  if(act==="up"&&i>0) mv(i,i-1);
  else if(act==="down"&&i<ps.length-1) mv(i,i+1);
  else if(act==="top"&&i>0) mv(i,0);
  else if(act==="hide") p.hidden=!p.hidden||undefined;
  else if(act==="del"){ edState.del=p.id; renderEditor(); return; }
  else if(act==="del-no"){ edState.del=null; renderEditor(); return; }
  else if(act==="del-yes"){ ps.splice(i,1); edState.del=null; flash=null; }
  else if(act==="showall"){ ps.forEach(x=>{ delete x.hidden; }); flash=null; }
  ps.forEach((x,k)=>{ x.ord=k; if(!x.hidden) delete x.hidden; });
  saveWork(); renderAdmin(); renderEditor(flash);
}
if(PAGE==="admin"){
  $("#dlgBody").addEventListener("click",e=>{ const b=e.target.closest("[data-ed]"); if(b&&edState){ e.preventDefault(); edAct(b.dataset.ed,+b.dataset.i); } });
  dlg.addEventListener("close",()=>{ edState=null; });
  $("#dlgBody").addEventListener("change",e=>{
    const el=e.target.closest("[data-edf]"); if(!el||!edState) return;
    const p=DRAFT[edState.id].products[+el.dataset.i]; const v=el.value.trim();
    if(el.dataset.edf==="type"){ p.type=v; p.typeFix=v; }
    else { p.cls=v; p.clsFix=v; }
    saveWork(); renderAdmin(); renderEditor(p.id);
  });
  $("#admRows").addEventListener("click",e=>{ const b=e.target.closest("[data-act]"); if(b) adminAct(b.dataset.act,b.dataset.id); });
  $("#exportBtn").addEventListener("click",()=>{
    const data=buildExport();
    const blob=new Blob([JSON.stringify(data,null,1)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="breweries.json"; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1000);
    $("#howto").hidden=false; adminMsg("breweries.json を保存しました。下の手順でGitHubに上げてください。");
  });
  $("#discardBtn").addEventListener("click",()=>{
    const bar=$("#pubbar .acts");
    if(bar.dataset.confirm){ DRAFT=clone(PUB); saveWork(); delete bar.dataset.confirm; $("#discardBtn").textContent="作業を取り消す"; adminMsg("作業中の変更をすべて取り消しました。"); renderAdmin(); return; }
    bar.dataset.confirm="1"; $("#discardBtn").textContent="本当に取り消す（もう一度押す）";
    setTimeout(()=>{ delete bar.dataset.confirm; $("#discardBtn").textContent="作業を取り消す"; },4000);
  });
}

/* ---------- 公開データの読み込み ---------- */
async function loadData(){
  try{ const t=await fetch("data/translations.json",{cache:"no-cache"}); if(t.ok) TRX=Object.assign(TRX,await t.json()); }catch(_){}
  try{
    const r=await fetch("data/breweries.json",{cache:"no-cache"});
    if(r.ok) BASE=await r.json();
  }catch(_){ BASE=null; }
  PUB={}; (BASE&&BASE.breweries||[]).forEach(d=>{ if(d&&d.brewery&&d.brewery.id) PUB[d.brewery.id]=migrateDoc(d); });
  rebuildPublic();
  if(PAGE==="admin"){
    const w=loadWork();
    if(w&&w.base===(BASE&&BASE.updatedAt||null)){ DRAFT=w.items; Object.values(DRAFT).forEach(migrateDoc); if(changes().total) adminMsg("前回の作業の続きです。"); }
    else { DRAFT=clone(PUB); if(w&&w.base!==(BASE&&BASE.updatedAt||null)&&Object.keys(w.items).length) adminMsg("サイトのデータが更新されていたため、最新の公開データから作業を始めます。"); saveWork(); }
  }
}
function applyQuery(){
  const q=new URLSearchParams(location.search);
  if(q.get("type")) st.type=q.get("type");
  if(q.get("sub")) st.sub=q.get("sub");
  if(q.get("region")) st.region=q.get("region");
  if(q.get("q")) st.q=q.get("q");
  const qi=document.getElementById("q"); if(qi) qi.value=st.q;
}

/* ---------- イベント ---------- */
document.addEventListener("click",e=>{
  const sg=e.target.closest("[data-sg]"); if(sg){ e.preventDefault(); pickSugg(+sg.dataset.sg); return; }
  if(!e.target.closest("#sugg")&&e.target.id!=="q") hideSugg();
  const c=e.target.closest("[data-type]"); if(c){ e.preventDefault(); location.href="products.html?type="+encodeURIComponent(c.dataset.type); return; }
  const r=e.target.closest("[data-region]"); if(r){ e.preventDefault(); location.href="products.html?region="+encodeURIComponent(r.dataset.region); return; }
  const pr=e.target.closest("[data-preset]"); if(pr){ Object.assign(prefOf(st.ftype),TPRESETS[st.ftype][+pr.dataset.preset].v); st.touched=true; renderFinderControls(); renderMap(); renderProducts(); return; }
  const ft=e.target.closest("[data-ft]"); if(ft){ st.ftype=ft.dataset.ft; st.touched=false; renderFinderControls(); renderMap(); return; }
  const sb=e.target.closest("[data-sub]"); if(sb){ st.sub=sb.dataset.sub; renderProducts(); return; }
  const fd=e.target.closest("[data-food]"); if(fd){ st.q=st.q===fd.dataset.food?"":fd.dataset.food; $("#q").value=st.q; renderProducts(); return; }
  if(e.target.closest("#pairBtn")){ location.href="products.html#foods"; return; }
  const p=e.target.closest("[data-p]"); if(p){ openProduct(p.dataset.p); return; }
  const b=e.target.closest("[data-b]"); if(b){ openBrewery(b.dataset.b); return; }
});
document.addEventListener("input",e=>{
  if(e.target.dataset.ax){ prefOf(st.ftype)[e.target.dataset.ax]=+e.target.value; st.touched=true; renderMap(); renderProducts(); }
  if(e.target.id==="q"){ st.q=e.target.value; renderProducts(); renderSugg(); }
});
$("#fType").addEventListener("change",e=>{ st.type=e.target.value; st.sub=""; renderCats(); renderProducts(); });
{ const mb=document.getElementById("moreBtn"); if(mb) mb.addEventListener("click",()=>{ st.limit=(st.limit||60)+60; renderProducts(); }); }
$("#fRegion").addEventListener("change",e=>{ st.region=e.target.value; renderRegions(); renderProducts(); });
$("#sort").addEventListener("change",e=>{ st.sort=e.target.value; renderProducts(); });
$("#clear").addEventListener("click",()=>{ st.type="";st.sub="";st.region="";st.q=""; $("#q").value=""; renderCats(); renderRegions(); renderToolbar(); renderProducts(); });
LANGS.forEach(l=>{ const b=document.getElementById("lang-"+l); if(b) b.addEventListener("click",()=>{ lang=l; renderAll(); document.activeElement&&document.activeElement.blur(); }); });
{ const mb=document.getElementById("menuBtn"), dr=document.getElementById("drawer");
  const close=()=>{ dr.hidden=true; mb.setAttribute("aria-expanded","false"); };
  mb.addEventListener("click",()=>{ const open=dr.hidden; dr.hidden=!open; mb.setAttribute("aria-expanded",String(open)); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  document.addEventListener("click",e=>{ if(!dr.hidden&&!e.target.closest("#drawer")&&!e.target.closest("#menuBtn")) close(); });
  dr.addEventListener("click",e=>{ if(e.target.closest("a")) close(); });
}

if(PAGE==="admin"&&typeof XLSX==="undefined"){ $("#drop").insertAdjacentHTML("beforeend",`<small style="color:var(--err)">${"Excel読込ライブラリを読み込めませんでした。ページを再読み込みしてください。"}</small>`); }
applyQuery(); loadData().then(()=>{ renderAll(); if(location.hash==="#foods"){ const f=document.getElementById("foods"); f&&f.scrollIntoView(); } if(location.hash==="#search"){ const q=document.getElementById("q"); q&&q.focus(); } });
window.__kura={parseWorkbook,DB:()=>DB,PUB:()=>PUB,DRAFT:()=>DRAFT,buildExport};
/* 検索候補のキーボード操作・フォーカス（2026/12/02） */
{ const qi=document.getElementById("q");
  if(qi&&document.getElementById("sugg")){
    qi.setAttribute("autocomplete","off"); qi.setAttribute("role","combobox"); qi.setAttribute("aria-controls","sugg"); qi.setAttribute("aria-expanded","false");
    qi.addEventListener("focus",renderSugg);
    qi.addEventListener("keydown",e=>{
      if(e.isComposing) return;
      if(e.key==="ArrowDown"){ if(moveSugg(1)) e.preventDefault(); }
      else if(e.key==="ArrowUp"){ if(moveSugg(-1)) e.preventDefault(); }
      else if(e.key==="Enter"){ if(SG.i>=0){ e.preventDefault(); pickSugg(SG.i); } else hideSugg(); }
      else if(e.key==="Escape") hideSugg();
    });
  } }
})();

// トップ画像のスライド（2026/11/18）：日本酒→焼酎→泡盛→ウイスキー→ジン→ビール→ワイン→梅酒
(function(){
  const first=document.querySelector(".hero3 .bg"); if(!first) return;
  const LIST=["hero-shochu.jpg","hero-awamori.jpg","hero-whisky.jpg","hero-gin.jpg","hero-beer.jpg","hero-wine.jpg","hero-umeshu.jpg"];
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start=()=>{
    const imgs=[first];
    LIST.forEach(f=>{ const im=new Image(); im.className="bg slide"; im.alt=""; im.decoding="async"; im.src="img/"+f; first.after(im); imgs.push(im); });
    // first.after で前に入るので、並びを LIST の順に直す
    imgs.slice(1).reverse().forEach(im=>first.after(im));
    first.classList.add("on"); let i=0;
    setInterval(()=>{
      if(document.hidden) return;
      let n=(i+1)%imgs.length, guard=0;
      while(!(imgs[n].complete&&imgs[n].naturalWidth)&&guard++<imgs.length) n=(n+1)%imgs.length;   // 読み込み途中の画像は飛ばす
      if(n===i) return;
      imgs[n].classList.add("on"); imgs[i].classList.remove("on"); i=n;
    },4000);
  };
  if(document.readyState==="complete") setTimeout(start,800); else addEventListener("load",()=>setTimeout(start,800));
})();

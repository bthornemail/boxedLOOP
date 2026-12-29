import assert from "node:assert";
const NAME = "יהוה";
const MATRES = [..."אהוי"];
const FINAL: Record<string, string> = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
const cp = (c: string) => c.codePointAt(0)!;
const without = (w: string, i: number) => [...w].filter((_, j) => j !== i).join("");
const stripPoints = (s: string) => s.replace(/[\u0591-\u05C7]/g, "");
const stripVowelsOnly = (s: string) =>
  s.normalize("NFD").replace(/[\u0591-\u05C0\u05C3-\u05C7]/g, "").normalize("NFC");
const fold = (w: string) => {
  if (!w) return w;
  const last = w.at(-1)!;
  const f = Object.keys(FINAL).find((k) => FINAL[k] === last);
  return f ? w.slice(0, -1) + f : w;
};
const verdict = (a: string, b: string) => {
  if (a === b) return "MIRROR";
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return short.length > 0 && long.startsWith(short) ? "MIRROR" : "RAISE";
};

type Check = { id: string; run: () => void };

const suite: Check[] = [
  {
    id: "I-232",
    run: () => {
      const ISH = "איש", ISHAH = "אשה", HAVVAH = "חוה";
      const common: string[][] = [];
      for (let i = 0; i < ISH.length; i++) {
        for (let j = 0; j < ISHAH.length; j++) {
          if (without(ISH, i) === without(ISHAH, j)) common.push([[...ISH][i]!, [...ISHAH][j]!]);
        }
      }
      assert.deepEqual(common, [["י", "ה"]]);
      assert.equal(without(ISH, 1), "אש");
      assert.equal(without(ISHAH, 2), "אש");
      assert.equal(verdict(NAME, "יה"), "MIRROR");
      assert.equal(verdict(NAME, "הי"), "RAISE");
      assert.equal("י" + "ה" + HAVVAH.slice(1), NAME);
      assert.equal("אברם".slice(0, 3) + "ה" + "אברם".slice(3), "אברהם");
      assert.equal("שרי".slice(0, 2) + "ה", "שרה");
      assert.equal("י" + "הושע", "יהושע");
    },
  },
  {
    id: "I-233",
    run: () => {
      const CLOSES = [5, 8, 13, 19, 23, 31];
      const day = (ref: string) => {
        const [ch, v] = ref.split(":").map(Number);
        return ch === 2 ? 7 : 1 + CLOSES.filter((c) => c < v!).length;
      };
      const days = (refs: string[]) => [...new Set(refs.map(day))];
      const SAID = ["1:3", "1:6", "1:9", "1:11", "1:14", "1:20", "1:24", "1:26", "1:28", "1:29"];
      const CALLED = ["1:5", "1:5", "1:8", "1:10", "1:10"];
      const SEPARATED = ["1:4", "1:6", "1:7", "1:14", "1:18"];
      const GOOD = ["1:4", "1:10", "1:12", "1:18", "1:21", "1:25"];
      const BLESSED = ["1:22", "1:28", "2:3"];
      const SEED_IN_ITSELF = ["1:11", "1:12"];
      assert.equal(SAID.length, 10);
      assert.deepEqual(days(CALLED), [1, 2, 3]);
      assert.deepEqual(days(SEPARATED), [1, 2, 4]);
      assert.equal(GOOD.filter((r) => day(r) === 2).length, 0);
      assert.equal(GOOD.filter((r) => day(r) === 3).length, 2);
      assert.deepEqual(days(SEED_IN_ITSELF), [3]);
      assert.deepEqual(days(BLESSED), [5, 6, 7]);
    },
  },
  {
    id: "I-234",
    run: () => {
      const V11: [number, string][] = [
        [4, "דשא"], [5, "עשב"], [6, "מזריע"], [7, "זרע"],
        [8, "עץ"], [9, "פרי"], [10, "עשה"], [11, "פרי"],
        [12, "למינו"], [14, "זרעו"], [15, "בו"],
      ];
      const V12: [number, string][] = [
        [2, "דשא"], [3, "עשב"], [4, "מזריע"], [5, "זרע"],
        [6, "למינהו"], [7, "ועץ"], [8, "עשה"], [9, "פרי"],
        [11, "זרעו"], [12, "בו"], [13, "למינהו"],
      ];
      const V29: [number, string][] = [
        [7, "עשב"], [8, "זרע"], [9, "זרע"], [19, "בו"],
        [20, "פרי"], [21, "עץ"], [22, "זרע"], [23, "זרע"], [26, "לאכלה"],
      ];
      const hasRoot = (w: string, r: string) => [...r].every((c) => w.includes(c));
      assert.ok(hasRoot("מזריע", "זרע") && !hasRoot("עשה", "זרע"));
      assert.equal(V11.filter(([, w]) => w === "פרי").length, 2);
      assert.equal(V12.filter(([, w]) => w === "פרי").length, 1);
      assert.equal(V29.filter(([, w]) => w === "מזריע").length, 0);
      assert.equal(V29.filter(([, w]) => w === "זרע").length, 4);
    },
  },
  {
    id: "I-235",
    run: () => {
      const stripVowels = (re: RegExp) => (s: string) =>
        s.toUpperCase().replace(/[^A-Z]/g, "").replace(re, "");
      const AEIOU = stripVowels(/[AEIOU]/g);
      const AEIOUY = stripVowels(/[AEIOUY]/g);
      const foldLat = (s: string) => s.replace(/J/g, "Y").replace(/V/g, "W");
      for (const f of ["YAHWEH", "YAH", "ADONAI", "THE LORD", "JAH", "JEHOVAH", "EL", "ELOHIM", "IOU", "1234"]) {
        assert.equal(verdict(AEIOUY("YHWH"), AEIOUY(f)), verdict(AEIOU("YHWH"), AEIOU(f)));
        assert.equal(verdict(AEIOUY("YHWH"), AEIOUY(foldLat(f))), verdict(AEIOU("YHWH"), foldLat(AEIOU(f))));
      }
      assert.deepEqual(MATRES.filter((c) => ![...NAME].includes(c)), ["א"]);
      for (const sub of ["אדני", "אלהים", "אל"]) assert.equal(sub[0], "א");
    },
  },
  {
    id: "I-236",
    run: () => {
      assert.notEqual(without("אדמה", 3), "אדם");
      assert.equal(fold(without("אדמה", 3)), "אדם");
      assert.deepEqual(
        [..."חוה"].map((c, i) => (c === "חיה"[i] ? "" : `${i}:${c}/${"חיה"[i]}`)).filter(Boolean),
        ["1:ו/י"],
      );
      assert.ok("חיה".endsWith("יה"));
      assert.deepEqual([..."הוא"].filter((c) => ![...NAME].includes(c)), ["א"]);
    },
  },
  {
    id: "I-237",
    run: () => {
      for (const [f, m] of Object.entries(FINAL)) {
        assert.equal(cp(m) - cp(f), 1);
      }
      assert.ok([...NAME].every((c) => !Object.values(FINAL).includes(c)));
      const OPEN_MARKS = ["1:5", "1:8", "1:13", "1:19", "1:23", "1:31", "2:3"];
      assert.equal(OPEN_MARKS.length, 7);
    },
  },
  {
    id: "I-238",
    run: () => {
      const V1_20: [number, string][] = [[2, "ישרצו"], [4, "שרץ"], [7, "ועוף"], [8, "יעופף"]];
      const idx = (w: string) => V1_20.find(([, x]) => x === w)![0];
      assert.ok(idx("ישרצו") < idx("שרץ"));
      assert.ok(idx("ועוף") < idx("יעופף"));
      const CREATED: [string, number, number][] = [["1:1", 0, 1], ["1:21", 5, 1], ["1:27", 6, 3], ["2:3", 7, 1]];
      assert.deepEqual(CREATED.map(([, d]) => d), [0, 5, 6, 7]);
    },
  },
  {
    id: "I-257+I-258",
    run: () => {
      const edge = [...NAME].map((_, i) => [...NAME].slice(0, i + 1).join(""));
      assert.deepEqual(edge, ["י", "יה", "יהו", "יהוה"]);
      assert.equal(verdict(NAME, "יהי".slice(0, 2)), "MIRROR");
      const jg = "אִישׁ אַרְכִי אֶפְּלָאשֵׁין אוֹתֵיאוֹשׁ".split(" ").map(stripPoints);
      assert.equal(jg[0], "איש");
      assert.equal(without(jg[0]!, 1), "אש");
    },
  },
  {
    id: "I-259+points",
    run: () => {
      const sheasani = stripPoints("שֶׁעָשַׂנִי");
      const asah = stripPoints("עָשָׂה");
      const ish = stripPoints("אִישׁ");
      const ishah = stripPoints("אִשָּׁה");

      assert.equal(sheasani, "שעשני");
      assert.equal(asah, "עשה");
      assert.equal(sheasani.slice(1, 3), asah.slice(0, 2));
      assert.ok(sheasani.startsWith("ש") && sheasani.endsWith("ני"));
      assert.equal(without(ish, 1), "אש");
      assert.equal(without(ishah, 2), "אש");

      assert.equal(stripPoints("שׁ"), "ש");
      assert.equal(stripPoints("שׂ"), "ש");
      assert.equal(stripPoints("עָשָׂה"), stripPoints("עָשָׁה"));

      assert.equal(stripVowelsOnly("שׁ"), "שׁ");
      assert.equal(stripVowelsOnly("שׂ"), "שׂ");
      assert.notEqual(stripVowelsOnly("שׁ"), stripVowelsOnly("שׂ"));
      assert.equal(stripVowelsOnly("שֶׁעָשַׂנִי"), "שׁעשׂני");
      assert.equal(stripVowelsOnly("עָשָׂה"), "עשׂה");
      assert.notEqual(stripVowelsOnly("עָשָׂה"), stripVowelsOnly("עָשָׁה"));

      for (const [f, m] of Object.entries(FINAL)) {
        assert.equal(cp(m) - cp(f), 1);
        assert.equal(stripPoints(`${f}\u05B8`), f);
        assert.equal(stripPoints(`${m}\u05B8`), m);
        assert.equal(stripVowelsOnly(`${f}\u05B8`), f);
        assert.equal(stripVowelsOnly(`${m}\u05B8`), m);
      }
      assert.equal(fold(""), "");
      assert.equal(fold(stripPoints("אֲדָמ\u05B8")), "אדם");
    },
  },
];

for (const check of suite) check.run();
console.log(`I-259: full roll-up passed (${suite.length}/${suite.length} modules holding)`);

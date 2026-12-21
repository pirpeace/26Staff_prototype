/* ============ DATA ============ */
const DATE = "ส. 19 ธ.ค. 2569";
const ST = { shabu: { name: "ร้านชาบู", c: "#FA4E00" }, bbq: { name: "ร้านปิ้งย่าง", c: "#49251E" } };
const STORES = ["shabu", "bbq"];
const EMP = [
  { id: 1, n: "มายด์ เมะโลดี้", s: "shabu", p: "ผัก", t: "reg", sk: { ผัก: 5, ซูชิ: 3, ทะเล: 4 }, ten: 16 },
  { id: 2, n: "กิตติ ใจงาม", s: "shabu", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 4, ต้อนรับ: 3 }, ten: 7 },
  { id: 3, n: "ธนพล ศรีสุข", s: "shabu", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 4, แคชเชียร์: 3, ต้อนรับ: 4 }, ten: 9 },
  { id: 4, n: "อนุชา แก้วมณี", s: "shabu", p: "ผัก", t: "reg", sk: { ผัก: 4, ซูชิ: 4 }, ten: 22 },
  { id: 5, n: "ปวีณา ทองดี", s: "shabu", p: "ต้อนรับ", t: "reg", sk: { ต้อนรับ: 5, แคชเชียร์: 4, เสิร์ฟ: 3 }, ten: 12 },
  { id: 6, n: "วรรณา ศรีงาม", s: "shabu", p: "ซูชิ", t: "reg", sk: { ซูชิ: 5, ผัก: 3 }, ten: 30 },
  { id: 7, n: "สมหญิง รักดี", s: "shabu", p: "เสิร์ฟ", t: "pt", sk: { ซูชิ: 4, เสิร์ฟ: 3 }, ten: 5 },
  { id: 8, n: "ภูมิ ใจกล้า", s: "shabu", p: "ล้างจาน", t: "pt", sk: { ล้างจาน: 4, เสิร์ฟ: 2 }, ten: 4 },
  { id: 9, n: "เจน สายใจ", s: "shabu", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 3, ต้อนรับ: 3 }, ten: 3 },
  { id: 10, n: "ณัฐวุฒิ บุญมา", s: "shabu", p: "ทะเล", t: "reg", sk: { ทะเล: 4, ผัก: 3, ล้างจาน: 3 }, ten: 14 },
  { id: 11, n: "นภา ดวงแก้ว", s: "shabu", p: "แคชเชียร์", t: "pt", sk: { แคชเชียร์: 5, ต้อนรับ: 4 }, ten: 11 },
  { id: 12, n: "ต้น ประเสริฐ", s: "shabu", p: "ล้างจาน", t: "pt", sk: { ล้างจาน: 3, ทะเล: 2 }, ten: 2 },
  { id: 13, n: "พิมพ์ชนก แสงดาว", s: "bbq", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 5, ต้อนรับ: 4 }, ten: 10 },
  { id: 14, n: "ชัยวัฒน์ ทองคำ", s: "bbq", p: "สไลซ์", t: "pt", sk: { สไลซ์: 4, ซูชิ: 2, ทะเล: 3 }, ten: 8 },
  { id: 15, n: "ธีรภัทร มั่นคง", s: "bbq", p: "ทะเล", t: "reg", sk: { ทะเล: 5, สไลซ์: 4, ผัก: 3 }, ten: 26 },
  { id: 16, n: "อรอุมา สุขใจ", s: "bbq", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 4, แคชเชียร์: 3 }, ten: 6 },
  { id: 17, n: "ก้อง มีชัย", s: "bbq", p: "สไลซ์", t: "pt", sk: { สไลซ์: 4, ล้างจาน: 3 }, ten: 9 },
  { id: 18, n: "ศุภชัย ใจเย็น", s: "bbq", p: "ล้างจาน", t: "reg", sk: { ล้างจาน: 4, สไลซ์: 3 }, ten: 18 },
  { id: 19, n: "ดาว ศรีสวัสดิ์", s: "bbq", p: "ต้อนรับ", t: "pt", sk: { ต้อนรับ: 4, เสิร์ฟ: 4 }, ten: 7 },
  { id: 20, n: "บอส อินทร์แก้ว", s: "bbq", p: "สไลซ์", t: "pt", sk: { สไลซ์: 3, เสิร์ฟ: 3, ทะเล: 2 }, ten: 3 },
  { id: 21, n: "แพร วงศ์ใหญ่", s: "bbq", p: "แคชเชียร์", t: "reg", sk: { แคชเชียร์: 5, ต้อนรับ: 4 }, ten: 20 },
  { id: 22, n: "เอก ทองแท้", s: "bbq", p: "เสิร์ฟ", t: "pt", sk: { เสิร์ฟ: 3, ล้างจาน: 3 }, ten: 4 },
];
const E = (id) => EMP.find((e) => e.id === id);
const ME = 3; // logged-in employee
const POS = {
  shabu: [
    ["แคชเชียร์", "16:00–22:00", 1],
    ["ซูชิ", "16:00–22:00", 2],
    ["เสิร์ฟ", "16:00–22:00", 4],
    ["ต้อนรับ", "16:00–22:00", 1],
    ["ผัก", "10:00–16:00", 2],
    ["ทะเล", "10:00–16:00", 1],
    ["สไลซ์", "10:00–16:00", 0],
    ["ของทอด", "16:00–22:00", 0],
    ["ล้างจาน", "10:00–16:00", 2],
    ["ซัพล้าง", "16:00–22:00", 0],
    ["ดูแลบาร์", "16:00–22:00", 0],
    ["ด้านหน้า", "16:00–22:00", 0],
    ["จัดของ", "10:00–16:00", 0],
  ],
  bbq: [
    ["แคชเชียร์", "17:00–23:00", 1],
    ["ซูชิ", "17:00–23:00", 0],
    ["เสิร์ฟ", "17:00–23:00", 3],
    ["ต้อนรับ", "17:00–23:00", 1],
    ["ผัก", "11:00–17:00", 0],
    ["ทะเล", "11:00–17:00", 2],
    ["สไลซ์", "17:00–23:00", 3],
    ["ของทอด", "17:00–23:00", 0],
    ["ล้างจาน", "17:00–23:30", 1],
    ["ซัพล้าง", "17:00–23:00", 0],
    ["ดูแลบาร์", "17:00–23:00", 0],
    ["ด้านหน้า", "17:00–23:00", 0],
    ["จัดของ", "11:00–17:00", 0],
  ],
};
const INIT = {
  shabu: {
    แคชเชียร์: [11],
    ซูชิ: [6],
    เสิร์ฟ: [2, 3, 9],
    ต้อนรับ: [5],
    ผัก: [1, 4],
    ทะเล: [10],
    สไลซ์: [],
    ของทอด: [],
    ล้างจาน: [8, 12],
    ซัพล้าง: [],
    ดูแลบาร์: [],
    ด้านหน้า: [],
    จัดของ: [],
  },
  bbq: {
    แคชเชียร์: [21],
    ซูชิ: [],
    เสิร์ฟ: [13, 16, 22],
    ต้อนรับ: [19],
    ผัก: [],
    ทะเล: [15],
    สไลซ์: [14, 17],
    ของทอด: [],
    ล้างจาน: [18],
    ซัพล้าง: [],
    ดูแลบาร์: [],
    ด้านหน้า: [],
    จัดของ: [],
  },
};
/* ---- +50 employees (generated, deterministic) ---- */
const FN = [
  "กานต์",
  "ขวัญ",
  "จิรา",
  "ชนก",
  "ฐิติ",
  "ณิชา",
  "ทิพย์",
  "ธารา",
  "นัท",
  "บุ๊ค",
  "ปาล์ม",
  "ฝน",
  "พลอย",
  "ฟ้า",
  "มิ้นท์",
  "ยุ้ย",
  "รุ้ง",
  "ลูกตาล",
  "วิว",
  "ศร",
  "สายไหม",
  "หลิว",
  "อิงค์",
  "แอน",
  "โอ๊ต",
  "กอล์ฟ",
  "เคน",
  "จ๊อบ",
  "ชาย",
  "ต่อ",
  "เต้",
  "ไทม์",
  "นนท์",
  "บาส",
  "เบียร์",
  "ปอนด์",
  "พีท",
  "ฟิล์ม",
  "ภู",
  "มาร์ค",
  "ยิม",
  "เล็ก",
  "วิน",
  "เสือ",
  "หนึ่ง",
  "อาร์ม",
  "เอิร์ธ",
  "โจ้",
  "ไอซ์",
  "ตูน",
];
const LN = [
  "สุขสวัสดิ์",
  "รุ่งเรือง",
  "ทองมา",
  "ศรีวงศ์",
  "แก้วใส",
  "บุญเกิด",
  "จันทร์หอม",
  "พรหมมา",
  "สายทอง",
  "ใจบุญ",
  "มีสุข",
  "วงศ์สวัสดิ์",
  "อินทร์จันทร์",
  "คำแสน",
  "ปัญญาดี",
  "ชัยมงคล",
  "สมบูรณ์",
  "เพชรรัตน์",
  "บัวทอง",
  "นาคสวัสดิ์",
  "ทองประเสริฐ",
  "กิจเจริญ",
  "ศรีสุวรรณ",
  "แสงทอง",
  "พูลผล",
  "อ่อนศรี",
  "มณีวงศ์",
  "ดีเลิศ",
  "ธนากร",
  "ศักดิ์ดี",
  "รักษ์ไทย",
  "วัฒนา",
  "ประเสริฐสุข",
  "บุญมี",
  "สิทธิชัย",
  "เรืองศรี",
  "ทองดี",
  "ปิ่นแก้ว",
  "จิตดี",
  "สุวรรณศรี",
  "อุดมสุข",
  "กาญจนา",
  "ศรีเมือง",
  "ทองอยู่",
  "มงคลชัย",
  "วิเศษ",
  "พงษ์ไทย",
  "นิลสุวรรณ",
  "ชื่นใจ",
  "แก้วกล้า",
];
const NEWPOS = {
  shabu: { แคชเชียร์: 2, ซูชิ: 3, เสิร์ฟ: 9, ต้อนรับ: 3, ผัก: 3, ทะเล: 3, สไลซ์: 3, ของทอด: 3, ล้างจาน: 3, ซัพล้าง: 2, ดูแลบาร์: 2, ด้านหน้า: 2, จัดของ: 2 },
  bbq: { แคชเชียร์: 1, ซูชิ: 2, เสิร์ฟ: 8, ต้อนรับ: 3, ผัก: 2, ทะเล: 3, สไลซ์: 4, ของทอด: 3, ล้างจาน: 3, ซัพล้าง: 2, ดูแลบาร์: 2, ด้านหน้า: 2, จัดของ: 2 },
};
const ADDNEED = {
  shabu: { แคชเชียร์: 1, ซูชิ: 2, เสิร์ฟ: 5, ต้อนรับ: 2, ผัก: 2, ทะเล: 2, สไลซ์: 2, ของทอด: 2, ล้างจาน: 2, ซัพล้าง: 1, ดูแลบาร์: 1, ด้านหน้า: 1, จัดของ: 1 },
  bbq: { แคชเชียร์: 1, ซูชิ: 1, เสิร์ฟ: 5, ต้อนรับ: 2, ผัก: 1, ทะเล: 2, สไลซ์: 3, ของทอด: 2, ล้างจาน: 2, ซัพล้าง: 1, ดูแลบาร์: 1, ด้านหน้า: 1, จัดของ: 1 },
};
const EXTRANEED = { shabu: { ดูแลบาร์: 1 }, bbq: { ของทอด: 1 } };
{
  let k = 0,
    id = 23;
  for (const s of STORES) {
    const all = POS[s].map((x) => x[0]);
    for (const [p, n] of Object.entries(NEWPOS[s]))
      for (let j = 0; j < n; j++, k++, id++) {
        const sk = { [p]: 3 + ((id * 7) % 3) };
        const sec = all[(id * 5 + j) % all.length];
        if (sec !== p) sk[sec] = 2 + ((id * 3) % 3);
        const t = id % 3 === 0 || (["ผัก", "ทะเล", "แคชเชียร์", "จัดของ"].includes(p) && id % 2 === 0) ? "reg" : "pt";
        EMP.push({ id, n: FN[k % 50] + " " + LN[(k * 7 + (k >= 50 ? 13 : 0)) % 50], s, p, t, sk, ten: 1 + ((id * 11) % 30) });
        if (j < ADDNEED[s][p]) INIT[s][p].push(id);
      }
  }
}
POS.shabu = POS.shabu.map(([p, t, n]) => [p, t, n + ADDNEED.shabu[p] + (EXTRANEED.shabu[p] || 0)]);
POS.bbq = POS.bbq.map(([p, t, n]) => [p, t, n + ADDNEED.bbq[p] + (EXTRANEED.bbq[p] || 0)]);
const SCH = {};
STORES.forEach((s) => {
  SCH[s] = {};
  POS[s].forEach(([p, t, n]) => (SCH[s][p] = { need: n, time: t, a: [...INIT[s][p]] }));
});
const shiftOf = (t) => (parseInt(t) < 15 ? "เช้า" : "เย็น");
const EVENTS = [
  { id: 1, s: "shabu", emp: 2, p: "เสิร์ฟ", kind: "ลาป่วยกะทันหัน", note: "แจ้ง 14:10 · มีใบรับรองแพทย์", done: false, sub: null },
  { id: 2, s: "bbq", emp: 16, p: "เสิร์ฟ", kind: "ขาดงานกะทันหัน", note: "ติดต่อไม่ได้ตั้งแต่ 15:00", done: false, sub: null },
];
const LOG = []; // adjustment log
const ATT = {
  1: { in: "09:52", st: "ok" },
  4: { in: "09:55", st: "ok" },
  10: { in: "09:58", st: "ok" },
  8: { in: "09:50", st: "ok" },
  12: { in: "10:04", st: "late", min: 4 },
  15: { in: "10:57", st: "ok" },
  5: { in: "15:45", st: "ok" },
  9: { in: "16:12", st: "late", min: 12 },
  11: { in: "15:50", st: "ok" },
  6: { in: "15:48", st: "ok" },
  3: { st: "none" },
  19: { st: "none" },
  13: { st: "none" },
  22: { st: "none" },
  14: { st: "none" },
  17: { st: "none" },
  18: { st: "none" },
  21: { st: "none" },
  2: { st: "leave" },
  16: { st: "absent" },
};
const HIST3 = [
  { d: "ศ. 18 ธ.ค. 2569", sh: "เช้า", in: "09:54", out: "16:03", h: 6.1, st: "ok" },
  { d: "พฤ. 17 ธ.ค. 2569", sh: "เช้า", in: "10:08", out: "16:00", h: 5.9, st: "late", min: 8 },
  { d: "พ. 16 ธ.ค. 2569", sh: "—", st: "off" },
  { d: "อ. 15 ธ.ค. 2569", sh: "เย็น", in: "15:57", out: "22:05", h: 6.1, st: "ok" },
  { d: "จ. 14 ธ.ค. 2569", sh: "เย็น", in: "15:55", out: "22:02", h: 6.1, st: "ok" },
  { d: "อา. 13 ธ.ค. 2569", sh: "เช้า", in: "10:15", out: "16:01", h: 5.8, st: "late", min: 15 },
];
const LEAVES = [
  { id: 1, emp: 2, type: "ลาป่วย", date: "ส. 19 ธ.ค. 2569", time: "ทั้งกะ (16:00–22:00)", reason: "ไข้หวัด มีใบรับรองแพทย์", sub: null, st: "ack" },
  { id: 2, emp: 7, type: "ลากิจ", date: "อ. 22 ธ.ค. 2569", time: "16:00–19:00", reason: "ไปทำบัตรประชาชน", sub: 9, st: "new" },
  { id: 3, emp: 17, type: "ลาพักร้อน", date: "ศ. 25 – ส. 26 ธ.ค. 2569", time: "ทั้งกะ", reason: "กลับบ้านต่างจังหวัด", sub: null, st: "new" },
  { id: 4, emp: 11, type: "ลาป่วย", date: "จ. 21 ธ.ค. 2569", time: "ทั้งกะ", reason: "นัดหมอฟัน", sub: 5, st: "new" },
  { id: 5, emp: 3, type: "ลากิจ", date: "พ. 10 ธ.ค. 2569", time: "16:00–18:00", reason: "ธุระที่มหาวิทยาลัย", sub: 9, st: "ack" },
];
// trends (last 7 days, % กำลังคน / % ตรงเวลา / % ลา / % ขาด)
const DAYS = ["13", "14", "15", "16", "17", "18", "19"];
const TR = {
  shabu: { man: [92, 95, 90, 96, 93, 94, 0], on: [88, 91, 86, 93, 90, 92, 0], lv: [4, 3, 6, 2, 5, 3, 0], ab: [2, 1, 3, 0, 1, 2, 0] },
  bbq: { man: [90, 88, 93, 91, 95, 92, 0], on: [85, 87, 90, 88, 92, 89, 0], lv: [5, 6, 3, 4, 2, 4, 0], ab: [3, 4, 2, 2, 1, 2, 0] },
};
const PERIOD = { week: { shabu: [94, 90, 4, 96], bbq: [92, 88, 5, 93] }, month: { shabu: [93, 89, 5, 95], bbq: [91, 87, 6, 92] } };
// pay
const RATE = 38;
const PR = { 2: 40, 3: 38, 7: 38, 8: 38, 9: 38, 11: 42, 12: 38, 13: 38, 14: 40, 16: 38, 17: 40, 19: 40, 20: 38, 22: 38 };
const prate = (id) => PR[id] ?? [38, 40, 38, 42, 38, 40, 45][id % 7];
const AV = {
  1: "จ อ",
  2: "ศ ส อา",
  3: "อ พ อา",
  4: "พฤ ศ",
  5: "จ ส",
  6: "อา",
  7: "จ พฤ",
  8: "อ ศ ส",
  9: "อ พ ส",
  10: "จ ศ",
  11: "พ พฤ",
  12: "อ ส อา",
  13: "อ พ",
  14: "ศ ส",
  15: "จ อ",
  16: "พฤ",
  17: "จ อ",
  18: "ศ ส อา",
  19: "จ อ ส",
  20: "ศ ส",
  21: "พ",
  22: "อ ศ ส",
};
const wdays = (d) => (d.match(/(อา|พฤ|จ|อ|พ|ศ|ส)\./g) || []).map((x) => x.slice(0, -1));
const avDays = (id) => (AV[id] ? AV[id].split(" ") : ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"].filter((w, j) => (id + j) % 3 !== 0));
const avOn = (id, d) => wdays(d).every((w) => avDays(id).includes(w));
const PH = { 2: 27.5, 3: 32, 7: 18.5, 8: 33, 9: 12, 11: 28, 12: 24, 13: 36, 14: 26.5, 16: 21, 17: 24, 19: 29.5, 20: 16, 22: 20 };
const SAL = { 1: 12000, 4: 12500, 5: 11500, 6: 12800, 10: 11800, 15: 12500, 18: 11500, 21: 12000 };
const RH = { 1: 196, 4: 188, 5: 180, 6: 192, 10: 176, 15: 200, 18: 184, 21: 182 };
const LATE = { 3: 20, 9: 30, 16: 10, 17: 10, 4: 50, 18: 30 };
const BRK = { 8: [{ item: "ถ้วยน้ำจิ้มเซรามิก 2 ใบ", amt: 50, date: "17 ธ.ค." }], 18: [{ item: "แก้วเบียร์ 3 ใบ", amt: 120, date: "2 ธ.ค." }] };
const MISS = { 2: "ไม่มีเวลาออก ศ. 18 ธ.ค.", 9: "ไม่มีเวลาเข้า พฤ. 17 ธ.ค.", 10: "ไม่มีเวลาออก พ. 9 ธ.ค." };
const PAYHIST = {
  pt: [
    ["8–14 พ.ย.", 8120],
    ["15–21 พ.ย.", 8640],
    ["22–28 พ.ย.", 8910],
    ["29 พ.ย.–5 ธ.ค.", 8370],
    ["6–12 ธ.ค.", 8780],
  ],
  reg: [
    ["ก.ค.", 95300],
    ["ส.ค.", 95900],
    ["ก.ย.", 96400],
    ["ต.ค.", 96100],
    ["พ.ย.", 96550],
  ],
};
const PAID = { pt: false, reg: false };
const SCALE_HIST = () => {
  for (const T of ["pt", "reg"]) {
    const cur = EMP.filter((e) => e.t === T).reduce((a, e) => a + (T === "pt" ? (PH[e.id] || 0) * prate(e.id) : SAL[e.id] || 0), 0);
    const f = [0.93, 0.97, 0.99, 0.95, 0.98];
    PAYHIST[T] = PAYHIST[T].map((h, i) => [h[0], Math.round((cur * f[i]) / 10) * 10]);
  }
};
const RAISES = [
  {
    id: 1,
    emp: 13,
    from: "38 ฿/ชม.",
    to: "42 ฿/ชม. (+10.5%)",
    why: "ผ่านเกณฑ์ครบ 3 ข้อ ทักษะ 4.6 แต้มเข้างาน 95",
    st: "mgr",
    crit: ["ทักษะ 4.6", "แต้มเข้างาน 95", "อายุงาน 10 เดือน"],
  },
  {
    id: 2,
    emp: 15,
    from: "12,500 ฿/เดือน",
    to: "13,300 ฿/เดือน (+6.4%)",
    why: "หัวหน้าทะเล ทักษะ 4.8 สอนงานน้องใหม่",
    st: "exec",
    crit: ["ทักษะ 4.8", "แต้มเข้างาน 97", "อายุงาน 26 เดือน"],
    by: "กมลชนก ใจดี",
    at: "13:05",
  },
  {
    id: 3,
    emp: 4,
    from: "12,500 ฿/เดือน",
    to: "13,200 ฿/เดือน (+5.6%)",
    why: "ผ่านเกณฑ์ครบ 3 ข้อ ทักษะ 4.5 แต้มเข้างาน 96",
    st: "approved",
    crit: ["ทักษะ 4.5", "แต้มเข้างาน 96", "อายุงาน 22 เดือน"],
    by: "กมลชนก ใจดี",
    at: "เมื่อวาน 18:40",
  },
];
EMP.filter((e) => e.id > 22).forEach((e) => {
  if (e.t === "pt") PH[e.id] = 16 + ((e.id * 13) % 21);
  else {
    SAL[e.id] = 11000 + ((e.id * 7) % 6) * 500;
    RH[e.id] = 168 + ((e.id * 5) % 32);
  }
  if (e.id % 9 === 0) LATE[e.id] = 10 + (e.id % 3) * 10;
  const ps = posOf0(e.id);
  if (ps) {
    const st = parseInt(SCH[ps.s][ps.p].time);
    if (st < 15)
      ATT[e.id] = e.id % 11 === 0 ? { in: "10:0" + ((e.id % 9) + 1), st: "late", min: (e.id % 9) + 1 } : { in: "09:" + (40 + (e.id % 19)), st: "ok" };
    else if (ps.s === "shabu" && e.id % 2 === 0) ATT[e.id] = { in: "15:" + (30 + (e.id % 25)), st: "ok" };
    else ATT[e.id] = { st: "none" };
  }
});
function posOf0(id) {
  for (const s of STORES) for (const p in SCH[s]) if (SCH[s][p].a.includes(id)) return { s, p };
  return null;
}
// evaluation
const SKN = {
  shabu: ["ความรู้เมนู & น้ำซุป 4 สูตร", "ความเร็วในการบริการ / จัดจาน", "ความสะอาด & สุขอนามัย", "การดูแลลูกค้า", "การทำงานเป็นทีม"],
  bbq: ["ความรู้ชนิดเนื้อ & การหมัก", "การดูแลเตาถ่าน & ความปลอดภัย", "ความเร็วในการบริการ / เตรียม", "ความสะอาด & สุขอนามัย", "การทำงานเป็นทีม"],
};
const ATS = {}; // attendance stats per month
const EV = {};
SCALE_HIST();
EMP.forEach((e) => {
  const r = (k) => (e.id * 7 + k * 3) % 3;
  const base = e.id === 1 ? [5, 4, 4, 5, 5] : e.id === 13 ? [5, 4, 5, 4, 5] : [3, 4, 3, 4, 4].map((v, k) => Math.min(5, v + ((e.id + k) % 2)));
  const mk = (st) => ({ prev: st === e.s ? base : null, cur: st === e.s ? base.slice() : [0, 0, 0, 0, 0] });
  EV[e.id] = {
    shabu: mk("shabu"),
    bbq: mk("bbq"),
    st: [3, 5, 6, 11, 15, 18, 21].includes(e.id) ? "done" : [4].includes(e.id) ? "draft" : "todo",
    fb: "",
    reason: {},
    warn: e.id === 12 ? 1 : 0,
    hist: ["พ.ย. 2569", "ต.ค. 2569", "ก.ย. 2569"].map((m, i) => ({ m, avg: Math.max(2.8, base.reduce((a, b) => a + b, 0) / 5 - 0.15 * (i + 1)).toFixed(1) })),
  };
  ATS[e.id] = { on: 22 - r(1), late: r(2), sick: e.id === 2 ? 1 : r(3) > 1 ? 1 : 0, abs: e.id === 16 ? 1 : 0, help: [1, 3, 14].includes(e.id) ? 1 : 0 };
});
EV[1].bbq.cur = [4, 4, 3, 5, 5];
EV[1].bbq.prev = null;
EV[3].fb = "บริการลูกค้าดี ยิ้มแย้ม ควรฝึกเรื่องแคชเชียร์เพิ่ม";
ATS[1] = { on: 24, late: 1, sick: 1, abs: 0, help: 1 };
ATS[13] = { on: 25, late: 0, sick: 0, abs: 0, help: 0 };
ATS[3].late = 3;
ATS[12].late = 5;
ATS[7].sick = 5;
ATS[16].abs = 3;
const PRIO = new Set([1, 2, 7, 13]);
const MSGS = [
  {
    id: 1,
    text: "ร้านปิ้งย่างขาดคนตำแหน่งสไลซ์ ช่วยหาคนเพิ่มก่อน 17:00 ด้วยครับ",
    row: "— ตำแหน่งว่าง — · สไลซ์ (ร้านปิ้งย่าง)",
    act: "จัดคนเพิ่ม",
    s: "bbq",
    at: "14:35",
    st: "unread",
  },
  {
    id: 2,
    text: "สัปดาห์นี้ค่าแรงพาร์ทไทม์ร้านชาบูสูงขึ้น รบกวนตรวจชั่วโมงที่ไม่ครบก่อนยืนยันจ่าย",
    row: "ค่าแรงพาร์ทไทม์ · ร้านชาบู",
    act: "ตรวจสอบเวลา",
    s: "shabu",
    target: "pay",
    at: "11:20",
    st: "read",
  },
];
const msgGo = (m) =>
  m.target === "pay"
    ? `go('pay')`
    : m.target === "none"
      ? ""
      : m.act === "ตรวจสอบเวลา" || m.act === "ติดตามการเข้างาน"
        ? `go('att',{store:'${m.s}'})`
        : `go('sched',{schedStore:'${m.s}',schedTab:'${m.act === "หาคนแทน" ? "adjust" : "alloc"}'})`;
const MST = { unread: ["warn", "ยังไม่อ่าน"], read: ["info", "อ่านแล้ว"], done: ["ok", "ดำเนินการแล้ว"] };
function msgSet(id, st) {
  const m = MSGS.find((x) => x.id === id);
  if (m.st !== "done" || st === "done") m.st = st;
  render();
}
function openMsg(id) {
  const m = MSGS.find((x) => x.id === id);
  if (m.st === "unread") m.st = "read";
  S.modal = null;
  const g = msgGo(m);
  render();
  if (g) eval(g);
}
let REM = [30, 15, 10];
let REMON = { 30: true, 15: true, 10: true };
const REMOPT = [60, 45, 30, 20, 15, 10, 5];
function ruleSave() {
  Object.assign(RULES, S.ruleDraft);
  S.ruleDraft = null;
  S.modal = null;
  render();
  M({ t: "ok", title: "บันทึกกฎของร้านแล้ว", desc: "ระบบคำนวณสถานะความเสี่ยงของพนักงานใหม่ตามกฎนี้" });
}
function remSave() {
  const d = [...new Set(S.remDraft.map(Number))].sort((a, b) => b - a);
  if (d.length < S.remDraft.length) return toast("เวลาเตือนซ้ำกัน กรุณาเลือกใหม่");
  REM = d;
  REMON = {};
  d.forEach((m) => (REMON[m] = true));
  S.remDraft = null;
  S.modal = null;
  render();
  M({ t: "ok", title: "บันทึกการตั้งเวลาเตือนแล้ว", desc: "พนักงานทุกคนจะได้รับแจ้งเตือน " + d.length + " ครั้ง ก่อนเข้ากะ " + d.join(" / ") + " นาที" });
}
const remTxt = () => REM.join(" / ") + " นาที";
const NOWM = 15 * 60 + 51;
const toM = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fromM = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
function myRem() {
  const st = toM(myShift.time.slice(0, 5));
  const inn = ["ok", "late"].includes((ATT[ME] || {}).st);
  return REM.filter((m) => REMON[m]).map((m) => ({ m, at: fromM(st - m), sent: NOWM >= st - m, skip: inn }));
}
function empNoti() {
  const r = myRem()
    .filter((x) => x.sent && !x.skip)
    .reverse()
    .map((x) => ({
      t: `อีก ${x.m} นาทีถึงเวลาเข้ากะ`,
      d: `กะเย็น ${myShift.time} · ${ST[myShift.s].name} · ${myShift.p} · อย่าลืมบันทึกเข้างาน`,
      time: "วันนี้ " + x.at,
      rem: 1,
    }));
  const rk = ruleRisk(ME).map((x) => ({
    t: x.lv === "fire" ? "⚠ เสี่ยงโดนเลิกจ้าง" : x.lv === "ded" ? "⚠ เสี่ยงโดนหักเงิน" : "ใกล้เกินกฎของร้าน",
    d: x.msg,
    time: "เดือนนี้",
    risk: x.lv,
  }));
  return [...rk, ...r, ...NOTI];
}
function mgrUrgent() {
  const L = [];
  EVENTS.filter((e) => !e.done).forEach((e) => {
    const ab = e.kind.includes("ขาด");
    L.push({
      k: ab ? "ขาด" : "ลา",
      c: ab ? "warn" : "or",
      t: `${E(e.emp).n} ${e.kind}`,
      d: `${ST[e.s].name} · ${e.p} · ${e.note}`,
      act: "หาคนแทน",
      go: `go('sched',{schedStore:'${e.s}',schedTab:'adjust'})`,
    });
  });
  LEAVES.filter((l) => l.st === "new").forEach((l) => {
    const e = E(l.emp);
    L.push({
      k: "ลา",
      c: "or",
      t: `${e.n} แจ้งลา ${l.date}`,
      d: `${ST[e.s].name} · ${e.p} · ${l.time}${l.sub ? "" : " · ยังไม่มีคนแทน"}`,
      act: "ดูการแจ้งลา",
      go: `go('leave')`,
    });
  });
  STORES.forEach((s) => {
    const sh = Object.keys(SCH[s]).filter((p) => eff(s, p).length < SCH[s][p].need);
    if (sh.length)
      L.push({
        k: "ตำแหน่งว่าง",
        c: "or",
        t: `${ST[s].name} ตำแหน่งว่าง ${sh.length} ตำแหน่ง`,
        d: sh.map((p) => `${p} ขาด ${SCH[s][p].need - eff(s, p).length}`).join(" · "),
        act: "จัดคนเพิ่ม",
        go: `go('sched',{schedStore:'${s}',schedTab:'alloc'})`,
      });
  });
  return L;
}
const RULES = {
  late: { l: "มาสาย", u: "ครั้ง", lim: 3, fire: 6, pen: "หักครั้งละ 50 ฿" },
  abs: { l: "ขาดงาน", u: "ครั้ง", lim: 0, fire: 3, pen: "หักค่าแรงวันนั้น + ใบเตือน" },
  leave: { l: "ลา (ป่วย / กิจ)", u: "วัน", lim: 4, fire: 8, pen: "หักค่าแรงวันที่ลาเกิน" },
};
const RLV = { ok: 0, warn: 1, ded: 2, fire: 3 };
const RLB = { warn: ["mu", "ใกล้เกินกำหนด"], ded: ["or", "เสี่ยงโดนหักเงิน"], fire: ["fire", "เสี่ยงโดนเลิกจ้าง"] };
const rcnt = (id, k) => {
  const a = ATS[id] || {};
  return k === "late" ? a.late || 0 : k === "abs" ? a.abs || 0 : (a.sick || 0) + (a.biz || 0);
};
function ruleRisk(id) {
  return Object.entries(RULES)
    .map(([k, r]) => {
      const c = rcnt(id, k);
      let lv = "ok",
        msg = "";
      if (c >= r.fire) {
        lv = "fire";
        msg = `${r.l} ${c} ${r.u} ครบเกณฑ์พิจารณาเลิกจ้าง (${r.fire} ${r.u}/เดือน)`;
      } else if (c > r.lim) {
        lv = "ded";
        msg = `${r.l} ${c} ${r.u} เกินกำหนด ${c - r.lim} ${r.u} · ${r.pen}${r.fire - c === 1 ? ` · อีก 1 ${r.u}เสี่ยงโดนเลิกจ้าง` : ""}`;
      } else if (r.lim > 0 && c === r.lim) {
        lv = "warn";
        msg = `${r.l}ครบ ${c}/${r.lim} ${r.u}แล้ว · ครั้งต่อไป${r.pen}`;
      }
      return { k, c, lv, msg, r };
    })
    .filter((x) => x.lv !== "ok");
}
const riskOf = (id) => ruleRisk(id).reduce((m, x) => (RLV[x.lv] > RLV[m] ? x.lv : m), "ok");
const riskBd = (id) => {
  const l = riskOf(id);
  return l === "ok" ? "" : `<button class="rbtn" onclick="event.stopPropagation();M({t:'rulecase',id:${id}})">${bd(...RLB[l])}</button>`;
};
const riskList = (lvls = ["ded", "fire"]) => EMP.filter((e) => lvls.includes(riskOf(e.id))).sort((a, b) => RLV[riskOf(b.id)] - RLV[riskOf(a.id)]);
function mgrRules() {
  return riskList().map((e) => {
    const l = riskOf(e.id);
    return {
      k: RLB[l][1],
      c: l === "fire" ? "fire" : "or",
      t: `${e.n} เกินกฎของร้าน`,
      d: ruleRisk(e.id)
        .filter((x) => x.lv !== "warn")
        .map((x) => x.msg)
        .join(" · "),
      act: "ดูรายละเอียด",
      go: `M({t:'rulecase',id:${e.id}})`,
      keep: 1,
    };
  });
}
function mgrAppr() {
  return [
    ...RAISES.filter((r) => r.st === "mgr").map((r) => ({
      k: "รอพิจารณา",
      c: "info",
      t: `คำขอขึ้นค่าแรง ${E(r.emp).n} รอคุณพิจารณา`,
      d: `${r.from} → ${r.to} · ผ่านเกณฑ์ 3/3 จากหน้าประเมิน`,
      act: "พิจารณา",
      go: `go('pay',{payType:'${E(r.emp).t}'})`,
    })),
    ...RAISES.filter((r) => ["approved", "rejected"].includes(r.st)).map((r) => ({
      k: r.st === "approved" ? "อนุมัติแล้ว" : "ไม่อนุมัติ",
      c: r.st === "approved" ? "ok" : "warn",
      t: `ผู้บริหาร${r.st === "approved" ? "อนุมัติ" : "ไม่อนุมัติ"}ขึ้นค่าแรง ${E(r.emp).n}`,
      d: `${r.from} → ${r.to}${r.st === "approved" ? " · มีผลรอบจ่ายถัดไป" : ""}`,
      time: r.at || "เมื่อสักครู่",
      act: "ดูค่าแรง",
      go: `go('pay',{payType:'${E(r.emp).t}'})`,
    })),
  ];
}
function execNoti() {
  return RAISES.filter((r) => r.st === "exec").map((r) => ({
    k: "รออนุมัติ",
    c: "or",
    t: `ผู้จัดการยื่นขออนุมัติขึ้นค่าแรง ${E(r.emp).n}`,
    d: `${r.from} → ${r.to} · ${r.why}`,
    time: r.at || "เมื่อสักครู่",
    act: "ไปอนุมัติ",
    go: `go('pay')`,
  }));
}
const mgrBell = () => mgrUrgent().length + riskList().length + RAISES.filter((r) => r.st === "mgr").length + MSGS.filter((m) => m.st === "unread").length;
function nItem(n) {
  return `<div class="nitem"><div class="row jb ac g8"><div class="row ac g8">${bd(n.c, n.k)}${n.time ? `<span class="s12 muted">${n.time}</span>` : ""}</div>${n.go ? `<button class="btn bs sm" onclick="${n.keep ? "" : "CM();"}${n.go.replace(/"/g, "&quot;")}">${n.act} ${ic("arrow", 14)}</button>` : ""}</div><b class="s14">${esc(n.t)}</b><div class="s13 muted">${esc(n.d)}</div></div>`;
}
const NOTI = [
  { t: "ตารางงานสัปดาห์หน้าออกแล้ว", d: "มีกะช่วยร้านปิ้งย่าง ศ. 25 ธ.ค.", time: "10 นาทีที่แล้ว" },
  { t: "ผู้จัดการรับทราบการแจ้งลาแล้ว", d: "ลากิจ พ. 10 ธ.ค. · คนแทน เจน สายใจ", time: "เมื่อวาน" },
  { t: "ผลประเมินรอบ พ.ย. ออกแล้ว", d: "คะแนนเฉลี่ย 3.9 · ดูฟีดแบ็กในโปรไฟล์", time: "3 วันที่แล้ว" },
];

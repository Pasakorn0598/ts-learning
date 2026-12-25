type CartState =
  | { kind: "idle" }
  | { kind: "moving"; from: number; to: number }
  | { kind: "error"; code: string }
  | { kind: "loading"; stationId: number };

function describe(s: CartState): undefined | string {
  switch (s.kind) {
    case "idle":   return "ว่าง";
    case "moving": return `วิ่งจาก ${s.from} ไป ${s.to}`;
    case "error":  return `ขัดข้อง: ${s.code}`;
    case "loading": return `กำลังโหลดข้อมูลจากสถานี ${s.stationId}`;
  }
}

console.log(describe({ kind: "loading", stationId: 5 }));
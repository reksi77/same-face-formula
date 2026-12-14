// Same-Face Formula — a reusable AI image recipe that locks one face,
// one style, and one light across a set of scenes. Only the named slots
// (pose / wardrobe / camera / scene) ever change between renders.

const title = "SAME-FACE: Mina Voss. Recast=swap FACE.";

const faceLock =
  "FACE LOCK(verbatim):34,long-oval face,narrow jaw;" +
  "almond eyes 1 eye-width apart,straight low brows,straight narrow nose," +
  "small mouth,full lower lip;olive skin,pores,nose freckles," +
  "1cm crescent scar left cheek(anchor);black jaw bob,widow's-peak hairline." +
  "NO doe eyes,upturned nose,mirrored scar.";

const styleLightLock =
  "STYLE+LIGHT LOCK:matte gouache,dry-brush grain," +
  "palette #1E2A32/#D9A441/#B5533C/#EFE3D0;" +
  "3800K key camera-left 45°,ochre rim back-right,shadows right," +
  "4:1 contrast.NO neon/photo-skin.";

const template =
  "TEMPLATE:[FACE]+[STYLE+LIGHT]+" +
  "{pose=3/4,eyes to lens}{wardrobe=ochre trench}" +
  "{camera=50mm waist-up}{scene=rain market}.Edit {} only.";

const scenes =
  "SCENES(same locks):1 rain market,umbrella,glance back." +
  "2 tram window,+brick scarf,close-up." +
  "3 archive,over maps,over-shoulder.";

const checklist =
  "CHECK pass/fail:likeness scar left+freckles unmirrored," +
  "almond eye gap=1 width;hands 5 fingers unfused;" +
  "light key left/shadow right/rim;palette creep fail new hue>5%;" +
  "texture grain even,fail plastic;peak+bob at jaw.Fail=regenerate.";

const entry = [title, faceLock, styleLightLock, template, scenes, checklist].join("\n");

// --- Self-checks: fail loudly rather than emit an invalid entry. ---
const required = [
  "FACE LOCK",
  "STYLE+LIGHT LOCK",
  "TEMPLATE:",
  "{pose=",
  "{wardrobe=",
  "{camera=",
  "{scene=",
  "SCENES(same locks):1",
  "2 tram window",
  "3 archive",
  "CHECK pass/fail:",
];
for (const needle of required) {
  if (!entry.includes(needle)) {
    throw new Error(`entry is missing required section: ${needle}`);
  }
}
const length = [...entry].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} is outside 1-1000 characters`);
}

const fs = await import("node:fs");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);

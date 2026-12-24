import { categoryCollections, Project } from "@/data/projects";

/*
 * Starting like counts.
 *
 * There is no likes database: these numbers are the baseline every visitor
 * sees. A visitor's own like is stored only in their browser (see
 * ProjectCard) and adds 1 on top of the baseline for them.
 *
 * - Category cards (the "All" view) use the fixed numbers below.
 * - Projects inside a category get a stable number derived from their id,
 *   so the same project shows the same count on every page, and no two
 *   projects in one category share a number.
 */

// Category cards. Video and motion have fewer projects, so lower numbers.
const CATEGORY_LIKES: Record<string, number> = {
  "logo-design": 184,
  "web-design": 188,
  "print-media": 190,
  "uiux-design": 186,
  "videos": 106,
  "motion-design": 103,
};

const PROJECT_RANGE: [number, number] = [90, 179];
const VIDEO_MOTION_RANGE: [number, number] = [99, 110];
const VIDEO_MOTION = new Set(["videos", "motion-design"]);

// Small deterministic string hash (FNV-1a), identical on server and client.
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Build every project's baseline once, keeping counts unique within each
// collection.
const projectLikes = new Map<string, number>();
for (const [collection, items] of Object.entries(categoryCollections)) {
  const [min, max] = VIDEO_MOTION.has(collection) ? VIDEO_MOTION_RANGE : PROJECT_RANGE;
  const span = max - min + 1;
  const used = new Set<number>();
  for (const item of items) {
    if (projectLikes.has(item.id)) continue;
    let offset = hash(item.id) % span;
    for (let tries = 0; used.has(offset) && tries < span; tries++) {
      offset = (offset + 7) % span;
    }
    used.add(offset);
    projectLikes.set(item.id, min + offset);
  }
}

export function baseLikes(project: Project): number {
  if (CATEGORY_LIKES[project.id] !== undefined) {
    return CATEGORY_LIKES[project.id];
  }
  return projectLikes.get(project.id) ?? PROJECT_RANGE[0] + (hash(project.id) % (PROJECT_RANGE[1] - PROJECT_RANGE[0] + 1));
}

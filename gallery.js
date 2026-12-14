/*
 * Portfolio gallery — data-driven, dependency-free.
 *
 * Everything on the page (the overview thumbnail grid, the per-project
 * sections, the credits list, and the lightbox) is built from the
 * PROJECTS array below. Each project groups one or more images that share a
 * scene and credit. To add work, add a project or push an image onto one.
 *
 * License fields are deliberately explicit — this portfolio reproduces scenes
 * and models made by other artists, so accurate attribution is a requirement,
 * not decoration. A project with `kind: "tool"` is the project's own editor and
 * carries no third-party credit. A project with `kind: "own"` is a scene I built
 * myself: it lists each third-party model it places in `parts`, credited one by one.
 */

const PROJECTS = [
  {
    id: "editor",
    title: "The editor",
    kind: "tool",
    blurb:
      "My editor and spectral GPU path tracer. Every render here uses it, except the labelled Blender comparisons.",
    images: [
      { file: "images/00_editor/2_editor.png" },
      { file: "images/00_editor/4_editor.png" },
    ],
  },
  {
    id: "poolhouse",
    title: "Poolhouse",
    work: "Modern luxury villa house building with pool",
    tag: "heavily modified",
    author: "zigurat architecture studio",
    source: "Sketchfab",
    sourceUrl:
      "https://sketchfab.com/3d-models/modern-luxury-villa-house-building-with-pool-0e858284939343cb994233d40a48a20a",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    notes:
      'Base model "Modern luxury villa house building with pool" by zigurat architecture studio, heavily modified by Nicolas Menzel (geometry, materials, lighting, and staging). CC BY 4.0 permits modification with attribution and an indication of changes.',
    images: [
      { file: "images/05_poolhouse/01_Hero_Shot_Grass.png", caption: "Hero — grass" },
      { file: "images/05_poolhouse/02_Hero_Shot_Terrace.png", caption: "Hero — terrace" },
      { file: "images/05_poolhouse/03_Hero_Shot_Inside.png", caption: "Hero — interior" },
      { file: "images/05_poolhouse/04_grade_cinematic.png", caption: "Cinematic grade" },
    ],
  },
  {
    id: "watercolor",
    title: "Watercolor",
    work: "Watercolor room interior scene",
    tag: "environment map: Poly Haven (CC0)",
    author: "Angelo Ferretti / Lucy Dreams",
    source: "Lucy Dreams shop",
    sourceUrl: "https://gum.co/urfLv",
    license: "Lucy Dreams EULA (purchased)",
    licenseUrl: "https://www.lucydreams.it/shop/eula-license/",
    notes:
      'Scene "Watercolor room interior scene" by Angelo Ferretti, purchased from Lucy Dreams on 2026-10-12 under its EULA, which permits renderings made from the scene and modifications to it; attribution is not required and is given voluntarily. Rendered from the pbrt-v4 port of the scene (github.com/mmp/pbrt-v4-scenes) with its supplied cameras and a replaced environment map from Poly Haven (CC0). The scene files are not redistributed here.',
    images: [
      { file: "images/01_watercolor/camera-1.png", caption: "Studio" },
      { file: "images/01_watercolor/camera-13.png", caption: "Worktable" },
      { file: "images/01_watercolor/camera-9.png", caption: "Easel and trolley" },
      { file: "images/01_watercolor/camera-10.png", caption: "Gallery wall" },
      { file: "images/01_watercolor/camera-3.png", caption: "Drawer cabinet" },
      { file: "images/01_watercolor/camera-7.png", caption: "Paint table" },
      { file: "images/01_watercolor/camera-12.png", caption: "Paints from above" },
      { file: "images/01_watercolor/camera-6.png", caption: "Watercolor sketch" },
      { file: "images/01_watercolor/camera-8.png", caption: "Pens and swatches" },
      { file: "images/01_watercolor/camera-16.png", caption: "Wicker chair" },
    ],
  },
  {
    id: "knittedbears",
    title: "Knitted Bears",
    work: "Teddy bears",
    tag: "knitted fibres added; background: Watercolor",
    author: "hectopod",
    source: "Sketchfab",
    sourceUrl: "https://sketchfab.com/3d-models/teddy-bears-e84b12b4ac20402aaf4d40f2219cd0e2",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    notes:
      'Bear model "Teddy bears" by hectopod, modified by Nicolas Menzel (knitted yarn fibres and materials added, placed in a new scene). CC BY 4.0 permits modification with attribution and an indication of changes. Background: the Watercolor scene by Angelo Ferretti / Lucy Dreams, purchased under the Lucy Dreams EULA, which permits modifying the scene for renderings.',
    images: [
      { file: "images/02_knitted_bears/1.png", caption: "On the worktable" },
      { file: "images/02_knitted_bears/2.png", caption: "Side by side" },
      { file: "images/02_knitted_bears/3.png", caption: "Yarn close-up" },
      { file: "images/02_knitted_bears/4_bears_editor2.png", caption: "Editor — fibre selection" },
    ],
  },
  {
    id: "kroken",
    title: "Kroken",
    work: "Kroken",
    tag: "rendered with the author’s permission",
    author: "Angelo Ferretti / Lucy Dreams",
    source: "lucydreams.it",
    sourceUrl: "https://www.lucydreams.it/kroken/",
    license: "CC BY-ND 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    notes:
      "The CC BY-ND 4.0 license excludes derivatives like renders, but Angelo Ferretti (Lucy Dreams, the scene's author) granted written permission by email on 2026-07-03 to publish rendered images in this context, subject to the shop's EULA (lucydreams.it/shop/eula-license). pbrt-v4 scene via github.com/mmp/pbrt-v4-scenes.",
    images: [
      { file: "images/06_kroken/Camera_01_Main_001.png", caption: "Main" },
      { file: "images/06_kroken/Camera_01b_Main_Clay.png", caption: "Clay render" },
      { file: "images/06_kroken/Camera_02_Chaise_Longue_001.png", caption: "Chaise longue" },
      { file: "images/06_kroken/Camera_03_Shelf_001.png", caption: "Shelf" },
      { file: "images/06_kroken/Camera_04_Shelf_Detail_001.png", caption: "Shelf detail" },
      { file: "images/06_kroken/Camera_05_Blanket_Detail_Top_001.png", caption: "Blanket detail — top" },
      { file: "images/06_kroken/Camera_06_Blanket_Detail_Front_002.png", caption: "Blanket detail — front" },
      { file: "images/06_kroken/Camera_07_Moka_Detail_001.png", caption: "Moka detail" },
      { file: "images/06_kroken/Camera_08_dispenser.png", caption: "Dispenser" },
      { file: "images/06_kroken/Camera_09_red_glasses.png", caption: "Red glasses" },
    ],
  },
  {
    id: "redforestmoon",
    title: "Red Forest Moon",
    kind: "own",
    blurb: "My own scene: Scots pines under the full Moon over the Chernobyl power plant.",
    // Third-party models placed in the scene, each credited on its own.
    parts: [
      {
        work: "Chernobyl Nuclear Power Plant Simplified",
        author: "ml64",
        source: "Sketchfab",
        sourceUrl:
          "https://sketchfab.com/3d-models/chernobyl-nuclear-power-plant-simplified-dc8d54211f3b464ead6f03d6ea3b1c13",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      {
        work: "4 Dead Firs Trees pack (high-Poly)",
        author: "Sereib",
        source: "Sketchfab",
        sourceUrl:
          "https://sketchfab.com/3d-models/4-dead-firs-trees-pack-high-poly-e844586b21d04da9a7bfded2e1b55a10",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      {
        work: "16 Dead Fir Trees Pack (high-Poly)",
        author: "Sereib",
        source: "Sketchfab",
        sourceUrl:
          "https://sketchfab.com/3d-models/16-dead-fir-trees-pack-high-poly-0cda6c4f86a04384845d4972327e14c7",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      {
        work: "Pinus Sylvestris Pack 01",
        author: "istwood15",
        source: "CGTrader",
        sourceUrl: "https://www.cgtrader.com/3d-models/plant/conifer/pinus-sylvestris-pack-01",
        license: "CGTrader Royalty Free License",
        licenseUrl: "https://www.cgtrader.com/pages/terms-and-conditions",
      },
      {
        work: "Birch forest part 10",
        author: "istwood15",
        source: "CGTrader",
        sourceUrl: "https://www.cgtrader.com/3d-models/plant/leaf/birch-forest-part-10",
        license: "CGTrader Royalty Free License",
        licenseUrl: "https://www.cgtrader.com/pages/terms-and-conditions",
      },
    ],
    notes:
      "Scene composed, lit and rendered by Nicolas Menzel; the models above are used unmodified. The CC BY 4.0 models are credited as the license requires; the CGTrader models were purchased under a license that permits rendered images and does not require attribution (credited voluntarily). The night sky is generated from public data: Moon from NASA's Scientific Visualization Studio CGI Moon Kit, Moon and planet positions from JPL Horizons, stars from the Yale Bright Star Catalog. The underlying 3D files are not redistributed.",
    images: [{ file: "images/15_red_forest_moon/red_forest_moon.png" }],
  },
  {
    id: "bistro",
    title: "Bistro",
    work: "Amazon Lumberyard Bistro",
    author: "Amazon Lumberyard",
    source: "NVIDIA ORCA",
    sourceUrl: "https://developer.nvidia.com/orca/amazon-lumberyard-bistro",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    notes:
      'Scene "Amazon Lumberyard Bistro", pbrt-v4 port via github.com/mmp/pbrt-v4-scenes.',
    images: [
      { file: "images/07_bistro/01_bistro_vespa.png", caption: "Vespa" },
      { file: "images/07_bistro/02_bistro_cafe.png", caption: "Café" },
      { file: "images/07_bistro/03_bistro_le_chevalier.png", caption: "Le Chevalier" },
      { file: "images/07_bistro/04_clay.png", caption: "Clay render" },
    ],
  },
  {
    id: "zeroday",
    title: "Zero-Day",
    work: "Zero-Day",
    author: "Mike Winkelmann (Beeple)",
    source: "beeple-crap.com/resources",
    sourceUrl: "https://www.beeple-crap.com/resources",
    license: "Free for any use (no attribution required)",
    licenseUrl: "https://www.beeple-crap.com/resources",
    notes:
      "Released by the author for any commercial or non-commercial use; credited here voluntarily. Also available via NVIDIA ORCA under CC BY 4.0.",
    images: [
      { file: "images/08_zeroday/zeroday1.png" },
      { file: "images/08_zeroday/zeroday2.png" },
    ],
  },
  {
    id: "bathroom",
    title: "Bathroom",
    work: "Bathroom Scene 15",
    author: "PHI Archviz",
    source: "Fab",
    sourceUrl: "https://www.fab.com/listings/0a045566-e87c-4c54-927b-b40173523681",
    license: "Fab Standard License",
    licenseUrl: "https://www.fab.com/eula",
    notes:
      'Asset "Bathroom Scene 15" by PHI Archviz, purchased on Fab. The Fab Standard License permits rendered images ("linear" end products) and public display; no attribution required (credited voluntarily), and the underlying 3D asset files are not redistributed.',
    images: [{ file: "images/09_bathroom/bathroom.png" }],
  },
  {
    id: "monster",
    title: "Monster Under the Bed",
    work: "Monster Under the Bed",
    tag: "concept art by Blake Stevenson",
    author: "Metin Seven",
    source: "Blender Demo Files",
    sourceUrl: "https://www.blender.org/download/demo-files/",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    notes:
      "3D scene by Metin Seven (metinseven.nl), based on 2D concept art by Blake Stevenson.",
    images: [{ file: "images/10_monster_under_bed/monster_under_bed.png" }],
  },
  {
    id: "classroom",
    title: "Classroom",
    work: "Class room",
    author: "Christophe Seux",
    source: "Blender Demo Files",
    sourceUrl: "https://www.blender.org/download/demo-files/",
    license: "CC0 1.0 (Public Domain)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    notes: "No attribution required under CC0; credited here voluntarily.",
    images: [{ file: "images/11_classroom/classroom.png" }],
  },
  {
    id: "transparentmachines",
    title: "Transparent Machines",
    work: "Transparent Machines",
    author: "Mike Winkelmann (Beeple)",
    source: "beeple-crap.com/films",
    sourceUrl: "https://www.beeple-crap.com/films",
    license: "Free for any use (no attribution required)",
    licenseUrl: "https://www.beeple-crap.com/resources",
    notes:
      'Models from frames of Beeple\'s short film "Transparent Machines", released by the author for any commercial or non-commercial use; credited here voluntarily. pbrt-v4 scene via github.com/mmp/pbrt-v4-scenes.',
    images: [
      { file: "images/12_transparent_machines/01_main.png", caption: "Main" },
      { file: "images/12_transparent_machines/02_main.png", caption: "Close-up" },
    ],
  },
  {
    id: "lion",
    title: "MaterialX Lion",
    work: "MaterialX Teapot and Lion",
    tag: "© 2026 NVIDIA Corporation. All rights reserved.",
    author: "NVIDIA Corporation",
    source: "ASWF / DPEL",
    sourceUrl: "https://www.aswf.io/blog/materialxteapotlion/",
    license: "ASWF Digital Assets License v1.1",
    licenseUrl:
      "https://dpel.aswf.io/materialx-teapot-lion/materialx-teapot-lion-license",
    notes:
      'Asset "MaterialX Teapot and Lion", contributed by NVIDIA to the Digital Production Example Library (DPEL), an Academy Software Foundation project. MaterialX Teapot and Lion Copyright 2026 NVIDIA Corporation. All rights reserved. The license permits use for education, research, software development, benchmarking and demonstrations — which is what these renders are; it does not imply any endorsement by or affiliation with NVIDIA.',
    images: [
      { file: "images/13_lion/lion1.png", caption: "Main" },
      { file: "images/13_lion/lion2.png", caption: "Glaze detail" },
    ],
  },
  {
    id: "theoldview",
    title: "The Old View",
    layout: "pairs",
    work: "Mall From The Oldest View",
    author: "Šime Bugarija",
    source: "CGTrader",
    sourceUrl:
      "https://www.cgtrader.com/3d-models/interior/other/mall-from-the-oldest-view-project-files-and-assets",
    license: "CGTrader Royalty Free License",
    licenseUrl: "https://www.cgtrader.com/pages/terms-and-conditions",
    notes:
      'Scene "Mall From The Oldest View – Project Files and Assets" by Šime Bugarija, purchased on CGTrader (US$9). The license permits rendering the scene and publicly displaying the images; no attribution required (credited voluntarily), and the underlying 3D files are not redistributed. Both images in each pair were rendered by me from the same scene and camera. Blender is a registered trademark of the Blender Foundation; The Oldest View is a series by Kane Pixels — see notice below.',
    images: [
      { file: "images/14_the_old_view/01_blender.png", caption: "Balcony — Blender 5.1" },
      { file: "images/14_the_old_view/01_mine.png", caption: "Balcony — my path tracer" },
      { file: "images/14_the_old_view/02_blender.png", caption: "Puppet — Blender 5.1" },
      { file: "images/14_the_old_view/02_mine.png", caption: "Puppet — my path tracer" },
      { file: "images/14_the_old_view/03_blender.png", caption: "Atrium — Blender 5.1" },
      { file: "images/14_the_old_view/03_mine.png", caption: "Atrium — my path tracer" },
    ],
  },
  {
    id: "hornet",
    title: "Hornet — fan art",
    group: "studies",
    work: "Silksong || Hornet Fanart",
    tag: "unofficial fan art",
    author: "dark_igorek",
    source: "Sketchfab",
    sourceUrl:
      "https://sketchfab.com/3d-models/silksong-hornet-fanart-57d431b977c841ef8c117af82f109890",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    fanart: true,
    notes:
      'Unofficial fan art. Model "Silksong || Hornet Fanart" by dark_igorek. The character Hornet and Hollow Knight: Silksong are trademarks / © Team Cherry — see disclaimer below.',
    images: [{ file: "images/90_studies/01_hornet.png" }],
  },
  {
    id: "gelatinouscube",
    title: "Gelatinous Cube — fan art",
    group: "studies",
    work: "Gelatinous Cube",
    tag: "unofficial fan art",
    author: "glenatron",
    source: "Sketchfab",
    sourceUrl:
      "https://sketchfab.com/3d-models/gelatinous-cube-e08385238f4d4b59b012233a9fbdca21",
    license: "CC BY-NC 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
    fanart: true,
    notes:
      'Unofficial fan art. Model "Gelatinous Cube" by glenatron, used under CC BY-NC 4.0 — the NonCommercial term is respected here: this site carries no advertising, sells nothing, and the renders are not licensed or offered for sale. The gelatinous cube is a Dungeons & Dragons monster; D&D is a trademark of Wizards of the Coast — see disclaimer below.',
    images: [{ file: "images/90_studies/02_gelatinous_cube.png" }],
  },
  {
    id: "staircase",
    title: "Staircase",
    group: "studies",
    work: "The Wooden Staircase",
    author: "Wig42",
    source: "Blend Swap #14449",
    sourceUrl: "https://blendswap.com/blend/14449",
    license: "CC BY",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    notes:
      'Scene "The Wooden Staircase" by Wig42. Confirm the exact CC-BY version shown on the Blend Swap page.',
    images: [{ file: "images/90_studies/03_staircase.png" }],
  },
  {
    id: "spaceship",
    title: "4060.b Spaceship",
    group: "studies",
    work: "4060.b Spaceship",
    author: "thecali",
    source: "Blend Swap #13489",
    sourceUrl: "https://blendswap.com/blend/13489",
    license: "CC0 1.0 (Public Domain)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    notes:
      'Model "4060.b Spaceship" by thecali. Released into the public domain under CC0 — no attribution required; credited here voluntarily.',
    images: [{ file: "images/90_studies/04_spaceship.png" }],
  },
];

/* Small one-shot pieces share a single section instead of one each: every
 * project with `group: "<key>"` is laid out side by side under that group's
 * heading, each image keeping its own title and credit. */
const GROUPS = {
  studies: {
    title: "Studies",
  },
};

const CREDITS_INTRO =
  "All images here are renders I produced with my path tracer — except the left-hand images of The Old View comparison, which I rendered in Blender 5.1. The underlying 3D scenes and models were created by the artists credited below and used under the stated licenses; each render is a new image derived from those assets. Red Forest Moon is a scene I built myself, using the third-party models credited under it. Trademarks and characters are the property of their respective owners.";

/* A project whose renders have not been dropped in yet carries `draft: true` and
 * stays out of the page entirely — grid, sections and credits alike — so the
 * page never links images that do not exist. Remove the flag to publish it. */
const ACTIVE = PROJECTS.filter((p) => !p.draft);
const DRAFT_IDS = new Set(PROJECTS.filter((p) => p.draft).map((p) => p.id));

/* Flat, ordered list of every image with its project — the lightbox and the
 * overview grid share this ordering. */
const FLAT = [];
ACTIVE.forEach((p) => p.images.forEach((img) => FLAT.push({ project: p, img })));

/* ---------- helpers ---------- */

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c) node.append(c);
  });
  return node;
}

function imgTitle(project, img) {
  return img.caption ? `${project.title} — ${img.caption}` : project.title;
}

function link(href, text) {
  return el("a", { href, target: "_blank", rel: "noopener", text });
}

function creditLine(p) {
  // "Title" by Author — Source (link) — License (link) — notes
  const frag = document.createDocumentFragment();
  frag.append(el("strong", { text: p.title }));
  if (p.parts) {
    // An own scene: one "“Work” by Author — Source — License" per credited model.
    frag.append(document.createTextNode(" — my own scene, with: "));
    p.parts.forEach((part, i) => {
      if (i) frag.append(document.createTextNode("; "));
      frag.append(document.createTextNode(`“${part.work}” by ${part.author} — `));
      frag.append(link(part.sourceUrl, part.source));
      frag.append(document.createTextNode(" — "));
      frag.append(link(part.licenseUrl, part.license));
    });
    frag.append(document.createTextNode("."));
  } else {
    frag.append(document.createTextNode(` by ${p.author} — `));
    frag.append(link(p.sourceUrl, p.source));
    frag.append(document.createTextNode(" — "));
    frag.append(link(p.licenseUrl, p.license));
  }
  if (p.notes) frag.append(el("span", { class: "credit-note", text: " " + p.notes }));
  return frag;
}

function creditLineShort(p) {
  // One line under a project heading: “Work” (source link) — Author · License (link) · tag
  const frag = document.createDocumentFragment();
  if (p.parts) {
    // An own scene: its blurb, then “Model” — Author · License for each credited model.
    frag.append(document.createTextNode(`${p.blurb} Models: `));
    p.parts.forEach((part, i) => {
      if (i) frag.append(document.createTextNode("; "));
      frag.append(link(part.sourceUrl, `“${part.work}”`));
      frag.append(document.createTextNode(` — ${part.author} · `));
      frag.append(link(part.licenseUrl, part.license));
    });
    return frag;
  }
  frag.append(el("a", { href: p.sourceUrl, target: "_blank", rel: "noopener", text: `“${p.work || p.title}”` }));
  frag.append(document.createTextNode(` — ${p.author} · `));
  frag.append(el("a", { href: p.licenseUrl, target: "_blank", rel: "noopener", text: p.license }));
  if (p.tag) frag.append(document.createTextNode(` · ${p.tag}`));
  return frag;
}

/* Small JPEG beside every render (images/x/thumbs/name.jpg) for grids and rows;
 * the lightbox always loads the full-size PNG. */
function thumbOf(file) {
  return file.replace(/\/([^/]+)\.png$/, "/thumbs/$1.jpg");
}

/* ---------- overview grid ---------- */

function buildOverview() {
  const grid = document.getElementById("overview");
  FLAT.forEach(({ project, img }, i) => {
    const btn = el(
      "button",
      { class: "thumb", type: "button", "aria-label": `Open ${imgTitle(project, img)} in full size` },
      [el("img", { src: thumbOf(img.file), alt: imgTitle(project, img), loading: "lazy", decoding: "async" })]
    );
    btn.addEventListener("click", () => openLightbox(i));
    grid.append(btn);
  });
}

/* ---------- per-project sections ---------- */

/* Justified rows by default: each image's flex share is its aspect ratio (--ar,
 * set on load), so a row of mixed portrait and landscape renders comes out at
 * one common height. `layout: "pairs"` instead puts two images per row (a
 * side-by-side comparison, captioned); grouped projects share one section (see
 * GROUPS), each image keeping its own title and credit. */

function shot(p, img, idx) {
  const image = el("img", { src: thumbOf(img.file), alt: imgTitle(p, img), loading: "lazy", decoding: "async" });
  const btn = el(
    "button",
    { class: "shot__btn", type: "button", "aria-label": `Open ${imgTitle(p, img)} in full size` },
    [image]
  );
  btn.addEventListener("click", () => openLightbox(idx));
  const fig = el("figure", { class: "shot" }, [btn]);
  image.addEventListener("load", () =>
    fig.style.setProperty("--ar", image.naturalWidth / image.naturalHeight)
  );
  return fig;
}

function sectionHead(id, title, line) {
  const section = el("section", { class: "project", id: `project-${id}` });
  section.append(el("h2", { class: "project__title", text: title }));
  if (line) section.append(el("p", { class: "project__credit" }, [line]));
  return section;
}

function buildSections() {
  const wrap = document.getElementById("sections");
  const groupGrids = {};
  let flatIndex = 0;
  ACTIVE.forEach((p) => {
    if (p.group) {
      if (!groupGrids[p.group]) {
        const section = sectionHead(p.group, GROUPS[p.group].title);
        groupGrids[p.group] = el("div", { class: "project__images project__images--group" });
        section.append(groupGrids[p.group]);
        wrap.append(section);
      }
      p.images.forEach((img) => {
        const fig = shot(p, img, flatIndex++);
        fig.append(
          el("figcaption", { class: "shot__cap shot__cap--study" }, [
            el("strong", { text: imgTitle(p, img) }),
            el("span", { class: "project__credit" }, [creditLineShort(p)]),
          ])
        );
        groupGrids[p.group].append(fig);
      });
      return;
    }

    const line = p.kind === "tool" ? document.createTextNode(p.blurb) : creditLineShort(p);
    const section = sectionHead(p.id, p.title, line);

    const images = el("div", {
      class: p.layout ? `project__images project__images--${p.layout}` : "project__images",
    });
    p.images.forEach((img) => {
      const fig = shot(p, img, flatIndex++);
      if (p.layout === "pairs" && img.caption)
        fig.append(el("figcaption", { class: "shot__cap", text: img.caption }));
      images.append(fig);
    });
    section.append(images);
    wrap.append(section);
  });
}

/* ---------- credits ---------- */

function buildCredits() {
  const list = document.getElementById("credits-list");
  ACTIVE.filter((p) => p.kind !== "tool").forEach((p) => {
    list.append(el("li", { class: p.fanart ? "credit--fanart" : "" }, [creditLine(p)]));
  });
}

/* ---------- lightbox ---------- */

let current = -1;
// Where the lightbox was opened from, so closing it returns the reader there.
let opener = null;
let openerScrollY = 0;

function openLightbox(i) {
  current = i;
  opener = document.activeElement;
  openerScrollY = window.scrollY;
  renderLightbox();
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close").focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  window.scrollTo({ top: openerScrollY, behavior: "instant" });
  if (opener && opener !== document.body) opener.focus({ preventScroll: true });
  opener = null;
  current = -1;
}

function step(dir) {
  if (current < 0) return;
  current = (current + dir + FLAT.length) % FLAT.length;
  renderLightbox();
}

function renderLightbox() {
  const { project, img } = FLAT[current];
  document.getElementById("lb-img").src = img.file;
  document.getElementById("lb-img").alt = `${imgTitle(project, img)} — full-size render`;
  document.getElementById("lb-title").textContent = imgTitle(project, img);
  const scene = document.getElementById("lb-scene");
  const credit = document.getElementById("lb-credit");
  scene.textContent = "";
  credit.textContent = "";
  if (project.kind === "tool") {
    scene.textContent = project.blurb;
  } else {
    scene.append(creditLineShort(project));
    const link = el("a", { href: "#credits", text: "Full credit & license ↓" });
    link.addEventListener("click", () => {
      // Close first so the page can scroll to the credits instead of restoring
      // the position the lightbox was opened from.
      closeLightbox();
      document.getElementById("credits").scrollIntoView();
    });
    credit.append(link);
  }
}

function initLightbox() {
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => step(-1));
  document.getElementById("lb-next").addEventListener("click", () => step(1));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (current < 0) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
}

/* ---------- boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("credits-intro").textContent = CREDITS_INTRO;
  document.getElementById("year").textContent = "2026";
  buildOverview();
  buildSections();
  buildCredits();
  // Static notices tied to an unpublished project stay hidden with it.
  document.querySelectorAll("[data-project]").forEach((node) => {
    if (DRAFT_IDS.has(node.dataset.project)) node.remove();
  });
  initLightbox();
});

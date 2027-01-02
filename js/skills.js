// Projects, courses and skills.
// Everything that lists projects (home skill index, school.html, skills.html,
// project.html and the previous / next links) is built from the lists below.
// To add a project: add one entry to `portfolioProjects` (and its texts in i18n.js).

const skillGroups = [
  { id: "mech", key: "skills.group.mech" },
  { id: "elec", key: "skills.group.elec" },
  { id: "code", key: "skills.group.code" },
  { id: "ai", key: "skills.group.ai" },
];

// `label` is used as is (proper names); `key` is looked up in i18n.js.
const portfolioSkills = [
  { id: "solidworks", group: "mech", label: "SolidWorks" },
  { id: "flexures", group: "mech", key: "skillname.flexures" },
  { id: "balancing", group: "mech", key: "skillname.balancing" },
  { id: "fem", group: "mech", key: "skillname.fem" },
  { id: "machining", group: "mech", key: "skillname.machining" },
  { id: "soft-robotics", group: "mech", key: "skillname.soft" },
  { id: "arduino", group: "elec", label: "Arduino" },
  { id: "motors", group: "elec", key: "skillname.motors" },
  { id: "rf-fpv", group: "elec", key: "skillname.fpv" },
  { id: "digital-logic", group: "elec", key: "skillname.logic" },
  { id: "cpp", group: "code", key: "skillname.cpp" },
  { id: "embedded-cpp", group: "code", key: "skillname.embedded" },
  { id: "asm", group: "code", key: "skillname.asm" },
  { id: "python", group: "code", key: "skillname.python" },
  { id: "pytorch", group: "code", key: "skillname.pytorch" },
  { id: "ros2", group: "code", label: "ROS 2" },
  { id: "graph-search", group: "ai", key: "skillname.graphsearch" },
  { id: "planning", group: "ai", key: "skillname.planning" },
  { id: "mdp", group: "ai", key: "skillname.mdp" },
  { id: "trajopt", group: "ai", key: "skillname.trajopt" },
  { id: "multi-agent", group: "ai", key: "skillname.multiagent" },
  { id: "cv", group: "ai", key: "skillname.cv" },
  { id: "gp", group: "ai", key: "skillname.gp" },
  { id: "bayes-dl", group: "ai", key: "skillname.bayesdl" },
  { id: "bo", group: "ai", key: "skillname.bo" },
  { id: "rl", group: "ai", key: "skillname.rl" },
  { id: "diffusion", group: "ai", key: "skillname.diffusion" },
  { id: "ekf", group: "ai", key: "skillname.ekf" },
];

// School courses, in the order they appear on school.html (most recent first).
// `term` is the semester code (BA1–BA6, MA1–MA4), shown next to the school.
const portfolioCourses = [
  { id: "pai", key: "course.pai", schoolKey: "school.eth.ma", term: "MA1" },
  { id: "pdm", key: "course.pdm", schoolKey: "school.eth.ma", term: "MA1" },
  { id: "iacv", key: "course.iacv", schoolKey: "school.eth.ma", term: "MA1" },
  { id: "rm", key: "course.rm", schoolKey: "school.eth.ma", term: "MA1" },
  { id: "cdm2", key: "course.cdm2", schoolKey: "school.epfl.ba", term: "BA4" },
  { id: "mcu", key: "course.mcu", schoolKey: "school.epfl.ba", term: "BA4" },
  { id: "logic", key: "course.logic", schoolKey: "school.epfl.ba", term: "BA3" },
  { id: "cm2", key: "course.cm2", schoolKey: "school.epfl.ba", term: "BA2" },
];

const PDM_STATEMENT = "https://pdm4ar.github.io/exercises/";

// Projects with their own hand-written page have `href`.
// Smaller projects have a `detail` block instead and are shown by project.html?p=<id>.
// `statusKey` marks a project that is still being worked on.
// `hidden: true` keeps a project in the code but takes it off the whole site
// (lists, overview, skills); its skills disappear too if no other project uses them.
const portfolioProjects = [
  // ---------- Personal ----------
  {
    id: "pendulum", category: "personal", href: "pendulum.html", titleKey: "pend.title",
    img: "assets/img/pendulum/single.jpg", alt: "Simulated Furuta pendulum in MuJoCo",
    yearKey: "pend.year", summaryKey: "pend.summary",
    skills: ["rl", "ekf"], algos: ["REINFORCE", "PPO"],
  },
  {
    id: "pendulum-real", category: "personal", href: "pendulum-real.html", titleKey: "pendreal.title",
    img: "assets/img/pendulum/sim-to-real.svg", alt: "Drawing of a simulated pendulum, a neural network and an arrow to a real pendulum",
    yearKey: "pendreal.target", summaryKey: "pendreal.summary",
    skills: ["rl", "ekf", "ros2"], algos: ["PPO"], statusKey: "pdm.wip",
  },
  {
    id: "creasoft", category: "personal", href: "creasoft.html", title: "CREASoft",
    img: "assets/img/creasoft/view3d.png", alt: "3D view of a block wall in CREASoft",
    yearKey: "creasoft.year", summaryKey: "creasoft.summary",
    skills: ["cpp"],
  },
  {
    id: "rc-car", category: "personal", href: "rc-car.html", title: "RC Car",
    img: "assets/img/rc-car/side.jpg", alt: "RC Car seen from the side",
    yearKey: "rc.year", summaryKey: "rc.summary",
    skills: ["solidworks", "arduino", "motors", "rf-fpv", "embedded-cpp"],
  },
  {
    id: "gorider", category: "personal", href: "gorider.html", title: "GoRider",
    img: "assets/img/gorider/grass-left.jpg", alt: "Blue and orange GoRider units in the grass",
    yearKey: "gorider.year", summaryKey: "gorider.summary",
    skills: ["solidworks", "arduino", "embedded-cpp"],
  },
  {
    id: "lap-timer", category: "personal", href: "lap-timer.html", title: "Lap Timer",
    img: "assets/img/lap-timer/sensors.jpg", alt: "Orange Lap Timer with its ultrasonic sensor",
    yearKey: "lap.year", summaryKey: "lap.summary",
    skills: ["solidworks", "arduino", "embedded-cpp"],
  },
  {
    id: "alarm", category: "personal", href: "alarm.html", title: "Alarm Clock Enhancer",
    img: "assets/img/alarm/assistant.jpg", alt: "Alarm Clock Enhancer with its relay and light sensor",
    yearKey: "alarm.year", summaryKey: "alarm.summary",
    skills: ["solidworks", "arduino", "embedded-cpp"],
  },

  // ---------- ETH: Planning and Decision Making for Autonomous Robots ----------
  {
    id: "pdm-graph", category: "school", course: "pdm", titleKey: "pdm.ex02", summaryKey: "pdm.ex02.d",
    img: "assets/img/pdm4ar/graph-result.png", alt: "Path found by my breadth-first search on a test grid",
    skills: ["graph-search"], algos: ["BFS", "DFS", "IDDFS"],
    detail: { body: "proj.graph.body", cap: "proj.graph.cap", link: PDM_STATEMENT + "02-graphsearch.html" },
  },
  {
    id: "pdm-informed", category: "school", course: "pdm", titleKey: "pdm.ex03", summaryKey: "pdm.ex03.d",
    img: "assets/img/pdm4ar/astar-result.jpg", alt: "Path found by my A* on the New York road map test case",
    skills: ["graph-search"], algos: ["UCS", "A*"],
    detail: { body: "proj.informed.body", cap: "proj.informed.cap", link: PDM_STATEMENT + "03-informedgraphsearch.html" },
  },
  {
    id: "pdm-dp", category: "school", course: "pdm", titleKey: "pdm.ex04", summaryKey: "pdm.ex04.d",
    img: "assets/img/pdm4ar/mdp-result.png", alt: "Policy computed by my value iteration on a test grid world",
    skills: ["mdp"], algos: ["algoname.vi", "algoname.pi"],
    detail: { body: "proj.dp.body", cap: "proj.dp.cap", link: PDM_STATEMENT + "04-dynamicprogramming.html" },
  },
  {
    id: "pdm-dubins", category: "school", course: "pdm", titleKey: "pdm.ex05", summaryKey: "pdm.ex05.d",
    img: "assets/img/pdm4ar/dubins-result.png", alt: "Dubins path computed by my code: left turn, straight, left turn",
    skills: ["planning"], algos: ["Dubins"],
    detail: { body: "proj.dubins.body", cap: "proj.dubins.cap", link: PDM_STATEMENT + "05-dubinspath.html" },
  },
  {
    id: "pdm-collision", category: "school", course: "pdm", titleKey: "pdm.ex06", summaryKey: "pdm.ex06.d",
    img: "assets/img/pdm4ar/collision-result.png", alt: "Path and obstacles from my collision-checking tests",
    skills: ["planning"], algos: ["PRM", "RRT*", "R-tree"],
    detail: { body: "proj.collision.body", cap: "proj.collision.cap", link: PDM_STATEMENT + "06-collisionchecking.html" },
  },
  {
    id: "pdm-spaceship", category: "school", course: "pdm", titleKey: "pdm.ex13", summaryKey: "pdm.ex13.d",
    img: "assets/img/pdm4ar/spaceship-result.png", alt: "Spaceship trajectory flown by our planner into the dock, between planets and asteroid tracks",
    skills: ["trajopt", "planning"], algos: ["SCvx", "LQR"],
    detail: { body: "proj.spaceship.body", cap: "proj.spaceship.cap", link: PDM_STATEMENT + "13-robust_spaceship_docking.html" },
  },
  {
    id: "pdm-multiagent", category: "school", course: "pdm", titleKey: "pdm.ex14", summaryKey: "pdm.ex14.d",
    img: "assets/img/pdm4ar/multiagent-start.png", alt: "Simulator view with four robots, six goals, two collection zones and obstacles",
    skills: ["multi-agent", "planning"], algos: ["A*", "Pure pursuit"],
    detail: { body: "proj.multiagent.body", cap: "proj.multiagent.cap", link: PDM_STATEMENT + "14-multiagent_collection.html" },
  },

  // ---------- ETH: Probabilistic Artificial Intelligence ----------
  {
    id: "pai-gp", category: "school", course: "pai", titleKey: "proj.gp.title", summaryKey: "proj.gp.summary",
    img: "assets/img/pai/gp.svg", alt: "Gaussian process with its uncertainty band",
    skills: ["gp"], algos: ["k-means"],
    detail: { heading: "proj.h.approach", body: "proj.gp.body", cap: "pai.cap.gp" },
  },
  {
    id: "pai-swag", category: "school", course: "pai", titleKey: "proj.swag.title", summaryKey: "proj.swag.summary",
    img: "assets/img/pai/swag.svg", alt: "Class probabilities against a confidence threshold",
    skills: ["bayes-dl"], algos: ["SWAG"],
    detail: { heading: "proj.h.approach", body: "proj.swag.body", cap: "proj.swag.cap" },
  },
  {
    id: "pai-bo", category: "school", course: "pai", titleKey: "proj.bo.title", summaryKey: "proj.bo.summary",
    img: "assets/img/pai/safe-bo.svg", alt: "Objective sampled inside a safe region",
    skills: ["bo", "gp"],
    detail: { body: "proj.bo.body", cap: "proj.bo.cap" },
  },
  {
    id: "pai-diffusion", category: "school", course: "pai", titleKey: "proj.dppo.title", summaryKey: "proj.dppo.summary",
    img: "assets/img/pai/diffusion.svg", alt: "Routes of a robot around two obstacles to a goal",
    skills: ["rl", "diffusion"], algos: ["DPPO"],
    detail: { body: "proj.dppo.body", cap: "proj.dppo.cap" },
  },

  // ---------- ETH: Robotic Materials ----------
  {
    id: "robotic-materials", category: "school", grade: "6/6", course: "rm", href: "robotic-materials.html",
    titleKey: "rm.title", summaryKey: "rm.summary",
    img: "assets/img/robotic-materials/robot.jpg", alt: "Soft robot with a silicone tail, a sensor around the tip and a thread loop",
    skills: ["soft-robotics", "arduino"],
  },

  // ---------- ETH: Image Analysis and Computer Vision ----------
  {
    id: "iacv-compression", category: "school", course: "iacv", titleKey: "iacv.comp.title", summaryKey: "iacv.comp.summary",
    img: "assets/img/iacv/compression-result.png", alt: "Noisy board, its reconstruction from 20 numbers, and the original",
    skills: ["cv"], algos: ["PCA", "Non-local means"],
    detail: { heading: "proj.h.approach", body: "iacv.comp.body", cap: "iacv.comp.cap" },
  },
  {
    id: "iacv-segmentation", category: "school", course: "iacv", titleKey: "iacv.seg.title", summaryKey: "iacv.seg.summary",
    img: "assets/img/iacv/segmentation.png", alt: "Photo of a cat with strokes on the cat and on the background, above the computed mask and the reference mask",
    skills: ["cv"], algos: ["k-means"],
    detail: { heading: "proj.h.approach", body: "iacv.seg.body", cap: "iacv.seg.cap" },
  },
  {
    id: "iacv-stereo", category: "school", course: "iacv", titleKey: "iacv.stereo.title", summaryKey: "iacv.stereo.summary",
    img: "assets/img/iacv/stereo-result.jpg", alt: "Left and right views of a classroom, above the computed and the true distance maps",
    skills: ["cv"], algos: ["NCC"],
    detail: { heading: "proj.h.approach", body: "iacv.stereo.body", cap: "iacv.stereo.cap" },
  },
  {
    id: "iacv-classification", category: "school", course: "iacv", titleKey: "iacv.cls.title", summaryKey: "iacv.cls.summary",
    img: "assets/img/iacv/classification.png", alt: "Photos of a mountain, buildings and a forest going through a convolutional neural network, which names each scene",
    skills: ["cv"], algos: ["CNN"],
    detail: { heading: "proj.h.approach", body: "iacv.cls.body", cap: "iacv.cls.cap" },
  },
  {
    id: "iacv-transfer", category: "school", course: "iacv", titleKey: "iacv.tl.title", summaryKey: "iacv.tl.summary",
    img: "assets/img/iacv/transfer-samples.png", alt: "Eighteen very small photos of animals and vehicles, each with its class name",
    skills: ["cv"], algos: ["ResNet-18", "Fine-tuning"],
    detail: { body: "iacv.tl.body", cap: "iacv.tl.cap" },
  },

  // ---------- EPFL ----------
  {
    id: "flyforce", category: "school", grade: "5.25/6", course: "cdm2", href: "flyforce.html", title: "FlyForce",
    summaryKey: "ff.summary",
    img: "assets/img/flyforce/cover.jpg", alt: "CAD model of the FlyForce flexure force sensor",
    skills: ["flexures", "balancing", "fem", "machining"],
  },
  {
    id: "vacuum-robot", category: "school", course: "mcu", href: "vacuum-robot.html",
    grade: "6/6",
    titleKey: "vac.title", summaryKey: "vac.summary",
    img: "assets/img/vacuum/cover.svg", alt: "Happy face on the robot's 8×8 LED matrix",
    skills: ["asm", "motors"],
  },
  {
    id: "alarm-clock", category: "school", course: "logic", href: "fpga-alarm-clock.html",
    grade: "6/6",
    titleKey: "clock.title", summaryKey: "clock.summary",
    img: "assets/img/alarm-clock/cover.jpg", alt: "DE10-Lite FPGA board running the alarm clock",
    skills: ["digital-logic"],
  },
  {
    id: "winch", category: "school", course: "cm2", href: "forest-winch.html",
    grade: "6/6",
    titleKey: "winch.title", summaryKey: "winch.summary",
    img: "assets/img/winch/cover.jpg", alt: "Render of the hand-cranked forest winch",
    skills: ["machining"],
  },
].filter((p) => !p.hidden);

// ---------- Helpers ----------

function skillLabel(skill) {
  return skill.label || t(skill.key);
}

function skillById(id) {
  return portfolioSkills.find((s) => s.id === id);
}

// Algorithms shown after the skills. They are plain tags: no entry in the skill index.
// Names are used as is, except "algoname.*" keys, which are looked up in i18n.js.
function projectAlgos(project) {
  return (project.algos || []).map((name) => (name.startsWith("algoname.") ? t(name) : name));
}

function projectTitle(project) {
  return project.titleKey ? t(project.titleKey) : project.title;
}

function projectHref(project) {
  return project.href || `project.html?p=${encodeURIComponent(project.id)}`;
}

function projectsUsing(skillId) {
  // Projects still in progress (statusKey) are left out of the skill index and pages.
  return portfolioProjects.filter((project) => !project.statusKey && project.skills.includes(skillId));
}

function projectsOfCourse(courseId) {
  return portfolioProjects.filter((p) => p.course === courseId);
}

function projectCount(n) {
  return n === 1 ? t("skills.count.one") : t("skills.count.many").replace("{n}", n);
}

function courseMeta(course) {
  return [t(course.schoolKey), course.term].filter(Boolean).join(" · ");
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ---------- Home: skill index ----------

function buildSkillIndex(container, currentId) {
  container.replaceChildren();
  skillGroups.forEach((group) => {
    const skills = portfolioSkills.filter(
      (skill) => skill.group === group.id && projectsUsing(skill.id).length > 0
    );
    if (!skills.length) return;

    const section = el("section", "skill-group");
    section.append(el("h3", "", t(group.key)));
    const list = el("ul");
    skills.forEach((skill) => {
      const link = el("a");
      link.href = `skills.html?s=${encodeURIComponent(skill.id)}`;
      if (skill.id === currentId) link.setAttribute("aria-current", "page");
      link.append(
        el("span", "skill-name", skillLabel(skill)),
        el("span", "skill-leader"),
        el("span", "skill-count", projectCount(projectsUsing(skill.id).length))
      );
      const item = el("li");
      item.append(link);
      list.append(item);
    });
    section.append(list);
    container.append(section);
  });
}

// ---------- Compact project card (school.html, skills.html) ----------

function buildMiniCard(project, { showContext = false, showYear = false } = {}) {
  const card = el("a", "mini-card");
  card.href = projectHref(project);

  const media = el("span", "mini-card-media");
  const img = el("img");
  img.src = project.img;
  img.alt = "";
  img.loading = "lazy";
  media.append(img);
  if (project.statusKey) media.append(el("span", "mini-card-status", t(project.statusKey)));
  if (project.grade) {
    media.append(el("span", "mini-card-grade", t("card.grade").replace("{g}", project.grade)));
  }

  const body = el("span", "mini-card-body");
  if (showContext) {
    const course = portfolioCourses.find((c) => c.id === project.course);
    body.append(
      el(
        "span",
        "mini-card-context",
        course ? t(course.key) : `${t("case.kicker")} · ${t(project.yearKey)}`
      )
    );
  } else if (showYear && project.yearKey) {
    body.append(el("span", "mini-card-context", t(project.yearKey)));
  }
  body.append(el("span", "mini-card-title", projectTitle(project)));

  const tags = el("span", "mini-card-tags");
  project.skills.forEach((id) => {
    const skill = skillById(id);
    if (skill) tags.append(el("span", "", skillLabel(skill)));
  });
  projectAlgos(project).forEach((name) => tags.append(el("span", "", name)));
  body.append(tags);

  card.append(media, body);
  return card;
}

// ---------- school.html: cards grouped by course ----------

function buildCourses(container) {
  container.replaceChildren();
  const courses = portfolioCourses.filter((c) => projectsOfCourse(c.id).length);

  const summary = document.querySelector("#school-summary");
  if (summary) {
    summary.textContent = t("school.summary")
      .replace("{projects}", portfolioProjects.filter((p) => p.category === "school").length)
      .replace("{courses}", courses.length);
  }

  courses.forEach((course) => {
    const projects = projectsOfCourse(course.id);
    const block = el("section", `course-block span-${Math.min(projects.length, 4)}`);
    const head = el("header", "course-head");
    head.append(el("h2", "", t(course.key)), el("p", "course-meta", courseMeta(course)));
    block.append(head, ...projects.map((p) => buildMiniCard(p)));
    container.append(block);
  });

  markCourseSeparators(container);
}

// Thin vertical rule in the gap between two courses that share a row.
function markCourseSeparators(container) {
  const blocks = [...container.children];
  const left = container.getBoundingClientRect().left;
  blocks.forEach((block) => {
    block.classList.toggle("has-rule", block.getBoundingClientRect().left - left > 4);
  });
}

// ---------- project.html: generic page for projects without their own page ----------

function buildProjectPage(root) {
  const id = new URLSearchParams(location.search).get("p");
  const project = portfolioProjects.find((p) => p.id === id && p.detail);
  const missing = root.querySelector("#project-missing");
  const article = root.querySelector("#project-article");
  if (!project) {
    missing.hidden = false;
    article.hidden = true;
    missing.querySelector("a").textContent = t("proj.notfound");
    return;
  }
  missing.hidden = true;
  article.hidden = false;

  const d = project.detail;
  const course = portfolioCourses.find((c) => c.id === project.course);
  const title = projectTitle(project);
  document.title = `Yann Royer — ${title}`;

  root.querySelector("#project-title").textContent = title;
  root.querySelector("#project-summary").textContent = t(project.summaryKey);

  const tags = root.querySelector("#project-tags");
  tags.replaceChildren(
    ...project.skills.map((sid) => {
      const label = skillLabel(skillById(sid));
      // No link when the skill has no page (only used by projects in progress).
      if (!projectsUsing(sid).length) return el("li", "", label);
      const li = el("li");
      const a = el("a", "", label);
      a.href = `skills.html?s=${encodeURIComponent(sid)}`;
      li.append(a);
      return li;
    }),
    ...projectAlgos(project).map((name) => el("li", "", name))
  );

  const facts = [
    ["fact.course", t(course.key)],
    ["fact.school", t(course.schoolKey)],
    course.term && ["fact.term", course.term],
    ["fact.status", t(project.statusKey || "pdm.done")],
    project.grade && ["fact.grade", project.grade.replace("/", " / ")],
  ].filter(Boolean);
  root.querySelector("#project-facts").replaceChildren(
    ...facts.map(([k, v]) => {
      const row = el("div");
      row.append(el("dt", "", t(k)), el("dd", "", v));
      return row;
    })
  );

  const img = root.querySelector("#project-img");
  img.src = project.img;
  img.alt = project.alt;
  root.querySelector("#project-cap").textContent = t(d.cap);

  root.querySelector("#project-h").textContent = t(d.heading || "proj.h.task");
  root.querySelector("#project-body").textContent = t(d.body);

  const link = root.querySelector("#project-link");
  link.hidden = !d.link;
  if (d.link) {
    link.href = d.link;
    link.textContent = t("proj.statement");
  }

  root.querySelector("[data-case-nav]").dataset.caseNav = project.id;
}

// ---------- Previous / next links on school project pages ----------

function buildCaseNav(nav) {
  const order = portfolioCourses.flatMap((c) => projectsOfCourse(c.id));
  const i = order.findIndex((p) => p.id === nav.dataset.caseNav);
  if (i < 0) return;
  nav.replaceChildren();
  [
    [order[i - 1], "is-prev", "case.prev"],
    [order[i + 1], "is-next", "case.next"],
  ].forEach(([project, cls, labelKey]) => {
    if (!project) return;
    const link = el("a", `case-nav-link ${cls}`);
    link.href = projectHref(project);
    link.append(el("span", "case-nav-label", t(labelKey)), el("span", "case-nav-name", projectTitle(project)));
    nav.append(link);
  });
}

// ---------- skills.html ----------

function buildSkillPage(page) {
  const id = new URLSearchParams(location.search).get("s");
  const found = skillById(id);
  const skill = found && projectsUsing(found.id).length ? found : null;
  const title = page.querySelector("#skill-title");
  const groupLabel = page.querySelector("#skill-group");
  const lead = page.querySelector("#skill-lead");
  const grid = page.querySelector("#skill-projects");
  const gridSection = page.querySelector("#skill-projects-section");
  const indexTitle = page.querySelector("#skill-index-title");

  if (skill) {
    const label = skillLabel(skill);
    const projects = projectsUsing(skill.id);
    groupLabel.textContent = t(skillGroups.find((g) => g.id === skill.group).key);
    groupLabel.hidden = false;
    title.textContent = label;
    lead.textContent = t("skills.page.lead")
      .replace("{count}", projectCount(projects.length))
      .replace("{skill}", label);
    grid.replaceChildren(...projects.map((p) => buildMiniCard(p, { showContext: true })));
    gridSection.hidden = false;
    indexTitle.textContent = t("skills.page.other");
    document.title = `Yann Royer — ${label}`;
  } else {
    groupLabel.hidden = true;
    title.textContent = t("skills.page.title");
    lead.textContent = t("skills.lead");
    gridSection.hidden = true;
    indexTitle.textContent = t("skills.page.all");
  }

  buildSkillIndex(page.querySelector("#skill-index"), skill ? skill.id : null);
}

// ---------- overview.html: every project on one line ----------

function overviewBadges(project) {
  const cell = el("td", "ov-result");
  if (project.statusKey) cell.append(el("span", "ov-badge is-wip", t(project.statusKey)));
  if (project.grade) {
    cell.append(el("span", "ov-badge is-grade", t("card.grade").replace("{g}", project.grade)));
  }
  return cell;
}

function overviewRow(project) {
  const row = el("tr", "ov-row");

  // The cover image is only shown on wide screens (see styles.css).
  const main = el("td", "ov-project");
  const inner = el("div", "ov-project-inner");
  const thumb = el("img", "ov-thumb");
  thumb.src = project.img;
  thumb.alt = "";
  thumb.loading = "lazy";
  const text = el("div", "ov-project-text");
  const link = el("a", "ov-title", projectTitle(project));
  link.href = projectHref(project);
  text.append(link, el("span", "ov-summary", t(project.summaryKey)));
  inner.append(thumb, text);
  main.append(inner);

  const skills = el("td", "ov-skills");
  const list = el("span", "mini-card-tags");
  project.skills.forEach((id) => {
    const skill = skillById(id);
    if (skill) list.append(el("span", "", skillLabel(skill)));
  });
  projectAlgos(project).forEach((name) => list.append(el("span", "", name)));
  skills.append(list);

  // Personal projects show their year in the last column, school projects their grade.
  const last = overviewBadges(project);
  if (project.yearKey) last.prepend(el("span", "ov-year", t(project.yearKey)));
  row.append(main, skills, last);
  return row;
}

function overviewTable(titleKey, lastColKey, bodies) {
  const section = el("section", "ov-group");
  section.append(el("h2", "", t(titleKey)));
  const table = el("table", "ov-table");
  const head = el("thead");
  const headRow = el("tr");
  ["ov.col.project", "ov.col.skills", lastColKey].forEach((k) => {
    const th = el("th", "", t(k));
    th.scope = "col";
    headRow.append(th);
  });
  head.append(headRow);
  table.append(head, ...bodies);
  section.append(table);
  return section;
}

function buildOverview(container) {
  const personal = portfolioProjects.filter((p) => p.category === "personal");
  const school = portfolioProjects.filter((p) => p.category === "school");

  const summary = document.querySelector("#overview-summary");
  if (summary) {
    summary.textContent = t("ov.summary")
      .replace("{n}", portfolioProjects.length)
      .replace("{p}", personal.length)
      .replace("{s}", school.length);
  }

  const personalBody = el("tbody");
  personalBody.append(...personal.map(overviewRow));

  const courseBodies = portfolioCourses
    .filter((c) => projectsOfCourse(c.id).length)
    .map((course) => {
      const body = el("tbody");
      const headRow = el("tr", "ov-course");
      const th = el("th");
      th.colSpan = 3;
      th.scope = "rowgroup";
      th.append(el("span", "ov-course-name", t(course.key)), el("span", "ov-course-meta", courseMeta(course)));
      headRow.append(th);
      body.append(headRow, ...projectsOfCourse(course.id).map(overviewRow));
      return body;
    });

  container.replaceChildren(
    overviewTable("split.personal", "ov.col.year", [personalBody]),
    overviewTable("split.school", "ov.col.result", courseBodies)
  );
}

// Called by applyLanguage() in main.js, after every language change.
function renderSkills() {
  const overview = document.querySelector("#overview");
  if (overview) buildOverview(overview);

  const projectPage = document.querySelector("#project-page");
  if (projectPage) buildProjectPage(projectPage);

  document.querySelectorAll("[data-case-nav]").forEach(buildCaseNav);

  const homeIndex = document.querySelector("#skill-index-home");
  if (homeIndex) buildSkillIndex(homeIndex);

  const courses = document.querySelector("#school-courses");
  if (courses) buildCourses(courses);

  const personal = document.querySelector("#personal-projects");
  if (personal) {
    personal.replaceChildren(
      ...portfolioProjects
        .filter((p) => p.category === "personal")
        .map((p) => buildMiniCard(p, { showYear: true }))
    );
  }

  const skillPage = document.querySelector("#skill-page");
  if (skillPage) buildSkillPage(skillPage);
}

// Course rules depend on the layout, so they are recomputed when the window is resized.
let separatorTimer;
window.addEventListener("resize", () => {
  clearTimeout(separatorTimer);
  separatorTimer = setTimeout(() => {
    const courses = document.querySelector("#school-courses");
    if (courses) markCourseSeparators(courses);
  }, 100);
});

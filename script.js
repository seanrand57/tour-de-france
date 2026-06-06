const stages = [
  { no: 1, date: "Sat, Jul 4", route: "Barcelona - Barcelona", km: 19.58, ascent: 220, type: "tt", label: "Team time trial", guide: "Nerves, speed, and Montjuic rhythm. GC gaps can appear before anyone has settled." },
  { no: 2, date: "Sun, Jul 5", route: "Tarragona - Barcelona", km: 178.96, ascent: 2384, type: "hills", label: "Hilly", guide: "Coastal start, sharp city finish. A punchy finale for classics legs and nervous GC teams." },
  { no: 3, date: "Mon, Jul 6", route: "Granollers - Les Angles", km: 195.7, ascent: 3987, type: "mountains", label: "Mountain", guide: "The Pyrenees arrive early. First summit-finish pressure test for the yellow jersey favourites." },
  { no: 4, date: "Tue, Jul 7", route: "Carcassonne - Foix", km: 182.37, ascent: 2778, type: "hills", label: "Hilly", guide: "Foothills and late descending roads. A breakaway can dream if the GC teams exhale." },
  { no: 5, date: "Wed, Jul 8", route: "Lannemezan - Pau", km: 158.04, ascent: 1990, type: "flat", label: "Flat", guide: "Sprinter-friendly on paper, but not lazy. The bunch still has almost 2,000m of climbing to absorb." },
  { no: 6, date: "Thu, Jul 9", route: "Pau - Gavarnie-Gedre", km: 186.11, ascent: 4158, type: "mountains", label: "Mountain", guide: "Tourmalet country. A heavyweight mountain stage where isolation can hurt more than the gradient." },
  { no: 7, date: "Fri, Jul 10", route: "Hagetmau - Bordeaux", km: 175.02, ascent: 1675, type: "flat", label: "Flat", guide: "Classic sprint terrain into Bordeaux. Wind and positioning decide whether it stays simple." },
  { no: 8, date: "Sat, Jul 11", route: "Perigueux - Bergerac", km: 182.36, ascent: 1322, type: "flat", label: "Flat", guide: "A vineyard-road stage with sprinter gravity, unless the peloton lets romance off the leash." },
  { no: 9, date: "Sun, Jul 12", route: "Malemort - Ussel", km: 185.04, ascent: 3412, type: "hills", label: "Hilly", guide: "Lumpy and tiring before rest day one. Perfect terrain for a strong break and late GC mischief." },
  { no: 10, date: "Tue, Jul 14", route: "Aurillac - Le Lioran", km: 167.02, ascent: 3789, type: "hills", label: "Hilly", guide: "Bastille Day in the Massif Central. Shorter climbs, heavy legs, very French fireworks." },
  { no: 11, date: "Wed, Jul 15", route: "Vichy - Nevers", km: 161.01, ascent: 1827, type: "flat", label: "Flat", guide: "A reset day for the GC riders and a hunting day for sprint trains." },
  { no: 12, date: "Thu, Jul 16", route: "Magny-Cours - Chalon-sur-Saone", km: 180.99, ascent: 1397, type: "flat", label: "Flat", guide: "Fast roads from the racing circuit. Expect teams to keep this one under a firm leash." },
  { no: 13, date: "Fri, Jul 17", route: "Dole - Belfort", km: 205.01, ascent: 2611, type: "hills", label: "Hilly", guide: "The longest day of the Tour. Distance does the damage before the Vosges arrive." },
  { no: 14, date: "Sat, Jul 18", route: "Mulhouse - Le Markstein", km: 155.74, ascent: 3941, type: "mountains", label: "Mountain", guide: "Vosges climbing with real selection potential. A stage for high-cadence climbers and brave pacing." },
  { no: 15, date: "Sun, Jul 19", route: "Champagnole - Plateau de Solaison", km: 183.97, ascent: 4701, type: "mountains", label: "Mountain", guide: "A summit finish with serious vertical load. The second rest day will feel very far away." },
  { no: 16, date: "Tue, Jul 21", route: "Evian-les-Bains - Thonon-les-Bains", km: 25.96, ascent: 465, type: "tt", label: "Individual time trial", guide: "Short, technical, and exacting. Time-trial specialists can claw back seconds before the Alps." },
  { no: 17, date: "Wed, Jul 22", route: "Chambery - Voiron", km: 180.64, ascent: 2361, type: "flat", label: "Flat", guide: "A transition stage with enough climbing to tempt attackers and irritate tired sprinters." },
  { no: 18, date: "Thu, Jul 23", route: "Voiron - Orcieres-Merlette", km: 185.27, ascent: 3950, type: "mountains", label: "Mountain", guide: "The Alps open properly. A summit finish where podium hopes can either breathe or buckle." },
  { no: 19, date: "Fri, Jul 24", route: "Gap - Alpe d'Huez", km: 129.17, ascent: 3605, type: "mountains", label: "Mountain", guide: "Short, famous, volatile. Alpe d'Huez turns hesitation into television drama." },
  { no: 20, date: "Sat, Jul 25", route: "Bourg d'Oisans - Alpe d'Huez", km: 172.19, ascent: 5601, type: "mountains", label: "Mountain", guide: "Queen stage energy: Galibier-scale climbing before Alpe d'Huez. This is the final trial by fire." },
  { no: 21, date: "Sun, Jul 26", route: "Thoiry - Paris", km: 130.04, ascent: 1847, type: "flat", label: "Flat", guide: "Paris with Montmartre bite. Celebration ride, yes, but not a completely sleepy parade." },
];

const riders = [
  {
    name: "Tadej Pogacar",
    team: "UAE Team Emirates-XRG",
    rating: 5,
    scores: { climb: 99, tt: 91, team: 94, attack: 100, reliability: 97 },
    note: "The defending Tour champion and most complete GC rider: climbing punch, time-trial quality, and a habit of turning hard days into statements.",
  },
  {
    name: "Jonas Vingegaard",
    team: "Visma-Lease a Bike",
    rating: 5,
    scores: { climb: 98, tt: 88, team: 96, attack: 92, reliability: 98 },
    note: "Still the clearest head-to-head threat. Long climbs, high altitude, and three-week durability keep him in the top bracket.",
  },
  {
    name: "Remco Evenepoel",
    team: "Red Bull-BORA-hansgrohe",
    rating: 4,
    scores: { climb: 88, tt: 99, team: 89, attack: 91, reliability: 86 },
    note: "A major time-trial weapon with improving climbing; the mountain-heavy route asks whether he can stay close on repeated summit finishes.",
  },
  {
    name: "Paul Seixas",
    team: "Decathlon CMA CGM",
    rating: 4,
    scores: { climb: 91, tt: 83, team: 82, attack: 95, reliability: 78 },
    note: "The home storyline with real bite. His first Tour brings huge attention, especially after eye-catching spring form and Pyrenees recon work.",
  },
  {
    name: "Florian Lipowitz",
    team: "Red Bull-BORA-hansgrohe",
    rating: 3,
    scores: { climb: 88, tt: 84, team: 88, attack: 82, reliability: 86 },
    note: "A podium-level climbing option who can profit if the two-superstar duel creates tactical openings behind.",
  },
  {
    name: "Juan Ayuso",
    team: "UAE Team Emirates-XRG",
    rating: 3,
    scores: { climb: 87, tt: 86, team: 88, attack: 89, reliability: 80 },
    note: "Young, explosive, and well suited to steep finales, though team hierarchy and consistency could shape his ceiling.",
  },
];

const scenarios = {
  balanced: {
    title: "Balanced Tour",
    line: "The route rewards the complete rider: climbing dominance, a clean time trial, team cover, and no bad day.",
    weights: { climb: 0.4, tt: 0.16, team: 0.16, attack: 0.12, reliability: 0.16 },
  },
  mountain: {
    title: "Alpine war",
    line: "Repeated summit finishes and the stage 20 monster tilt the race toward pure high-mountain durability.",
    weights: { climb: 0.55, tt: 0.08, team: 0.13, attack: 0.1, reliability: 0.14 },
  },
  tt: {
    title: "Time trial squeeze",
    line: "If the climbs cancel out and the time trials matter more, aero discipline pulls the rankings tighter.",
    weights: { climb: 0.3, tt: 0.32, team: 0.13, attack: 0.08, reliability: 0.17 },
  },
  chaos: {
    title: "Chaos and attacks",
    line: "Crosswinds, early Pyrenees, and restless breakaways reward instinct, aggression, and tactical nerve.",
    weights: { climb: 0.34, tt: 0.1, team: 0.13, attack: 0.27, reliability: 0.16 },
  },
};

const routeList = document.querySelector("#routeList");
const filters = document.querySelectorAll(".filter");
const riderGrid = document.querySelector("#riderGrid");
const countdown = document.querySelector("#countdown");
const scenarioButtons = document.querySelectorAll(".scenario");
const predictionBoard = document.querySelector("#predictionBoard");
const stageSelector = document.querySelector("#stageSelector");
const stageSpotlight = document.querySelector("#stageSpotlight");
const totalClimbing = document.querySelector("#totalClimbing");
const avgStage = document.querySelector("#avgStage");
const queenStageCard = document.querySelector("#queenStageCard");

function effortLabel(stage) {
  if (stage.ascent >= 4500) return "Hors categorie day";
  if (stage.ascent >= 3600) return "Brutal climbing";
  if (stage.ascent >= 2500) return "Selective";
  if (stage.ascent >= 1700) return "Sneaky hard";
  return "Fast day";
}

function formatKm(km) {
  return Number.isInteger(km) ? km : km.toFixed(1);
}

function stageDrama(stage) {
  if (stage.no === 20) return "Queen stage";
  if (stage.no === 1) return "Opening nerves";
  if (stage.no === 21) return "Paris finale";
  if (stage.type === "mountains" && stage.ascent > 4200) return "GC detonation";
  if (stage.type === "mountains") return "Climber selection";
  if (stage.type === "hills" && stage.ascent > 3300) return "Breakaway furnace";
  if (stage.type === "hills") return "Trap stage";
  if (stage.type === "tt") return "Seconds market";
  return "Sprint calculus";
}

function terrainIcon(stage) {
  if (stage.type === "mountains") return "^";
  if (stage.type === "hills") return "~";
  if (stage.type === "tt") return "TT";
  return ">";
}

function renderStages(filter = "all") {
  const visible = stages.filter((stage) => filter === "all" || stage.type === filter);
  routeList.innerHTML = visible
    .map(
      (stage) => `
        <article class="route-card">
          <span class="stage-no">${stage.no}</span>
          <div class="route-main">
            <h3>${stage.route}</h3>
            <p>${stage.date}</p>
            <div class="route-meta">
              <span class="pill ${stage.type}">${stage.label}</span>
              <span class="pill neutral">${effortLabel(stage)}</span>
            </div>
            <p class="stage-guide">${stage.guide}</p>
            <div class="climb-meter" aria-label="${stage.ascent} metres of elevation gain">
              <span style="width: ${Math.min((stage.ascent / 5601) * 100, 100)}%"></span>
            </div>
          </div>
          <div class="stage-load">
            <span>${formatKm(stage.km)} km</span>
            <strong>+${stage.ascent.toLocaleString()} m</strong>
          </div>
        </article>
      `
    )
    .join("");
}

function renderPrediction(scenarioKey = "balanced") {
  const scenario = scenarios[scenarioKey];
  const ranking = riders
    .map((rider) => {
      const rawScore = Object.entries(scenario.weights).reduce(
        (total, [key, weight]) => total + rider.scores[key] * weight,
        0
      );
      return { ...rider, predictionScore: rawScore };
    })
    .sort((a, b) => b.predictionScore - a.predictionScore);

  const topScore = ranking[0].predictionScore;

  predictionBoard.innerHTML = `
    <div class="winner-card">
      <span class="section-kicker">${scenario.title}</span>
      <h3>${ranking[0].name}</h3>
      <p>${scenario.line}</p>
      <strong>${Math.round(topScore)} / 100 win fit</strong>
    </div>
    <div class="prediction-list">
      ${ranking
        .map(
          (rider, index) => `
            <article>
              <div>
                <span class="rank">${index + 1}</span>
                <strong>${rider.name}</strong>
                <small>${rider.team}</small>
              </div>
              <div class="scorebar" aria-label="${Math.round(rider.predictionScore)} out of 100">
                <span style="width: ${(rider.predictionScore / topScore) * 100}%"></span>
              </div>
              <b>${Math.round(rider.predictionScore)}</b>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderStageSelector(activeStage = 20) {
  stageSelector.innerHTML = stages
    .map(
      (stage) => `
        <button class="stage-chip ${stage.no === activeStage ? "active" : ""}" type="button" data-stage="${stage.no}">
          <span>${stage.no}</span>
          <strong>${terrainIcon(stage)}</strong>
        </button>
      `
    )
    .join("");

  stageSelector.querySelectorAll(".stage-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const nextStage = Number(button.dataset.stage);
      renderStageSelector(nextStage);
      renderStageSpotlight(nextStage);
    });
  });
}

function renderStageSpotlight(stageNo = 20) {
  const stage = stages.find((item) => item.no === stageNo) || stages[19];
  const hardest = Math.max(...stages.map((item) => item.ascent));
  const longest = Math.max(...stages.map((item) => item.km));
  const climbScore = Math.round((stage.ascent / hardest) * 100);
  const distanceScore = Math.round((stage.km / longest) * 100);

  stageSpotlight.innerHTML = `
    <div class="spotlight-topline">
      <span class="stage-no mini">${stage.no}</span>
      <div>
        <span class="section-kicker">${stageDrama(stage)}</span>
        <h3>${stage.route}</h3>
      </div>
    </div>
    <p>${stage.guide}</p>
    <div class="spotlight-metrics">
      <div>
        <span>${formatKm(stage.km)} km</span>
        <small>distance</small>
      </div>
      <div>
        <span>+${stage.ascent.toLocaleString()} m</span>
        <small>elevation</small>
      </div>
      <div>
        <span>${stage.label}</span>
        <small>profile</small>
      </div>
    </div>
    <div class="profile-bars">
      <label>Climbing load <span>${climbScore}</span></label>
      <div class="climb-meter"><span style="width: ${climbScore}%"></span></div>
      <label>Distance load <span>${distanceScore}</span></label>
      <div class="distance-meter"><span style="width: ${distanceScore}%"></span></div>
    </div>
  `;
}

function renderRaceIntel() {
  const officialTotalClimbing = 54450;
  const avg = stages.reduce((sum, stage) => sum + stage.km, 0) / stages.length;
  const queen = stages.reduce((winner, stage) => (stage.ascent > winner.ascent ? stage : winner), stages[0]);

  totalClimbing.textContent = `+${officialTotalClimbing.toLocaleString()} m`;
  avgStage.textContent = `${Math.round(avg)} km`;
  queenStageCard.innerHTML = `
    <span class="section-kicker">Queen stage</span>
    <h3>Stage ${queen.no}: ${queen.route}</h3>
    <p>${formatKm(queen.km)} km and +${queen.ascent.toLocaleString()} m of climbing. ${queen.guide}</p>
  `;
}

function renderRiders() {
  riderGrid.innerHTML = riders
    .map((rider) => {
      const dots = Array.from({ length: 5 }, (_, index) =>
        `<span class="dot ${index < rider.rating ? "on" : ""}"></span>`
      ).join("");

      return `
        <article class="rider-card">
          <h3>${rider.name}</h3>
          <span class="team">${rider.team}</span>
          <div class="rating" aria-label="${rider.rating} out of 5 contender rating">${dots}</div>
          <p>${rider.note}</p>
        </article>
      `;
    })
    .join("");
}

function updateCountdown() {
  const start = new Date("2026-07-04T12:00:00+02:00");
  const now = new Date();
  const diff = start - now;

  if (diff <= 0) {
    countdown.textContent = "Race on";
    return;
  }

  const days = Math.ceil(diff / 86400000);
  countdown.textContent = `${days} day${days === 1 ? "" : "s"}`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderStages(button.dataset.filter);
  });
});

scenarioButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scenarioButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderPrediction(button.dataset.scenario);
  });
});

renderStages();
renderRiders();
renderPrediction();
renderRaceIntel();
renderStageSelector();
renderStageSpotlight();
updateCountdown();

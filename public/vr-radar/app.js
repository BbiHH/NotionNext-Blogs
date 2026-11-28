/* Visual Reasoning V3: 组会趋势雷达与研究宝库 (Pure Static ECharts 5 + Tailwind) */
(function () {
  "use strict";

  const VENUES_2026 = [
    "ICLR 2026",
    "ICML 2026",
    "NeurIPS 2026",
    "CVPR 2026",
    "ECCV 2026",
    "ACL 2026",
    "EMNLP 2026",
  ];
  const ALL_VENUES = [...VENUES_2026, "ICLR 2027"];

  // Preserved V2 Fixed 2026 Seven-Venue Color Palette
  const VENUE_COLORS = {
    "ICLR 2026": "#1d4ed8",
    "ICML 2026": "#0284c7",
    "NeurIPS 2026": "#0891b2",
    "CVPR 2026": "#dc2626",
    "ECCV 2026": "#ea580c",
    "ACL 2026": "#7c3aed",
    "EMNLP 2026": "#059669",
    "ICLR 2027": "#d97706",
  };

  const VENUE_SHORT = {
    "ICLR 2026": "ICLR 26",
    "ICML 2026": "ICML 26",
    "NeurIPS 2026": "NeurIPS 26",
    "CVPR 2026": "CVPR 26",
    "ECCV 2026": "ECCV 26",
    "ACL 2026": "ACL 26",
    "EMNLP 2026": "EMNLP 26",
    "ICLR 2027": "ICLR 27",
  };

  const ORIENTATION_META = {
    Frontier_Capability: { label: "前沿科学能力", badge: "bg-blue-50 text-blue-800 border-blue-200" },
    Task_Application: { label: "任务难题落地", badge: "bg-emerald-50 text-emerald-800 border-emerald-200" },
    Benchmark_Diagnostics: { label: "基准与诊断", badge: "bg-purple-50 text-purple-800 border-purple-200" },
  };

  const TECH_ORDER = [
    "Active_Visual_Tools_TwI",
    "Latent_Visual_Imagination",
    "RLVR_GRPO_Credit",
    "OPD_Privileged_Distillation",
    "Preference_DPO_Counterfactual",
    "PRM_Verifier_TTSearch",
    "Decoding_Attention_Intervention",
    "Token_Pruning_Adaptive_Compute",
    "Explicit_Primitives_Symbolic",
    "3D_Spatial_Temporal_Arch",
    "Synthetic_CoT_Data_Engine",
    "Agentic_Memory_SelfPlay",
  ];

  const PROBLEM_ORDER = [
    "Language_Prior_Hallucination",
    "Fine_Grained_Evidence_Grounding",
    "Faithful_Process_Verification",
    "Overthinking_Inference_Cost",
    "Multi_Step_Logic_Planning",
    "Spatial_Physical_Mental_Sim",
    "OOD_CrossModal_Generalization",
    "Benchmark_Leakage_Diagnostics",
  ];

  const TASK_ORDER = [
    "General_MultiModal_VQA",
    "Math_Geometry_Proof",
    "Chart_Doc_Diagram",
    "HighRes_FineGrained_2D",
    "Multi_Image_Comparison",
    "Spatial_3D_MultiView",
    "Video_Temporal_Causal",
    "Physics_World_Dynamics",
    "Puzzle_Game_Strategy",
    "Science_Medical_Vertical",
    "GUI_OS_Web_Agent",
  ];

  const SIGNAL_LABELS = {
    // Pool A: tech_signals
    Active_Visual_Tools_TwI: "主动视觉工具 (TwI)",
    Latent_Visual_Imagination: "隐空间视觉想象",
    RLVR_GRPO_Credit: "RLVR / GRPO 强化",
    OPD_Privileged_Distillation: "OPD 特权自蒸馏",
    Preference_DPO_Counterfactual: "DPO / 反事实偏好",
    PRM_Verifier_TTSearch: "PRM / 测试时搜索",
    Decoding_Attention_Intervention: "注意力与对比解码",
    Token_Pruning_Adaptive_Compute: "Token 剪枝与动态思考",
    Explicit_Primitives_Symbolic: "显式原语与符号程序",
    "3D_Spatial_Temporal_Arch": "3D / 时空编码架构",
    Synthetic_CoT_Data_Engine: "推理轨迹合成数据",
    Agentic_Memory_SelfPlay: "视觉记忆与多智能体",
    // Pool B: problem_signals
    Language_Prior_Hallucination: "语言先验与幻觉",
    Fine_Grained_Evidence_Grounding: "细粒度视觉证据定位",
    Faithful_Process_Verification: "过程忠实度与验证",
    Overthinking_Inference_Cost: "过度思考与推理开销",
    Multi_Step_Logic_Planning: "长程多步逻辑规划",
    Spatial_Physical_Mental_Sim: "空间 / 物理心理模拟",
    OOD_CrossModal_Generalization: "OOD 与跨模态泛化",
    Benchmark_Leakage_Diagnostics: "榜单捷径与探针诊断",
    // Pool C: task_signals
    General_MultiModal_VQA: "通用多模态 VQA",
    Math_Geometry_Proof: "数学与几何证明",
    Chart_Doc_Diagram: "图表文档与流程图",
    HighRes_FineGrained_2D: "超高分细节搜索",
    Multi_Image_Comparison: "多图跨图推理",
    Spatial_3D_MultiView: "3D 空间与多视角",
    Video_Temporal_Causal: "长视频时序因果",
    Physics_World_Dynamics: "直观物理与世界模拟",
    Puzzle_Game_Strategy: "视觉谜题与博弈策略",
    Science_Medical_Vertical: "医学 / 遥感科研垂类",
    GUI_OS_Web_Agent: "OS / GUI / Web 代理",
  };

  const CAT_BADGE = {
    前沿机制: "bg-blue-50 text-blue-800 border-blue-200",
    核心诊断: "bg-purple-50 text-purple-800 border-purple-200",
    任务战场: "bg-emerald-50 text-emerald-800 border-emerald-200",
  };

  const state = {
    raw: null,
    storylineMap: {},
    orientations: new Set(["Frontier_Capability", "Task_Application", "Benchmark_Diagnostics"]),
    scopeMode: "core", // "core" (excl. Narrow-Vertical) | "all"
    s1Dim: "tech_signals", // tech_signals | problem_signals | task_signals | storyline_id
    s2Dim: "tech_signals", // tech_signals | problem_signals | task_signals
    s2Metric: "count", // count | vr_share | venue_pen
    s2VisibleVenues: new Set(VENUES_2026),
    s3Scope: "pool_2026", // pool_2026 | iclr_2026 | iclr_2027 | iclr_delta
    s4Cat: "ALL", // ALL | 前沿机制 | 核心诊断 | 任务战场
    s4Sort: "delta_desc", // delta_desc | ge325_desc | total26_desc
    mathIndex: {
      selected: new Set(),
      matchMode: "OR", // OR | AND
      pool: "ALL", // ALL | ICLR 2027 | ICLR_27_HI | POOL_2026
      search: "",
      page: 1,
      pageSize: 30,
    },
    table: {
      search: "",
      pool: "ALL", // ALL | POOL_2026 | ICLR_PAIR | single venue
      storyline: "ALL",
      tech: "ALL",
      problem: "ALL",
      task: "ALL",
      sort: "score_desc",
      onlyGe325: false,
      onlyFrontier: false,
      page: 1,
      pageSize: 25,
    },
  };

  const charts = {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtSignedPp(v) {
    const s = v > 0 ? "+" : "";
    return `${s}${v.toFixed(1)} pp`;
  }

  function getVenueDenom(venue) {
    if (!state.raw) return 1;
    const vd = state.raw.venue_denominators;
    if (venue === "ICLR 2027") return vd["ICLR 2027"].ge_300;
    return vd[venue] ? vd[venue].total : 1;
  }

  function getGlobalPapers(venuesList) {
    if (!state.raw) return [];
    const allowed = new Set(venuesList);
    const pool =
      state.scopeMode === "with_gui_agent"
        ? [...state.raw.papers, ...(state.raw.os_gui_agent_papers || [])]
        : state.raw.papers;
    return pool.filter((p) => {
      if (!allowed.has(p.venue)) return false;
      if (state.scopeMode === "core" && p.generality_scope === "Narrow-Vertical") return false;
      if (!state.orientations.has(p.research_orientation)) return false;
      return true;
    });
  }

  function getDimItems(dim) {
    if (dim === "tech_signals") return TECH_ORDER.map((k) => ({ key: k, label: SIGNAL_LABELS[k] || k }));
    if (dim === "problem_signals") return PROBLEM_ORDER.map((k) => ({ key: k, label: SIGNAL_LABELS[k] || k }));
    if (dim === "task_signals") {
      const list = state.scopeMode === "with_gui_agent" ? TASK_ORDER : TASK_ORDER.filter((k) => k !== "GUI_OS_Web_Agent");
      return list.map((k) => ({ key: k, label: SIGNAL_LABELS[k] || k }));
    }
    return (state.raw?.storylines || []).map((s) => ({ key: s.id, label: s.name }));
  }

  function paperMatchesDim(p, dim, key) {
    if (dim === "storyline_id") return p.storyline_id === key;
    return Array.isArray(p[dim]) && p[dim].includes(key);
  }

  function computeICLRStats(dim) {
    const p26 = getGlobalPapers(["ICLR 2026"]);
    const p27 = getGlobalPapers(["ICLR 2027"]);
    const nTot26 = p26.length || 1;
    const nTot27 = p27.length || 1;

    return getDimItems(dim).map(({ key, label }) => {
      const m26 = p26.filter((p) => paperMatchesDim(p, dim, key));
      const m27 = p27.filter((p) => paperMatchesDim(p, dim, key));
      const n26 = m26.length;
      const n27 = m27.length;
      const ge325 = m27.filter((p) => (p.score || 0) >= 3.25).length;
      const r26 = (100 * n26) / nTot26;
      const r27 = (100 * n27) / nTot27;
      const deltaPp = r27 - r26;
      const hiRate = n27 > 0 ? (100 * ge325) / n27 : 0;
      return {
        dim,
        key,
        label,
        n26,
        n27,
        ge325,
        r26: Number(r26.toFixed(1)),
        r27: Number(r27.toFixed(1)),
        deltaPp: Number(deltaPp.toFixed(1)),
        hiRate: Number(hiRate.toFixed(1)),
      };
    });
  }

  function initCharts() {
    [
      "chart-s1-diverging",
      "chart-s1-quadrant",
      "chart-s2-stacked",
      "chart-s2-heatmap",
      "chart-s3-matrix",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) charts[id] = echarts.init(el);
    });
    window.addEventListener("resize", () => {
      Object.values(charts).forEach((c) => c && c.resize());
    });
  }

  // ============================================================================
  // Top KPI Strip
  // ============================================================================
  function renderKPIs() {
    const p2026 = getGlobalPapers(VENUES_2026);
    const totalDenom2026 = state.raw.venue_denominators.total_2026_seven_venues;
    const pen2026 = (100 * p2026.length) / totalDenom2026;
    const grp = { ML: 0, Vision: 0, NLP: 0 };
    p2026.forEach((p) => (grp[p.venue_group] = (grp[p.venue_group] || 0) + 1));

    document.getElementById("kpi-2026-count").textContent = `${p2026.length} 篇`;
    document.getElementById("kpi-2026-pen").textContent = `渗透率 ${pen2026.toFixed(2)}%`;
    document.getElementById("kpi-2026-sub").textContent =
      `ML ${grp.ML} · Vision ${grp.Vision} · NLP ${grp.NLP}（分母 ${totalDenom2026.toLocaleString()}）`;

    const p26 = getGlobalPapers(["ICLR 2026"]);
    const p27 = getGlobalPapers(["ICLR 2027"]);
    const pen26 = (100 * p26.length) / 5352;
    const pen27 = (100 * p27.length) / 6042;
    const diffPenPp = pen27 - pen26;

    document.getElementById("kpi-iclr-pair").textContent = `${p26.length} → ${p27.length} 篇`;
    const yoyEl = document.getElementById("kpi-iclr-yoy");
    yoyEl.textContent = `渗透率 ${diffPenPp >= 0 ? "+" : ""}${diffPenPp.toFixed(2)} pp`;
    yoyEl.className = `text-xs font-semibold tabular-nums ${diffPenPp >= 0 ? "text-emerald-700" : "text-amber-700"}`;
    document.getElementById("kpi-iclr-sub").textContent =
      `渗透 ${pen26.toFixed(2)}% (N=5,352) → ${pen27.toFixed(2)}% (≥3.00代理 N=6,042)`;

    const ge325 = p27.filter((p) => (p.score || 0) >= 3.25).length;
    const rate325 = p27.length > 0 ? (100 * ge325) / p27.length : 0;
    const baseRate = state.raw.venue_denominators["ICLR 2027"].ge_325_share_pct;
    const diffBase = rate325 - baseRate;

    document.getElementById("kpi-ge325-count").textContent = `${ge325} / ${p27.length} 篇`;
    document.getElementById("kpi-ge325-rate").textContent = `精选率 ${rate325.toFixed(1)}%`;
    document.getElementById("kpi-ge325-sub").textContent =
      `对比全会 ${baseRate}% 基线：${diffBase >= 0 ? "+" : ""}${diffBase.toFixed(1)} pp（12/16 放榜）`;

    // Dynamically compute Top 3 rising signals across all 3 signal pools
    const allRising = [
      ...computeICLRStats("tech_signals"),
      ...computeICLRStats("problem_signals"),
      ...computeICLRStats("task_signals"),
    ]
      .filter((x) => x.deltaPp > 0 && x.n27 >= 3)
      .sort((a, b) => b.deltaPp - a.deltaPp)
      .slice(0, 3);

    const hotBox = document.getElementById("kpi-hot-top3");
    if (!allRising.length) {
      hotBox.innerHTML = `<span class="text-xs text-slate-400">当前筛选下无升温信号</span>`;
    } else {
      hotBox.innerHTML = allRising
        .map(
          (x) => `<button type="button" class="hot-capsule tabular-nums" data-dim="${x.dim}" data-key="${x.key}">
            <span>${escapeHtml(x.label)}</span>
            <span class="text-emerald-900 font-bold">${fmtSignedPp(x.deltaPp)}</span>
            <span class="text-emerald-700/80 font-normal">(${x.n26}→${x.n27})</span>
          </button>`
        )
        .join("");

      hotBox.querySelectorAll(".hot-capsule").forEach((btn) => {
        btn.addEventListener("click", () => {
          jumpToLibrary({ pool: "ICLR_PAIR", [btn.dataset.dim]: btn.dataset.key });
        });
      });
    }
  }

  // ============================================================================
  // Conference Submission -> Acceptance Decision Airy Linear Timeline
  // ============================================================================
  const TIMELINE_EVENTS = [
    // Submissions (above axis, hollow low-saturation ring)
    { venue: "ICLR 2026", short: "ICLR 26", date: "2025-09-24", type: "sub", color: "#1d4ed8", lane: 0, inData: true },
    { venue: "CVPR 2026", short: "CVPR 26", date: "2025-11-13", type: "sub", color: "#dc2626", lane: 0, inData: true },
    { venue: "ACL 2026", short: "ACL 26", date: "2026-01-05", type: "sub", color: "#7c3aed", lane: 0, inData: true },
    { venue: "ICML 2026", short: "ICML 26", date: "2026-01-28", type: "sub", color: "#0284c7", lane: 0, inData: true },
    { venue: "ECCV 2026", short: "ECCV 26", date: "2026-03-05", type: "sub", color: "#ea580c", lane: 0, inData: true },
    { venue: "NeurIPS 2026", short: "NeurIPS 26", date: "2026-05-06", type: "sub", color: "#0891b2", lane: 0, inData: true },
    { venue: "EMNLP 2026", short: "EMNLP 26", date: "2026-05-25", type: "sub", color: "#059669", lane: 1, inData: true },
    { venue: "ICLR 2027", short: "ICLR 27", date: "2026-09-25", type: "sub", color: "#d97706", lane: 0, inData: true },
    { venue: "CVPR 2027", short: "CVPR 27", date: "2026-11-16", type: "sub", color: "#dc2626", lane: 0, inData: false },
    { venue: "ACL 2027", short: "ACL 27", date: "2027-01-04", type: "sub", color: "#7c3aed", lane: 0, inData: false },
    { venue: "ICML 2027", short: "ICML 27", date: "2027-01-22", type: "sub", color: "#0284c7", lane: 1, inData: false },
    { venue: "ICCV 2027", short: "ICCV 27*", date: "2027-03-05", type: "sub", color: "#ea580c", lane: 0, inData: false },

    // Acceptance Decisions / Notifications (below axis, vivid solid dot)
    { venue: "ICLR 2026", short: "ICLR 26", date: "2026-01-25", type: "acc", color: "#1d4ed8", lane: 0, inData: true },
    { venue: "CVPR 2026", short: "CVPR 26", date: "2026-02-20", type: "acc", color: "#dc2626", lane: 0, inData: true },
    { venue: "ACL 2026", short: "ACL 26", date: "2026-04-04", type: "acc", color: "#7c3aed", lane: 0, inData: true },
    { venue: "ICML 2026", short: "ICML 26", date: "2026-04-30", type: "acc", color: "#0284c7", lane: 0, inData: true },
    { venue: "ECCV 2026", short: "ECCV 26", date: "2026-06-17", type: "acc", color: "#ea580c", lane: 0, inData: true },
    { venue: "EMNLP 2026", short: "EMNLP 26", date: "2026-08-20", type: "acc", color: "#059669", lane: 0, inData: true },
    { venue: "NeurIPS 2026", short: "NeurIPS 26", date: "2026-09-24", type: "acc", color: "#0891b2", lane: 0, inData: true },
    { venue: "ICLR 2027", short: "ICLR 27", date: "2026-12-16", type: "acc", color: "#d97706", lane: 0, inData: true },
    { venue: "CVPR 2027", short: "CVPR 27", date: "2027-02-25", type: "acc", color: "#dc2626", lane: 0, inData: false },
  ];

  function renderVenueTimeline() {
    const box = document.getElementById("venue-timeline-body");
    const leg = document.getElementById("venue-timeline-legend");
    if (!box || !state.raw) return;

    if (leg) {
      const fam = [
        ["ICLR 26", "#1d4ed8"],
        ["ICLR 27", "#d97706"],
        ["CVPR", "#dc2626"],
        ["ICML", "#0284c7"],
        ["ECCV/ICCV", "#ea580c"],
        ["NeurIPS", "#0891b2"],
        ["ACL", "#7c3aed"],
        ["EMNLP", "#059669"],
      ];
      leg.innerHTML = fam
        .map(
          ([nm, col]) =>
            `<span class="inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full inline-block" style="background:${col}"></span><span>${nm}</span></span>`
        )
        .join("");
    }

    // Generous, airy single-line horizontal canvas: 2025.09.01 -> 2027.04.30 (20 months, ~80px/month)
    const W = 1680;
    const H = 178;
    const xL = 36;
    const xR = 1644;
    const yAxis = 88;
    const spanX = xR - xL;

    const T0 = Date.UTC(2025, 8, 1); // 2025-09-01
    const T1 = Date.UTC(2027, 3, 30); // 2027-04-30

    function isoToMs(iso) {
      const [y, m, d] = iso.split("-").map(Number);
      return Date.UTC(y, m - 1, d);
    }

    function dateToX(iso) {
      const t = (isoToMs(iso) - T0) / (T1 - T0);
      return xL + Math.max(0, Math.min(1, t)) * spanX;
    }

    const fmtMD = (iso) => {
      const [, m, d] = iso.split("-");
      return `${Number(m)}/${Number(d)}`;
    };

    // Dynamic local "Today" (updates automatically every day)
    const todayObj = new Date();
    const todayY = todayObj.getFullYear();
    const todayM = todayObj.getMonth() + 1;
    const todayD = todayObj.getDate();
    const todayIso = `${todayY}-${String(todayM).padStart(2, "0")}-${String(todayD).padStart(2, "0")}`;
    const todayX = dateToX(todayIso);
    const todayLabel = `今日 ${todayM}/${todayD}`;

    // Whisper-quiet bottom monthly ruler + subtle year dividers
    const months = [];
    for (let i = 0; i < 20; i++) {
      const dt = new Date(Date.UTC(2025, 8 + i, 1));
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + 1;
      const iso = `${y}-${String(m).padStart(2, "0")}-01`;
      months.push({ x: dateToX(iso), y, m, isYearStart: m === 1 });
    }

    const rulerSvg = months
      .map((mk) => {
        const x = mk.x.toFixed(1);
        const yearDivider = mk.isYearStart
          ? `<line x1="${x}" y1="22" x2="${x}" y2="152" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2 3"/>
             <text x="${(mk.x + 5).toFixed(1)}" y="31" font-size="9.5" font-weight="600" fill="#94a3b8">${mk.y}</text>`
          : "";
        const tickLbl = mk.isYearStart || (mk.y === 2025 && mk.m === 9) ? `${String(mk.y).slice(2)}.${String(mk.m).padStart(2, "0")}` : `${mk.m}月`;
        return `
          ${yearDivider}
          <line x1="${x}" y1="${yAxis - 3}" x2="${x}" y2="${yAxis + 3}" stroke="${mk.isYearStart ? "#94a3b8" : "#cbd5e1"}" stroke-width="1"/>
          <text x="${x}" y="167" text-anchor="middle" font-size="9.5" fill="${mk.isYearStart ? "#64748b" : "#94a3b8"}" font-weight="${mk.isYearStart ? 600 : 400}">${tickLbl}</text>`;
      })
      .join("");

    // Hover review-cycle arcs connecting same-venue submission -> acceptance decision
    const byVenue = {};
    TIMELINE_EVENTS.forEach((ev) => {
      if (!byVenue[ev.venue]) byVenue[ev.venue] = {};
      byVenue[ev.venue][ev.type] = ev;
    });

    const arcsSvg = Object.entries(byVenue)
      .filter(([, pair]) => pair.sub && pair.acc)
      .map(([venue, pair]) => {
        const x1 = dateToX(pair.sub.date);
        const x2 = dateToX(pair.acc.date);
        const midX = (x1 + x2) / 2;
        const days = Math.round((isoToMs(pair.acc.date) - isoToMs(pair.sub.date)) / 86400000);
        const ctrlY = yAxis - 24;
        return `
        <g class="tl-arc" data-venue-group="${venue}">
          <path d="M ${x1.toFixed(1)} ${yAxis} Q ${midX.toFixed(1)} ${ctrlY} ${x2.toFixed(1)} ${yAxis}" fill="none" stroke="${pair.acc.color}" stroke-width="1.6" stroke-opacity="0.45" stroke-dasharray="3 3"/>
          <rect x="${(midX - 28).toFixed(1)}" y="${(ctrlY + 3).toFixed(1)}" width="56" height="14" rx="7" fill="#ffffff" fill-opacity="0.92" stroke="${pair.acc.color}" stroke-opacity="0.35" stroke-width="0.8"/>
          <text x="${midX.toFixed(1)}" y="${(ctrlY + 12.8).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="600" fill="${pair.acc.color}">审稿 ${days}天</text>
        </g>`;
      })
      .join("");

    // Clean, ultra-lightweight borderless event nodes
    const eventsSvg = TIMELINE_EVENTS.map((ev) => {
      const x = dateToX(ev.date);
      const isSub = ev.type === "sub";
      const stemLen = ev.lane === 0 ? 18 : 42;
      const yStemEnd = isSub ? yAxis - stemLen : yAxis + stemLen;
      const md = fmtMD(ev.date);
      const tip = `${ev.venue} · ${isSub ? "投稿截止" : "录用决策"}：${ev.date}${ev.inData ? "（点击下钻论文库）" : "（近期参考顶会）"}`;
      const clickAttr = ev.inData ? `data-tl-venue="${ev.venue}" style="cursor:pointer;"` : "";

      const labelSvg = isSub
        ? `
          <text x="${x.toFixed(1)}" y="${(yStemEnd - 13).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="500" fill="${ev.color}" fill-opacity="0.72">${ev.short}</text>
          <text x="${x.toFixed(1)}" y="${(yStemEnd - 3).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="#94a3b8">${md}</text>`
        : `
          <text x="${x.toFixed(1)}" y="${(yStemEnd + 11).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${ev.color}">${ev.short}</text>
          <text x="${x.toFixed(1)}" y="${(yStemEnd + 21).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="#64748b">${md}</text>`;

      const dotSvg = isSub
        ? `<circle cx="${x.toFixed(1)}" cy="${yAxis}" r="4.5" fill="#ffffff" stroke="${ev.color}" stroke-width="1.6" stroke-opacity="0.62"/>`
        : `<circle cx="${x.toFixed(1)}" cy="${yAxis}" r="5.2" fill="${ev.color}" stroke="#ffffff" stroke-width="1.8"/>`;

      return `
      <g class="tl-ev" data-venue-group="${ev.venue}" ${clickAttr}>
        <title>${tip}</title>
        <line x1="${x.toFixed(1)}" y1="${yAxis}" x2="${x.toFixed(1)}" y2="${yStemEnd}" stroke="${ev.color}" stroke-width="1" stroke-opacity="${isSub ? 0.28 : 0.52}"/>
        ${labelSvg}
        ${dotSvg}
      </g>`;
    }).join("");

    // Slender, airy Today hairline + breathing dot
    const nowSvg = `
      <g>
        <title>当前系统日期：${todayIso}（每日自动更新）</title>
        <line x1="${todayX.toFixed(1)}" y1="20" x2="${todayX.toFixed(1)}" y2="152" stroke="#10b981" stroke-width="1.2" stroke-opacity="0.55" stroke-dasharray="3 3"/>
        <circle class="tl-now-pulse" cx="${todayX.toFixed(1)}" cy="${yAxis}" r="5" fill="#10b981"/>
        <circle cx="${todayX.toFixed(1)}" cy="${yAxis}" r="3.6" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>
        <text x="${todayX.toFixed(1)}" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">${todayLabel}</text>
      </g>`;

    box.innerHTML = `
      <svg id="tl-main-svg" viewBox="0 0 ${W} ${H}" class="tl-svg w-full h-auto block" style="min-width:1280px;">
        <!-- Subtle 2025 label on left -->
        <text x="${xL}" y="31" font-size="9.5" font-weight="600" fill="#94a3b8">2025</text>

        <!-- Hairline Past (Solid) -> Future (Dashed) Track -->
        ${todayX > xL ? `<line x1="${xL}" y1="${yAxis}" x2="${todayX.toFixed(1)}" y2="${yAxis}" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>` : ""}
        ${todayX < xR ? `<line x1="${todayX.toFixed(1)}" y1="${yAxis}" x2="${xR}" y2="${yAxis}" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.8" stroke-dasharray="5 5" stroke-linecap="round"/>` : ""}

        ${rulerSvg}
        ${arcsSvg}
        ${nowSvg}
        ${eventsSvg}
      </svg>`;

    const svgEl = box.querySelector("#tl-main-svg");
    box.querySelectorAll(".tl-ev").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const vg = el.dataset.venueGroup;
        if (svgEl) svgEl.classList.add("is-hovering");
        box.querySelectorAll(`[data-venue-group="${vg}"]`).forEach((m) => m.classList.add("is-active"));
      });
      el.addEventListener("mouseleave", () => {
        if (svgEl) svgEl.classList.remove("is-hovering");
        box.querySelectorAll(".is-active").forEach((m) => m.classList.remove("is-active"));
      });
      if (el.dataset.tlVenue) {
        el.addEventListener("click", () => {
          jumpToLibrary({ pool: el.dataset.tlVenue });
        });
      }
    });

    // Auto-refresh at next local midnight if the tab stays open across days
    if (!renderVenueTimeline._midnightTimer) {
      const nextMidnight = new Date(todayY, todayM - 1, todayD + 1, 0, 0, 2);
      const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - Date.now());
      renderVenueTimeline._midnightTimer = setTimeout(() => {
        renderVenueTimeline._midnightTimer = null;
        renderVenueTimeline();
      }, msUntilMidnight);
    }
  }

  // ============================================================================
  // Screen 1: 风向雷达 (ICLR 2026 -> ICLR 2027)
  // ============================================================================
  function renderScreen1() {
    const dim = state.s1Dim;
    const stats = computeICLRStats(dim);
    // Sort descending by deltaPp; for storylines show all 20 (or non-zero)
    const sorted = [...stats].sort((a, b) => b.deltaPp - a.deltaPp || b.n27 - a.n27);

    // Adjust chart height dynamically for 20 storylines so labels never crowd
    const radarHeight = dim === "storyline_id" ? 560 : 440;
    document.getElementById("chart-s1-diverging").style.height = `${radarHeight}px`;
    document.getElementById("chart-s1-quadrant").style.height = `${radarHeight}px`;
    charts["chart-s1-diverging"].resize();
    charts["chart-s1-quadrant"].resize();

    const rev = [...sorted].reverse(); // ECharts yAxis bottom-to-top -> top is highest deltaPp
    const maxAbs = Math.max(8, ...sorted.map((x) => Math.abs(x.deltaPp)));
    const xBound = Math.ceil(maxAbs * 1.48);

    const cDiv = charts["chart-s1-diverging"];
    cDiv.setOption(
      {
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" },
          formatter: (ps) => {
            const d = ps[0]?.data?.meta;
            if (!d) return "";
            return `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(d.label)}</div>
              <div style="font-size:11.5px;line-height:1.6">
                <div>绝对篇数变化：<b>${d.n26} → ${d.n27} 篇</b></div>
                <div>覆盖率变化：${d.r26}% → ${d.r27}%（<b>${fmtSignedPp(d.deltaPp)}</b>）</div>
                <div>ICLR 27 ≥3.25 高共识：<b>${d.ge325} / ${d.n27} 篇</b>（精选率 <b>${d.hiRate}%</b>）</div>
                <div style="color:#64748b;margin-top:2px">点击条形下钻 ICLR 26→27 论文明细</div>
              </div>`;
          },
        },
        grid: { left: dim === "storyline_id" ? 195 : 150, right: 36, top: 14, bottom: 32 },
        xAxis: {
          type: "value",
          min: -xBound,
          max: xBound,
          axisLabel: { formatter: (v) => `${v > 0 ? "+" : ""}${v} pp`, fontSize: 10.5, color: "#64748b" },
          splitLine: { lineStyle: { color: "#e2e8f0", type: "dashed" } },
        },
        yAxis: {
          type: "category",
          data: rev.map((x) => x.label),
          axisLabel: {
            fontSize: dim === "storyline_id" ? 10.5 : 11,
            color: "#1e293b",
            width: dim === "storyline_id" ? 185 : 140,
            overflow: "truncate",
          },
          axisLine: { lineStyle: { color: "#94a3b8" } },
        },
        series: [
          {
            type: "bar",
            barMaxWidth: dim === "storyline_id" ? 16 : 22,
            data: rev.map((x) => ({
              value: x.deltaPp,
              meta: x,
              itemStyle: {
                color: x.deltaPp >= 0 ? "#10b981" : "#f59e0b",
                borderRadius: x.deltaPp >= 0 ? [0, 4, 4, 0] : [4, 0, 0, 4],
              },
              label: {
                show: true,
                position: x.deltaPp >= 0 ? "right" : "left",
                fontSize: 10.5,
                fontWeight: 600,
                color: x.deltaPp >= 0 ? "#065f46" : "#92400e",
                formatter: () => `${fmtSignedPp(x.deltaPp)} (${x.n26}→${x.n27}篇)`,
              },
            })),
          },
        ],
      },
      true
    );

    cDiv.off("click");
    cDiv.on("click", (params) => {
      const d = params?.data?.meta;
      if (!d) return;
      jumpToLibrary({ pool: "ICLR_PAIR", [d.dim]: d.key });
    });

    // Right chart: 4-quadrant bubble chart (X: ICLR 27 coverage %, Y: >=3.25 rate %, Size: n27, Color: rising/cooling)
    const p27 = getGlobalPapers(["ICLR 2027"]);
    const baseRate = state.raw.venue_denominators["ICLR 2027"].ge_325_share_pct;
    const vrHighRate =
      p27.length > 0 ? (100 * p27.filter((p) => (p.score || 0) >= 3.25).length) / p27.length : baseRate;

    const bubItems = sorted.filter((x) => x.n27 > 0);
    const maxX = Math.max(20, ...bubItems.map((x) => Math.ceil(x.r27 * 1.22)));
    const maxY = Math.max(55, ...bubItems.map((x) => Math.ceil(x.hiRate * 1.18)));
    const avgX = bubItems.length ? bubItems.reduce((a, b) => a + b.r27, 0) / bubItems.length : 10;

    const cQuad = charts["chart-s1-quadrant"];
    cQuad.setOption(
      {
        tooltip: {
          trigger: "item",
          formatter: (p) => {
            const d = p.data.meta;
            return `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(d.label)}</div>
              <div style="font-size:11.5px;line-height:1.6">
                <div>ICLR 27 覆盖率：<b>${d.r27}%</b>（${d.n27} 篇）</div>
                <div>≥3.25 高共识精选率：<b>${d.hiRate}%</b>（${d.ge325} / ${d.n27} 篇）</div>
                <div>较 ICLR 26 变化：<b>${d.n26} → ${d.n27} 篇（${fmtSignedPp(d.deltaPp)}）</b></div>
              </div>`;
          },
        },
        grid: { left: 48, right: 26, top: 32, bottom: 44 },
        xAxis: {
          type: "value",
          name: "ICLR 2027 覆盖率 (%)",
          nameLocation: "middle",
          nameGap: 26,
          min: 0,
          max: maxX,
          axisLabel: { formatter: "{value}%", fontSize: 10.5, color: "#64748b" },
          splitLine: { lineStyle: { color: "#e2e8f0", type: "dashed" } },
        },
        yAxis: {
          type: "value",
          name: "≥3.25 高共识率 (%)",
          min: 0,
          max: maxY,
          axisLabel: { formatter: "{value}%", fontSize: 10.5, color: "#64748b" },
          splitLine: { lineStyle: { color: "#e2e8f0", type: "dashed" } },
        },
        graphic: [
          { type: "text", right: 32, top: 36, style: { text: "高热高共识风口", fill: "#047857", font: "600 11px sans-serif" } },
          { type: "text", left: 56, top: 36, style: { text: "小众高分蓝海", fill: "#1d4ed8", font: "600 11px sans-serif" } },
          { type: "text", right: 32, bottom: 52, style: { text: "高产内卷区", fill: "#64748b", font: "600 11px sans-serif" } },
        ],
        series: [
          {
            type: "scatter",
            data: bubItems.map((x) => ({
              value: [x.r27, x.hiRate, x.n27],
              meta: x,
              itemStyle: {
                color: x.deltaPp >= 0 ? "rgba(16, 185, 129, 0.72)" : "rgba(245, 158, 11, 0.65)",
                borderColor: x.deltaPp >= 0 ? "#047857" : "#b45309",
                borderWidth: 1.8,
              },
            })),
            symbolSize: (val) => Math.max(14, Math.min(48, 10 + Math.sqrt(val[2] || 1) * 5.2)),
            label: {
              show: true,
              position: "top",
              fontSize: 10,
              color: "#1e293b",
              formatter: (p) => {
                const name = p.data.meta.label;
                return name.length > 10 ? name.slice(0, 10) + "…" : name;
              },
            },
            labelLayout: { hideOverlap: true },
            markLine: {
              silent: true,
              symbol: "none",
              label: { fontSize: 10 },
              data: [
                {
                  yAxis: baseRate,
                  lineStyle: { color: "#dc2626", type: "dashed", width: 1.4 },
                  label: { formatter: `全会基线 ${baseRate}%`, color: "#dc2626", position: "insideEndTop" },
                },
                {
                  yAxis: Number(vrHighRate.toFixed(1)),
                  lineStyle: { color: "#d97706", type: "dotted", width: 1.3 },
                  label: { formatter: `VR均值 ${vrHighRate.toFixed(1)}%`, color: "#b45309", position: "insideStartTop" },
                },
                {
                  xAxis: Number(avgX.toFixed(1)),
                  lineStyle: { color: "#94a3b8", type: "dashed", width: 1 },
                  label: { formatter: `均覆盖 ${avgX.toFixed(1)}%`, color: "#64748b", position: "insideEndTop" },
                },
              ],
            },
          },
        ],
      },
      true
    );

    cQuad.off("click");
    cQuad.on("click", (params) => {
      const d = params?.data?.meta;
      if (!d) return;
      jumpToLibrary({ pool: "ICLR_PAIR", [d.dim]: d.key });
    });
  }

  // ============================================================================
  // Screen 2: 2026 大盘 (严格仅含 2026 七会，N = 29,666)
  // ============================================================================
  function renderScreen2() {
    const p2026All = getGlobalPapers(VENUES_2026);
    const activeVenues = VENUES_2026.filter((v) => state.s2VisibleVenues.has(v));
    const p2026 = p2026All.filter((p) => state.s2VisibleVenues.has(p.venue));
    const totalDenom = activeVenues.reduce((acc, v) => acc + getVenueDenom(v), 0) || 1;
    const totalVR = p2026.length || 1;

    // 7-venue clickable toggle legend bar
    const venueCounts = {};
    VENUES_2026.forEach((v) => (venueCounts[v] = 0));
    p2026All.forEach((p) => (venueCounts[p.venue] += 1));

    const legendEl = document.getElementById("s2-venue-legend");
    legendEl.innerHTML =
      `<span class="font-semibold text-slate-600 mr-1">点击顶会标签切换显示/隐藏:</span>` +
      VENUES_2026.map((v) => {
        const denom = getVenueDenom(v);
        const pen = ((100 * venueCounts[v]) / denom).toFixed(2);
        const isOn = state.s2VisibleVenues.has(v);
        return `<button type="button" data-toggle-venue="${v}" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border tabular-nums cursor-pointer transition select-none ${
          isOn
            ? "bg-white border-slate-300 shadow-xs hover:border-slate-400"
            : "bg-slate-100 border-slate-200 opacity-45 line-through hover:opacity-75"
        }" title="点击切换是否展示 ${v}">
          <span class="w-2.5 h-2.5 rounded-sm inline-block" style="background:${isOn ? VENUE_COLORS[v] : "#94a3b8"}"></span>
          <span class="font-semibold text-slate-800">${v}</span>
          <span class="text-slate-500">${venueCounts[v]}/${denom.toLocaleString()} (${pen}%)</span>
        </button>`;
      }).join("") +
      `<span class="inline-flex items-center gap-1 ml-auto pl-2 border-l border-slate-200">
        <button type="button" data-vgroup="ALL" class="px-2 py-0.5 rounded bg-slate-200/70 hover:bg-slate-200 text-slate-700 font-medium cursor-pointer">全选</button>
        <button type="button" data-vgroup="ML" class="px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium cursor-pointer">ML</button>
        <button type="button" data-vgroup="Vision" class="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700 font-medium cursor-pointer">Vision</button>
        <button type="button" data-vgroup="NLP" class="px-2 py-0.5 rounded bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium cursor-pointer">NLP</button>
      </span>`;

    legendEl.querySelectorAll("[data-toggle-venue]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.toggleVenue;
        if (state.s2VisibleVenues.has(v)) {
          if (state.s2VisibleVenues.size > 1) state.s2VisibleVenues.delete(v);
        } else {
          state.s2VisibleVenues.add(v);
        }
        renderScreen2();
      });
    });
    legendEl.querySelectorAll("[data-vgroup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = btn.dataset.vgroup;
        if (g === "ALL") state.s2VisibleVenues = new Set(VENUES_2026);
        else if (g === "ML") state.s2VisibleVenues = new Set(["ICLR 2026", "ICML 2026", "NeurIPS 2026"]);
        else if (g === "Vision") state.s2VisibleVenues = new Set(["CVPR 2026", "ECCV 2026"]);
        else if (g === "NLP") state.s2VisibleVenues = new Set(["ACL 2026", "EMNLP 2026"]);
        renderScreen2();
      });
    });

    const dim = state.s2Dim;
    const items = getDimItems(dim);

    // Count matrix: item -> active venue -> count
    const mat = {};
    const totals = {};
    items.forEach(({ key }) => {
      mat[key] = {};
      activeVenues.forEach((v) => (mat[key][v] = 0));
      totals[key] = 0;
    });
    p2026.forEach((p) => {
      (p[dim] || []).forEach((sig) => {
        if (mat[sig] && mat[sig][p.venue] !== undefined) {
          mat[sig][p.venue] += 1;
          totals[sig] += 1;
        }
      });
    });

    const sortedItems = [...items].sort((a, b) => totals[b.key] - totals[a.key]);
    const revItems = [...sortedItems].reverse();

    const metricLabel =
      state.s2Metric === "count"
        ? "绝对篇数"
        : state.s2Metric === "vr_share"
        ? "占已选会议 VR 覆盖率 (%)"
        : `占已选会议全量渗透率 (% of ${totalDenom.toLocaleString()})`;
    document.getElementById("s2-left-title").textContent = `分会议堆叠柱状图（已选 ${activeVenues.length}/7 会）· ${metricLabel}`;

    const stackedSeries = activeVenues.map((v, vIdx) => ({
      name: v,
      type: "bar",
      stack: "total",
      barMaxWidth: 22,
      itemStyle: { color: VENUE_COLORS[v] },
      emphasis: { focus: "series" },
      data: revItems.map(({ key, label }) => {
        const cnt = mat[key][v];
        let val = cnt;
        if (state.s2Metric === "vr_share") val = Number(((100 * cnt) / totalVR).toFixed(2));
        else if (state.s2Metric === "venue_pen") val = Number(((100 * cnt) / totalDenom).toFixed(3));
        return { value: val, rawCount: cnt, key, label, venue: v };
      }),
      label:
        vIdx === activeVenues.length - 1
          ? {
              show: true,
              position: "right",
              fontSize: 10.5,
              fontWeight: 700,
              color: "#0f172a",
              formatter: (params) => {
                const key = revItems[params.dataIndex].key;
                const tot = totals[key];
                if (state.s2Metric === "count") return `${tot}`;
                if (state.s2Metric === "vr_share") return `${((100 * tot) / totalVR).toFixed(1)}%`;
                return `${((100 * tot) / totalDenom).toFixed(2)}%`;
              },
            }
          : undefined,
    }));

    const cStack = charts["chart-s2-stacked"];
    cStack.setOption(
      {
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" },
          formatter: (ps) => {
            if (!ps || !ps.length) return "";
            const idx = ps[0].dataIndex;
            const { key, label } = revItems[idx];
            const tot = totals[key];
            let html = `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(label)}</div>`;
            html += `<div style="font-size:11px;color:#475569;margin-bottom:5px">已选 ${activeVenues.length} 会合计：<b>${tot}</b> 篇（VR 覆盖 ${((100 * tot) / totalVR).toFixed(1)}%，全会渗透 ${((100 * tot) / totalDenom).toFixed(2)}%）</div>`;
            ps.forEach((p) => {
              const cnt = p.data.rawCount;
              const vTot = venueCounts[p.seriesName] || 1;
              html += `<div style="display:flex;justify-content:space-between;gap:14px;font-size:11px;line-height:1.5">
                <span>${p.marker}${p.seriesName}</span>
                <span><b>${cnt}</b> 篇（会内 ${((100 * cnt) / vTot).toFixed(1)}%）</span>
              </div>`;
            });
            return html;
          },
        },
        grid: { left: 145, right: 48, top: 14, bottom: 28 },
        xAxis: {
          type: "value",
          splitLine: { lineStyle: { color: "#e2e8f0", type: "dashed" } },
          axisLabel: { fontSize: 10.5, color: "#64748b" },
        },
        yAxis: {
          type: "category",
          data: revItems.map((x) => x.label),
          axisLabel: { fontSize: 11, color: "#1e293b", width: 135, overflow: "truncate" },
          axisLine: { lineStyle: { color: "#cbd5e1" } },
        },
        series: stackedSeries,
      },
      true
    );

    cStack.off("click");
    cStack.on("click", (params) => {
      if (!params?.data) return;
      jumpToLibrary({ pool: activeVenues.length === 1 ? activeVenues[0] : "POOL_2026", [dim]: params.data.key });
    });

    // Right chart: 会议口味热力图 (Signal × Active 2026 Venues)
    const heatData = [];
    let maxCov = 10;
    revItems.forEach(({ key, label }, rIdx) => {
      activeVenues.forEach((v, cIdx) => {
        const cnt = mat[key][v];
        const vTot = venueCounts[v] || 0;
        const cov = vTot > 0 ? Number(((100 * cnt) / vTot).toFixed(1)) : 0;
        if (cov > maxCov) maxCov = cov;
        heatData.push({
          value: [cIdx, rIdx, cov],
          key,
          label,
          venue: v,
          cnt,
          vTot,
        });
      });
    });

    const cHeat = charts["chart-s2-heatmap"];
    cHeat.setOption(
      {
        tooltip: {
          position: "top",
          formatter: (p) => {
            const d = p.data;
            return `<div style="font-weight:700;margin-bottom:3px">${escapeHtml(d.label)} × ${d.venue}</div>
              <div style="font-size:11.5px;line-height:1.55">
                <div>命中篇数：<b>${d.cnt} / ${d.vTot} 篇</b>（会内 VR 覆盖率 <b>${d.value[2]}%</b>）</div>
                <div style="color:#64748b">点击单元格筛选该顶会下的对应论文</div>
              </div>`;
          },
        },
        grid: { left: 145, right: 16, top: 14, bottom: 54 },
        xAxis: {
          type: "category",
          data: activeVenues.map((v) => VENUE_SHORT[v]),
          axisLabel: { fontSize: 10.5, color: "#334155", interval: 0 },
          splitArea: { show: true },
        },
        yAxis: {
          type: "category",
          data: revItems.map((x) => x.label),
          axisLabel: { fontSize: 11, color: "#1e293b", width: 135, overflow: "truncate" },
          splitArea: { show: true },
        },
        visualMap: {
          min: 0,
          max: Math.ceil(maxCov),
          orient: "horizontal",
          left: "center",
          bottom: 0,
          itemWidth: 10,
          itemHeight: 130,
          text: ["高占比", "0%"],
          textStyle: { fontSize: 10, color: "#64748b" },
          inRange: { color: ["#f8fafc", "#bfdbfe", "#2563eb", "#1e3a8a"] },
        },
        series: [
          {
            type: "heatmap",
            data: heatData,
            label: {
              show: true,
              fontSize: 10,
              color: "#0f172a",
              formatter: (p) => (p.data.cnt > 0 ? `${p.data.value[2].toFixed(0)}%` : ""),
            },
            emphasis: { itemStyle: { shadowBlur: 6, shadowColor: "rgba(15,23,42,0.35)" } },
          },
        ],
      },
      true
    );

    cHeat.off("click");
    cHeat.on("click", (params) => {
      if (!params?.data) return;
      jumpToLibrary({ pool: params.data.venue, [dim]: params.data.key });
    });
  }

  // ============================================================================
  // Screen 3: 问题与武器迁移 (8×11 科学问题 × 技术手段 交叉共振矩阵)
  // ============================================================================
  function renderScreen3() {
    const scope = state.s3Scope;
    const p2026 = getGlobalPapers(VENUES_2026);
    const pI26 = getGlobalPapers(["ICLR 2026"]);
    const pI27 = getGlobalPapers(["ICLR 2027"]);

    const countPair = (list) => {
      const m = {};
      PROBLEM_ORDER.forEach((pr) => {
        m[pr] = {};
        TECH_ORDER.forEach((tc) => (m[pr][tc] = 0));
      });
      list.forEach((p) => {
        (p.problem_signals || []).forEach((pr) => {
          (p.tech_signals || []).forEach((tc) => {
            if (m[pr] && m[pr][tc] !== undefined) m[pr][tc] += 1;
          });
        });
      });
      return m;
    };

    const m2026 = countPair(p2026);
    const m26 = countPair(pI26);
    const m27 = countPair(pI27);
    const n26Tot = pI26.length || 1;
    const n27Tot = pI27.length || 1;

    const isDelta = scope === "iclr_delta";
    const activeMat = scope === "pool_2026" ? m2026 : scope === "iclr_2026" ? m26 : m27;
    const activeDenom = scope === "pool_2026" ? p2026.length || 1 : scope === "iclr_2026" ? n26Tot : n27Tot;

    const revProbs = [...PROBLEM_ORDER].reverse();
    const scatterData = [];
    let maxVal = 1;

    revProbs.forEach((pr, rIdx) => {
      TECH_ORDER.forEach((tc, cIdx) => {
        const cnt = activeMat[pr][tc];
        const c26 = m26[pr][tc];
        const c27 = m27[pr][tc];
        const r26 = (100 * c26) / n26Tot;
        const r27 = (100 * c27) / n27Tot;
        const deltaPp = Number((r27 - r26).toFixed(1));
        const val = isDelta ? deltaPp : cnt;
        const absV = Math.abs(val);
        if (absV > maxVal) maxVal = absV;

        if ((isDelta && Math.abs(deltaPp) >= 0.4) || (!isDelta && cnt > 0)) {
          scatterData.push({
            value: [cIdx, rIdx, val],
            prob: pr,
            tech: tc,
            cnt,
            pct: Number(((100 * cnt) / activeDenom).toFixed(1)),
            c26,
            c27,
            deltaPp,
            itemStyle: isDelta
              ? {
                  color: deltaPp >= 0 ? "rgba(16, 185, 129, 0.80)" : "rgba(245, 158, 11, 0.78)",
                  borderColor: deltaPp >= 0 ? "#065f46" : "#92400e",
                  borderWidth: 1.2,
                }
              : {
                  color: "rgba(37, 99, 235, 0.75)",
                  borderColor: "#1e3a8a",
                  borderWidth: 1.2,
                },
          });
        }
      });
    });

    const cMat = charts["chart-s3-matrix"];
    cMat.setOption(
      {
        tooltip: {
          trigger: "item",
          formatter: (p) => {
            const d = p.data;
            return `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(SIGNAL_LABELS[d.prob])} × ${escapeHtml(SIGNAL_LABELS[d.tech])}</div>
              <div style="font-size:11.5px;line-height:1.6">
                <div>当前视图共现：<b>${d.cnt} 篇</b>（占比 ${d.pct}%）</div>
                <div>ICLR 26 → 27：<b>${d.c26} → ${d.c27} 篇</b>（<b>${fmtSignedPp(d.deltaPp)}</b>）</div>
                <div style="color:#64748b">点击气泡直达该组合论文明细</div>
              </div>`;
          },
        },
        grid: { left: 148, right: 24, top: 18, bottom: 92 },
        xAxis: {
          type: "category",
          data: TECH_ORDER.map((k) => SIGNAL_LABELS[k]),
          axisLabel: { fontSize: 10.5, color: "#1e293b", interval: 0, rotate: 24 },
          splitArea: { show: true, areaStyle: { color: ["#ffffff", "#f8fafc"] } },
          axisLine: { lineStyle: { color: "#cbd5e1" } },
        },
        yAxis: {
          type: "category",
          data: revProbs.map((k) => SIGNAL_LABELS[k]),
          axisLabel: { fontSize: 11, color: "#1e293b" },
          splitArea: { show: true, areaStyle: { color: ["#ffffff", "#f8fafc"] } },
          axisLine: { lineStyle: { color: "#cbd5e1" } },
        },
        series: [
          {
            type: "scatter",
            data: scatterData,
            symbolSize: (val) => {
              const mag = Math.abs(val[2] || 0);
              const ratio = maxVal > 0 ? mag / maxVal : 0;
              return Math.max(16, Math.min(44, 15 + Math.sqrt(ratio) * 29));
            },
            label: {
              show: true,
              fontSize: 10,
              fontWeight: 700,
              color: "#ffffff",
              formatter: (p) => {
                const v = p.data.value[2];
                if (isDelta) return `${v > 0 ? "+" : ""}${v.toFixed(1)}`;
                return `${v}`;
              },
            },
            emphasis: {
              scale: 1.12,
              itemStyle: { shadowBlur: 8, shadowColor: "rgba(15,23,42,0.35)" },
            },
          },
        ],
      },
      true
    );

    cMat.off("click");
    cMat.on("click", (params) => {
      if (!params?.data) return;
      const targetPool =
        scope === "pool_2026"
          ? "POOL_2026"
          : scope === "iclr_2026"
          ? "ICLR 2026"
          : scope === "iclr_2027"
          ? "ICLR 2027"
          : "ICLR_PAIR";
      jumpToLibrary({ pool: targetPool, problem_signals: params.data.prob, tech_signals: params.data.tech });
    });
  }

  // ============================================================================
  // Screen 4A: 细分故事线卡片墙
  // ============================================================================
  function renderStorylinesWall() {
    const p2026 = getGlobalPapers(VENUES_2026);
    const pI26 = getGlobalPapers(["ICLR 2026"]);
    const pI27 = getGlobalPapers(["ICLR 2027"]);
    const tot26 = pI26.length || 1;
    const tot27 = pI27.length || 1;

    let cards = (state.raw.storylines || []).map((sl) => {
      const n2026 = p2026.filter((p) => p.storyline_id === sl.id).length;
      const n26 = pI26.filter((p) => p.storyline_id === sl.id).length;
      const n27 = pI27.filter((p) => p.storyline_id === sl.id).length;
      const ge325 = pI27.filter((p) => p.storyline_id === sl.id && (p.score || 0) >= 3.25).length;
      const r26 = (100 * n26) / tot26;
      const r27 = (100 * n27) / tot27;
      const deltaPp = Number((r27 - r26).toFixed(1));
      const hiRate = n27 > 0 ? Number(((100 * ge325) / n27).toFixed(1)) : 0;
      return { ...sl, n2026, n26, n27, ge325, deltaPp, hiRate };
    });

    if (state.s4Cat !== "ALL") {
      cards = cards.filter((c) => c.category_type === state.s4Cat);
    }

    if (state.s4Sort === "delta_desc") {
      cards.sort((a, b) => b.deltaPp - a.deltaPp || b.n27 - a.n27);
    } else if (state.s4Sort === "ge325_desc") {
      cards.sort((a, b) => b.hiRate - a.hiRate || b.ge325 - a.ge325);
    } else {
      cards.sort((a, b) => b.n2026 - a.n2026);
    }

    document.getElementById("sl-count-badge").textContent = `${cards.length} 条故事线`;

    const grid = document.getElementById("storylines-grid");
    grid.innerHTML = cards
      .map((c) => {
        const active = state.table.storyline === c.id;
        const deltaClass =
          c.deltaPp > 0
            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
            : c.deltaPp < 0
            ? "bg-amber-50 text-amber-800 border-amber-200"
            : "bg-slate-100 text-slate-600 border-slate-200";
        return `<div class="storyline-card ${active ? "active" : ""}" data-sl-id="${c.id}">
          <div>
            <div class="flex items-start justify-between gap-2">
              <span class="pill border ${CAT_BADGE[c.category_type] || "bg-slate-100 text-slate-700"}">${escapeHtml(c.category_type)}</span>
              <span class="pill border tabular-nums font-bold ${deltaClass}">${fmtSignedPp(c.deltaPp)}</span>
            </div>
            <h3 class="text-[13px] font-bold text-slate-900 mt-2 leading-snug">${escapeHtml(c.name)}</h3>
            <p class="text-[11.5px] text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(c.summary)}</p>
          </div>
          <div class="pt-2 border-t border-slate-100 space-y-1.5">
            <div class="flex items-center justify-between text-[11px] tabular-nums">
              <span class="text-slate-600">2026: <b class="text-slate-900">${c.n2026}</b> 篇</span>
              <span class="text-slate-600">ICLR: <b class="text-slate-900">${c.n26}→${c.n27}</b> 篇</span>
              <span class="text-amber-800 font-semibold">≥3.25: ${c.ge325} (${c.hiRate}%)</span>
            </div>
            <div class="text-[11px] text-slate-500 leading-snug bg-slate-50 rounded px-2 py-1 border border-slate-100">
              ${escapeHtml(c.key_shift)}
            </div>
          </div>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".storyline-card").forEach((el) => {
      el.addEventListener("click", () => {
        const sid = el.dataset.slId;
        state.table.storyline = state.table.storyline === sid ? "ALL" : sid;
        document.getElementById("tbl-storyline-filter").value = state.table.storyline;
        state.table.page = 1;
        renderStorylinesWall();
        renderTable();
        if (state.table.storyline !== "ALL") {
          document.getElementById("paper-library").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  // ============================================================================
  // Screen 4B: 可检索论文库
  // ============================================================================
  function jumpToLibrary(patch) {
    state.table.pool = patch.pool || "ALL";
    state.table.storyline = patch.storyline_id || "ALL";
    state.table.tech = patch.tech_signals || "ALL";
    state.table.problem = patch.problem_signals || "ALL";
    state.table.task = patch.task_signals || "ALL";
    state.table.page = 1;

    document.getElementById("tbl-pool-filter").value = state.table.pool;
    document.getElementById("tbl-storyline-filter").value = state.table.storyline;
    document.getElementById("tbl-tech-filter").value = state.table.tech;
    document.getElementById("tbl-problem-filter").value = state.table.problem;
    document.getElementById("tbl-task-filter").value = state.table.task;

    renderStorylinesWall();
    renderTable();
    document.getElementById("paper-library").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function populateDropdowns() {
    const slSel = document.getElementById("tbl-storyline-filter");
    slSel.innerHTML =
      `<option value="ALL">全部故事线 (${(state.raw.storylines || []).length})</option>` +
      (state.raw.storylines || [])
        .map((s) => `<option value="${s.id}">[${s.category_type}] ${escapeHtml(s.name)}</option>`)
        .join("");

    const techSel = document.getElementById("tbl-tech-filter");
    techSel.innerHTML =
      `<option value="ALL">全部技术手段 (12)</option>` +
      TECH_ORDER.map((k) => `<option value="${k}">${escapeHtml(SIGNAL_LABELS[k])}</option>`).join("");

    const probSel = document.getElementById("tbl-problem-filter");
    probSel.innerHTML =
      `<option value="ALL">全部科学问题 (8)</option>` +
      PROBLEM_ORDER.map((k) => `<option value="${k}">${escapeHtml(SIGNAL_LABELS[k])}</option>`).join("");

    const taskSel = document.getElementById("tbl-task-filter");
    taskSel.innerHTML =
      `<option value="ALL">全部任务战场 (11)</option>` +
      TASK_ORDER.map((k) => `<option value="${k}">${escapeHtml(SIGNAL_LABELS[k])}</option>`).join("");
  }

  function renderActiveChips() {
    const box = document.getElementById("active-filter-chips");
    const chips = [];
    if (state.table.pool !== "ALL") chips.push(["pool", `会议池: ${state.table.pool}`]);
    if (state.table.storyline !== "ALL") {
      const nm = state.storylineMap[state.table.storyline]?.name || state.table.storyline;
      chips.push(["storyline", `故事线: ${nm}`]);
    }
    if (state.table.tech !== "ALL") chips.push(["tech", `技术: ${SIGNAL_LABELS[state.table.tech] || state.table.tech}`]);
    if (state.table.problem !== "ALL") chips.push(["problem", `问题: ${SIGNAL_LABELS[state.table.problem] || state.table.problem}`]);
    if (state.table.task !== "ALL") chips.push(["task", `任务: ${SIGNAL_LABELS[state.table.task] || state.table.task}`]);
    if (state.table.onlyGe325) chips.push(["onlyGe325", "仅看 ≥3.25 高分"]);
    if (state.table.onlyFrontier) chips.push(["onlyFrontier", "仅看前沿科学能力"]);

    if (!chips.length) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    box.classList.remove("hidden");
    box.innerHTML =
      `<span class="font-semibold text-indigo-900">当前筛选条件:</span>` +
      chips
        .map(
          ([k, txt]) => `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-indigo-800 border border-indigo-200 font-medium">
            <span>${escapeHtml(txt)}</span>
            <button type="button" data-rm="${k}" class="text-indigo-500 hover:text-indigo-900 font-bold cursor-pointer">×</button>
          </span>`
        )
        .join("");

    box.querySelectorAll("[data-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.rm;
        if (k === "onlyGe325") {
          state.table.onlyGe325 = false;
          document.getElementById("tbl-only-ge325").checked = false;
        } else if (k === "onlyFrontier") {
          state.table.onlyFrontier = false;
          document.getElementById("tbl-only-frontier").checked = false;
        } else {
          state.table[k] = "ALL";
          const domMap = {
            pool: "tbl-pool-filter",
            storyline: "tbl-storyline-filter",
            tech: "tbl-tech-filter",
            problem: "tbl-problem-filter",
            task: "tbl-task-filter",
          };
          if (domMap[k]) document.getElementById(domMap[k]).value = "ALL";
        }
        state.table.page = 1;
        renderStorylinesWall();
        renderTable();
      });
    });
  }

  function getFilteredTablePapers() {
    let venues = ALL_VENUES;
    if (state.table.pool === "POOL_2026") venues = VENUES_2026;
    else if (state.table.pool === "ICLR_PAIR") venues = ["ICLR 2026", "ICLR 2027"];
    else if (state.table.pool !== "ALL") venues = [state.table.pool];

    let list = getGlobalPapers(venues);
    if (state.table.storyline !== "ALL") list = list.filter((p) => p.storyline_id === state.table.storyline);
    if (state.table.tech !== "ALL") list = list.filter((p) => (p.tech_signals || []).includes(state.table.tech));
    if (state.table.problem !== "ALL") list = list.filter((p) => (p.problem_signals || []).includes(state.table.problem));
    if (state.table.task !== "ALL") list = list.filter((p) => (p.task_signals || []).includes(state.table.task));
    if (state.table.onlyGe325) list = list.filter((p) => p.venue === "ICLR 2027" && (p.score || 0) >= 3.25);
    if (state.table.onlyFrontier) list = list.filter((p) => p.research_orientation === "Frontier_Capability");

    const q = state.table.search.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => {
        const slName = state.storylineMap[p.storyline_id]?.name || "";
        const hay = `${p.title} ${p.one_line_summary} ${slName} ${(p.tech_signals || []).join(" ")} ${(p.problem_signals || []).join(" ")} ${(p.task_signals || []).join(" ")} ${p.venue}`.toLowerCase();
        return hay.includes(q);
      });
    }

    const vRank = Object.fromEntries(ALL_VENUES.map((v, i) => [v, i]));
    if (state.table.sort === "score_desc") {
      list.sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || vRank[a.venue] - vRank[b.venue]);
    } else if (state.table.sort === "venue") {
      list.sort((a, b) => vRank[a.venue] - vRank[b.venue] || (b.score ?? -1) - (a.score ?? -1));
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }

  function renderTable() {
    renderActiveChips();
    const filtered = getFilteredTablePapers();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.table.pageSize));
    if (state.table.page > totalPages) state.table.page = totalPages;

    const start = (state.table.page - 1) * state.table.pageSize;
    const pageItems = filtered.slice(start, start + state.table.pageSize);

    document.getElementById("tbl-count-badge").textContent = `共 ${total} 篇`;
    document.getElementById("tbl-page-info").textContent = `第 ${state.table.page} / ${totalPages} 页（显示 ${pageItems.length} 篇）`;
    document.getElementById("tbl-prev").disabled = state.table.page <= 1;
    document.getElementById("tbl-next").disabled = state.table.page >= totalPages;

    const tbody = document.getElementById("tbl-body");
    if (!pageItems.length) {
      tbody.innerHTML = `<tr><td colspan="4" class="text-center py-8 text-slate-400">没有符合当前筛选条件的论文</td></tr>`;
      return;
    }

    tbody.innerHTML = pageItems
      .map((p) => {
        const vColor = VENUE_COLORS[p.venue] || "#475569";
        const isGe325 = p.venue === "ICLR 2027" && (p.score || 0) >= 3.25;
        let scoreHtml = "";
        if (p.score !== null && p.score !== undefined) {
          scoreHtml = `<div class="mt-1 tabular-nums text-[11px] ${isGe325 ? "font-bold text-amber-800" : "text-slate-700"}">
            均分 ${p.score.toFixed(2)}
            ${isGe325 ? `<span class="pill bg-amber-100 text-amber-900 border border-amber-300 ml-1">≥3.25</span>` : ""}
          </div>`;
        }

        const ori = ORIENTATION_META[p.research_orientation] || { label: p.research_orientation, badge: "bg-slate-100 text-slate-700" };
        const slName = state.storylineMap[p.storyline_id]?.name || p.storyline_id;
        const safeUrl = escapeHtml(p.url || "#");

        const techPills = (p.tech_signals || [])
          .map((t) => `<span class="pill bg-blue-50 text-blue-800 border border-blue-200">${escapeHtml(SIGNAL_LABELS[t] || t)}</span>`)
          .join("");
        const probPills = (p.problem_signals || [])
          .map((t) => `<span class="pill bg-rose-50 text-rose-800 border border-rose-200">${escapeHtml(SIGNAL_LABELS[t] || t)}</span>`)
          .join("");
        const taskPills = (p.task_signals || [])
          .map((t) => `<span class="pill bg-emerald-50 text-emerald-800 border border-emerald-200">${escapeHtml(SIGNAL_LABELS[t] || t)}</span>`)
          .join("");
        const codePills = (p.math_tags || [])
          .map((t) => `<span class="pill bg-slate-100 text-slate-700 border border-slate-300 font-mono font-semibold">${escapeHtml(t)}</span>`)
          .join("");

        return `<tr>
          <td>
            <span class="pill pill-venue" style="background:${vColor}">${escapeHtml(p.venue)}</span>
            <div class="text-[11px] text-slate-500 mt-1">${escapeHtml(p.status)}</div>
            ${scoreHtml}
          </td>
          <td>
            <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-900 hover:text-blue-700 hover:underline leading-snug">
              ${escapeHtml(p.title)}
            </a>
            <div class="mt-1.5 flex flex-wrap items-center gap-1">
              <span class="pill border ${ori.badge}">${escapeHtml(ori.label)}</span>
              <span class="pill bg-slate-100 text-slate-700 border border-slate-200" title="所属故事线">${escapeHtml(slName)}</span>
              ${p.generality_scope === "OS_GUI_Agent_Pool" ? `<span class="pill bg-amber-50 text-amber-800 border border-amber-200">OS/GUI 观察池</span>` : ""}
            </div>
          </td>
          <td>
            <div class="space-y-1">
              ${techPills ? `<div class="flex flex-wrap gap-1">${techPills}</div>` : ""}
              ${probPills ? `<div class="flex flex-wrap gap-1">${probPills}</div>` : ""}
              ${taskPills ? `<div class="flex flex-wrap gap-1">${taskPills}</div>` : ""}
              ${codePills ? `<div class="flex flex-wrap items-center gap-1"><span class="text-[10px] font-semibold text-slate-400">代号</span>${codePills}</div>` : ""}
            </div>
          </td>
          <td class="text-slate-700 leading-relaxed">${escapeHtml(p.one_line_summary)}</td>
        </tr>`;
      })
      .join("");
  }

  // ============================================================================
  // Screen 4C: 折叠式审计面板
  // ============================================================================
  function renderAuditPanel() {
    const audit = state.raw.audit_summary || {};
    const enrich = audit.abstract_enrichment || {};
    const p0 = audit.phase0_anchor_check || {};
    const exReasons = audit.exclusion_reasons || {};

    const venueRows = ALL_VENUES.map((v) => {
      const s = audit.by_venue?.[v] || {};
      const rateCore = s.denominator ? ((100 * s.included_general_core) / s.denominator).toFixed(2) : "0.00";
      const rateAll = s.denominator ? ((100 * s.included_total) / s.denominator).toFixed(2) : "0.00";
      return `<tr>
        <td class="font-semibold"><span class="inline-block w-2.5 h-2.5 rounded-sm mr-1.5" style="background:${VENUE_COLORS[v]}"></span>${v}</td>
        <td class="tabular-nums text-right">${(s.denominator || 0).toLocaleString()}</td>
        <td class="tabular-nums text-right">${(s.prefilter_candidates || 0).toLocaleString()}</td>
        <td class="tabular-nums text-right font-semibold text-blue-700">${s.included_general_core || 0}</td>
        <td class="tabular-nums text-right text-slate-600">${s.included_narrow_vertical || 0}</td>
        <td class="tabular-nums text-right font-semibold">${s.included_total || 0}</td>
        <td class="tabular-nums text-right text-slate-500">${s.excluded || 0}</td>
        <td class="tabular-nums text-right">${rateCore}% / ${rateAll}%</td>
      </tr>`;
    }).join("");

    const exRows = Object.entries(exReasons)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, v]) => `<div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
          <span class="font-mono text-[11px] text-slate-700">${escapeHtml(k)}</span>
          <span class="font-semibold tabular-nums">${v} 篇</span>
        </div>`
      )
      .join("");

    const eccvSt = enrich["ECCV 2026"] || {};
    const i27St = enrich["ICLR 2027"] || {};

    document.getElementById("audit-panel-body").innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-white p-3.5 rounded-lg border border-slate-200">
          <div class="font-bold text-slate-800 mb-1.5">V3 分池与等长窗口防偏说明</div>
          <div class="space-y-1 text-slate-600 leading-relaxed">
            <div>· <b>2026 大盘池</b>：仅含 2026 七大顶会（分母 29,666），绝不混入 ICLR 2027。</div>
            <div>· <b>ICLR 跨届池</b>：ICLR 2026 (N=5,352) 对比 ICLR 2027 11/22 ≥3.00 代理口径 (N=6,042，≥3.25 基线 1,485 / 24.6%)。</div>
            <div>· <b>摘要截断防偏</b>：ICLR 2026 快照摘要截断至 500 字（${audit.iclr2026_truncated_abstracts_in_snapshot || 0}/5,352），V3 重标统一使用标题 + 一句话总结 + 前 500 字摘要等长窗口，避免跨届长度偏差。</div>
          </div>
        </div>
        <div class="bg-white p-3.5 rounded-lg border border-slate-200">
          <div class="font-bold text-slate-800 mb-1.5">补抓成功率与 Phase 0 锚点修复</div>
          <div class="space-y-1 text-slate-600 tabular-nums leading-relaxed">
            <div>ECCV 2026 摘要补抓：<b>${eccvSt.fetched_ok || 0}/${eccvSt.candidates_prefilter || 0}</b> (${eccvSt.success_rate_pct || 0}%)</div>
            <div>ICLR 2027 摘要补抓：<b>${i27St.fetched_ok || 0}/${i27St.candidates_prefilter || 0}</b> (${i27St.success_rate_pct || 0}%)</div>
            <div class="pt-1 border-t border-slate-100 text-emerald-800 font-semibold">
              Phase 0 锚点核验：<b>${p0.matched || 0}/${p0.present_in_snapshots || 0}</b>（${p0.agreement_pct || 0}%，0 误匹配）
            </div>
            <div class="text-[11px] text-slate-500">已修复 V2 中 LatentPilot 因标题子串误匹配 R07 的问题（改用规范化精确/前缀匹配）。</div>
          </div>
        </div>
        <div class="bg-white p-3.5 rounded-lg border border-slate-200">
          <div class="font-bold text-slate-800 mb-1.5">排除红线分布 (Excluded)</div>
          ${exRows}
        </div>
      </div>

      ${
        audit.os_gui_agent_reference
          ? `<div class="bg-amber-50/70 p-3.5 rounded-lg border border-amber-200 text-xs space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-bold text-amber-900">对照视角提醒：被排除的 OS / GUI / Web 代理观察池（${audit.os_gui_agent_reference.total_excluded} 篇，未混入 1,734 篇主池）</span>
                <span class="pill bg-amber-100 text-amber-900 border border-amber-300 font-semibold tabular-nums">
                  ICLR 26→27: ${audit.os_gui_agent_reference.iclr26_count} → ${audit.os_gui_agent_reference.iclr27_count} 篇 (+42.9%) · ≥3.25 精选率 ${audit.os_gui_agent_reference.iclr27_ge325_rate_pct}% (${audit.os_gui_agent_reference.iclr27_ge325_count}/${audit.os_gui_agent_reference.iclr27_count})
                </span>
              </div>
              <div class="text-amber-900/90 leading-relaxed">${escapeHtml(audit.os_gui_agent_reference.note)}</div>
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${(audit.os_gui_agent_reference.top_iclr27_examples || [])
                  .map(
                    (ex) => `<a href="${escapeHtml(ex.url || "#")}" target="_blank" rel="noopener noreferrer" class="pill bg-white text-amber-900 border border-amber-300 hover:bg-amber-100 hover:underline">[${Number(ex.score || 0).toFixed(2)}] ${escapeHtml(ex.title.slice(0, 48))}${ex.title.length > 48 ? "…" : ""}</a>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <div class="bg-white rounded-lg border border-slate-200 overflow-x-auto">
        <table class="audit-table w-full text-left border-collapse">
          <thead class="bg-slate-50">
            <tr>
              <th>会议</th>
              <th class="text-right">规定分母</th>
              <th class="text-right">初筛候选</th>
              <th class="text-right">纳入 (核心口径)</th>
              <th class="text-right">纳入 (垂直折叠)</th>
              <th class="text-right">纳入合计</th>
              <th class="text-right">排除</th>
              <th class="text-right">渗透率 (核心 / 全量)</th>
            </tr>
          </thead>
          <tbody>${venueRows}</tbody>
        </table>
      </div>
    `;
  }

  function exportFilteredCSV() {
    const rows = getFilteredTablePapers();
    const header = [
      "id",
      "venue",
      "status",
      "score",
      "generality_scope",
      "research_orientation",
      "storyline_id",
      "tech_signals",
      "problem_signals",
      "task_signals",
      "one_line_summary",
      "title",
      "url",
    ];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [header.join(",")];
    rows.forEach((p) => {
      lines.push(
        [
          p.id,
          p.venue,
          p.status,
          p.score ?? "",
          p.generality_scope,
          p.research_orientation,
          p.storyline_id,
          (p.tech_signals || []).join(";"),
          (p.problem_signals || []).join(";"),
          (p.task_signals || []).join(";"),
          p.one_line_summary,
          p.title,
          p.url,
        ]
          .map(esc)
          .join(",")
      );
    });
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `visual_reasoning_v3_${rows.length}.csv`;
    a.click();
  }

  // ============================================================================
  // Screen 4D: Collapsible Opaque Tag Index (I-V Codes Only, Zero Prose)
  // ============================================================================
  const MATH_TAG_GROUPS = [
    { group: "I", codes: ["I-1", "I-2", "I-3"] },
    { group: "II", codes: ["II-1", "II-2", "II-3", "II-4", "II-5", "II-6"] },
    { group: "III", codes: ["III-1", "III-2", "III-3", "III-4", "III-5", "III-6", "III-7", "III-8", "III-9"] },
    { group: "IV", codes: ["IV-1", "IV-2", "IV-3", "IV-4", "IV-5"] },
    { group: "V", codes: ["V-1", "V-2", "V-3"] },
  ];

  function getMathIndexBasePapers() {
    const mp = state.mathIndex.pool;
    let venues = ALL_VENUES;
    if (mp === "POOL_2026") venues = VENUES_2026;
    else if (mp === "ICLR 2027" || mp === "ICLR_27_HI") venues = ["ICLR 2027"];
    let list = getGlobalPapers(venues);
    if (mp === "ICLR_27_HI") list = list.filter((p) => (p.score || 0) >= 3.25);
    return list;
  }

  function getMathIndexFilteredPapers() {
    const sel = Array.from(state.mathIndex.selected);
    if (!sel.length) return [];
    let list = getMathIndexBasePapers();
    if (state.mathIndex.matchMode === "AND") {
      list = list.filter((p) => {
        const tags = p.math_tags || [];
        return sel.every((c) => tags.includes(c));
      });
    } else {
      list = list.filter((p) => {
        const tags = p.math_tags || [];
        return sel.some((c) => tags.includes(c));
      });
    }
    const q = state.mathIndex.search.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => `${p.title} ${p.one_line_summary} ${p.venue}`.toLowerCase().includes(q));
    }
    const vRank = Object.fromEntries(ALL_VENUES.map((v, i) => [v, i]));
    list.sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || vRank[a.venue] - vRank[b.venue]);
    return list;
  }

  function renderMathIndex() {
    const gridEl = document.getElementById("math-tag-grid");
    const tbody = document.getElementById("math-tbl-body");
    if (!gridEl || !tbody || !state.raw) return;

    const basePapers = getMathIndexBasePapers();
    const p26 = getGlobalPapers(["ICLR 2026"]);
    const p27 = getGlobalPapers(["ICLR 2027"]);
    const n26Tot = p26.length || 1;
    const n27Tot = p27.length || 1;

    const countMap = {};
    const c26Map = {};
    const c27Map = {};
    basePapers.forEach((p) => (p.math_tags || []).forEach((t) => (countMap[t] = (countMap[t] || 0) + 1)));
    p26.forEach((p) => (p.math_tags || []).forEach((t) => (c26Map[t] = (c26Map[t] || 0) + 1)));
    p27.forEach((p) => (p.math_tags || []).forEach((t) => (c27Map[t] = (c27Map[t] || 0) + 1)));

    gridEl.innerHTML = MATH_TAG_GROUPS.map(({ group, codes }) => {
      const chips = codes
        .map((code) => {
          const cnt = countMap[code] || 0;
          const r26 = (100 * (c26Map[code] || 0)) / n26Tot;
          const r27 = (100 * (c27Map[code] || 0)) / n27Tot;
          const dPp = r27 - r26;
          const dStr = `${dPp >= 0 ? "+" : ""}${dPp.toFixed(1)}`;
          const dCls = dPp > 0.5 ? "text-emerald-700" : dPp < -0.5 ? "text-amber-700" : "text-slate-400";
          const isAct = state.mathIndex.selected.has(code);
          return `<button type="button" class="math-chip tabular-nums ${isAct ? "active" : ""}" data-math-code="${code}">
            <span class="font-bold font-mono">${code}</span>
            <span class="math-chip-cnt text-[10.5px] text-slate-500">${cnt}</span>
            <span class="math-chip-delta text-[10px] ${dCls}">${dStr}</span>
          </button>`;
        })
        .join("");
      return `<div class="flex items-start gap-2.5">
        <span class="w-8 shrink-0 text-center py-1 rounded bg-slate-100 text-slate-600 font-mono text-[11px] font-bold">${group}</span>
        <div class="flex flex-wrap gap-1.5">${chips}</div>
      </div>`;
    }).join("");

    gridEl.querySelectorAll("[data-math-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = btn.dataset.mathCode;
        if (state.mathIndex.selected.has(c)) state.mathIndex.selected.delete(c);
        else state.mathIndex.selected.add(c);
        state.mathIndex.page = 1;
        renderMathIndex();
      });
    });

    const sel = Array.from(state.mathIndex.selected);
    const filtered = getMathIndexFilteredPapers();
    const hitBadge = document.getElementById("math-hit-badge");
    const selBar = document.getElementById("math-selected-bar");
    const pageInfo = document.getElementById("math-page-info");
    const prevBtn = document.getElementById("math-prev");
    const nextBtn = document.getElementById("math-next");

    if (!sel.length) {
      hitBadge.textContent = "未选标签";
      selBar.innerHTML = `<span class="text-slate-400">点击上方任意 I–V 标签检索对应论文（支持多选交集 / 并集）</span>`;
      pageInfo.textContent = "第 1 / 1 页";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      tbody.innerHTML = `<tr><td colspan="4" class="text-center py-6 text-slate-400">请选择至少一个 I–V 标签</td></tr>`;
      return;
    }

    hitBadge.textContent = `命中 ${filtered.length} 篇`;
    selBar.innerHTML =
      `<span class="font-semibold text-slate-700">已选 (${state.mathIndex.matchMode}):</span>` +
      sel
        .map(
          (c) => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[11px] font-semibold">
            <span>${c}</span>
            <button type="button" data-rm-math="${c}" class="text-slate-300 hover:text-white cursor-pointer">×</button>
          </span>`
        )
        .join("");

    selBar.querySelectorAll("[data-rm-math]").forEach((b) => {
      b.addEventListener("click", () => {
        state.mathIndex.selected.delete(b.dataset.rmMath);
        state.mathIndex.page = 1;
        renderMathIndex();
      });
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / state.mathIndex.pageSize));
    if (state.mathIndex.page > totalPages) state.mathIndex.page = totalPages;
    const start = (state.mathIndex.page - 1) * state.mathIndex.pageSize;
    const pageItems = filtered.slice(start, start + state.mathIndex.pageSize);

    pageInfo.textContent = `第 ${state.mathIndex.page} / ${totalPages} 页（显示 ${pageItems.length} 篇）`;
    prevBtn.disabled = state.mathIndex.page <= 1;
    nextBtn.disabled = state.mathIndex.page >= totalPages;

    if (!pageItems.length) {
      tbody.innerHTML = `<tr><td colspan="4" class="text-center py-6 text-slate-400">当前标签组合下无匹配论文</td></tr>`;
      return;
    }

    tbody.innerHTML = pageItems
      .map((p) => {
        const vColor = VENUE_COLORS[p.venue] || "#475569";
        const isGe325 = p.venue === "ICLR 2027" && (p.score || 0) >= 3.25;
        const scoreHtml =
          p.score !== null && p.score !== undefined
            ? `<div class="mt-1 tabular-nums text-[11px] ${isGe325 ? "font-bold text-amber-800" : "text-slate-600"}">均分 ${p.score.toFixed(2)}${
                isGe325 ? ' <span class="pill bg-amber-100 text-amber-900 border border-amber-300">≥3.25</span>' : ""
              }</div>`
            : "";
        const tagPills = (p.math_tags || [])
          .map((t) => {
            const hi = state.mathIndex.selected.has(t);
            return `<button type="button" data-row-math="${t}" class="px-1.5 py-0.5 rounded font-mono text-[10.5px] font-semibold border cursor-pointer ${
              hi ? "bg-slate-900 text-white border-slate-900" : "bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-400"
            }">${t}</button>`;
          })
          .join("");
        return `<tr>
          <td>
            <span class="pill pill-venue" style="background:${vColor}">${escapeHtml(p.venue)}</span>
            ${scoreHtml}
          </td>
          <td>
            <a href="${escapeHtml(p.url || "#")}" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-900 hover:text-blue-700 hover:underline leading-snug">${escapeHtml(p.title)}</a>
          </td>
          <td><div class="flex flex-wrap gap-1">${tagPills}</div></td>
          <td class="text-slate-600 leading-relaxed">${escapeHtml(p.one_line_summary)}</td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll("[data-row-math]").forEach((b) => {
      b.addEventListener("click", () => {
        const c = b.dataset.rowMath;
        if (state.mathIndex.selected.has(c)) state.mathIndex.selected.delete(c);
        else state.mathIndex.selected.add(c);
        state.mathIndex.page = 1;
        renderMathIndex();
      });
    });
  }

  function exportMathIndexCSV() {
    const rows = getMathIndexFilteredPapers();
    if (!rows.length) return;
    const header = ["id", "venue", "score", "math_tags", "storyline_id", "title", "one_line_summary", "url"];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [header.join(",")];
    rows.forEach((p) => {
      lines.push([p.id, p.venue, p.score ?? "", (p.math_tags || []).join(";"), p.storyline_id, p.title, p.one_line_summary, p.url].map(esc).join(","));
    });
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vr_index_${Array.from(state.mathIndex.selected).join("_")}_${rows.length}.csv`;
    a.click();
  }

  function renderAll() {
    if (!state.raw) return;
    renderKPIs();
    renderVenueTimeline();
    renderScreen1();
    renderScreen2();
    renderScreen3();
    renderStorylinesWall();
    renderTable();
    renderAuditPanel();
    renderMathIndex();
  }

  function loadDataset(data, sourceLabel) {
    if (!data || !Array.isArray(data.papers) || !Array.isArray(data.storylines)) {
      alert("JSON 格式不符合 V3 processed_papers.json 规范（缺少 papers 或 storylines）");
      return;
    }
    state.raw = data;
    state.storylineMap = Object.fromEntries(data.storylines.map((s) => [s.id, s]));
    document.getElementById("load-error-banner").classList.add("hidden");
    const badge = document.getElementById("data-source-badge");
    badge.textContent = `${sourceLabel} · ${data.papers.length} 篇`;
    badge.className = "pill bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold";
    populateDropdowns();
    renderAll();
  }

  function bindEvents() {
    // Research orientation checkboxes
    document.querySelectorAll(".ori-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.orientations.add(cb.value);
        else state.orientations.delete(cb.value);
        state.table.page = 1;
        renderAll();
      });
    });

    document.getElementById("btn-only-frontier").addEventListener("click", () => {
      state.orientations = new Set(["Frontier_Capability"]);
      document.querySelectorAll(".ori-cb").forEach((cb) => {
        cb.checked = cb.value === "Frontier_Capability";
      });
      state.table.page = 1;
      renderAll();
    });

    document.getElementById("btn-reset-ori").addEventListener("click", () => {
      state.orientations = new Set(["Frontier_Capability", "Task_Application", "Benchmark_Diagnostics"]);
      document.querySelectorAll(".ori-cb").forEach((cb) => (cb.checked = true));
      state.table.page = 1;
      renderAll();
    });

    // Core vs All scope switcher
    document.querySelectorAll("#scope-mode-switcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scopeMode = btn.dataset.mode;
        document.querySelectorAll("#scope-mode-switcher .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        state.table.page = 1;
        renderAll();
      });
    });

    // Screen 1 dim tabs
    document.querySelectorAll("#s1-dim-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s1Dim = btn.dataset.dim;
        document.querySelectorAll("#s1-dim-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScreen1();
      });
    });

    // Screen 2 dim & metric tabs
    document.querySelectorAll("#s2-dim-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s2Dim = btn.dataset.dim;
        document.querySelectorAll("#s2-dim-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScreen2();
      });
    });
    document.querySelectorAll("#s2-metric-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s2Metric = btn.dataset.metric;
        document.querySelectorAll("#s2-metric-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScreen2();
      });
    });

    // Screen 3 scope tabs
    document.querySelectorAll("#s3-scope-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s3Scope = btn.dataset.scope;
        document.querySelectorAll("#s3-scope-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScreen3();
      });
    });

    // Screen 4A storyline filters & sort
    document.querySelectorAll("#s4-cat-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s4Cat = btn.dataset.cat;
        document.querySelectorAll("#s4-cat-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderStorylinesWall();
      });
    });
    document.querySelectorAll("#s4-sort-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s4Sort = btn.dataset.sort;
        document.querySelectorAll("#s4-sort-tabs .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderStorylinesWall();
      });
    });

    // Screen 4B table controls
    document.getElementById("tbl-search").addEventListener("input", (e) => {
      state.table.search = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-pool-filter").addEventListener("change", (e) => {
      state.table.pool = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-storyline-filter").addEventListener("change", (e) => {
      state.table.storyline = e.target.value;
      state.table.page = 1;
      renderStorylinesWall();
      renderTable();
    });
    document.getElementById("tbl-tech-filter").addEventListener("change", (e) => {
      state.table.tech = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-problem-filter").addEventListener("change", (e) => {
      state.table.problem = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-task-filter").addEventListener("change", (e) => {
      state.table.task = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-sort").addEventListener("change", (e) => {
      state.table.sort = e.target.value;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-only-ge325").addEventListener("change", (e) => {
      state.table.onlyGe325 = e.target.checked;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("tbl-only-frontier").addEventListener("change", (e) => {
      state.table.onlyFrontier = e.target.checked;
      state.table.page = 1;
      renderTable();
    });
    document.getElementById("btn-clear-all-filters").addEventListener("click", () => {
      state.table.search = "";
      state.table.pool = "ALL";
      state.table.storyline = "ALL";
      state.table.tech = "ALL";
      state.table.problem = "ALL";
      state.table.task = "ALL";
      state.table.onlyGe325 = false;
      state.table.onlyFrontier = false;
      state.table.page = 1;
      document.getElementById("tbl-search").value = "";
      document.getElementById("tbl-pool-filter").value = "ALL";
      document.getElementById("tbl-storyline-filter").value = "ALL";
      document.getElementById("tbl-tech-filter").value = "ALL";
      document.getElementById("tbl-problem-filter").value = "ALL";
      document.getElementById("tbl-task-filter").value = "ALL";
      document.getElementById("tbl-only-ge325").checked = false;
      document.getElementById("tbl-only-frontier").checked = false;
      renderStorylinesWall();
      renderTable();
    });
    document.getElementById("tbl-prev").addEventListener("click", () => {
      if (state.table.page > 1) {
        state.table.page -= 1;
        renderTable();
      }
    });
    document.getElementById("tbl-next").addEventListener("click", () => {
      state.table.page += 1;
      renderTable();
    });
    document.getElementById("tbl-export-csv").addEventListener("click", exportFilteredCSV);

    // Screen 4D opaque tag index controls
    document.querySelectorAll("#math-match-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mathIndex.matchMode = btn.dataset.mode;
        document.querySelectorAll("#math-match-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        state.mathIndex.page = 1;
        renderMathIndex();
      });
    });
    document.getElementById("math-pool-filter").addEventListener("change", (e) => {
      state.mathIndex.pool = e.target.value;
      state.mathIndex.page = 1;
      renderMathIndex();
    });
    document.getElementById("math-search").addEventListener("input", (e) => {
      state.mathIndex.search = e.target.value;
      state.mathIndex.page = 1;
      renderMathIndex();
    });
    document.getElementById("math-clear-btn").addEventListener("click", () => {
      state.mathIndex.selected.clear();
      state.mathIndex.search = "";
      state.mathIndex.page = 1;
      document.getElementById("math-search").value = "";
      renderMathIndex();
    });
    document.getElementById("math-export-csv").addEventListener("click", exportMathIndexCSV);
    document.getElementById("math-prev").addEventListener("click", () => {
      if (state.mathIndex.page > 1) {
        state.mathIndex.page -= 1;
        renderMathIndex();
      }
    });
    document.getElementById("math-next").addEventListener("click", () => {
      state.mathIndex.page += 1;
      renderMathIndex();
    });

    // Local JSON fallback upload & drag-drop
    function handleFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          loadDataset(parsed, `本地载入: ${file.name}`);
        } catch (err) {
          alert("JSON 解析失败: " + err.message);
        }
      };
      reader.readAsText(file, "utf-8");
    }

    document.getElementById("json-file-input").addEventListener("change", (e) => handleFile(e.target.files[0]));
    document.getElementById("json-file-input-banner").addEventListener("change", (e) => handleFile(e.target.files[0]));

    const overlay = document.getElementById("drop-overlay");
    window.addEventListener("dragover", (e) => {
      e.preventDefault();
      overlay.classList.add("show");
    });
    overlay.addEventListener("dragleave", () => overlay.classList.remove("show"));
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      overlay.classList.remove("show");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    });
  }

  async function boot() {
    initCharts();
    bindEvents();
    try {
      const resp = await fetch("/vr-radar/processed_papers.json", { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      loadDataset(data, "自动加载 V3");
    } catch (err) {
      document.getElementById("load-error-banner").classList.remove("hidden");
      const badge = document.getElementById("data-source-badge");
      badge.textContent = "等待手动载入 JSON";
      badge.className = "pill bg-amber-100 text-amber-800 border border-amber-300";
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();

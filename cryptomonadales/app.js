/* ==========================================================================
   Cryptomonadales & PPARs Reference Portal — Interactive Controller
   ========================================================================== */

(function () {
  const DATA = window.CRYPTO_DATA;
  const state = {
    lang: "ja", // Japanese by default per user requirement
    monographMode: "all", // "all" | "single"
    currentPage: 1,
    compositionTab: "nutrients",
    taiwanTab: "posters",
    refQuery: ""
  };

  function tObj(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.ja || obj.en || "";
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Vector SVG Diagrams (Fig 5 & Fig 6) ---------- */
  function renderFig5Svg() {
    const af1 = state.lang === "ja" ? "AF-1 (転写活性化1)" : state.lang === "zh" ? "AF-1 (活化區1)" : "AF-1";
    const af2 = state.lang === "ja" ? "AF-2 (転写活性化2)" : state.lang === "zh" ? "AF-2 (活化區2)" : "AF-2";
    const note =
      state.lang === "ja"
        ? "※ 原図キャプションはA/B, C, D, E/Fの4領域を示すが、原図黒色部のCラベル不鮮明のため可読ラベルのみ表示"
        : state.lang === "zh"
        ? "※ 圖說註明含 A/B, C, D, E/F 四區，原圖深色區域 C 標籤無法辨識，故僅顯示原圖可讀標籤"
        : "* Caption notes 4 domains (A/B, C, D, E/F); domain C is illegible in the original scan.";
    return `
      <div class="svg-diagram-wrap">
        <svg viewBox="0 0 680 120" width="680" height="120" role="img" aria-label="PPAR Molecular Domains">
          <rect x="10" y="22" width="108" height="48" rx="6" fill="#147348" stroke="#ffffff" stroke-width="2"/>
          <rect x="118" y="22" width="180" height="48" rx="4" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
          <rect x="298" y="22" width="84" height="48" rx="4" fill="#147348" stroke="#ffffff" stroke-width="2"/>
          <rect x="382" y="22" width="180" height="48" rx="4" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
          <rect x="562" y="22" width="108" height="48" rx="6" fill="#147348" stroke="#ffffff" stroke-width="2"/>
          <text x="64" y="51" fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">${esc(af1)}</text>
          <text x="208" y="52" fill="#ffffff" font-size="16" font-weight="800" text-anchor="middle">A / B</text>
          <text x="340" y="52" fill="#ffffff" font-size="16" font-weight="800" text-anchor="middle">D</text>
          <text x="472" y="52" fill="#ffffff" font-size="16" font-weight="800" text-anchor="middle">E / F</text>
          <text x="616" y="51" fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">${esc(af2)}</text>
          <text x="340" y="98" fill="#64748b" font-size="11.5" text-anchor="middle">${esc(note)}</text>
        </svg>
      </div>
    `;
  }

  function renderFig6Svg() {
    const labels =
      state.lang === "ja"
        ? {
            ligands: "グリタゾン類・フィブラート系薬剤・脂肪酸",
            target: "標的遺伝子",
            transAct: "転写活性化 (Trans-activation)",
            actList1: "脂質代謝 ／ グルコース恒常性",
            actList2: "細胞分化",
            transRep: "転写抑制 (Trans-repression)",
            repList: "抗炎症作用"
          }
        : state.lang === "zh"
        ? {
            ligands: "Glitazones・Fibrates・脂肪酸",
            target: "標的基因 (Target gene)",
            transAct: "轉錄活化 (Trans-activation)",
            actList1: "脂質代謝 ／ 體內血糖調控",
            actList2: "細胞分化",
            transRep: "轉錄抑制 (Trans-repression)",
            repList: "抗發炎反應"
          }
        : {
            ligands: "Glitazones • Fibrates • Fatty acids",
            target: "Target gene",
            transAct: "Trans-activation",
            actList1: "Lipid metabolism / Glucose homeostasis",
            actList2: "Cell differentiation",
            transRep: "Trans-repression",
            repList: "Anti-inflammatory properties"
          };

    return `
      <div class="svg-diagram-wrap">
        <svg viewBox="0 0 700 320" width="700" height="320" role="img" aria-label="PPAR Transcriptional Regulation">
          <defs>
            <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0b5c37"/>
            </marker>
            <marker id="arrowDark" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/>
            </marker>
          </defs>
          <text x="350" y="24" fill="#0f172a" font-size="14" font-weight="800" text-anchor="middle">${esc(labels.ligands)}</text>
          <line x1="315" y1="34" x2="175" y2="72" stroke="#0b5c37" stroke-width="2" marker-end="url(#arrowGreen)"/>
          <line x1="385" y1="34" x2="500" y2="72" stroke="#0b5c37" stroke-width="2" marker-end="url(#arrowGreen)"/>

          <!-- Top Receptors -->
          <rect x="92" y="78" width="76" height="32" rx="8" fill="#e8f5ee" stroke="#0b5c37" stroke-width="1.8"/>
          <text x="130" y="99" fill="#0b5c37" font-size="13" font-weight="800" text-anchor="middle">PPAR</text>
          <rect x="182" y="78" width="76" height="32" rx="8" fill="#e8f5ee" stroke="#0b5c37" stroke-width="1.8"/>
          <text x="220" y="99" fill="#0b5c37" font-size="13" font-weight="800" text-anchor="middle">RXR</text>
          <rect x="466" y="78" width="76" height="32" rx="8" fill="#e8f5ee" stroke="#0b5c37" stroke-width="1.8"/>
          <text x="504" y="99" fill="#0b5c37" font-size="13" font-weight="800" text-anchor="middle">PPAR</text>

          <!-- Left Trans-activation -->
          <line x1="175" y1="112" x2="175" y2="140" stroke="#0b5c37" stroke-width="2" marker-end="url(#arrowGreen)"/>
          <rect x="108" y="144" width="134" height="32" rx="8" fill="#0b5c37"/>
          <text x="175" y="165" fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">PPAR / RXR</text>
          <line x1="38" y1="184" x2="292" y2="184" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="246" y1="160" x2="286" y2="160" stroke="#0b5c37" stroke-width="2" marker-end="url(#arrowGreen)"/>
          <text x="175" y="203" fill="#334155" font-size="12" font-weight="700" text-anchor="middle">${esc(labels.target)}</text>

          <text x="165" y="242" fill="#0b5c37" font-size="14" font-weight="800" text-anchor="middle">${esc(labels.transAct)}</text>
          <text x="165" y="268" fill="#334155" font-size="12.5" text-anchor="middle">${esc(labels.actList1)}</text>
          <text x="165" y="288" fill="#334155" font-size="12.5" text-anchor="middle">${esc(labels.actList2)}</text>

          <!-- Right Trans-repression -->
          ${["NF-κB", "AP-1", "STAT", "NFAT"]
            .map((tf, idx) => {
              const x = 352 + idx * 84;
              const cx = x + 34;
              return `
                <line x1="504" y1="112" x2="${cx}" y2="140" stroke="#475569" stroke-width="1.4"/>
                <line x1="${cx - 6}" y1="140" x2="${cx + 6}" y2="140" stroke="#b91c1c" stroke-width="2.2"/>
                <rect x="${x}" y="148" width="68" height="28" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
                <text x="${cx}" y="166" fill="#0f172a" font-size="11.5" font-weight="800" text-anchor="middle">${tf}</text>
                <line x1="${cx}" y1="178" x2="${cx}" y2="198" stroke="#334155" stroke-width="1.3" marker-end="url(#arrowDark)"/>
                <text x="${cx}" y="214" fill="#475569" font-size="10" font-weight="700" text-anchor="middle">${tf}-RE</text>
                <line x1="${x}" y1="221" x2="${x + 68}" y2="221" stroke="#0f172a" stroke-width="1.5"/>
              `;
            })
            .join("")}

          <text x="515" y="252" fill="#0b5c37" font-size="14" font-weight="800" text-anchor="middle">${esc(labels.transRep)}</text>
          <text x="515" y="276" fill="#334155" font-size="12.5" text-anchor="middle">${esc(labels.repList)}</text>
        </svg>
      </div>
    `;
  }

  /* ---------- Render Functions ---------- */
  function renderStaticUI() {
    const ui = DATA.ui[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;
    document.title = ui.pageTitle;

    // Bind text nodes with data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = ui;
      for (const k of path) val = val ? val[k] : "";
      if (typeof val === "string") el.textContent = val;
    });

    // Update search placeholder
    const refInput = document.getElementById("refSearchInput");
    if (refInput) refInput.placeholder = ui.references.searchPlaceholder;

    // Language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    // Hero pills & stats
    const statsEl = document.getElementById("heroStats");
    if (statsEl) {
      statsEl.innerHTML = ui.hero.stats
        .map(
          (s) => `
          <div class="hero-stat-box">
            <div class="hero-stat-val">${esc(s.val)}</div>
            <div class="hero-stat-lbl">${esc(s.lbl)}</div>
          </div>`
        )
        .join("");
    }

    // Hero PPAR acronym local meanings
    const acronymMeanings =
      state.lang === "ja"
        ? ["ペルオキシソーム", "増殖因子", "活性化", "受容体"]
        : state.lang === "zh"
        ? ["脂小體 (Peroxisome)", "增生 (Proliferator)", "活化 (Activated)", "受體 (Receptors)"]
        : ["Peroxisome", "Proliferator", "Activated", "Receptors"];
    const acronymEn = ["Peroxisome", "Proliferator", "Activated", "Receptors"];
    const acronymLetters = ["P", "P", "A", "R"];
    const acronymBox = document.getElementById("heroAcronyms");
    if (acronymBox) {
      acronymBox.innerHTML = acronymLetters
        .map(
          (l, i) => `
          <div class="hero-acronym-row">
            <div class="hero-acronym-letter">${l}</div>
            <div>
              <div class="hero-acronym-en">${acronymEn[i]}</div>
              <div class="hero-acronym-local">${esc(acronymMeanings[i])}</div>
            </div>
          </div>`
        )
        .join("");
    }

    // Sage Pills
    const sagePills = document.getElementById("sagePills");
    if (sagePills) {
      sagePills.innerHTML = ui.intro.sagePills
        .map((p) => `<div class="pill-item"><span class="pill-check">✓</span><span>${esc(p)}</span></div>`)
        .join("");
    }

    // Footer Sources
    const footerSources = document.getElementById("footerSources");
    if (footerSources) {
      footerSources.innerHTML = ui.footer.sources.map((s) => `<li>${esc(s)}</li>`).join("");
    }
  }

  function renderAlgaeComparison() {
    const el = document.getElementById("algaeCompareTable");
    if (!el) return;
    const headers =
      state.lang === "ja"
        ? ["項目", "緑藻（クロレラ）", "引藻（クリプトモナダレス）", "螺旋藻（スピルリナ）"]
        : state.lang === "zh"
        ? ["特徵項目", "綠藻", "引藻（Cryptomonadales）", "螺旋藻"]
        : ["Characteristic", "Chlorella", "Cryptomonadales", "Spirulina"];

    el.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${headers[0]}</th>
            <th>${headers[1]}</th>
            <th>${headers[2]}</th>
            <th>${headers[3]}</th>
          </tr>
        </thead>
        <tbody>
          ${DATA.algaeComparison
            .map(
              (r) => `
              <tr>
                <td><strong>${esc(tObj(r.feature))}</strong></td>
                <td>${esc(tObj(r.chlorella))}</td>
                <td style="background:#ecfdf5;font-weight:600;color:#0b5c37;">${esc(tObj(r.crypto))}</td>
                <td>${esc(tObj(r.spirulina))}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderMonograph() {
    const ui = DATA.ui[state.lang].monograph;
    const tocEl = document.getElementById("monographTocList");
    const bodyEl = document.getElementById("monographPages");
    const modeAllBtn = document.getElementById("btnModeAll");
    const modeSingleBtn = document.getElementById("btnModeSingle");
    const pagerEl = document.getElementById("singlePagePager");

    if (modeAllBtn) modeAllBtn.classList.toggle("active", state.monographMode === "all");
    if (modeSingleBtn) modeSingleBtn.classList.toggle("active", state.monographMode === "single");

    if (tocEl) {
      tocEl.innerHTML = DATA.monographPages
        .map(
          (pg) => `
          <button type="button" class="toc-item ${state.currentPage === pg.id ? "active" : ""}" data-page="${pg.id}">
            <span class="toc-pg">P.${pg.id}</span>
            <span>${esc(tObj(pg.tocLabel))}</span>
          </button>`
        )
        .join("");

      tocEl.querySelectorAll(".toc-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.dataset.page);
          state.currentPage = id;
          if (state.monographMode === "all") {
            const card = document.getElementById("mono-page-" + id);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
            tocEl.querySelectorAll(".toc-item").forEach((b) => b.classList.toggle("active", Number(b.dataset.page) === id));
          } else {
            renderMonograph();
            document.getElementById("monograph").scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    }

    if (pagerEl) {
      if (state.monographMode === "single") {
        pagerEl.style.display = "flex";
        pagerEl.innerHTML = `
          <button type="button" class="tab-btn" id="btnPrevMono" ${state.currentPage <= 1 ? "disabled style='opacity:.45;cursor:not-allowed'" : ""}>${esc(ui.prevPage)}</button>
          <span style="font-weight:800;font-size:13px;color:var(--color-brand-primary);">${state.currentPage} / 18</span>
          <button type="button" class="tab-btn" id="btnNextMono" ${state.currentPage >= 18 ? "disabled style='opacity:.45;cursor:not-allowed'" : ""}>${esc(ui.nextPage)}</button>
        `;
        document.getElementById("btnPrevMono")?.addEventListener("click", () => {
          if (state.currentPage > 1) {
            state.currentPage--;
            renderMonograph();
          }
        });
        document.getElementById("btnNextMono")?.addEventListener("click", () => {
          if (state.currentPage < 18) {
            state.currentPage++;
            renderMonograph();
          }
        });
      } else {
        pagerEl.style.display = "none";
      }
    }

    const pagesToRender =
      state.monographMode === "single"
        ? DATA.monographPages.filter((p) => p.id === state.currentPage)
        : DATA.monographPages;

    if (bodyEl) {
      bodyEl.innerHTML = pagesToRender
        .map((pg) => {
          const paras = pg.paragraphs[state.lang] || pg.paragraphs.ja;
          const issues = pg.issues[state.lang] || pg.issues.ja;

          const parasHtml = paras
            .map((p, idx) => {
              // Subheading heuristic on p.5
              if (pg.id === 5 && idx === 1) {
                return `<h4 class="page-subheading">${esc(p)}</h4>`;
              }
              return `<p class="page-para">${esc(p)}</p>`;
            })
            .join("");

          const refRangeHtml = pg.refRange
            ? `<div class="ref-list" style="margin-top:.85rem;">
                ${DATA.references
                  .filter((r) => r.number >= pg.refRange[0] && r.number <= pg.refRange[1])
                  .map(
                    (r) => `
                    <div class="ref-card">
                      <span class="ref-num">#${r.number}</span>
                      <span>${esc(r.text)}</span>
                    </div>`
                  )
                  .join("")}
              </div>`
            : "";

          const figsHtml = (pg.figures || [])
            .map((fig) => {
              const cap = tObj(fig.caption);
              const lbls = (fig.labels[state.lang] || fig.labels.ja || [])
                .map((l) => `<span class="figure-label-chip">${esc(l)}</span>`)
                .join("");

              let mediaHtml = "";
              if (fig.type === "svg-domain") {
                mediaHtml = `${renderFig5Svg()}<p style="margin:.6rem 0 0;font-size:11.5px;color:#64748b;">${esc(ui.diagramNote)}</p>`;
              } else if (fig.type === "svg-mechanism") {
                mediaHtml = `${renderFig6Svg()}<p style="margin:.6rem 0 0;font-size:11.5px;color:#64748b;">${esc(ui.diagramNote)}</p>`;
              } else {
                mediaHtml = `
                  <div class="figure-media-wrap">
                    <img src="${esc(fig.image)}" alt="${esc(cap)}" loading="lazy" />
                    <button type="button" class="zoom-pill-btn" data-zoom-src="${esc(fig.image)}" data-zoom-title="${esc(cap)}">
                      🔍 ${esc(ui.zoomBtn)}
                    </button>
                  </div>`;
              }

              return `
                <div class="figure-box">
                  <div class="figure-caption">${esc(cap)}</div>
                  ${mediaHtml}
                  ${lbls ? `<div class="figure-labels-grid">${lbls}</div>` : ""}
                </div>`;
            })
            .join("");

          const issuesHtml =
            issues && issues.length
              ? `<details class="source-issue-toggle">
                  <summary>⚠ ${esc(ui.issuesSummary)} (${issues.length})</summary>
                  <ul class="source-issue-list">
                    ${issues.map((item) => `<li>${esc(item)}</li>`).join("")}
                  </ul>
                </details>`
              : "";

          return `
            <article class="page-card" id="mono-page-${pg.id}">
              <div class="page-card-header">
                <span class="page-badge">${esc(tObj(pg.badge))}</span>
                <span class="page-print-num">Print: ${esc(pg.printNum)}</span>
              </div>
              <h3 class="page-title">${esc(tObj(pg.title))}</h3>
              ${parasHtml}
              ${refRangeHtml}
              ${figsHtml}
              ${issuesHtml}
            </article>`;
        })
        .join("");
    }
  }

  function renderComposition() {
    const el = document.getElementById("compositionPanel");
    if (!el) return;

    document.querySelectorAll("[data-comp-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.compTab === state.compositionTab);
    });

    if (state.compositionTab === "nutrients") {
      const th =
        state.lang === "ja"
          ? ["成分（100 gあたり）", "引藻（クリプトモナダレス）", "緑藻（クロレラ）", "螺旋藻（スピルリナ）"]
          : state.lang === "zh"
          ? ["營養成分（每 100 g）", "引藻（Cryptomonadales）", "綠藻（Chlorella）", "螺旋藻（Spirulina）"]
          : ["Component (per 100 g)", "Cryptomonadales", "Chlorella", "Spirulina"];
      const note =
        state.lang === "ja"
          ? "出典：台湾の栄養成分研究。ビタミンB12（110–126 mg）やビオチン（180–190 mg）等の単位は記載値をそのまま保持しています。"
          : state.lang === "zh"
          ? "出處：台灣營養成分研究。維生素 B12（110–126 mg）與生物素（180–190 mg）等單位均保留記載數值。"
          : "Source: Taiwan nutritional research. Original table units (including B12 110–126 mg and Biotin 180–190 mg) are preserved verbatim.";

      el.innerHTML = `
        <div class="surface-card">
          <p style="margin:0 0 1rem;font-size:13px;color:var(--color-slate-600);">${esc(note)}</p>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>${th[0]}</th><th>${th[1]}</th><th>${th[2]}</th><th>${th[3]}</th></tr></thead>
              <tbody>
                ${DATA.nutritionCompare
                  .map(
                    (r) => `
                    <tr>
                      <td><strong>${esc(tObj(r.item))}</strong></td>
                      <td class="num-col" style="background:#ecfdf5;color:#0b5c37;">${esc(r.crypto)}</td>
                      <td class="num-col">${esc(r.chlorella)}</td>
                      <td class="num-col">${esc(r.spirulina)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (state.compositionTab === "ce33") {
      const th =
        state.lang === "ja"
          ? ["No.", "脂肪酸名", "炭素鎖", "保持時間(分)", "相対含量(%)", "SPA IC50 (μg/ml)", "TA (% of max.)"]
          : state.lang === "zh"
          ? ["序號", "脂肪酸名稱", "碳鏈", "滯留時間(分)", "相對含量(%)", "SPA IC50 (微克/毫升)", "TA (% of max.)"]
          : ["No.", "Fatty Acid", "Chain", "RT (min)", "Rel. Content (%)", "SPA IC50 (μg/ml)", "TA (% of max.)"];
      const summary =
        state.lang === "ja"
          ? "国家衛生研究院（NHRI）生技製薬組・趙宇生主任チームによるCE-3-3画分（表1・表2、p.49–52）。CE-3-3混合物自体の活性は SPA IC50 = 1.6 μg/ml、TA = 33%（対照薬BRL49653：IC50 = 0.033 μg/ml、TA = 100%）。各単一脂肪酸の加重平均より混合物CE-3-3の方が高いPPARγ活性を示した。"
          : state.lang === "zh"
          ? "國家衛生研究院生技製藥組趙宇生主任團隊分析之 CE-3-3 區段（表一・表二，第 49–52 頁）。CE-3-3 混合物整體 SPA IC50 = 1.6 μg/ml、TA = 33%（陽性對照 BRL49653：IC50 = 0.033 μg/ml、TA = 100%），活性優於各單一成分加權平均。"
          : "Bioassay-guided isolation by Dr. Yu-Sheng Chao's team (NHRI, pp. 49–52). Whole fraction CE-3-3 achieved SPA IC50 = 1.6 μg/ml and TA = 33% (vs. BRL49653 IC50 = 0.033 μg/ml, TA = 100%), outperforming the weighted average of individual standards.";
      const notes =
        state.lang === "ja"
          ? "注：b＝質量分析データベース比較による推定構造（標準品未購入）、c＝肩ピーク（shoulder-like peak）のためピーク高から概算。なお49頁表1のパルミトレイン酸は10.1%、52頁結論本文では19.1%と印字されている。"
          : state.lang === "zh"
          ? "註：b＝經質譜資料庫比對推測（未購得標準品確認）；c＝訊號呈肩峰（shoulder-like peak）以峰高估算。另第 49 頁表一棕櫚烯酸印為 10.1%，第 52 頁結論文字印為 19.1%。"
          : "Notes: [b] Tentatively assigned by MS library search without purchased standard; [c] Estimated from peak height due to shoulder-like peak. Palmitoleic acid is printed as 10.1% in Table 1 (p. 49) and 19.1% in the conclusion text (p. 52).";

      el.innerHTML = `
        <div class="surface-card">
          <div class="amber-notice-box" style="margin-bottom:1rem;font-size:13.5px;">${esc(summary)}</div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr>${th.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>
                ${DATA.ce33FattyAcids
                  .map(
                    (f) => `
                    <tr>
                      <td class="num-col">${f.no}</td>
                      <td><strong>${esc(f[state.lang] || f.ja)}</strong><br><span style="font-size:11.5px;color:#64748b;">${esc(f.name)}</span></td>
                      <td class="num-col">${esc(f.chain)}</td>
                      <td class="num-col">${esc(f.rt)}</td>
                      <td class="num-col">${esc(f.pct)}</td>
                      <td class="num-col">${esc(f.spa)}</td>
                      <td class="num-col">${esc(f.ta)}</td>
                    </tr>`
                  )
                  .join("")}
                <tr class="highlight-row">
                  <td class="num-col">—</td>
                  <td><strong>CE-3-3 Mixture (引藻活性画分)</strong></td>
                  <td class="num-col">Mix</td>
                  <td class="num-col">—</td>
                  <td class="num-col">100%</td>
                  <td class="num-col">1.6</td>
                  <td class="num-col">33</td>
                </tr>
                <tr>
                  <td class="num-col">—</td>
                  <td><strong>BRL49653 (Rosiglitazone control, 0.71 μg/ml)</strong></td>
                  <td class="num-col">TZD</td>
                  <td class="num-col">—</td>
                  <td class="num-col">—</td>
                  <td class="num-col">0.033</td>
                  <td class="num-col">100</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style="margin:.85rem 0 0;font-size:12.5px;color:var(--color-slate-600);">${esc(notes)}</p>
        </div>`;
    } else {
      const title =
        state.lang === "ja"
          ? "W87-10 株（Chlorella sorokiniana）の理化学特性およびRAPD分子鑑別（台湾研究、p.14, 17–18）"
          : state.lang === "zh"
          ? "引藻 W87-10 品系（Chlorella sorokiniana）之理化特性與 RAPD 分子鑑定（p.14, 17–18）"
          : "Physicochemical Traits & RAPD Fingerprinting of Strain W87-10 (Taiwan Monograph pp. 14, 17–18)";
      const bullets =
        state.lang === "ja"
          ? [
              "分類：緑藻門（Chlorophyta）・緑藻綱（Chlorophyceae）・クロロコッカス目（Chlorococcales）・クロレラ属（Chlorella sorokiniana）、独立栄養時の単細胞サイズ 4.0〜4.5 μm。",
              "増殖温度・暗所培養：最適培養温度 38〜39°C（耐熱性株）。酢酸ナトリウム（sodium acetate）またはグルコース含有培地では暗所でも増殖し、明所比約50%のクロロフィルを安定合成。",
              "生化学特性：デンプンやゼラチンは利用しないが、カゼイン（casein）分解能が強く（W87-10と211-8kが顕著、対照のChlorella mirabilis 211-11rは陰性）。",
              "RAPD分子同定：8組16本のランダムプライマー（OPV13/15, OPV16/17, OPY7/9, OPY10/11, OPY13/14, OPX15/16, OPX17/18, OPW15/16）により、W87-10が文献既知株（211-31, 211-32, 311-34）と異なる独自株であることを確認。"
            ]
          : state.lang === "zh"
          ? [
              "分類地位：綠藻門（Chlorophyta）、綠藻綱、綠球藻目（Chlorococcales）、小球藻屬（Chlorella sorokiniana），自營生長單細胞大小為 4.0〜4.5 μm。",
              "生長溫度與黑暗培養：最適生長溫度 38〜39°C（優良耐熱品系）。在含 sodium acetate 或 glucose 培養基中於黑暗條件亦可正常生長，且仍穩定合成葉綠素（約光照條件之 50%）。",
              "酵素分解特性：不能利用澱粉或明膠，但具備分解酪蛋白（casein）之能力（以 W87-10 與 211-8k 較強；對照組 C. mirabilis 211-11r 則無此能力）。",
              "RAPD 分子鑑定：採用 8 組共 16 條隨機引子（OPV13/15, OPV16/17, OPY7/9, OPY10/11, OPY13/14, OPX15/16, OPX17/18, OPW15/16）比對 211-31、211-32、311-34 品系，證明 W87-10 為獨特品系。"
            ]
          : [
              "Taxonomy: Chlorophyta → Chlorophyceae → Chlorococcales → Chlorella sorokiniana; autotrophic single-cell size 4.0–4.5 μm.",
              "Thermophilic & Heterotrophic Growth: Optimal growth at 38–39°C; grows in darkness on sodium acetate or glucose media while stably synthesizing ~50% of light-condition chlorophyll.",
              "Enzymatic Profile: Does not utilize starch or gelatin, but strongly hydrolyzes casein (W87-10 and 211-8k strongest; C. mirabilis 211-11r negative control).",
              "RAPD DNA Fingerprinting: 8 primer pairs (OPV13/15, OPV16/17, OPY7/9, OPY10/11, OPY13/14, OPX15/16, OPX17/18, OPW15/16) distinguish W87-10 from reference strains 211-31, 211-32, and 311-34."
            ];

      el.innerHTML = `
        <div class="surface-card">
          <h3 style="margin:0 0 1rem;font-size:1.1rem;font-weight:800;color:var(--color-slate-900);">${esc(title)}</h3>
          <ul style="margin:0;padding-left:1.25rem;display:grid;gap:.65rem;color:var(--color-slate-700);">
            ${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>`;
    }
  }

  function renderTaiwanDossier() {
    const el = document.getElementById("taiwanPanel");
    if (!el) return;

    document.querySelectorAll("[data-taiwan-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.taiwanTab === state.taiwanTab);
    });

    const zoomLabel = DATA.ui[state.lang].monograph.zoomBtn;

    if (state.taiwanTab === "posters") {
      el.innerHTML = `
        <div class="grid-2">
          ${DATA.posters
            .map(
              (p) => `
              <article class="poster-card">
                <div class="poster-thumb">
                  <img src="${esc(p.image)}" alt="${esc(tObj(p.title))}" loading="lazy"/>
                  <span class="poster-badge-top">${esc(p.badge)}</span>
                  <button type="button" class="zoom-pill-btn" data-zoom-src="${esc(p.image)}" data-zoom-title="${esc(tObj(p.title))}">
                    🔍 ${esc(zoomLabel)}
                  </button>
                </div>
                <div class="poster-body">
                  <div class="poster-doi">${esc(p.doi)}</div>
                  <h3 class="poster-title">${esc(tObj(p.title))}</h3>
                  <p style="margin:0;font-size:12px;color:#64748b;">${esc(p.citation)}</p>
                  <p style="margin:0;font-size:13.5px;color:#334155;">${esc(tObj(p.summary))}</p>
                </div>
              </article>`
            )
            .join("")}
        </div>`;
    } else if (state.taiwanTab === "dm") {
      el.innerHTML = `
        <div class="grid-3">
          ${DATA.dmPages
            .map(
              (d) => `
              <article class="poster-card">
                <div class="poster-thumb" style="height:240px;">
                  <img src="${esc(d.image)}" alt="${esc(tObj(d.title))}" loading="lazy"/>
                  <span class="poster-badge-top">${esc(state.lang === "ja" ? "歴史的な台湾研究" : state.lang === "zh" ? "台灣歷史研究" : "Historical Taiwan research")} • ${d.page}</span>
                  <button type="button" class="zoom-pill-btn" data-zoom-src="${esc(d.image)}" data-zoom-title="${esc(tObj(d.title))}">
                    🔍 ${esc(zoomLabel)}
                  </button>
                </div>
                <div class="poster-body">
                  <h3 class="poster-title" style="font-size:14.5px;">${esc(tObj(d.title))}</h3>
                  <p style="margin:0;font-size:13px;color:#475569;">${esc(tObj(d.desc))}</p>
                </div>
              </article>`
            )
            .join("")}
        </div>`;
    } else if (state.taiwanTab === "book119") {
      el.innerHTML = `
        <div class="grid-2">
          ${DATA.book119Chapters
            .map(
              (ch) => `
              <div class="surface-card">
                <span class="page-badge" style="margin-bottom:.65rem;">${esc(state.lang === "ja" ? "台湾研究" : state.lang === "zh" ? "台灣研究" : "Taiwan research")} • ${esc(ch.pages)}</span>
                <h3 style="margin:0 0 .5rem;font-size:1.05rem;font-weight:800;color:var(--color-slate-900);">${esc(tObj(ch.title))}</h3>
                <p style="margin:0;font-size:13.5px;color:var(--color-slate-600);">${esc(tObj(ch.summary))}</p>
              </div>`
            )
            .join("")}
        </div>`;
    } else {
      const th =
        state.lang === "ja"
          ? ["英語・ローマ字名", "原本の漢字表記", "日本語版表示名", "典拠ページ"]
          : state.lang === "zh"
          ? ["英文／羅馬拼音名稱", "原件繁體漢字表記", "日文版顯示名稱", "典據頁碼"]
          : ["English / Romanization", "Original Traditional Chinese", "Japanese Display Form", "Verified Source"];
      el.innerHTML = `
        <div class="surface-card">
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr>${th.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>
                ${DATA.properNouns
                  .map(
                    (n) => `
                    <tr>
                      <td>${esc(n.en)}</td>
                      <td><strong>${esc(n.zh)}</strong></td>
                      <td>${esc(n.ja)}</td>
                      <td class="num-col">${esc(n.source)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    }
  }

  function renderReferences() {
    const q = state.refQuery.trim().toLowerCase();
    const list = DATA.references.filter((r) => !q || r.text.toLowerCase().includes(q) || String(r.number) === q);
    const countEl = document.getElementById("refCount");
    const listEl = document.getElementById("refList");
    const lbl = DATA.ui[state.lang].references.countLabel;
    if (countEl) countEl.textContent = `${list.length} / ${DATA.references.length} ${lbl}`;
    if (listEl) {
      listEl.innerHTML = list
        .map(
          (r) => `
          <div class="ref-card">
            <span class="ref-num">[${r.number}]</span>
            <span>${esc(r.text)}</span>
          </div>`
        )
        .join("");
    }
  }

  function openLightbox(src, title) {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const ttl = document.getElementById("lightboxTitle");
    if (!modal || !img || !ttl) return;
    img.src = src;
    img.alt = title || "";
    ttl.textContent = title || "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderAll() {
    renderStaticUI();
    renderAlgaeComparison();
    renderMonograph();
    renderComposition();
    renderTaiwanDossier();
    renderReferences();
  }

  function bindEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && DATA.ui[nextLang]) {
          state.lang = nextLang;
          renderAll();
        }
      });
    });

    // Monograph Mode Toggle
    document.getElementById("btnModeAll")?.addEventListener("click", () => {
      state.monographMode = "all";
      renderMonograph();
    });
    document.getElementById("btnModeSingle")?.addEventListener("click", () => {
      state.monographMode = "single";
      renderMonograph();
    });

    // Composition Tabs
    document.querySelectorAll("[data-comp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compositionTab = btn.dataset.compTab;
        renderComposition();
      });
    });

    // Taiwan Archive Tabs
    document.querySelectorAll("[data-taiwan-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.taiwanTab = btn.dataset.taiwanTab;
        renderTaiwanDossier();
      });
    });

    // Reference Search
    document.getElementById("refSearchInput")?.addEventListener("input", (e) => {
      state.refQuery = e.target.value;
      renderReferences();
    });

    // Global Lightbox delegation
    document.body.addEventListener("click", (e) => {
      const zoomBtn = e.target.closest("[data-zoom-src]");
      if (zoomBtn) {
        openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomTitle);
      }
    });

    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxModal")?.addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Mobile Drawer
    const drawer = document.getElementById("mobileDrawer");
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      drawer?.classList.toggle("open");
    });
    drawer?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => drawer.classList.remove("open"));
    });

    // Scroll to Top & Active Nav Highlight
    const topBtn = document.getElementById("backToTop");
    const sections = ["overview", "monograph", "composition", "taiwan", "references"];
    window.addEventListener("scroll", () => {
      if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 360);
      const y = window.scrollY + 150;
      let active = "overview";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) active = id;
      }
      document.querySelectorAll(".nav-link").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + active);
      });
    });
    topBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
  });
})();

/* ==========================================================================
   Multilingual Reference Dataset: Cryptomonadales & PPARs
   Languages: ja (default), en, zh (Mandarin / Traditional Chinese)
   Sources:
   - Buku PPARs_日本語版_編集用.pptx (and production JSONs / memo)
   - Taiwan/引藻與PPARs-中文 Booklet001.pdf
   - Taiwan/引藻與 PPAR.pdf (119 pages)
   - Taiwan/糖尿病DM.pdf (6 pages)
   - Taiwan/283896.jpg (Lin et al., 2017) & Taiwan/283899.jpg (Lin et al., 2020)
   ========================================================================== */

window.CRYPTO_DATA = {
  ui: {
    ja: {
      pageTitle: "クリプトモナダレスとPPARs — 学術・参考資料アーカイブ（日本語版）",
      utilityTagline: "CRYPTOMONADALES & PPARs REFERENCE ARCHIVE",
      utilitySource: "台湾・国家衛生研究院（NHRI）× 国際引藻公司 関連資料",
      brandTitle: "Cryptomonadales & PPARs",
      brandSub: "多言語リファレンス・アーカイブ",
      nav: {
        overview: "概要",
        monograph: "研究冊子（18頁）",
        composition: "栄養・脂肪酸成分",
        taiwan: "台湾研究資料",
        references: "参考文献・注記"
      },
      navCta: "18頁冊子を読む",
      hero: {
        eyebrow: "台湾衛生署 健康食品第A00066号・NHRI研究アーカイブ",
        title: "クリプトモナダレス（引藻）とPPARs：21世紀の細胞栄養・学術参考資料",
        subtitle: "『Buku PPARs_日本語版_編集用.pptx』全18ページおよび台湾研究資料群（『引藻與 PPAR』119頁、中国語原版冊子、2002年国衛院連携・糖尿病資料、2017年・2020年ITRI論文ポスター）を統合した日本語・英語・中国語（華語）対照リファレンスサイト。",
        author: "原著：蘇益仁（Ih-Jen Su）, MD, PhD（台湾・国家衛生研究院 臨床研究部門 教授・特別研究員）",
        ctaPrimary: "18頁冊子を開く",
        ctaSecondary: "台湾研究資料を見る →",
        stats: [
          { val: "18頁", lbl: "PPTX翻訳冊子（全12図）" },
          { val: "95%", lbl: "引藻の消化吸収率（台湾資料）" },
          { val: "226+", lbl: "台湾119頁本の参考文献" }
        ]
      },
      intro: {
        eyebrow: "Overview & Algae Comparison",
        title: "藻類の比較とクリプトモナダレス（Chlorella sorokiniana W87-10）の特徴",
        desc: "台湾の『引藻與 PPAR.pdf』（10ページ）および18ページ冊子の記載に基づき、緑藻（クロレラ）・引藻（クリプトモナダレス）・螺旋藻（スピルリナ）の生物学的特徴と栄養・PPARs活性の要点を整理しています。",
        sageTitle: "なぜ「引藻（クリプトモナダレス）」が注目されたのか",
        sageBody: "1990年代に国際緑藻公司（International Chlorella Co., Ltd.）の王順德博士（Dr. Shun-Te Wang）が台湾・彰化で選抜した耐熱性（38〜39°C）のクロレラ・ソロキニアーナ（Chlorella sorokiniana）W87-10株は、クロロフィルとフィコシアニンを併有し、台湾国家衛生研究院（NHRI）の研究でPPAR-γ／PPAR-αアゴニスト活性が見出されました。",
        sagePills: [
          "2005年 台湾衛生署より藻類製品として初の健康食品認可（衛署健食字第A00066号）を取得と記載",
          "高濃度のフィコシアニン（ピーク570 / 570.6）とPPAR活性画分CE-3-3（長鎖脂肪酸混合物）を含有",
          "高い消化吸収率：冊子原文は「50%対90%」、台湾119頁技術書（p.10）は「95%」と記載"
        ],
        compareTitle: "3種微細藻類の比較表（台湾『引藻與 PPAR.pdf』p.10）"
      },
      monograph: {
        eyebrow: "Monograph Edition • 全18ページ",
        title: "『クリプトモナダレスとPPARs』全18ページ・デジタルリーダー",
        desc: "『Buku PPARs_日本語版_編集用.pptx』の全文・図1〜12・参考文献26件・制作メモの注記を完全収録。言語切替ボタンで英語原本（Buku PPARs.pdf）および中国語原本（引藻與PPARs-中文 Booklet001.pdf）の対応文と切り替えられます。",
        tocTitle: "冊子目次（18ページ）",
        showAllBtn: "全ページを表示",
        focusLabel: "表示モード：",
        modeAll: "全18頁連続表示",
        modeSingle: "1頁ずつ表示",
        prevPage: "← 前のページ",
        nextPage: "次のページ →",
        zoomBtn: "拡大プレビュー",
        issuesSummary: "原資料・編集上の注記（ソース検証メモ）",
        diagramNote: "図5・図6はPPTX制作データ（build.py）に基づきベクターSVGとして再描画しています。"
      },
      composition: {
        eyebrow: "Nutritional & Fraction Data",
        title: "100gあたり栄養成分・CE-3-3脂肪酸画分・W87-10株データ",
        desc: "台湾『引藻與 PPAR.pdf』（10〜18頁、45〜52頁）に掲載された栄養分析表、生物活性誘導分離（SPA・TA法）によるCE-3-3画分の脂肪酸組成、およびW87-10株の同定データを収録しています。",
        tabs: {
          nutrients: "100g 栄養成分比較",
          ce33: "CE-3-3 脂肪酸・PPARγ活性",
          strain: "W87-10 株の特性・RAPD"
        }
      },
      taiwan: {
        eyebrow: "Taiwan Research Archive",
        title: "台湾研究資料アーカイブ（Taiwan フォルダ収録全5点）",
        desc: "工業技術研究院（ITRI）の査読付き論文ポスター2点（2017年・2020年）、2002年11月5日のNHRI×国際緑藻有限公司の提携資料（糖尿病DM.pdf）、119頁の技術書（引藻與 PPAR.pdf）、および漢字固有名詞の原本照合表を収録しています。",
        tabs: {
          posters: "ITRI論文ポスター（2017・2020）",
          dm: "2002年 台湾国衛院・糖尿病資料",
          book119: "119頁技術書『引藻與 PPAR』構成",
          names: "固有名詞・中国語原本照合"
        }
      },
      references: {
        eyebrow: "Bibliography & Editorial Transparency",
        title: "参考文献（全26件）および歴史的資料の取り扱いについて",
        desc: "冊子巻末（原本p.13–14／PDF p.15–17）の参考文献26件は、書誌検索性を保つため原文言語で収録しています。下部の注記は編集・翻訳方針に関する重要な透明性情報です。",
        searchPlaceholder: "著者名・論文タイトル・年・ジャーナル名で検索（例：Tontonoz, 2002, Nat Med）...",
        countLabel: "件表示中",
        disclaimerTitle: "歴史的資料・医療表現に関する注記（制作メモより）",
        disclaimerBody: "本サイトは提供された歴史的資料（2002〜2020年の冊子・研究報告書・広報資料）の内容を調査・参考目的で忠実に整理・翻訳したものであり、現行の医学的有効性・安全性・薬事上の承認状況を独立して検証または推奨するものではありません。原文内の古い表記・単位（mg %、mg/ml、2,6%、TNK-α、サンプル数や観察期間の不一致等）は意図的に改変せず注記を付して保持しています。"
      },
      footer: {
        desc: "『Buku PPARs_日本語版_編集用.pptx』および台湾研究資料群（Taiwanフォルダ）に基づく多言語学術参考アーカイブ。",
        originLabel: "原典発行情報",
        originText: "蘇益仁（Ih-Jen Su）, MD, PhD／台湾・国家衛生研究院（NHRI）｜発行：国際引藻公司（台湾・彰化）",
        navTitle: "セクション移動",
        sourceTitle: "収録ソース一覧",
        sources: [
          "Buku PPARs_日本語版_編集用.pptx（A4・18頁）",
          "引藻與PPARs-中文 Booklet001.pdf（17頁）",
          "引藻與 PPAR.pdf（119頁・226+文献）",
          "糖尿病DM.pdf（6頁・2002年調印・報道）",
          "283896.jpg（BMC 2017）／ 283899.jpg（2020）"
        ],
        copyright: "© Cryptomonadales & PPARs Reference Archive — Historical Research Compilation."
      }
    },

    en: {
      pageTitle: "Cryptomonadales & PPARs — Multilingual Scientific & Archival Reference",
      utilityTagline: "CRYPTOMONADALES & PPARs REFERENCE ARCHIVE",
      utilitySource: "Taiwan NHRI & International Cryptomonadales Source Dossier",
      brandTitle: "Cryptomonadales & PPARs",
      brandSub: "Multilingual Reference Portal",
      nav: {
        overview: "Overview",
        monograph: "Monograph (18p)",
        composition: "Nutrition & CE-3-3",
        taiwan: "Taiwan Dossier",
        references: "References & Notes"
      },
      navCta: "Open 18p Booklet",
      hero: {
        eyebrow: "Taiwan DOH Health Food No. A00066 • NHRI Research Archive",
        title: "Cryptomonadales & PPARs: 21st Century Cellular Nutrition & Research Archive",
        subtitle: "A trilingual (Japanese / English / Mandarin) reference website synthesizing the 18-page edited Japanese monograph (Buku PPARs_日本語版_編集用.pptx) and the Taiwan source archive (119-page technical monograph, Chinese booklet, 2002 NHRI diabetes dossier, and 2017/2020 ITRI peer-reviewed posters).",
        author: "Author: Ih-Jen Su (蘇益仁), MD, PhD — Professor & Distinguished Investigator, National Health Research Institutes (NHRI), Taiwan",
        ctaPrimary: "Read 18-Page Monograph",
        ctaSecondary: "Explore Taiwan Dossier →",
        stats: [
          { val: "18 pp", lbl: "Monograph & 12 Figures" },
          { val: "95%", lbl: "Digestibility (Taiwan 119p)" },
          { val: "226+", lbl: "Taiwan Monograph Refs" }
        ]
      },
      intro: {
        eyebrow: "Overview & Algae Comparison",
        title: "Comparative Algae Profile & Cryptomonadales (Chlorella sorokiniana W87-10)",
        desc: "Compiled from the Taiwan 119-page monograph (p. 10) and the 18-page booklet, contrasting Chlorella, Cryptomonadales, and Spirulina alongside key phycocyanin and PPAR agonist findings.",
        sageTitle: "Why Cryptomonadales (引藻) Stood Out in Taiwan Research",
        sageBody: "Selected in Changhua, Taiwan in the 1990s by Dr. Shun-Te Wang (王順德博士, International Chlorella Co., Ltd.), the thermophilic strain Chlorella sorokiniana W87-10 thrives above 38–39°C, contains both chlorophyll and phycocyanin, and was investigated by Taiwan's National Health Research Institutes (NHRI) for PPAR-γ and PPAR-α agonistic activity.",
        sagePills: [
          "Licensed in 2005 by Taiwan Department of Health as Health Food No. A00066 (first among algae products per source)",
          "Rich in phycocyanin (spectral peaks 570 / 570.6) and PPAR-γ-active fatty acid fraction CE-3-3",
          "High absorption/digestibility: stated as 50% vs 90% in the booklet and 95% in the 119-page Taiwan monograph (p. 10)"
        ],
        compareTitle: "Three-Algae Comparison Table (Taiwan '引藻與 PPAR.pdf', p. 10)"
      },
      monograph: {
        eyebrow: "Monograph Edition • 18 Sequential Pages",
        title: "'Cryptomonadales and PPARs' Complete 18-Page Reader",
        desc: "Presents all 18 pages, Figures 1–12, 26 references, and editorial transparency notes. Switch languages at the top bar to compare the verified Japanese PPTX edition, the English booklet source, and the Traditional Chinese booklet.",
        tocTitle: "Monograph Contents (18 pp)",
        showAllBtn: "Show All Pages",
        focusLabel: "View Mode:",
        modeAll: "All 18 Pages",
        modeSingle: "Single Page Focus",
        prevPage: "← Previous Page",
        nextPage: "Next Page →",
        zoomBtn: "Preview / Zoom",
        issuesSummary: "Editorial & Source Transparency Notes",
        diagramNote: "Figures 5 and 6 are rendered as crisp vector SVG diagrams matching the editable PPTX reconstruction."
      },
      composition: {
        eyebrow: "Nutritional & Fraction Data",
        title: "100 g Nutritional Tables, CE-3-3 Fatty Acid Profile & Strain W87-10",
        desc: "Detailed analytical tables transcribed from the Taiwan 119-page monograph (pp. 10–18, 45–52), including the 44-item Cryptomonadales nutrition breakdown, bioassay-guided CE-3-3 GC-MS profile, and SPA/TA receptor activation benchmarks.",
        tabs: {
          nutrients: "100g Nutritional Profile",
          ce33: "CE-3-3 Fatty Acids & PPARγ",
          strain: "Strain W87-10 & RAPD"
        }
      },
      taiwan: {
        eyebrow: "Taiwan Research Archive",
        title: "Taiwan Source Collection (All 5 Files in /Taiwan)",
        desc: "Includes the two ITRI peer-reviewed research posters (2017 lung cancer & 2020 cisplatin myelotoxicity), the 2002 NHRI × International Chlorella Co. diabetes dossier (糖尿病DM.pdf), the 119-page Chinese technical monograph, and the verified Kanji/Chinese proper-noun concordance.",
        tabs: {
          posters: "ITRI Posters (2017 & 2020)",
          dm: "2002 NHRI Diabetes Dossier",
          book119: "119p Monograph Outline",
          names: "Proper Noun Concordance"
        }
      },
      references: {
        eyebrow: "Bibliography & Editorial Transparency",
        title: "Monograph Bibliography (26 References) & Historical Source Caveats",
        desc: "All 26 references from pages 15–17 of the booklet are preserved in their original bibliographic wording for searchability, accompanied by documented source caveats.",
        searchPlaceholder: "Filter references by author, title, year, or journal (e.g., Tontonoz, 2002, Nat Med)...",
        countLabel: "matching references",
        disclaimerTitle: "Historical Source & Medical Disclaimer (From Production Memo)",
        disclaimerBody: "This site faithfully documents historical promotional booklets, technical reports, and press archives (2002–2020) for reference purposes. It does not constitute independent verification of clinical efficacy, safety, or current regulatory approval. Original source units and anomalies (e.g., mg %, mg/ml, 2,6%, TNK-α, and sample-count discrepancies) are preserved transparently with notes."
      },
      footer: {
        desc: "Multilingual static reference portal built from Buku PPARs_日本語版_編集用.pptx and the Taiwan research archive.",
        originLabel: "Original Monograph Attribution",
        originText: "Ih-Jen Su (蘇益仁), MD, PhD — National Health Research Institutes (NHRI), Tainan | Published by International Cryptomonadales Company, Changhua, Taiwan",
        navTitle: "Quick Navigation",
        sourceTitle: "Indexed Source Files",
        sources: [
          "Buku PPARs_日本語版_編集用.pptx (A4, 18 pp)",
          "引藻與PPARs-中文 Booklet001.pdf (17 pp)",
          "引藻與 PPAR.pdf (119 pp, 226+ refs)",
          "糖尿病DM.pdf (6 pp, Nov 2002 NHRI & Press)",
          "283896.jpg (BMC 2017) & 283899.jpg (2020)"
        ],
        copyright: "© Cryptomonadales & PPARs Reference Archive — Historical Research Compilation."
      }
    },

    zh: {
      pageTitle: "引藻與 PPARs — 多語學術與歷史研究參考資料庫（華語版）",
      utilityTagline: "CRYPTOMONADALES & PPARs REFERENCE ARCHIVE",
      utilitySource: "台灣國家衛生研究院（NHRI）× 國際引藻公司 相關研究資料",
      brandTitle: "引藻與 PPARs",
      brandSub: "多語參考文獻資料庫",
      nav: {
        overview: "概覽比較",
        monograph: "研究手冊（18頁）",
        composition: "營養與脂肪酸成分",
        taiwan: "台灣研究檔案",
        references: "參考文獻與編註"
      },
      navCta: "閱讀 18 頁手冊",
      hero: {
        eyebrow: "台灣衛生署 衛署健食字第 A00066 號 • 國衛院研究檔案",
        title: "引藻（Cryptomonadales）與 PPARs：21 世紀細胞營養與研究資料彙編",
        subtitle: "整合『Buku PPARs_日本語版_編集用.pptx』全 18 頁內容與台灣資料夾全數檔案（119 頁技術專書《引藻與 PPAR》、中文版手冊《引藻與PPARs》、2002 年國衛院簽約暨糖尿病專刊、2017 與 2020 年工研院論文海報），提供日文（預設）、英文與繁體中文切換檢索。",
        author: "原著：蘇益仁（Ih-Jen Su）, MD, PhD（國家衛生研究院特聘研究員／成大醫學院臨床醫學研究所合聘教授）",
        ctaPrimary: "閱讀 18 頁研究手冊",
        ctaSecondary: "瀏覽台灣研究檔案 →",
        stats: [
          { val: "18 頁", lbl: "手冊全文與 12 張圖表" },
          { val: "95%", lbl: "引藻人體消化率（台灣專書）" },
          { val: "226+", lbl: "119 頁專書參考文獻" }
        ]
      },
      intro: {
        eyebrow: "Overview & Algae Comparison",
        title: "三種微細藻類比較與引藻（Chlorella sorokiniana W87-10）特性",
        desc: "依據台灣《引藻與 PPAR.pdf》（第 10 頁）及 18 頁手冊資料，彙整綠藻、引藻與螺旋藻之細胞構造、培養條件、消化率及藻藍素／PPARs 活性特徵。",
        sageTitle: "為何「引藻（Cryptomonadales）」受到台灣國衛院與生技界關注",
        sageBody: "1990 年代由國際綠藻有限公司董事長王順德先生於台灣彰化篩選出的耐熱性小球藻特殊品系（Chlorella sorokiniana W87-10），可在 38〜39°C 環境生長，同時富含葉綠素與藻藍素（Phycocyanin），並經台灣國家衛生研究院（NHRI）研究證實含有高活性 PPAR-γ 與 PPAR-α 活化物質。",
        sagePills: [
          "2005 年獲台灣衛生署核發藻類產品首張健康食品認證（衛署健食字第 A00066 號）",
          "富含藻藍素（光譜波峰 570 / 570.6）與生物活性分離區段 CE-3-3（長鏈脂肪酸混合物）",
          "高消化吸收率：手冊原文記載「50% 對 90%」，台灣 119 頁專書（p.10）記載「消化率達 95%」"
        ],
        compareTitle: "綠藻、引藻、螺旋藻特徵比較表（台灣《引藻與 PPAR.pdf》p.10）"
      },
      monograph: {
        eyebrow: "Monograph Edition • 全 18 頁",
        title: "《引藻與 PPARs》全 18 頁對照閱讀器",
        desc: "完整收錄《Buku PPARs》英文版對應結構、台灣《引藻與PPARs-中文 Booklet001.pdf》繁體中文原文、日文 PPTX 編修版全 18 頁與圖 1〜12、參考文獻 26 篇及編校注記。",
        tocTitle: "手冊目錄（18 頁）",
        showAllBtn: "顯示全部頁面",
        focusLabel: "檢視模式：",
        modeAll: "全 18 頁連續檢視",
        modeSingle: "單頁專注模式",
        prevPage: "← 上一頁",
        nextPage: "下一頁 →",
        zoomBtn: "放大預覽",
        issuesSummary: "原資料與編校透明化注記",
        diagramNote: "圖 5 與圖 6 依據原版結構與 PPTX 重建座標以向量 SVG 繪製呈現。"
      },
      composition: {
        eyebrow: "Nutritional & Fraction Data",
        title: "每 100 克營養成分表、CE-3-3 脂肪酸分析與 W87-10 品系鑑定",
        desc: "轉錄自台灣 119 頁《引藻與 PPAR.pdf》（第 10〜18 頁及第 45〜52 頁），完整呈現三種藻類營養成分、生物活性引導分離（SPA 與 TA 法）之 CE-3-3 區段脂肪酸數據及 RAPD 分子鑑定引子。",
        tabs: {
          nutrients: "100g 營養成分比較",
          ce33: "CE-3-3 脂肪酸與 PPARγ 活性",
          strain: "W87-10 理化特性與 RAPD"
        }
      },
      taiwan: {
        eyebrow: "Taiwan Research Archive",
        title: "台灣研究檔案庫（Taiwan 資料夾全 5 份原始檔案）",
        desc: "包含工研院（ITRI）於國際期刊發表之兩張中英雙語研究海報（2017 年非小細胞肺癌與 2020 年順鉑骨髓毒性保護）、2002 年 11 月 5 日國衛院與國際綠藻合作簽約暨《糖尿病不再是沉默殺手》6 頁檔案、119 頁技術專書總覽及固有名詞原本照合表。",
        tabs: {
          posters: "工研院論文海報（2017・2020）",
          dm: "2002 國衛院簽約與糖尿病檔案",
          book119: "119 頁《引藻與 PPAR》專書大綱",
          names: "固有名詞與漢字原本照合"
        }
      },
      references: {
        eyebrow: "Bibliography & Editorial Transparency",
        title: "手冊參考文獻（26 篇）與歷史資料說明",
        desc: "冊末 26 篇參考文獻保留原始英文書目格式以利學術檢索，並附上歷史資料編校與單位保留原則說明。",
        searchPlaceholder: "依作者、篇名、年份或期刊搜尋（例如：Tontonoz, 2002, Nat Med）...",
        countLabel: "筆符合文獻",
        disclaimerTitle: "歷史資料與醫療宣稱聲明（摘自制作備忘錄）",
        disclaimerBody: "本網站忠實整理並對照呈現 2002 至 2020 年間之歷史推廣手冊、技術報告與新聞報導原貌，僅供文獻參考與研究檢索之用，並不構成對現行醫學療效、安全性或法規核可狀態之獨立背書。原件中的特殊單位與數據差異（如 mg %、mg/ml、2,6%、TNK-α、受試人數與週數出入等）均保留原貌並加註說明。"
      },
      footer: {
        desc: "基於《Buku PPARs_日本語版_編集用.pptx》與台灣研究資料夾建置之多語靜態參考網站。",
        originLabel: "原冊出版資訊",
        originText: "蘇益仁（Ih-Jen Su）, MD, PhD／國家衛生研究院臨床研究組｜發行：國際引藻公司（台灣省彰化縣）",
        navTitle: "頁面導覽",
        sourceTitle: "收錄原始檔案",
        sources: [
          "Buku PPARs_日本語版_編集用.pptx（A4・18 頁）",
          "引藻與PPARs-中文 Booklet001.pdf（17 頁）",
          "引藻與 PPAR.pdf（119 頁・226+ 篇文獻）",
          "糖尿病DM.pdf（6 頁・2002 年簽約與新聞）",
          "283896.jpg（2017）／ 283899.jpg（2020）"
        ],
        copyright: "© Cryptomonadales & PPARs Reference Archive — Historical Research Compilation."
      }
    }
  },

  /* ---------- 3-Algae Comparison (Taiwan 119p p.10) ---------- */
  algaeComparison: [
    {
      feature: { ja: "生物分類（核の有無）", en: "Cell Type (Eukaryote / Prokaryote)", zh: "原核或真核生物" },
      chlorella: { ja: "真核生物（細胞核あり）", en: "Eukaryote (with nucleus)", zh: "真核生物（有細胞核）" },
      crypto: { ja: "真核生物（細胞核あり）", en: "Eukaryote (with nucleus)", zh: "真核生物（有細胞核）" },
      spirulina: { ja: "原核生物（細胞核なし）", en: "Prokaryote (no nucleus)", zh: "原核生物（無細胞核）" }
    },
    {
      feature: { ja: "細胞形状・サイズ", en: "Cell Shape & Size", zh: "細胞形狀與大小" },
      chlorella: { ja: "球形、3〜5 μm（600倍顕微鏡で観察）", en: "Spherical, 3–5 μm (600× microscope)", zh: "呈球形，體積 3〜5 μm（600 倍顯微鏡可見）" },
      crypto: { ja: "楕円形、4〜8 μm（600倍顕微鏡で観察）", en: "Oval/elliptical, 4–8 μm (600× microscope)", zh: "呈橢圓形，體積 4〜8 μm（600 倍顯微鏡可見）" },
      spirulina: { ja: "螺旋形、300〜500 μm（拡大鏡で観察）", en: "Spiral, 300–500 μm (magnifier)", zh: "呈螺旋形，體積 300〜500 μm（放大鏡可見）" }
    },
    {
      feature: { ja: "色調・主要色素", en: "Color & Pigments", zh: "顏色（色素含量）" },
      chlorella: { ja: "緑色：クロロフィル豊富、フィコシアニン欠乏", en: "Green: rich chlorophyll, lacks phycocyanin", zh: "綠色：含有豐富的葉綠素，但缺乏藻藍素" },
      crypto: { ja: "青緑色：クロロフィル（緑）とフィコシアニン（青）双方を豊富に含有", en: "Blue-green: rich in both chlorophyll & phycocyanin", zh: "藍綠色：含有豐富的葉綠素（綠色）和藻藍素（藍色）" },
      spirulina: { ja: "青色：フィコシアニン豊富、クロロフィル極少", en: "Blue: rich phycocyanin, trace chlorophyll", zh: "藍色：含有豐富的藻藍素，但葉綠素含量微少" }
    },
    {
      feature: { ja: "培養液のpH", en: "Culture Medium pH", zh: "培養溶液" },
      chlorella: { ja: "pH 6.8〜7.2（中性）", en: "pH 6.8–7.2 (neutral)", zh: "pH 6.8〜7.2 中性溶液" },
      crypto: { ja: "pH 8〜9（アルカリ性）", en: "pH 8–9 (alkaline)", zh: "pH 8〜9 鹼性溶液" },
      spirulina: { ja: "pH 9〜10（強アルカリ性）", en: "pH 9–10 (alkaline)", zh: "pH 9〜10 鹼性溶液" }
    },
    {
      feature: { ja: "培養中の細胞安定性", en: "Morphological Stability in Culture", zh: "細胞培養期（生長期）中變化" },
      chlorella: { ja: "培養中安定、変形細胞を生じない", en: "Stable during culture, no deformed cells", zh: "培養期中細胞穩定，不產生變形細胞" },
      crypto: { ja: "培養中安定、変形細胞を生じない", en: "Stable during culture, no deformed cells", zh: "培養期中細胞穩定，不產生變形細胞" },
      spirulina: { ja: "培養中に螺旋形から直形藍藻へ変形しやすいと記載", en: "Prone to morphological deformation in culture per source", zh: "培養期中細胞常變形，由螺旋形變成直形顫藻（原文註記）" }
    },
    {
      feature: { ja: "人体摂取後の消化率", en: "Human Digestibility", zh: "人體食用後之消化率" },
      chlorella: { ja: "細胞壁が薄く、消化率 50〜70%", en: "Thin cell wall, 50–70% digestibility", zh: "細胞壁薄，消化率達 50–70%" },
      crypto: { ja: "細胞壁が薄く、消化率 95%（18頁冊子では50%対90%）", en: "Thin cell wall, 95% digestibility (50% vs 90% in booklet)", zh: "細胞壁薄，消化率達 95%（冊子版記載為 50% 對 90%）" },
      spirulina: { ja: "細胞壁が薄く、消化率 80%", en: "Thin cell wall, 80% digestibility", zh: "細胞壁薄，消化率達 80%" }
    }
  ],

  /* ---------- 18-Page Monograph Data ---------- */
  monographPages: [
    {
      id: 1,
      badge: { ja: "表紙（PDF 1頁）", en: "Cover (PDF p.1)", zh: "封面（PDF 第1頁）" },
      printNum: "Cover",
      tocLabel: { ja: "表紙：クリプトモナダレスとPPARs", en: "Cover: Cryptomonadales and PPARs", zh: "封面：引藻與 PPARs" },
      title: {
        ja: "クリプトモナダレスと PPARs — 21世紀で最も有望な健康食品",
        en: "Cryptomonadales and PPARs — The Most Promising Health Food in the 21st Century",
        zh: "引藻與 PPARs — 21 世紀最有望之健康食品"
      },
      paragraphs: {
        ja: [
          "著者：蘇益仁（Ih-Jen Su）, MD, PhD",
          "教授・特別研究員／台湾・国家衛生研究院（National Health Research Institutes）臨床研究部門／台湾・台南",
          "P — Peroxisome（ペルオキシソーム）／ P — Proliferator（増殖因子）／ A — Activated（活性化）／ R — Receptors（受容体）"
        ],
        en: [
          "Author: Ih-Jen Su (蘇益仁), MD, PhD",
          "Professor and Distinguished Investigator, Division of Clinical Research, National Health Research Institutes, Tainan, Taiwan",
          "PPARs: Peroxisome Proliferator Activated Receptors"
        ],
        zh: [
          "著者：蘇益仁（Ih-Jen Su）醫學博士（MD, PhD）",
          "國家衛生研究院特聘研究員／成大醫學院臨床醫學研究所合聘教授／台灣・台南",
          "PPARs：Peroxisome Proliferator Activated Receptors（脂小體增生活化受體）"
        ]
      },
      figures: [],
      issues: {
        ja: ["原本表紙の「蘇益仁」は台湾『引藻與PPARs-中文 Booklet001.pdf』1〜2頁で確認し、日本語版表紙に併記。"],
        en: ["Chinese name 蘇益仁 verified from Taiwan Chinese Booklet p. 1–2."],
        zh: ["台灣中文手冊第 1–2 頁確認作者為「蘇益仁」並標註「國家衛生研究院特聘研究員、成大醫學院臨床醫學研究所合聘教授」。"]
      }
    },
    {
      id: 2,
      badge: { ja: "扉・奥付（PDF 2頁）", en: "Title / Imprint (PDF p.2)", zh: "書名頁（PDF 第2頁）" },
      printNum: "Imprint",
      tocLabel: { ja: "扉：著者所属・発行元", en: "Imprint: Author & Publisher", zh: "書名頁：作者與發行單位" },
      title: {
        ja: "クリプトモナダレスとPPARs — 21世紀で最も有望な健康食品",
        en: "Cryptomonadales and PPARs — The Most Promising Health Food in the 21st Century",
        zh: "引藻與 PPARs — 21 世紀最有望之健康食品"
      },
      paragraphs: {
        ja: [
          "蘇益仁（Ih-Jen Su）, MD, PhD",
          "教授・特別研究員・臨床研究部門・国家衛生研究院（National Health Research Institutes）・台湾・台南",
          "発行・頒布：国際引藻公司（International Cryptomonadales Company）・台湾・彰化"
        ],
        en: [
          "Ih-Jen Su, MD, PhD",
          "Professor and Distinguished Investigator, Division of Clinical Research, National Health Research Institutes, Tainan, Taiwan",
          "Published and distributed by International Cryptomonadales Company, Chang Hua, Taiwan"
        ],
        zh: [
          "蘇益仁（Ih-Jen Su）, MD, PhD",
          "國家衛生研究院特聘研究員・臨床研究組・成大醫學院臨床醫學研究所合聘教授・台灣台南",
          "發行・頒布：國際引藻公司（International Cryptomonadales Company）・台灣省彰化縣"
        ]
      },
      figures: [],
      issues: {
        ja: ["発行元「国際引藻公司」は中国語版裏表紙の「國際引藻公司」を日本語字体に統一して併記。"],
        en: ["Publisher name 國際引藻公司 verified on back cover (p. 17) of the Taiwan Chinese booklet."],
        zh: ["台灣中文版封底標示「引藻公司 發行／台灣省彰化縣」（國際引藻公司）。"]
      }
    },
    {
      id: 3,
      badge: { ja: "本文 p.1（PDF 3頁）", en: "Body p.1 (PDF p.3)", zh: "正文第1頁（PDF 第3頁）" },
      printNum: "p. 1",
      tocLabel: { ja: "栄養価と細胞構造（図1）", en: "Nutritional Value & Cell Morphology (Fig. 1)", zh: "營養價值與細胞構造（圖1）" },
      title: {
        ja: "クリプトモナダレスの栄養価：藻類の王者、21世紀で最も理想的な健康食品",
        en: "Nutritional Value of Cryptomonadales: King Species Among Algae, the Most Ideal Health Food in the 21st Century",
        zh: "引藻的營養價值：藻類之王，21 世紀最理想的健康食品"
      },
      paragraphs: {
        ja: [
          "クリプトモナダレス（Cryptomonadales）は、台湾・彰化で30年以上にわたり藻類を研究してきたInternational Chlorella Company会長のShun-Te Wang博士が、1995年に開発したクロレラ・ソロキニアーナ（Chlorella sorokiniana）の独特な種である。",
          "藻類は地球上で最も広く分布する植物であり、数千年にわたって食品として利用されてきた。藻類の中では、クロレラとスピルリナが、現在、人に利用されている2つの製品である。クロレラ・ピレノイドサ（Chlorella pyrenoidosa）種と比べて、クリプトモナダレスの細胞壁（図1）〔原文一部欠落〕、そのため、この製品はより容易かつ効率的に吸収され（50%対90%）、健康食品としての価値がさらに高くなっている。クリプトモナダレスは増殖して24時間でその数を倍増させることができ（図2）、企業は、穏やかな施肥条件下でのこの速い増殖の恩恵を受けることができる。"
        ],
        en: [
          "Cryptomonadales is a unique species of Chlorella sorokiniana developed by Dr. Shun-Te Wang, the Chairman of International Chlorella Company in 1995 after long term studies of algae for more than 30 years in Chang-Hwa, Taiwan.",
          "Algae are the most extensively distributed plants on the earth and have been used as food for thousands of years. Among the algae, chlorella and spirulina represent the two currently used products for human usage. Compared to the Chlorella pyrenoidosa species, Cryptomonadales cell wall (Figure 1) [source clause incomplete], and makes this product easier and efficient to be absorbed (50% VS 90%) and therefore, more valuable as a health food. Cryptomonadales can proliferate and double their numbers in 24 hours (Figure 2) and the enterprise can benefit from this fast growth under mild fertilizer conditions."
        ],
        zh: [
          "引藻（Cryptomonadales）是由在台灣彰化研究藻類逾 30 年之國際綠藻有限公司（International Chlorella Company）董事長王順德博士（Dr. Shun-Te Wang），於 1995 年開發之特殊品系（Chlorella sorokiniana）。",
          "藻類是地球上分佈最廣泛的植物，並且早在數千年前就被用來當成食物食用。在藻類中，人類最常食用的有綠藻及藍綠藻。與綠藻（Chlorella pyrenoidosa）相比，引藻少了細胞壁（英文原文該子句有語法缺漏，中文手冊記為「引藻少了細胞壁」）（圖一），使得引藻能更有效的被人體所吸收（50% 對 90%）且為良好的健康食品。引藻能在 24 小時內快速繁殖倍增（中文手冊記為「24 小時內快速的以 2 分裂方式繁殖」）（圖二），在溫和施肥條件下即有利於產業培養。"
        ]
      },
      figures: [
        {
          number: "1",
          image: "./assets/images/cell.png",
          caption: {
            ja: "図1．クリプトモナダレスの全体的な形態",
            en: "Figure 1. Gross morphology of Cryptomonadales",
            zh: "圖一：引藻細胞構造圖"
          },
          labels: {
            ja: ["液胞（vacuole）", "ミトコンドリア（mitochondria）", "核（nucleus）", "クロロフィル（chlorophyl）", "デンプン（starch）"],
            en: ["vacuole", "mitochondria", "nucleus", "chlorophyl", "starch"],
            zh: ["液泡", "粒線體", "細胞核", "葉綠體（葉綠素）", "澱粉粒"]
          }
        }
      ],
      issues: {
        ja: [
          "英文原文は『Compared to the Chlorella pyrenoidosa species, Cryptomonadales cell wall (Figure 1), and makes ...』となっており細胞壁の述語が欠落しているため、推測補完せず〔原文一部欠落〕と明記。",
          "中国語冊子（Booklet001.pdf p.3）では「與綠藻相比，引藻少了細胞壁」と表記。また台湾『糖尿病DM.pdf』p.5により International Chlorella Co., Ltd.＝國際綠藻有限公司、Shun-Te Wang＝王順德博士を確認。"
        ],
        en: [
          "Source English text has a syntactic gap after 'Cryptomonadales cell wall (Figure 1), and makes ...'; retained transparently without guessing.",
          "Taiwan Booklet001.pdf p.3 reads '引藻少了細胞壁'; 糖尿病DM.pdf p.5 confirms International Chlorella Co., Ltd. = 國際綠藻有限公司 and Dr. Shun-Te Wang = 王順德博士."
        ],
        zh: [
          "英文原版『Compared to the Chlorella pyrenoidosa species, Cryptomonadales cell wall (Figure 1), and makes ...』有缺句；中文版手冊第 3 頁則記載「與綠藻相比，引藻少了細胞壁」。",
          "「國際綠藻有限公司」與「王順德博士」漢字名稱經《糖尿病DM.pdf》第 5 頁確認。"
        ]
      }
    },
    {
      id: 4,
      badge: { ja: "本文 p.2（PDF 4頁）", en: "Body p.2 (PDF p.4)", zh: "正文第2頁（PDF 第4頁）" },
      printNum: "p. 2",
      tocLabel: { ja: "細胞分裂と主要栄養組成（図2）", en: "Cell Division & Core Nutrition (Fig. 2)", zh: "繁殖過程與主要營養素（圖2）" },
      title: {
        ja: "細胞分裂と三大栄養素・クロロフィル・微量元素",
        en: "Cell Division, Macronutrients, Chlorophyll & Trace Elements",
        zh: "細胞分裂過程與均衡營養成分"
      },
      paragraphs: {
        ja: [
          "クリプトモナダレスはタンパク質を最大60%という高い割合で含み、炭水化物（CHO）を14%、脂肪酸を8%含む。クリプトモナダレスでは、飽和脂肪酸、一価不飽和脂肪酸、多価不飽和脂肪酸が、米国栄養学会（American Nutrition Association）が推奨する0.8：1.5：1.0という最適な比率で組み合わされている。",
          "クリプトモナダレスは、藻類の中で最も高い最大4%というクロロフィル含有量を有し、セルロースも4%と豊富である。さらに、ビタミンA、ビタミンB群、ビタミンC、ビタミンEに富み、カルシウム（300mg %）、亜鉛（70mg %）、セレン（80mg%）も豊富である。これらすべてにより、クリプトモナダレスは21世紀で最も完全かつ理想的な健康食品となっている。"
        ],
        en: [
          "Cryptomonadales contains high percentages of protein for up to 60%, CHO of 14%, and fatty acid of 8%. Cryptomonadales has the optimal combination of saturated fatty acid, mono-unsaturated fatty acid, and poly-unsaturated fatty acid at the ratio of 0.8:1.5:1.0, as commended by American Nutrition Association.",
          "Cryptomonadales contains high contents of chlorophyll for up to 4%, the highest among algae, and rich in cellulose of 4%. Besides, Cryptomonadales contains rich vitamins A, B complex, C, and E, and rich in calcium (300mg %), Zinc (70mg %), Selenium (80mg%), all of which make Cryptomonadales the most complete and ideal health food for the 21st century."
        ],
        zh: [
          "引藻含有高達 60% 的蛋白質、14% 碳水化合物（CHO）及 8% 脂肪酸。其飽和脂肪酸、單元不飽和脂肪酸及多元不飽和脂肪酸比率為 0.8：1.5：1.0，符合美國營養學會推薦的理想組合。",
          "引藻富含葉綠素（最高達 4%，為藻類中最高）與纖維素（4%）。此外，引藻內也富含大量的維他命 A、B 群、C、E，以及鈣（300mg %／每百克）、鋅（70mg %／每百克）與硒（80mg%／每百克），使引藻成為 21 世紀最完整、最理想的健康食品。"
        ]
      },
      figures: [
        {
          number: "2",
          image: "./assets/images/division.png",
          caption: {
            ja: "図2．クリプトモナダレスの細胞分裂と有糸分裂",
            en: "Figure 2. Cell Division and Mitoses of Cryptomonadales",
            zh: "圖二：引藻由一分裂成四的繁殖過程簡圖（依序由 A 至 F）"
          },
          labels: { ja: ["A", "B", "C", "D", "E", "F"], en: ["A", "B", "C", "D", "E", "F"], zh: ["A", "B", "C", "D", "E", "F"] }
        }
      ],
      issues: {
        ja: [
          "カルシウム 300mg %、亜鉛 70mg %、セレン 80mg% は原文どおり保持。中国語原本（Booklet001.pdf p.4）は「300mg/百克」「70mg/百克」「80mg/百克」と表記。",
          "OCRで「215 century」と誤認されていた箇所は原画像で「21st century」を確認済み。"
        ],
        en: [
          "Mineral units (300mg %, 70mg %, 80mg%) are preserved verbatim; the Chinese booklet prints 'mg/百克' (mg per 100g).",
          "OCR artifact '215 century' verified as '21st century' in source scan."
        ],
        zh: [
          "英文版原文礦物質單位為「mg %」，台灣中文手冊第 4 頁及 119 頁專書第 12 頁對應為「mg/百克」（每 100 g 含量）。"
        ]
      }
    },
    {
      id: 5,
      badge: { ja: "本文 p.3（PDF 5頁）", en: "Body p.3 (PDF p.5)", zh: "正文第3頁（PDF 第5頁）" },
      printNum: "p. 3",
      tocLabel: { ja: "台湾衛生署認可とフィコシアニン（図3）", en: "Taiwan DOH License & Phycocyanin (Fig. 3)", zh: "健康食品認證與藻藍素（圖3）" },
      title: {
        ja: "台湾衛生署（Department of Health, Taiwan）がクリプトモナダレスに交付した初の「健康食品」認可証",
        en: "The First 'Health Food' Certificate to Cryptomonadales Licensed by the Department of Health, Taiwan",
        zh: "台灣衛生署核可引藻為健康食品，證實高濃度藻藍素含量"
      },
      paragraphs: {
        ja: [
          "クリプトモナダレスには、製品の安全性を保証するための一連の措置が講じられており、台湾政府による厳格な品質保証試験に合格している。2005年、クリプトモナダレスは台湾衛生署から、藻類製品として初めて「健康食品」の認可証を交付された（認可番号：健康食品第0066号）。",
          "クリプトモナダレスは高濃度のフィコシアニンを含有",
          "フィコシアニンは、抗ウイルス作用、抗酸化作用、がん予防など、さまざまな生物医学的作用が十分に確立されているタンパク質である。長庚大学（Chang-Gung University）医学部バイオテクノロジー学科の施信如（Shih）教授とJan教授による研究では、フィコシアニンがエンテロウイルスおよびインフルエンザウイルスの感染を阻害することが示されている。この研究室により、クリプトモナダレスにはフィコシアニンが豊富に含まれることが示されている（図3）。"
        ],
        en: [
          "Cryptomonadales has received a series of measures to assure the safety of the products and has passed the strict quality assurance test by the Taiwan government. In 2005, Cryptomonadales was licensed the first certificate of Health Food by the Department of Health, Taiwan (Licence No.: Health Food No. 0066), the first one among the algae products.",
          "Cryptomonadales Contains High Concentrations of Phycocyanin",
          "Phycocyanin is a protein with well-established varieties of biomedical effects including anti-virals, anti-oxidatives, and prevention of cancers. In a study by Professor Shih and Jan in the Department of Biotechnology, Chang-Gung University Medical School, phycocyanin has been shown to inhibit the infection of enteroviruses and influenza virus. Cryptomonadales has been shown to be rich in phycocyanin by this laboratory (Figure 3)."
        ],
        zh: [
          "引藻經由多項測試來確保其食品之安全性且通過台灣衛生署嚴格的品質測試。在 2005 年，引藻榮獲台灣衛生署核可為可降低膽固醇及血脂肪之健康食品（衛署健食字第 A00066 號），為台灣第一個於藻類中榮獲健康食品認證的產品。",
          "引藻含有高濃度的藻藍素（Phycocyanin）",
          "藻藍素是一種具備抗病毒、抗氧化及抗癌等生物醫學功能的蛋白質。長庚大學施信如教授（Prof. Shih）及 Jan 教授的研究指出，藻藍素可有效抑制腸病毒及流行性感冒病毒感染，並經該實驗室證實引藻富含此成分（圖三／圖四）。"
        ]
      },
      figures: [
        {
          number: "3",
          image: "./assets/images/spectrum.png",
          caption: {
            ja: "図3．クリプトモナダレスは、Crypto.錠剤（左パネル）と抽出物（右パネル）のいずれにもフィコシアニンを含有する。（データ提供：Chan EC／施信如（Shih SR）教授、長庚大学／Chang Gung Memorial University：英語原文表記）",
            en: "Figure 3. Cryptomonadales contains phycocyanin in both the Crypto. Tablets (left panel) and the extract (right panel). Data provided by Prof. Chan EC / Shih SR, Chang Gung Memorial University.",
            zh: "圖三（中文手冊圖四）：引藻錠劑（左，Sample A）與萃取液（右，Sample B）皆含藻藍素蛋白成分。（資料提供：長庚大學 Chan EC / 施信如教授）"
          },
          labels: {
            ja: ["試料A（左）：縦軸上端 1400 / ピーク 570 / 横軸 300, 400, 500, 600, 7", "試料B（右）：縦軸上端 2200 / ピーク 570.6 / 横軸 300〜800"],
            en: ["Sample A (left): peak 570, y-max 1400, x: 300, 400, 500, 600, 7", "Sample B (right): peak 570.6, y-max 2200, x: 300–800"],
            zh: ["Sample A：波峰 570、縱軸上端 1400", "Sample B：波峰 570.6、縱軸上端 2200、橫軸 300–800"]
          }
        }
      ],
      issues: {
        ja: [
          "左パネル横軸右端の『7』は原画像どおり（700へ推測補完せず）。",
          "英語原図の所属表記は『Chang Gung Memorial University』であり、本文の『Chang-Gung University Medical School』および中国語版の『長庚大學』と併記保持。"
        ],
        en: [
          "Rightmost x-axis label on left panel prints '7' rather than '700'; retained verbatim.",
          "Figure attribution prints 'Chang Gung Memorial University', whereas body text reads 'Chang-Gung University Medical School'."
        ],
        zh: [
          "中文手冊第 6 頁標示認證字號為「衛署健食字第 A00066 號」，英文版則寫為「Health Food No. 0066」。左圖橫軸最右刻度印為「7」。"
        ]
      }
    },
    {
      id: 6,
      badge: { ja: "本文 p.4（PDF 6頁）", en: "Body p.4 (PDF p.6)", zh: "正文第4頁（PDF 第6頁）" },
      printNum: "p. 4",
      tocLabel: { ja: "抗ウイルス作用・HVP試験（図4）", en: "Anti-Virus Effects & HVP Model (Fig. 4)", zh: "抗病毒效果與 HVP 動物實驗（圖4）" },
      title: {
        ja: "クリプトモナダレスの抗ウイルス作用",
        en: "Anti-Virus Effects of Cryptomonadales",
        zh: "引藻的抗病毒功效"
      },
      paragraphs: {
        ja: [
          "フィコシアニンを含む藻類は、ウイルスの複製を阻害できることが示されている。当研究室で実施した予備的研究では、クリプトモナダレスの抽出物は、ウサギモデルにおいてHerpes virus papio（HVP）のウイルス複製を予防的に阻害し（図4）、ウイルス感染時のサイトカインストームを抑制し、ウサギの死亡までの期間を有意に延長できることが明らかになった。クリプトモナダレスを摂取した多くの人は、摂取を始めてから何年もの間、インフルエンザにかからず健康であると述べている。"
        ],
        en: [
          "Algae containing phycocyanin have been shown to be able to inhibit viral replication. In the preliminary studies conducted by our laboratory, it revealed that the extract of Cryptomonadales can prophylactically inhibit the viral replication of Herpes virus papio (HVP) in a rabbit model (Figure 4), inhibit the cytokine storm in viral infection, and significantly delay the mortality of the rabbits. Many individuals who took Cryptomonadales claimed that they have been healthy without contracting flu for years since they took Cryptomonadales."
        ],
        zh: [
          "含藻藍素的藻類被證實能夠抑制病毒複製。在我們實驗室所進行的初步研究中顯示，引藻萃取液能預防性抑制 Herpesvirus papio（HVP）病毒在兔子體內的複製（圖四／中文手冊圖五），抑制病毒感染所引發的細胞激素風暴（cytokine storm），並顯著延緩兔子的死亡時間（中文手冊記為「降低兔子的死亡率」）。許多食用引藻者皆稱在食用後好幾年未罹患流感，惟這些效果仍有待未來進一步驗證。"
        ]
      },
      figures: [
        {
          number: "4",
          image: "./assets/images/hvp.png",
          caption: {
            ja: "図4．クリプトモナダレスは、Herpesvirus papio（HVP）感染動物モデルにおけるウイルス量を効果的に減少させることができる。",
            en: "Figure 4. Cryptomonadales can effectively reduce the viral load in an animal model of Herpesvirus papio (HVP) infection.",
            zh: "圖四（中文手冊圖五）：引藻能有效抑制 Herpesvirus papio（HVP）病毒在動物體內的複製。"
          },
          labels: {
            ja: ["縦軸：ウイルス量（copies/ml）0〜60000", "横軸：時間（日）d0〜d38", "PBS 64403 / 54409", "HVP 59603 / 66007", "Cryp 8d + HVP 59901 / 60503 / 55301", "HVP + Cryp 7d 59501 / 66503 / 60501"],
            en: ["Y: Viral load (copies/ml) 0–60000", "X: Time (day) d0–d38", "PBS 64403, 54409", "HVP 59603, 66007", "Cryp 8d + HVP 59901, 60503, 55301", "HVP + Cryp 7d 59501, 66503, 60501"],
            zh: ["縱軸：病毒量（copies/ml）0–60000", "橫軸：時間（日）d0–d38", "對照組 PBS 64403 / 54409", "病毒組 HVP 59603 / 66007", "Cryp 8d + HVP（3 隻）", "HVP + Cryp 7d（3 隻）"]
          }
        }
      ],
      issues: {
        ja: [
          "拡大画像で識別番号（PBS 64403/54409、HVP 59603/66007、Cryp 8d+HVP 59901/60503/55301、HVP+Cryp 7d 59501/66503/60501）を検証済み。",
          "本文は「Herpes virus papio」、図キャプションは「Herpesvirus papio」と綴りが異なる点をそのまま保持。"
        ],
        en: [
          "Animal IDs verified directly from high-resolution chart image.",
          "Body text prints 'Herpes virus papio' while caption prints 'Herpesvirus papio'."
        ],
        zh: [
          "英文版記載為「significantly delay the mortality」（顯著延緩死亡），台灣中文手冊第 8 頁寫為「降低兔子的死亡率」並註記「有待未來的驗證」。"
        ]
      }
    },
    {
      id: 7,
      badge: { ja: "本文 p.5（PDF 7頁）", en: "Body p.5 (PDF p.7)", zh: "正文第5頁（PDF 第7頁）" },
      printNum: "p. 5",
      tocLabel: { ja: "PPARsアゴニストと分子構造（図5）", en: "PPARs Agonists & Structure (Fig. 5)", zh: "PPARs 活性劑與分子結構（圖5）" },
      title: {
        ja: "PPARsアゴニスト：21世紀のメタボリックシンドローム、抗炎症、がんに対して最も有望な生物医学的分子",
        en: "PPARs Agonists: The Most Promising Biomedical Molecule for Metabolic Syndrome, Anti-Inflammation, and Cancer in the 21st Century",
        zh: "PPARs 活性劑：21 世紀調節代謝症候群、抗發炎及抗癌最耀眼的生醫分子"
      },
      paragraphs: {
        ja: [
          "20世紀におけるビタミンの役割と同様に、ペルオキシソーム増殖因子活性化受容体（PPARs）（図5）は、21世紀で最も重要な生物医学的分子になるであろう。PPARsにはα、β、γの3種類のアイソフォームがあり、脂質代謝、グルコース恒常性、抗炎症、免疫調節、細胞分化（がん）に関わる広範な転写調節機能を示す（図6）。PPARγアゴニストは、メタボリックシンドローム（糖尿病、肥満、高コレステロール血症、高血圧）を治療するために、武田薬廠（Takeda）およびGSKの製薬企業によって製品化されている。PPARsアゴニストの導入は、糖尿病および動脈硬化症の治療における大きな進歩であり、脳卒中や心筋梗塞などの心血管疾患の管理を有意に改善することが証明されている。関節リウマチ、乾癬、接触皮膚炎への臨床応用は現在研究中であり、予備的なデータは非常に有望である。in vitro（試験管内）および動物研究では、研究者らはさらに、PPARsアゴニストが乳がん、前立腺がん、大腸がんなど、いくつかの種類のヒトがんに対して顕著な効果を示すことを実証している。"
        ],
        en: [
          "Like the role of vitamins in the 20th century, PPARs (peroxisome proliferator-activated receptors) (Figure 5) will represent the most important biomedical molecules in the 21st century. PPARs have 3 isoforms of alpha, beta, and gamma and exhibit a wide spectrum of transcriptional functions for lipid metabolism, glucose homeostasis, anti-inflammation, immunoregulation, and cell differentiation (cancer) (Figure 6). The PPAR-gamma agonists have been commercially developed by Takeda and GSK Pharmaceutics to treat metabolic syndrome (diabetes mellitus, obesity, hyper-cholesterolemia, and hypertension). The introduction of PPARs agonists represents a major breakthrough in the treatment of diabetes mellitus and atherosclerosis, and has been proved to significantly improve the control of cardiovascular diseases like stroke and myocardial infarction. Clinical applications on rheumatoid arthritis, psoriasis, and contact dermatitis are now under study and preliminary data are quite promising. In the in vitro and animal studies, investigators have even demonstrated that PPARs agonists show dramatic effects on several types of human cancers such as cancers of breast, prostate, colon."
        ],
        zh: [
          "如同維他命在 20 世紀中之盛行，PPARs（脂小體增生活化受體，Peroxisome Proliferator Activated Receptors）（圖五／中文手冊圖六）已成為 21 世紀最重要的生醫分子。PPARs 有 α、β、γ 三型，分布在各不同組織，具脂質代謝、體內血糖調節、抗發炎、免疫調控及細胞分化（抗癌）等廣泛轉錄調控功能（圖六）。PPAR-γ 活性劑已被日本武田藥廠（Takeda）及 GSK 藥廠開發上市，用來治療代謝症候群患者（如：糖尿病、肥胖、高膽固醇血症、高血壓），在動脈硬化與中風、心肌梗塞等心血管疾病治療上具有重大突破。目前亦正進行類風濕性關節炎、牛皮癬及接觸性皮膚炎之臨床研究，初步數據顯示改善效果顯著；於體外及動物研究中，亦證實對乳癌、前列腺癌、結腸癌等具抑制效果。"
        ]
      },
      figures: [
        {
          number: "5",
          type: "svg-domain",
          caption: {
            ja: "図5．PPARの分子構造。A/B、C、D、E/Fの4つの主要ドメインがある。",
            en: "Figure 5. Molecular structure of PPAR. There are 4 major domains A/B, C, D, E/F.",
            zh: "圖五（中文手冊圖六）：PPAR 的分子結構，分為 4 個主要區域 A/B、C、D、E/F。"
          },
          labels: {
            ja: ["転写活性化機能1（AF-1）", "A/B", "D", "E/F", "転写活性化機能2（AF-2）"],
            en: ["AF-1", "A/B", "D", "E/F", "AF-2"],
            zh: ["AF-1（非配體依賴活化區）", "A/B", "D", "E/F", "AF-2（配體依賴活化區）"]
          }
        }
      ],
      issues: {
        ja: [
          "キャプションにはA/B、C、D、E/Fの4領域とあるが、原本の図5黒色領域内の「C」文字は不鮮明で判読不能だったため、PPTX再作図仕様（build.py）に従い可読ラベル（AF-1, A/B, D, E/F, AF-2）のみを描画している。（なお台湾119頁技術書 p.55–56 では C領域＝DNA結合ドメインと解説）"
        ],
        en: [
          "Caption lists 4 domains (A/B, C, D, E/F), but domain C is illegible in the dark band of the original scan; the vector reconstruction preserves the legible labels (AF-1, A/B, D, E/F, AF-2). (Note: the 119-page Taiwan book p. 56 separately defines C as the DNA-binding domain.)"
        ],
        zh: [
          "圖說載明有 A/B、C、D、E/F 四個主要區域，但英文原版印刷掃描圖中 C 區標籤因深色背景難以辨識，故此處向量圖忠實保留原圖可讀標籤（AF-1, A/B, D, E/F, AF-2）；另台灣 119 頁專書第 56 頁對 C 區（DNA 結合區）有完整說明。"
        ]
      }
    },
    {
      id: 8,
      badge: { ja: "本文 p.6（PDF 8頁）", en: "Body p.6 (PDF p.8)", zh: "正文第6頁（PDF 第8頁）" },
      printNum: "p. 6",
      tocLabel: { ja: "転写調節模式図と高濃度PPARs（図6）", en: "Transcriptional Regulation & CE3-3 (Fig. 6)", zh: "轉錄調控機制與高含量 PPARs（圖6）" },
      title: {
        ja: "クリプトモナダレスはPPARsアゴニストを高レベルで含有",
        en: "Cryptomonadales Contains High Levels of PPARs Agonists",
        zh: "引藻含有高濃度的 PPARs 活性劑"
      },
      paragraphs: {
        ja: [
          "台湾の国家衛生研究院（National Health Research Institutes）生技製薬組（Division of Biotechnology and Pharmaceutics）が実施した研究において、クリプトモナダレスには高いPPARγアゴニスト活性があることが示され（図7）、メタボリックシンドロームに対する製品となる可能性があるとされた。脂肪細胞株を用いた試験では、PPARsの抽出物は、PPARsアゴニスト化合物であるトログリタゾンと同様の様式で脂肪滴形成を誘導できる（図8）。この研究では、画分3-3がPPARγ活性の有効成分であり、その濃度および生物活性は薬剤トログリタゾンと同等であることが示された。さらに分析した結果、CE3-3画分には、パルミチン酸（43%）、リノレン酸（8.8%）、リノレン酸（4%）、オレイン酸（10%）、ステアリン酸（2,6%）を含む10種類の脂肪酸成分が含まれることが明らかになった。このC3-3画分における脂肪酸の比率は、健康にとって理想的な脂肪酸の組み合わせに合致している。"
        ],
        en: [
          "In a study conducted by the Division of Biotechnology and Pharmaceutics, National Health Research Institutes, Taiwan, Cryptomonadales was demonstrated to contain high agonistic activities of PPAR-gamma (Figure 7), and could be a potential product for metabolic syndrome. By testing on the adipocyte cell line, the extract of PPARs [sic] can induce fat droplet formation in a manner like the PPARs agonist compound, troglitazone (Figure 8). Fraction 3-3 in their study was shown to be the effective component for PPAR-gamma activities with a concentration and bioactivities equivalent to the drug troglitazone. Further analyses revealed that the CE3-3 fraction contains 10 components of fatty acid including palmitic acid (43%), linolenic acid (8.8%), linolenic acid (4%), oleic acid (10%), stearic acid (2,6%). The ratio of fatty acid in this C3-3 fraction meets the ideal combination of fatty acids for health."
        ],
        zh: [
          "在國家衛生研究院生技製藥組（中文手冊載明趙宇生主任帶領研究）進行的研究中，證實引藻富含高活性之 PPAR-γ 活性分子（圖七），對代謝症候群具有良好應用潛力。根據對 3T3-L1 脂肪前驅細胞所做的測試，引藻萃取液能誘導脂肪小體分化，其作用與 PPAR-γ 活性藥物 troglitazone 相似（圖八）。研究顯示萃取區段 CE-3-3（原文亦出現 fraction 3-3 / C3-3 寫法）為主要有效成分，其生物活性與 troglitazone 相當。進一步光譜與層析分析顯示，CE-3-3 含有 10 種脂肪酸成分，中文手冊及 119 頁專書（p.49, 52）明確列為棕櫚酸 palmitic acid（43% / 43.6%）、亞麻油酸 linoleic acid（8.8%）、次亞麻油酸 linolenic acid（4%）、油酸 oleic acid（10%）、硬脂酸 stearic acid（2.6%）等（英文版原件將 8.8% 誤複印為 linolenic acid）。"
        ]
      },
      figures: [
        {
          number: "6",
          type: "svg-mechanism",
          caption: {
            ja: "図6．脂質代謝、グルコース調節、抗炎症、細胞分化（がん）における、PPARsアゴニストによる転写調節を示す模式図。",
            en: "Figure 6. Diagram showing the transcriptional regulation by PPARs agonists in lipid metabolism, glucose regulation, anti-inflammation, and cell differentiation (cancer).",
            zh: "圖六（中文手冊圖七）：PPARs 活性劑對於脂質代謝、體內血糖調節、抗發炎性及細胞分化之轉錄調控機制圖。"
          },
          labels: {
            ja: ["グリタゾン類・フィブラート系薬剤・脂肪酸", "PPAR / RXR（転写活性化）", "標的遺伝子：脂質代謝／グルコース恒常性／細胞分化", "PPAR → NF-κB / AP-1 / STAT / NFAT 抑制（転写抑制）→ 抗炎症作用"],
            en: ["Glitazones / Fibrates / Fatty acids", "PPAR / RXR → Target gene (Trans-activation)", "NF-κB / AP-1 / STAT / NFAT → -RE (Trans-repression)", "Anti-inflammatory properties"],
            zh: ["Glitazones / Fibrates / Fatty acids", "PPAR / RXR 結合 PPRE 轉錄活化（脂質代謝、血糖恆定、細胞分化）", "抑制 NF-κB / AP-1 / STAT / NFAT 轉錄抑制（抗發炎作用）"]
          }
        }
      ],
      issues: {
        ja: [
          "原文の「the extract of PPARs」「linolenic acid (8.8%), linolenic acid (4%)」「2,6%」および画分名の揺れ（fraction 3-3 / CE3-3 / C3-3）は忠実に保持。（なお台湾『引藻與 PPAR.pdf』p.49では8.8%が linoleic acid（リノール酸）であることが確認できる。）"
        ],
        en: [
          "Preserves source anomalies ('extract of PPARs', repeated 'linolenic acid' at 8.8% and 4%, comma decimal '2,6%', and fraction 3-3 / CE3-3 / C3-3 variants). Taiwan monograph p. 49 clarifies 8.8% is linoleic acid."
        ],
        zh: [
          "英文版重複印刷兩次 linolenic acid 且誤印為 extract of PPARs、2,6%；對照台灣中文手冊第 10–11 頁與 119 頁專書第 49 頁，8.8% 實為 linoleic acid（亞油酸／亞麻油酸）。"
        ]
      }
    },
    {
      id: 9,
      badge: { ja: "本文 p.7（PDF 9頁）", en: "Body p.7 (PDF p.9)", zh: "正文第7頁（PDF 第9頁）" },
      printNum: "p. 7",
      tocLabel: { ja: "SPA法・3T3-L1細胞試験（図7・8）", en: "SPA Assay & 3T3-L1 Cells (Figs. 7–8)", zh: "SPA 結合活性與脂肪細胞試驗（圖7・8）" },
      title: {
        ja: "PPAR-γ 活性の競合的SPA評価および3T3-L1細胞株試験",
        en: "Competitive SPA Assay and 3T3-L1 Cell Line Evaluation of PPAR-γ Activity",
        zh: "各分離區段 PPAR-γ 結合活性（SPA）與 3T3-L1 細胞分化實驗"
      },
      paragraphs: {
        ja: [
          "本ページは図7および図8の実験結果で構成されている。なお、台湾『引藻與 PPAR.pdf』（46頁）によれば、この競合的SPA法では、0%が標識リガンド[3H]BRL49653の結合を完全に置換したこと（＝最大のPPAR-γ結合活性）を意味し、100%（DMSO対照）が結合置換なしを意味するため、棒グラフで最も低い値を示すCE-3およびCE-3-3が最も高い結合活性を示す。"
        ],
        en: [
          "This page presents Figures 7 and 8. Note from the Taiwan 119-page monograph (p. 46): in this competitive SPA assay, 0% represents complete displacement of [3H]BRL49653 from GST-PPAR-γ (highest binding affinity), whereas 100% (DMSO control) indicates no displacement—explaining why the shortest bars (CE 3 and CE 3-3) represent the strongest activity."
        ],
        zh: [
          "本頁呈現圖七（SPA 結合活性試驗）與圖八（3T3-L1 脂肪細胞分化顯微鏡影像）。依據台灣 119 頁專書第 46 頁說明，SPA 實驗中 0% 代表測試樣品完全取代 [3H]BRL49653 與 GST-PPARγ 蛋白之結合（即結合能力最強），100%（DMSO 控制組）代表無法取代，故柱狀圖最低的 CE-3 與 CE-3-3 為結合活性最佳之區段。"
        ]
      },
      figures: [
        {
          number: "7",
          image: "./assets/images/spa.png",
          caption: {
            ja: "図7．各画分におけるPPAR-γ活性を、競合的SPA法で測定した。（a）画分CE-3が最も高い活性を示した。（b）では、画分CE3をさらに分離したところ、CE3-3が特異的なPPAR-γ活性を示す主要画分であることが明らかになった。",
            en: "Figure 7. Activities of PPAR-gamma in each fraction was assayed by a competitive SPA method. (a) Fraction CE-3 showed the highest activity. In panel (b), fraction CE3 was further separated and CE3-3 revealed the key fraction showing specific PPAR-gamma activities.",
            zh: "圖七（中文手冊圖八）：引藻萃取液各分離區段對 PPARs 結合活性（SPA）。(a) CE-3 段活性最高；(b) 進一步將 CE-3 分離後顯示 CE-3-3 活性最佳。"
          },
          labels: {
            ja: ["左：縦軸 % (0〜200) / 横軸 CE 1〜CE 8", "右：縦軸 % (0〜100) / 横軸 CE 3-1〜CE 3-6"],
            en: ["Left: % (0–200), CE 1–CE 8", "Right: % (0–100), CE 3-1–CE 3-6"],
            zh: ["左圖：CE 1–CE 8 (0–200%)", "右圖：CE 3-1–CE 3-6 (0–100%)"]
          }
        },
        {
          number: "8",
          image: "./assets/images/cells.png",
          caption: {
            ja: "図8．クリプトモナダレスのPPAR-γ活性を、3T3-L1細胞株を用いてさらに評価した。C／D／Eのクリプトモナダレス抽出物は、陽性対照のトログリタゾン（B）と比較して顕著な活性を示した。Aは陰性対照である。",
            en: "Figure 8. The PPAR-gamma activities in the Cryptomonadales were further evaluated by the 3T3-L1 cell line. The extract of Cryptomonadales in panel C/D/E showed significant activities as compared to the positive control of Troglitazone (B). Panel A is a negative control.",
            zh: "圖八（中文手冊圖九）：引藻內的 PPAR-γ 活性藉由 3T3-L1 脂肪前驅細胞鑑定。A 為陰性對照組，B 為陽性對照 Troglitazone，C/D/E 引藻萃取液均展現顯著脂肪分化活性。"
          },
          labels: {
            ja: ["A：陰性対照", "B：トログリタゾン（陽性対照）", "C・D・E：クリプトモナダレス抽出物", "F：原本説明記載なし"],
            en: ["A: Negative control", "B: Troglitazone (+ control)", "C / D / E: Cryptomonadales extract", "F: Undocumented in caption"],
            zh: ["A：陰性對照", "B：Troglitazone 陽性對照", "C / D / E：引藻萃取液", "F：原圖存在但圖說未描述"]
          }
        }
      ],
      issues: {
        ja: [
          "原本キャプションの綴り誤り（assyed / spesific）は意味を正確に訳出。",
          "図8のFパネルは画像内に存在するが原本キャプションに条件説明がないため、推測で追記していない。"
        ],
        en: [
          "Original typos 'assyed' and 'spesific' normalized in translation notes.",
          "Panel F appears in Figure 8 but has no condition description in the source caption."
        ],
        zh: [
          "圖八包含 F 子圖，但無論中英文手冊圖說皆未說明 F 之實驗條件，故保留原貌不予臆測補寫。"
        ]
      }
    },
    {
      id: 10,
      badge: { ja: "本文 p.8（PDF 10頁）", en: "Body p.8 (PDF p.10)", zh: "正文第8頁（PDF 第10頁）" },
      printNum: "p. 8",
      tocLabel: { ja: "高コレステロール血症・糖尿病試験（図9A）", en: "Cholesterol & Type II Diabetes Trial (Fig. 9A)", zh: "高膽固醇與二型糖尿病臨床觀察（圖9A）" },
      title: {
        ja: "クリプトモナダレスの予備的臨床試験で、高コレステロール血症および2型糖尿病に対する劇的な効果が明らかになった",
        en: "Pilot Clinical Trials of Cryptomonadales Revealed Dramatic Effects on Hypercholesterolemia and Type II Diabetes Mellitus",
        zh: "引藻初步臨床試驗顯示對高膽固醇血症及第二型糖尿病具顯著效果"
      },
      paragraphs: {
        ja: [
          "当研究室で行った別の研究では、クリプトモナダレスが肝臓においてPPAR-αに対する高いアゴニスト活性を有することが、データからさらに明らかになった。クリプトモナダレスに含まれるPPARアゴニストまたはリガンドが、高コレステロール血症および糖尿病に対するその医学的効果を説明するのかもしれない。",
          "30人を対象とした予備的研究では、クリプトモナダレス30錠（0.2gm／錠）により、1か月の摂取でコレステロールおよび低密度リポタンパク質（LDL）の値を15%低下させることができた（図9）。この30人のうち、糖尿病を有する6人中4人で血糖値の管理に改善がみられた。1年間の長期追跡では、糖尿病の指標である糖化ヘモグロビンが、平均10%から、ほぼ正常な水準である7%へと低下した。"
        ],
        en: [
          "In a separate study conducted in our laboratory, the data further revealed that Cryptomonadales contains high agonistic activities for PPAR-alpha in liver. The contents of PPARs agonists or ligands in Cryptomonadales may explain its medical effects on hypercholesterolemia and diabetes mellitus.",
          "On a pilot study on 30 individuals, 30 tablets (0.2gm/tablet) of Cryptomonadales could reduce the levels of cholesterol and low-density lipoprotein (LDL) by 15% at one month of usage (Figure 9). Among the 30 persons, 4 of 6 who had diabetes mellitus showed improvement of their control of blood glucose level. On long-term follow-up of one year, the glycosylated hemoglobin, an indicator of diabetes mellitus, decreased from an average of 10% to an almost normal level of 7%."
        ],
        zh: [
          "在我們實驗室的進一步研究中顯示，引藻富含高活性之 PPAR-α 分子，對肝臟脂質代謝具重要功能，這也許能解釋引藻對高膽固醇血症與糖尿病的調理功效。",
          "在初步臨床觀察研究中，針對 30 位受測者每天服用 30 粒引藻片（0.2 克／錠），一個月後顯示膽固醇與低密度脂蛋白（LDL）降低了 15%（圖九／中文手冊圖三）。其中 6 位糖尿病患者中有 4 位血糖控制獲得改善；在長期追蹤中（英文版記為一年，中文手冊第 6 頁記為六個月），糖尿病指標「糖化血色素（glycosylated Hgb）」從平均 10% 明顯降低至接近標準值的 7%（中文手冊印為 10mg% 降至 7mg%）。"
        ]
      },
      figures: [
        {
          number: "9A",
          image: "./assets/images/chol.png",
          caption: {
            ja: "図9．クリプトモナダレス30錠を摂取した人における、摂取前、摂取開始2週後および4週後の血中コレステロール値（A）ならびに低密度リポタンパク質（LDL）値（B）の経時的変化。クリプトモナダレスの摂取中止から1か月後には、血中コレステロール値およびLDL値は摂取前の値に戻った。",
            en: "Figure 9. Dynamic changes of blood levels of cholesterol (A) and low density lipoprotein (LDL) (B) in individuals receiving 30 tablets of Cryptomonadales before and after usage for 2, 4 weeks, and returning to baseline one month after withdrawal.",
            zh: "圖九(A)（中文手冊圖三(A)）：服用 30 粒引藻片於服用前、兩週、四週及停用一個月後血中膽固醇（mg/ml）之動態變化；停用後膽固醇回升至接近服用前數值。"
          },
          labels: {
            ja: ["A. コレステロール（mg/ml）", "目盛：165〜215", "横軸：摂取前・2週後・4週後・中止後"],
            en: ["A. Cholesterol (mg/ml)", "Y-axis: 165–215", "X-axis: before, 2 weeks, 4 weeks, after"],
            zh: ["A. 膽固醇 Cholesterol (mg/ml)", "縱軸：165–215", "橫軸：before, 2 weeks, 4 weeks, after"]
          }
        }
      ],
      issues: {
        ja: [
          "縦軸の『mg/ml』は画像・原本どおり保持（mg/dLへの黙示変換は行っていない）。錠剤重量は『0.2gm／錠』を保持。"
        ],
        en: [
          "Y-axis unit 'mg/ml' and tablet notation '0.2gm/tablet' are preserved exactly as printed in the original source."
        ],
        zh: [
          "圖表縱軸原單位為「mg/ml」，保留原貌未擅自改為 mg/dL。另英文版寫追蹤 1 年（10% 降至 7%），台灣中文手冊第 6 頁寫長期 6 個月（10mg% 降至 7mg%）。"
        ]
      }
    },
    {
      id: 11,
      badge: { ja: "本文 p.9（PDF 11頁）", en: "Body p.9 (PDF p.11)", zh: "正文第9頁（PDF 第11頁）" },
      printNum: "p. 9",
      tocLabel: { ja: "LDL変化・乾癬と関節炎試験（図9B）", en: "LDL Changes & Psoriasis Trial (Fig. 9B)", zh: "LDL 變化與乾癬／關節炎試驗（圖9B）" },
      title: {
        ja: "乾癬および乾癬性関節炎に関する予備的試験",
        en: "Pilot Trial on Psoriasis and Psoriatic Arthritis",
        zh: "乾癬（牛皮癬）及乾癬性關節炎之初步臨床試驗"
      },
      paragraphs: {
        ja: [
          "PPAR-γアゴニスト薬であるトログリタゾンの試験で、乾癬患者の一部に皮膚病変および関節炎の改善がみられるという予期しない知見が得られた。この予期しない知見を受けて、同社はPPARアゴニストの抗炎症作用および免疫調節作用の可能性に着目した。この効果は、PPARアゴニストがNFκBシグナルを阻害することにより、サイトカインである腫瘍壊死因子（TNF）-αを抑制することによると確認されている。PPARアゴニストは、ウイルス感染や免疫異常のような炎症性の状態において、T細胞およびマクロファージの活性化を劇的に抑制する効果を示すことが明らかにされている。",
          "これらの観察に基づき、難治性乾癬患者7人にクリプトモナダレス30錠を投与した。1か月の摂取後、患者4人で関節炎スコアの有意な改善がみられた（図10）。クリプトモナダレス抽出物は、U937細胞株を用いたin vitro試験でも、TNF-α分泌の有意な抑制を示した"
        ],
        en: [
          "Based on the unexpected findings from the trial of the PPAR-gamma agonistic drug, troglitazone, some patients with psoriasis showed improvement of their skin lesions and arthritis. These unexpected findings led the company to consider the potential effects of PPARs agonists in anti-inflammation and immunomodulation. This effect has been confirmed to be due to the inhibition of cytokine tumor necrosis factor (TNF)-alpha by PPARs agonists via the inhibition of NFκB signals. PPARs agonists have been shown to exhibit dramatic effects in the suppression of T cell and macrophage activation in inflammatory conditions like virus infection and immune disorders.",
          "Based on these observations, we gave 30 tablets of Cryptomonadales to 7 individuals with refractory psoriasis. After taking it for one month, 4 of the patients showed significant improvement of the arthritis scores (Figure 10). The extract of Cryptomonadales also showed significant inhibition of TNF-alpha secretion using the U937 cell line in in vitro studies"
        ],
        zh: [
          "在過去 PPAR-γ 活性藥物 troglitazone 的臨床試驗中意外發現，部分牛皮癬（乾癬）患者的皮膚病變及關節炎獲得改善，這促使我們探索 PPARs 活性劑在抗發炎與免疫調控的潛力。研究證實此效果來自 PPARs 活性劑抑制 NFκB 訊息路徑，進而抑制腫瘤壞死因子（TNF）-α 等發炎性細胞激素分泌，並抑制病毒感染及免疫失調狀態下的 T 細胞與巨噬細胞活化。",
          "基於上述觀察（中文手冊第 11 頁註明為成大醫院皮膚科李玉雲教授執行的試驗，該頁記為 6 名病患），英文版記載給予 7 名頑固性乾癬病患每日服用 30 粒引藻片，一個月後有 4 名病患的關節炎症狀獲得顯著改善（圖十）。此外，體外（in vitro）試驗中，引藻萃取液亦能顯著抑制 U937 單核球／巨噬細胞株分泌 TNF-α（接續次頁圖十一）。"
        ]
      },
      figures: [
        {
          number: "9B",
          image: "./assets/images/ldl.png",
          caption: {
            ja: "図9（続き）．B. 低密度リポタンパク質（LDL）（mg/ml）",
            en: "Figure 9 (cont.). B. Low density lipoprotein (LDL) (mg/ml)",
            zh: "圖九（續）：B. 低密度脂蛋白（LDL）（mg/ml）"
          },
          labels: {
            ja: ["B. LDL（mg/ml）", "目盛：85〜140（5刻み）", "横軸：摂取前・2週後・4週後・中止後"],
            en: ["B. LDL (mg/ml)", "Y-axis: 85–140 (step 5)", "X-axis: before, 2 weeks, 4 weeks, after"],
            zh: ["B. LDL (mg/ml)", "縱軸：85–140（每格 5）", "橫軸：before, 2 weeks, 4 weeks, after"]
          }
        }
      ],
      issues: {
        ja: [
          "本文は「7人に投与・1か月後」とする一方、次ページ図10説明は「6人・2〜3週間」と記載。相互の数値不整合をそのまま保持。"
        ],
        en: [
          "Body text states 7 patients for 1 month, whereas Figure 10 caption on the next page states 6 patients for 2–3 weeks; preserved without silent alteration."
        ],
        zh: [
          "英文版正文寫 7 位病患／1 個月，下頁圖十圖說寫 6 位病患／2–3 週；台灣中文手冊第 11 頁則正文與圖說均記載成大醫院皮膚科李玉雲教授針對 6 名病患試驗。"
        ]
      }
    },
    {
      id: 12,
      badge: { ja: "本文 p.10（PDF 12頁）", en: "Body p.10 (PDF p.12)", zh: "正文第10頁（PDF 第12頁）" },
      printNum: "p. 10",
      tocLabel: { ja: "関節炎スコア・TNF-α抑制（図10・11）", en: "Arthritis Score & TNF-α Inhibition (Figs. 10–11)", zh: "關節炎分數與 TNF-α 抑制實驗（圖10・11）" },
      title: {
        ja: "乾癬・関節炎の経時推移（図10）およびU937細胞TNF-α抑制（図11）",
        en: "Psoriasis/Arthritis Response (Fig. 10) & U937 TNF-α Suppression (Fig. 11)",
        zh: "乾癬性關節炎治療反應（圖10）與 U937 細胞 TNF-α 抑制（圖11）"
      },
      paragraphs: {
        ja: [
          "（図11）。したがって、クリプトモナダレス抽出物は、NFκBの抑制を介してTNK-αを調節することにより、乾癬を改善する可能性があると、私たちは推測している。"
        ],
        en: [
          "(Figure 11). Therefore, we speculate that the extract of Cryptomonadales may ameliorate the psoriasis through the regulation of TNK-alpha [sic] through the suppression of NFκB."
        ],
        zh: [
          "（圖十一）。因此，我們推測引藻萃取液可能透過抑制 NFκB 而調控 TNF-α（英文原文印刷為 TNK-α）之分泌，進而改善乾癬與發炎反應。"
        ]
      },
      figures: [
        {
          number: "10",
          image: "./assets/images/psoriasis.png",
          caption: {
            ja: "図10．乾癬および関節炎を有する患者6人が、クリプトモナダレス30錠を2～3週間摂取した後の治療反応。",
            en: "Figure 10. Therapeutic response of 6 patients with psoriasis and arthritis after taking 30 tablets of Cryptomonadales for 2–3 weeks.",
            zh: "圖十：6 名牛皮癬及關節炎患者服用 30 粒引藻片 2–3 週（圖中曲線追蹤至約 17 週）之治療反應分數。"
          },
          labels: {
            ja: ["縦軸：スコア（0〜15）", "横軸：時間（週：0〜20）"],
            en: ["Y: Score (0–15)", "X: Time (week: 0–20)"],
            zh: ["縱軸：Score (0–15)", "橫軸：Time (week: 0–20)"]
          }
        },
        {
          number: "11",
          image: "./assets/images/tnf.png",
          caption: {
            ja: "図11．クリプトモナダレス抽出物は、TPAで誘導したU937細胞によるサイトカインTNF-αの分泌を抑制することができる。",
            en: "Figure 11. Cryptomonadales extract can suppress the secretion of cytokine TNF-alpha by TPA-induced U937 cells.",
            zh: "圖十一：引藻萃取液能抑制 TPA（及 LPS）誘發之 U937 細胞株分泌發炎細胞激素 TNF-α。"
          },
          labels: {
            ja: ["縦軸：TNFα（pg/ml）0〜120", "横軸：-24hr 〜 8hr", "凡例：TPA+LPS / TPA+LPS+pretreat引 / TPA+LPS+引 / TPA+引", "注記：原図の試料記号は繁体字の「引」（引藻の略号）と判読できる"],
            en: ["Y: TNFα (pg/ml) 0–120", "X: -24hr to 8hr", "Legend: TPA+LPS, TPA+LPS+pretreat引, TPA+LPS+引, TPA+引", "Note: The ambiguous glyph in the English scan is the Chinese character 「引」 (short for 引藻)"],
            zh: ["縱軸：TNFα (pg/ml) 0–120", "橫軸：-24hr 至 8hr", "圖例：TPA+LPS、TPA+LPS+pretreat引、TPA+LPS+引、TPA+引（「引」為引藻簡稱）"]
          }
        }
      ],
      issues: {
        ja: [
          "本文中の『TNK-α』は原本画像でも明記されており、TNF-αへ黙って変更せず保持。",
          "図11（tnf.png）の凡例・矢印中の不明記号は、PPTX作成時は判読未確定としていたが、高解像度原図（tnf.png）を直接確認すると「引」（引藻の略）の字体であることが明確に読み取れる。"
        ],
        en: [
          "Body text prints 'TNK-alpha' (preserved verbatim).",
          "Direct visual inspection of tnf.png confirms the previously ambiguous symbol next to pretreat/TPA+ is the Chinese character 「引」 (abbreviation for 引藻 / Cryptomonadales)."
        ],
        zh: [
          "英文版印為 TNK-alpha（保留原註）；圖十一原始圖檔（tnf.png）可見圖例符號為繁體中文「引」字（引藻縮寫），例如 TPA+LPS+pretreat引、TPA+引。"
        ]
      }
    },
    {
      id: 13,
      badge: { ja: "本文 p.11（PDF 13頁）", en: "Body p.11 (PDF p.13)", zh: "正文第11頁（PDF 第13頁）" },
      printNum: "p. 11",
      tocLabel: { ja: "がん研究と皮膚発がんモデル（図12）", en: "Cancer Research & DMBA Model (Fig. 12)", zh: "癌症應用與 DMBA 皮膚癌模式（圖12）" },
      title: {
        ja: "がんにおけるクリプトモナダレスおよびPPARアゴニストの利用の可能性",
        en: "The Potential Use of Cryptomonadales and PPARs Agonists in Cancer",
        zh: "引藻及 PPARs 活性劑在癌症上的可能應用"
      },
      paragraphs: {
        ja: [
          "PPARアゴニストに関する最も期待の高まる観察結果は、乳がん、大腸がん、前立腺がんなど、数種類のヒトのがんの治療に対する潜在的な効果に関するものであろう。PPARアゴニストは、多種類のヒトがん細胞において、細胞分化とアポトーシスを誘導することができる。この効果の分子機構は、まだ不明である。DMBAで誘導する実験的皮膚発がんモデルを用いた私たちの初期の研究では、クリプトモナダレス抽出物の塗布により、皮膚乳頭腫の発生を効果的に減少させることができた（図12）。さらに、この抽出物は、Huh-7、Chang liver、Hep-G2など、いくつかの肝がん細胞株のアポトーシスを有意に誘導することができる。これらの観察結果は予備的なものであり、今後確認する必要がある。"
        ],
        en: [
          "The most exciting observations for PPARs agonists will be on their potential effects on the treatment of several types of human cancers such as breast cancer, colon cancer, and prostate cancers. PPAR agonists can induce cell differentiation and apoptosis in many types of human cancer cells. The molecular mechanism for this effect is still unknown. In our early study using the experimental carcinogenesis of skin induced by DMBA, the application of Cryptomonadales extract can effectively reduce the development of skin papilloma (Figure 12). Furthermore, the extract can significantly induce the apoptosis of several hepatoma cell lines such as Huh-7, Chang liver, and Hep-G2. These observations are preliminary and remain to be confirmed in the future."
        ],
        zh: [
          "最令人振奮的研究觀察莫過於 PPARs 活性劑對乳癌、大腸癌、前列腺癌等多種人類癌症的潛在治療功效。PPAR 活性劑能誘導多種人類癌細胞分化與細胞凋亡（自殺），其確切分子機制仍有待闡明。在我們先前使用化學致癌物 DMBA 誘導小鼠皮膚乳頭瘤（圖十二標示為皮膚癌）之動物實驗中，塗抹引藻萃取液能有效減少皮膚腫瘤的發生（圖十二）。此外，該萃取液能顯著誘導 Huh-7、Chang liver 及 Hep-G2 等多種肝癌細胞株凋亡。這些觀察尚屬初步階段，有待日後進一步臨床試驗確認。"
        ]
      },
      figures: [
        {
          number: "12",
          image: "./assets/images/mice.png",
          caption: {
            ja: "図12．クリプトモナダレスは、マウスにおけるDMBA誘導皮膚がんを有意に予防することができる。左：DMBAとTPAを使用し、クリプトモナダレスを使用しなかったもの。右：DMBAとTPAを使用し、クリプトモナダレスを塗布したもの。",
            en: "Figure 12. Cryptomonadales can significantly prevent the DMBA-induced skin cancers in mice. Left: DMBA plus TPA without Cryptomonadales; Right: DMBA plus TPA with Cryptomonadales application.",
            zh: "圖十二：在小鼠試驗中，引藻能有效預防由 DMBA 誘發的皮膚癌。左圖：DMBA＋TPA（未用引藻）；右圖：DMBA＋TPA＋塗抹引藻萃取液。"
          },
          labels: {
            ja: ["左：DMBA＋TPA（クリプトモナダレスなし）", "右：DMBA＋TPA（クリプトモナダレスを塗布）"],
            en: ["Left: DMBA + TPA (control)", "Right: DMBA + TPA + Cryptomonadales"],
            zh: ["左圖：DMBA+TPA 對照組", "右圖：DMBA+TPA+引藻塗布組"]
          }
        }
      ],
      issues: {
        ja: [
          "本文は「皮膚乳頭腫（skin papilloma）」、図12説明は「皮膚がん（skin cancers）」と区別しており、原文どおり保持。またChang liverを肝がん細胞株に含む記述および「予備的であり今後確認が必要」の限定を保持。"
        ],
        en: [
          "Body text says 'skin papilloma' while Figure 12 caption says 'skin cancers', and lists 'Chang liver' among hepatoma lines; retained with the original 'preliminary and remain to be confirmed' qualifier."
        ],
        zh: [
          "正文記載「皮膚乳頭腫（skin papilloma）」，圖說記載「皮膚癌」；並保留「初步階段，有待日後確認」之學術保留語氣。"
        ]
      }
    },
    {
      id: 14,
      badge: { ja: "本文 p.12（PDF 14頁）", en: "Body p.12 (PDF p.14)", zh: "正文第12頁（PDF 第13頁）" },
      printNum: "p. 12",
      tocLabel: { ja: "要約と結論", en: "Summary and Conclusion", zh: "總結與結論" },
      title: {
        ja: "要約と結論",
        en: "Summary and Conclusion",
        zh: "結論"
      },
      paragraphs: {
        ja: [
          "以上に示したデータと知見は、クリプトモナダレスが、数千年前から人間に必要な栄養成分をすべて含む、他のクロレラやスピルリナの種よりもはるかに優れた最も理想的な藻類種であるだけでなく、近年の研究で、フィコシアニンやPPARアゴニストなどの貴重な成分を含むことも確認されていることを示している。これらはいずれも、21世紀に最も期待される必須の栄養成分である。この貴重な藻類種を私たちが保有できることは、特別な恵みであろう。私は、クリプトモナダレスが21世紀に最も広く普及する健康食品になると信じている。"
        ],
        en: [
          "The data and findings presented above indicate that Cryptomonadales is not only the most ideal species of algae containing the full nutrition elements for humans since thousands of years before, far better than other species of chlorella and spirulina, but also, recent studies confirm that Cryptomonadales contains valuable components like phycocyanin and PPARs agonists, both of which represent the most promising essential nutrition for the 21st century. It will be a privilege for us to own this precious species of algae. I believe that Cryptomonadales will become the most prevailing health food in the 21st century."
        ],
        zh: [
          "從以上的數據與發現來看，引藻不僅蘊含對人體有益的完整營養成分，表現優於其他綠藻及藍綠藻類；最新研究也證實，引藻內含高價值的藻藍素（Phycocyanin）、不飽和脂肪酸與 PPARs 活性劑，這些成分正是 21 世紀最受期待的必要健康營養物質。能夠擁有此珍貴藻種實屬難得，我深信引藻將成為 21 世紀最重要且最普及的健康食品。"
        ]
      },
      figures: [],
      issues: {
        ja: [
          "歴史的な販売促進文としての最上級表現および著者の見解（I believe）をそのまま翻訳・保持。"
        ],
        en: [
          "Preserves the original promotional conclusion and author statement ('I believe') without retrofitting contemporary regulatory disclaimers into the text itself."
        ],
        zh: [
          "忠實保留原冊結語與作者觀點，僅供歷史文獻參考。"
        ]
      }
    },
    {
      id: 15,
      badge: { ja: "参考文献 1–11（PDF 15頁）", en: "Refs 1–11 (PDF p.15)", zh: "參考文獻 1–11（PDF 第14頁）" },
      printNum: "p. 13",
      tocLabel: { ja: "参考文献 1–11", en: "References 1–11", zh: "參考文獻 1–11" },
      title: { ja: "参考文献（1〜11）", en: "References (1–11)", zh: "參考資料（1–11）" },
      paragraphs: {
        ja: ["原本15ページ（印刷ページ13）に記載された文献1〜11。全26件は下部の「参考文献・注記」セクションで検索・閲覧できます。"],
        en: ["References 1–11 from scan page 15 (printed p. 13). All 26 citations are searchable in the References section below."],
        zh: ["收錄原手冊第 1–11 篇參考文獻；全部 26 篇可於下方「參考文獻與編註」區完整瀏覽與搜尋。"]
      },
      refRange: [1, 11],
      figures: [],
      issues: {
        ja: ["文献1と2は同一論文の重複掲載、文献2・4の受容体ギリシャ文字欠落、文献7〜10の印字綴り（Troglizone等）を原文どおり保持。"],
        en: ["Refs 1 & 2 cite the same Barak et al. paper; receptor suffixes missing in Refs 2 & 4 and 'Troglizone' in Ref 10 retained as printed."],
        zh: ["文獻 1 與 2 在原冊即重複編號；文獻 2 與 4 缺少受體希臘字母後綴、文獻 10 印為 Troglizone 等皆按原冊保留。"]
      }
    },
    {
      id: 16,
      badge: { ja: "参考文献 12–23（PDF 16頁）", en: "Refs 12–23 (PDF p.16)", zh: "參考文獻 12–23（PDF 第15頁）" },
      printNum: "p. 14",
      tocLabel: { ja: "参考文献 12–23", en: "References 12–23", zh: "參考文獻 12–23" },
      title: { ja: "参考文献（12〜23）", en: "References (12–23)", zh: "參考資料（12–23）" },
      paragraphs: {
        ja: ["原本16ページ（印刷ページ14）に記載された文献12〜23。"],
        en: ["References 12–23 from scan page 16 (printed p. 14)."],
        zh: ["收錄原手冊第 12–23 篇參考文獻。"]
      },
      refRange: [12, 23],
      figures: [],
      issues: {
        ja: ["文献13のJakson、文献19のPerozisome／Gonzalesおよび受容体サフィックス欠落を原文どおり保持。"],
        en: ["Retains printed spellings 'Jakson' (Ref 13), 'Perozisome' / 'Gonzales' and missing suffix (Ref 19)."],
        zh: ["保留原冊拼字如 Jakson（13）、Perozisome / Gonzales（19）等。"]
      }
    },
    {
      id: 17,
      badge: { ja: "参考文献 24–26（PDF 17頁）", en: "Refs 24–26 (PDF p.17)", zh: "參考文獻 24–26（PDF 第16頁）" },
      printNum: "p. 15",
      tocLabel: { ja: "参考文献 24–26", en: "References 24–26", zh: "參考文獻 24–26" },
      title: { ja: "参考文献（24〜26）", en: "References (24–26)", zh: "參考資料（24–26）" },
      paragraphs: {
        ja: ["原本17ページに記載された文献24〜26（Rose DP 1997, Sarraf P et al. 1998, Tontonoz P et al. 1998）。"],
        en: ["References 24–26 from scan page 17 (Rose DP 1997, Sarraf P et al. 1998, Tontonoz P et al. 1998)."],
        zh: ["收錄原手冊第 24–26 篇參考文獻（Rose DP 1997, Sarraf P et al. 1998, Tontonoz P et al. 1998）。"]
      },
      refRange: [24, 26],
      figures: [],
      issues: {
        ja: ["文献24の「1997:66」表記をそのまま保持。"],
        en: ["Punctuation '1997:66' in Ref 24 retained verbatim."],
        zh: ["保留文獻 24 原冊標點格式「1997:66」。"]
      }
    },
    {
      id: 18,
      badge: { ja: "裏表紙（PDF 18頁）", en: "Back Cover (PDF p.18)", zh: "封底（PDF 第17頁）" },
      printNum: "Back",
      tocLabel: { ja: "裏表紙：PPARs・発行元", en: "Back Cover: PPARs & Imprint", zh: "封底：PPARs 與發行單位" },
      title: { ja: "PPARs — ペルオキシソーム増殖因子活性化受容体", en: "PPARs — Peroxisome Proliferator Activated Receptors", zh: "PPARs — 脂小體增生活化受體" },
      paragraphs: {
        ja: [
          "PPARs：ペルオキシソーム／増殖因子／活性化／受容体",
          "発行・頒布：国際引藻公司（International Cryptomonadales Company）／台湾・彰化"
        ],
        en: [
          "PPARs: Peroxisome Proliferator Activated Receptors",
          "Published and distributed by International Cryptomonadales Company, Chang Hua, Taiwan"
        ],
        zh: [
          "PPARs：脂小體增生活化受體（Peroxisome Proliferator Activated Receptors）",
          "發行・頒布：國際引藻公司（台灣省彰化縣）"
        ]
      },
      figures: [],
      issues: {
        ja: ["中国語冊子（17頁）の裏表紙は「引藻公司 發行／台灣省彰化縣」と記載。"],
        en: ["Taiwan Chinese Booklet back cover (p. 17) reads '引藻公司 發行／台灣省彰化縣'."],
        zh: ["對應台灣中文手冊第 17 頁封底「引藻公司 發行／台灣省彰化縣」。"]
      }
    }
  ],

  /* ---------- 100g Nutritional Profile (Taiwan 119p pp.11-13) ---------- */
  nutritionCompare: [
    { item: { ja: "タンパク質", en: "Protein", zh: "蛋白質" }, crypto: "60 g", chlorella: "65 g", spirulina: "55–70 g" },
    { item: { ja: "炭水化物", en: "Carbohydrates", zh: "碳水化合物" }, crypto: "14 g", chlorella: "13.2 g", spirulina: "15–25 g" },
    { item: { ja: "脂質（脂肪）", en: "Lipids / Fat", zh: "脂類／脂肪" }, crypto: "8 g", chlorella: "6.3 g", spirulina: "0.6–0.8 g" },
    { item: { ja: "食物繊維", en: "Dietary Fiber", zh: "纖維" }, crypto: "4 g", chlorella: "1.2 g", spirulina: "0.8–1.0 g" },
    { item: { ja: "クロロフィル（葉緑素）", en: "Chlorophyll", zh: "葉綠素" }, crypto: "4 g (4,000 mg)", chlorella: "2,640 mg", spirulina: "微量 (trace)" },
    { item: { ja: "成長因子 (C.G.F.)", en: "Growth Factor (C.G.F.)", zh: "引藻／綠藻生長因子 (C.G.F.)" }, crypto: "4 g", chlorella: "2.0 unit", spirulina: "—" },
    { item: { ja: "RNA / DNA（核酸）", en: "RNA / DNA", zh: "RNA / DNA" }, crypto: "10,000 mg / 3,000 mg", chlorella: "—", spirulina: "—" },
    { item: { ja: "ビタミンA", en: "Vitamin A", zh: "維生素 A" }, crypto: "50,000–55,000 IU", chlorella: "30,100 I.U.", spirulina: "23,000 IU" },
    { item: { ja: "ビタミンB1 / B2 / B6", en: "Vitamins B1 / B2 / B6", zh: "維生素 B1 / B2 / B6" }, crypto: "1.4–1.6 / 4.0–4.8 / 1.9–2.1 mg", chlorella: "1.71 / 7.98 / 1.00 mg", spirulina: "3.5 mg / 4 mg / 800 mcg" },
    { item: { ja: "ビタミンB12（原文値）", en: "Vitamin B12 (as printed)", zh: "維生素 B12（依原表數值）" }, crypto: "110–126 mg", chlorella: "0.17 mg", spirulina: "200 mcg" },
    { item: { ja: "ビタミンC", en: "Vitamin C", zh: "維生素 C" }, crypto: "20–35 mg", chlorella: "40.8 mg", spirulina: "0 mg" },
    { item: { ja: "ビタミンE", en: "Vitamin E", zh: "維生素 E" }, crypto: "9,000–10,000 IU", chlorella: "—", spirulina: "10 mg" },
    { item: { ja: "ビオチン / ビタミン前駆物質", en: "Biotin / Provitamins", zh: "生物素 Biotin / 維生素先質" }, crypto: "180–190 mg / 165–185 mg", chlorella: "—", spirulina: "5 mcg / —" },
    { item: { ja: "カルシウム (Ca)", en: "Calcium (Ca)", zh: "鈣" }, crypto: "290–325 mg", chlorella: "250 mg", spirulina: "700 mg" },
    { item: { ja: "マグネシウム (Mg)", en: "Magnesium (Mg)", zh: "鎂" }, crypto: "290–315 mg", chlorella: "260 mg", spirulina: "400 mg" },
    { item: { ja: "リン (P) / カリウム (K)", en: "Phosphorus (P) / Potassium (K)", zh: "磷 / 鉀" }, crypto: "1,500–2,100 mg / 85–162 mg", chlorella: "1,400 mg / —", spirulina: "900 mg / 1,400 mg" },
    { item: { ja: "鉄 (Fe) / 亜鉛 (Zn)", en: "Iron (Fe) / Zinc (Zn)", zh: "鐵 / 鋅" }, crypto: "170–200 mg / 65–71 mg", chlorella: "120 mg / 2.72 mg", spirulina: "150 mg / 3 mg" },
    { item: { ja: "ヨウ素 (I) / セレン (Se) / ゲルマニウム (Ge)", en: "Iodine (I) / Selenium (Se) / Germanium (Ge)", zh: "碘 / 硒 / 鍺" }, crypto: "580–600 mg / 75–80 mg / 25–30 mg", chlorella: "— / — / —", spirulina: "— / 100 mcg / —" },
    { item: { ja: "銅 / コバルト / クロム", en: "Copper / Cobalt / Chromium", zh: "銅 / 鈷 / 鉻" }, crypto: "微量 (trace)", chlorella: "Cu 29 mg", spirulina: "Cu 1,200 mcg / Cr 250 mcg" }
  ],

  /* ---------- CE-3-3 Fatty Acid Composition (Taiwan 119p p.49 & p.51) ---------- */
  ce33FattyAcids: [
    { no: 1, name: "myristic acid [tetradecanoic acid]", ja: "ミリスチン酸", zh: "肉豆蔻酸", chain: "C14:0", rt: "11.928", pct: "1.7%", spa: "1.42", ta: "22" },
    { no: 2, name: "(hexadecadienoic acid?) [note b]", ja: "ヘキサデカジエン酸（推定）", zh: "十六碳二烯酸（推測）", chain: "C16:2", rt: "15.648", pct: "4.3%", spa: "—", ta: "—" },
    { no: 3, name: "(hexadecenoic acid?) [note b]", ja: "ヘキサデセン酸（推定）", zh: "十六碳烯酸（推測）", chain: "C16:1", rt: "15.859", pct: "6.0%", spa: "—", ta: "—" },
    { no: 4, name: "palmitoleic acid [(Z)-9-hexadecenoic acid]", ja: "パルミトレイン酸", zh: "棕櫚烯酸", chain: "C16:1", rt: "15.985", pct: "10.1% (p.52本文: 19.1%)", spa: "1.55", ta: "33" },
    { no: 5, name: "palmitic acid [hexadecanoic acid]", ja: "パルミチン酸", zh: "棕櫚酸", chain: "C16:0", rt: "16.591", pct: "43.6%", spa: ">100", ta: "4" },
    { no: 6, name: "linoleic acid [(Z),(Z)-9,12-octadecadienoic acid]", ja: "リノール酸", zh: "亞油酸", chain: "C18:2", rt: "21.540", pct: "8.8%", spa: "0.94", ta: "9" },
    { no: 7, name: "linolenic acid [(Z),(Z),(Z)-9,12,15-octadecatrienoic acid]", ja: "リノレン酸", zh: "亞麻油酸", chain: "C18:3", rt: "21.717", pct: "~4% [note c]", spa: "1.98", ta: "40" },
    { no: 8, name: "oleic acid [(Z)-9-octadecenoic acid]", ja: "オレイン酸", zh: "油酸", chain: "C18:1", rt: "21.791", pct: "~10% [note c]", spa: "2.28", ta: "24" },
    { no: 9, name: "(octadecenoic acid?) [note b]", ja: "オクタデセン酸（推定）", zh: "十八碳烯酸（推測）", chain: "(C18:1)", rt: "21.986", pct: "5.9%", spa: "—", ta: "—" },
    { no: 10, name: "stearic acid [octadecanoic acid]", ja: "ステアリン酸", zh: "硬脂酸", chain: "C18:0", rt: "22.682", pct: "2.6%", spa: ">100", ta: "4" }
  ],

  /* ---------- Taiwan Posters (283896.jpg & 283899.jpg) ---------- */
  posters: [
    {
      id: "2017",
      image: "./assets/images/poster-2017-lung-cancer.jpg",
      badge: "BMC CAM (2017) • ITRI",
      doi: "DOI: 10.1186/s12906-017-1611-9",
      citation: "Ping-Yi Lin, Ching-Tsan Tsai, Wan-Ling Chuang, Ya-Hsuan Chao, I-Horng Pan, Yu-Kuo Chen, Chi-Chen Lin & Bing-Yen Wang. BMC Complementary and Alternative Medicine (2017) 17:88",
      title: {
        ja: "クロレラ・ソロキニアーナ W-87（CRYPTO™）はヒト非小細胞肺がん細胞でミトコンドリア介在性アポトーシスを誘導し、異種移植腫瘍増殖をin vivoで抑制する",
        en: "Chlorella sorokiniana W-87 (CRYPTO™) induces mitochondrial-mediated apoptosis in human non-small cell lung cancer cells and inhibits xenograft tumor growth in vivo",
        zh: "引藻（Chlorella sorokiniana W-87, CRYPTO™）可誘導粒線體調控的人類非小細胞肺癌細胞凋亡並抑制異種移植腫瘤生長"
      },
      summary: {
        ja: "A549およびCL1-5非小細胞肺がん細胞株において、CS処理（0 / 125 / 250 ng/ml、最大1000 ng/ml）はBcl-2、XIAP、Survivinを抑制しBaxを増加させ、caspase-9・caspase-3・PARPの切断（caspase-8非活性化）とJC-1ミトコンドリア膜電位低下・細胞質シトクロムc放出を誘導。またCS 50 mg/kgの経口投与はマウス皮下CL1-5異種移植腫瘍の体積増加を21日間にわたり抑制した（謝辞：国際引藻生物科技股份有限公司によるW-87提供）。",
        en: "In A549 and CL1-5 NSCLC cells, Chlorella sorokiniana W-87 downregulated Bcl-2, XIAP, and survivin while increasing Bax, activating caspase-9/caspase-3 and PARP cleavage (without caspase-8 activation), disrupting mitochondrial membrane potential (JC-1), and releasing cytochrome c. Oral intake (50 mg/kg) markedly inhibited subcutaneous CL1-5 xenograft tumor growth in mice over 21 days. (W-87 provided by International Cryptomonadales Biotechnology Co., Ltd.)",
        zh: "研究證明引藻（W-87）藉抑制 Bcl-2、XIAP 與 survivin 並增加 Bax，活化 caspase-9 與 caspase-3（未活化 caspase-8）及 PARP 切割，破壞粒線體膜電位並促使細胞色素 C 釋放，進而誘導 A549 與 CL1-5 非小細胞肺癌細胞凋亡；口服引藻（50 mg/kg）亦可顯著抑制小鼠皮下異種移植腫瘤生長。（致謝：國際引藻生物科技股份有限公司提供材料）"
      }
    },
    {
      id: "2020",
      image: "./assets/images/poster-2020-cisplatin.jpg",
      badge: "Ox Med Cell Longev (2020) • ITRI",
      doi: "DOI: 10.1155/2020/7353618",
      citation: "Shyh-Horng Lin, Ming-Han Li, Ka-An Chuang, Ni-Hsuan Lin, Chih-Hsuan Chang, Hsin-Chieh Wu, Ya-Hsuan Chao, Chi-Chien Lin, I-Hong Pan, Ming-Der Perng & Shu-Fang Wen. Oxidative Medicine and Cellular Longevity (2020), Article ID 7353618, 14 pages",
      title: {
        ja: "クロレラ・ソロキニアーナ W-87（CRYPTO™）抽出物はin vitroおよびin vivoでシスプラチン誘発骨髄毒性を予防する",
        en: "Chlorella sorokiniana W-87 (CRYPTO™) Extract Prevents Cisplatin-Induced Myelotoxicity in Vitro and in Vivo",
        zh: "引藻萃取物（CRYPTO™）可預防化療藥物順鉑（Cisplatin）誘發之骨髓毒性"
      },
      summary: {
        ja: "引藻抽出物（CSE：25 / 50 / 100 μg/ml）は、シスプラチン（4μMおよび2μM）によるヒト骨髄系細胞（HL-60・THP-1）およびマウス末梢血単核細胞（PBMC）の細胞死・アポトーシスを保護。ミトコンドリア機能を保持し、細胞質シトクロムc放出・caspase-3・PARP活性化を抑制、動物モデルでは骨髄障害を軽減しCD11b発現の低下を回復させた（謝辞：国際引藻生物科技股份有限公司）。",
        en: "CSE (25, 50, 100 μg/ml) protected normal myeloid cells (HL-60, THP-1) and mouse PBMCs from cisplatin (4 μM / 2 μM) cytotoxicity and apoptosis by preserving mitochondrial integrity, suppressing cytosolic cytochrome c release, and inhibiting caspase-3 and PARP cleavage. In mice receiving cisplatin, CSE attenuated bone marrow toxicity and restored CD11b+ granulocyte/macrophage levels.",
        zh: "引藻萃取物（CSE, 25–100 μg/ml）可保護人類骨髓細胞（HL-60、THP-1）與小鼠周邊血單核細胞（PBMC）免受順鉑（4μM / 2μM）毒性，藉由保留粒線體功能、抑制細胞色素 C 釋放及 caspase-3／PARP 活化降低細胞凋亡，並於小鼠模式中減緩骨髓毒性、回復 CD11b 表現。（致謝：國際引藻生物科技股份有限公司提供材料）"
      }
    }
  ],

  /* ---------- 2002 NHRI & Diabetes Dossier (糖尿病DM.pdf 6 pages) ---------- */
  dmPages: [
    {
      page: 1,
      image: "./assets/images/dm-1.jpg",
      title: { ja: "p.1 表紙：2002年11月5日 台湾国衛院×国際緑藻有限公司 調印式", en: "p.1 Cover: Nov 5, 2002 NHRI × International Chlorella Signing Ceremony", zh: "第1頁封面：2002 年 11 月 5 日國衛院與國際綠藻有限公司合作簽約儀式" },
      desc: {
        ja: "「Diabetes is no more a Silent Killer / 糖尿病 不再是 沉默殺手」。2002年11月5日、台湾国家衛生研究院（NHRI）と国際緑藻有限公司（International Chlorella Co., Ltd.）の共同研究開発調印式の写真および「引藻は血糖を正常化し血脂肪を低下させる（NHRI）」の引用を掲載。",
        en: "Features the 5 Nov 2002 signing ceremony photograph between the National Health Research Institute Taiwan (NHRI) and International Chlorella Co., Ltd., with the headline 'Diabetes is no more a Silent Killer'.",
        zh: "標題「糖尿病不再是沉默殺手 / Diabetes is no more a Silent Killer」，收錄 2002 年 11 月 5 日台灣國家衛生研究院與國際綠藻有限公司合作研究開發簽約儀式現場照片與引言。"
      }
    },
    {
      page: 2,
      image: "./assets/images/dm-2.jpg",
      title: { ja: "p.2 糖尿病解説・NHRI 3年SPA研究計画・体験談（6名）", en: "p.2 Diabetes Overview, 3-Year NHRI SPA Project & 6 Testimonials", zh: "第2頁：糖尿病最新突破、國衛院三年研究計畫與 6 位產品見證" },
      desc: {
        ja: "マレーシアでの糖尿病有病率（8.2%）を引用した概説と、2002年11月5日発表のNHRI 3か年SPAスクリーニング計画、およびマレーシア利用者6名（Muthammaal氏、Tan Bock Lian氏、Loretta Magness氏、Param Manathan氏、Lim Sok Keat氏、Chin Fa Kiong氏）の血糖・中性脂肪の体験談を掲載。",
        en: "Cites Malaysian Diabetes Association figures (8.2% prevalence), summarizes NHRI's 3-year scintillation proximity assay (SPA) collaboration with International Chlorella Co., Ltd., and prints 6 historical testimonials from Malaysia.",
        zh: "說明 2002 年 11 月 5 日國衛院證實引藻降血糖／血脂研究報告及與國際綠藻公司三年 SPA 篩檢計畫，並刊載馬來西亞 6 位使用者血糖與三酸甘油酯紀錄見證。"
      }
    },
    {
      page: 3,
      image: "./assets/images/dm-3.jpg",
      title: { ja: "p.3 報道記事：Taiwan News・聯合晚報（2002年11月5日）", en: "p.3 Press Clippings: Taiwan News & United Evening News (5 Nov 2002)", zh: "第3頁新聞剪報：Taiwan News（台灣英文新聞）與聯合晚報（2002/11/05）" },
      desc: {
        ja: "Taiwan News（Yvonne Tsai記者：「Cryptomonadales normalize blood sugar levels for diabetes patients, says NHRI」）と聯合晚報（「糖尿病吞引藻 血糖正常了！」、蘇益仁主任・簡督憲副主任の取材、30名30粒1か月試験で9割の血脂肪25%減・糖尿病患者8名中6名で血糖180→120改善の報道）を収録。",
        en: "Reproduces Taiwan News ('Cryptomonadales normalize blood sugar levels for diabetes patients') and United Evening News (Nov 5, 2002) reporting NHRI findings by Dr. Su Yi-Jen and Deputy Director Chien Chih-Hsuan.",
        zh: "收錄 Taiwan News 與聯合晚報（民國91年11月5日）報道：國衛院臨床研究組主任蘇益仁、生技與藥物研究組副主任簡督憲受訪指出 30 位受測者九成血脂降 25%、8 位糖尿病患中 6 位血糖由 180 降至 120 單位。"
      }
    },
    {
      page: 4,
      image: "./assets/images/dm-4.jpg",
      title: { ja: "p.4 報道記事：自由時報・聯合報・経済日報（2002年11月6日）", en: "p.4 Press Clippings: Liberty Times, United Daily News & Economic Daily (6 Nov 2002)", zh: "第4頁新聞剪報：自由時報、聯合報與經濟日報（2002/11/06）" },
      desc: {
        ja: "自由時報（「引藻可調節血糖、血脂肪 但勿濫食藻類」：蘇益仁博士による一般藻類の無差別摂取への注意喚起）、聯合報（「引藻降血糖 國衛院研發」）、経済日報（「國衛院與國際綠藻結盟」）を収録。",
        en: "Liberty Times ('Cryptomonadales can regulate blood sugar and blood fat, but do not consume algae indiscriminately'), United Daily News, and Economic Daily News (6 Nov 2002).",
        zh: "收錄自由時報（「引藻可調節血糖、血脂肪 但勿濫食藻類」，蘇益仁醫師並提醒勿高價任意購買他種藻類）、聯合報及經濟日報報導，提及早期 30 名及後續 22 位第二型糖尿病患觀察。"
      }
    },
    {
      page: 5,
      image: "./assets/images/dm-5.jpg",
      title: { ja: "p.5 会社概要：王順德博士・国際引藻生物科技股份有限公司", en: "p.5 Overview: Prof. Wang Shun Te & International Cryptomonadales Biotechnology Co., Ltd.", zh: "第5頁簡介：王順德博士與國際引藻生物科技股份有限公司" },
      desc: {
        ja: "「Whole life Food - Cryptomonadales / 引藻—完整有生命的食物」。単細胞4–6ミクロン、24時間4分裂増殖、国際緑藻有限公司董事長王順德博士（Prof. Wang Shun Te）の紹介、および彰化県芳苑郷の所在地（http://www.cryptomo.com.tw）を明記。",
        en: "Bilingual profile describing 4–6 micron cell size, 1-to-4 division in 24 hours, Dr. Wang Shun Te (王順德博士, Chairman of International Chlorella Co., Ltd.), and International Cryptomonadales Biotechnology Co., Ltd. in Changhua, Taiwan.",
        zh: "中英雙語介紹引藻大小 4–6 微米、24 小時無性分裂為 4 個細胞、董事長王順德博士及國衛院合作簽約照，並載明公司英文名稱為 International Cryptomonadales Biotechnology Co., Ltd.（國際引藻生物科技股份有限公司，彰化縣芳苑鄉）。"
      }
    },
    {
      page: 6,
      image: "./assets/images/dm-6.jpg",
      title: { ja: "p.6 台湾テレビ報道特集（2002年11月5日）", en: "p.6 Taiwan TV News Broadcasts (5 Nov 2002)", zh: "第6頁：台灣電視台之引藻特載（2002 年 11 月 5 日）" },
      desc: {
        ja: "2002年11月5日の台湾テレビ各局による報道（中視新聞・大愛全球新聞・民視新聞・東森新聞）の画面キャプチャと字幕引用を収録。",
        en: "Archived TV broadcast captures from CTV (中視新聞), Da Ai (大愛全球新聞), FTV (民視新聞), and ETTV (東森新聞) on 5 Nov 2002.",
        zh: "收錄 2002 年 11 月 5 日中視新聞、大愛全球新聞、民視新聞與東森新聞之電視播報畫面與字幕引言。"
      }
    }
  ],

  /* ---------- 119-Page Taiwan Technical Monograph Outline (引藻與 PPAR.pdf) ---------- */
  book119Chapters: [
    {
      pages: "pp. 1–13",
      title: { ja: "第1部：藻類通論・食用藻類と100g栄養比較", en: "Part I: General Algology & 100g Nutritional Comparison", zh: "壹、藻類通論與三種藻類 100g 營養成分" },
      summary: {
        ja: "藍藻門〜隠藻門など藻類の分類と形態、食用海藻・微細藻類の位置づけ、10頁の「緑藻・引藻・螺旋藻特徴比較表」、および11〜13頁の各藻種100g栄養組成表を収録。",
        en: "Covers algal taxonomy, morphology (unicellular, colonial, filamentous, membranous), edible seaweed nutrition, the 3-algae comparison table (p. 10), and 100g nutritional tables for Chlorella, Cryptomonadales, and Spirulina (pp. 11–13).",
        zh: "涵蓋藻類分類與形態、科學研究價值、第 10 頁綠藻／引藻／螺旋藻特徵比較表，及第 11–13 頁三種藻類每 100 g 營養成分詳表。"
      }
    },
    {
      pages: "pp. 14–24",
      title: { ja: "第2–3部：引藻 W87-10 株の理化特性・RAPD分子同定・機能", en: "Parts II–III: Strain W87-10 Characterization, RAPD & Physiology", zh: "貳／參、引藻理化特性、RAPD 分子鑑定與生理功能" },
      summary: {
        ja: "王順德氏が1990年代に選抜した Chlorella sorokiniana W87-10 の特性（暗所異栄養培養・最適温度38〜39°C・カゼイン分解能）、8組16本のRAPDプライマー（OPV/OPY/OPX/OPW）による他株（211-31, 211-32, 311-34）との鑑別、および栄養バランス・肝保護・網内系機能の解説。",
        en: "Documents Dr. Wang's selection of thermophilic Chlorella sorokiniana W87-10 (38–39°C optimal growth, dark heterotrophic growth, casein hydrolysis), 8-primer RAPD DNA fingerprinting vs reference strains 211-31/211-32/311-34, and nutritional/hepatic discussions.",
        zh: "記載王順德先生於 1990 年代篩選之耐熱品系 Chlorella sorokiniana W87-10（最適生溫 38–39°C、黑暗異營生長、分解酪蛋白能力）、8 組 16 條 RAPD 引子鑑定圖譜（比對 211-31, 211-32, 311-34 品系）及營養均衡／保肝功能說明。"
      }
    },
    {
      pages: "pp. 25–44",
      title: { ja: "第4部：引藻の医学研究（1996–2006年・文献1–35+）", en: "Part IV: Medical Research on Cryptomonadales (1996–2006)", zh: "肆、引藻的醫學研究（1996–2006 與參考文獻）" },
      summary: {
        ja: "国際緑藻公司・工研院（ITRI）・国衛院（NHRI）・成大研究発展基金会の共同研究（健常者18名安全性試験、ハムスター0.36g/100g体重・ラット3.6g/kg高脂血症モデル、30名臨床観察、HVPウサギ試験、乾癬試験、RHEK-1/NPC-WO4/Huh-7/HepG2/T24/TSGH8301細胞株、DMBA皮膚発がんモデル）と専門文献35件以上。",
        en: "Details 1996–2006 collaborative studies with ITRI, NHRI, and NCKU Foundation: 18-subject safety/lipid trial, hamster (0.36 g/100 g bw) and rat (3.6 g/kg) hyperlipidemia studies, 30-patient pilot, HVP rabbit model, psoriasis trial, 6 cancer cell lines (2 mg/ml), DMBA skin carcinogenesis, and 35+ citations.",
        zh: "整理 1996–2006 年與工研院、國衛院、成大基金會之共同研究：18 位受試者安全與血脂實驗、倉鼠與大鼠降血脂模式、30 人觀察試驗、HVP 兔子病毒模式、乾癬臨床觀察、六株癌細胞試驗（2 mg/ml）、DMBA 皮膚腫瘤抑制實驗及 35 餘篇文獻。"
      }
    },
    {
      pages: "pp. 45–53",
      title: { ja: "第5部：PPARγ活性画分 CE-3-3 の分離と同定（国衛院生技製薬組）", en: "Part V: Bioassay-Guided Isolation of PPARγ-Active Fraction CE-3-3", zh: "伍、引藻含 PPARγ 活性劑之生物活性分離純化研究" },
      summary: {
        ja: "国衛院生技製薬組・趙宇生主任の指導による研究。酢酸エチル抽出→シリカゲルカラム（CE-1〜CE-9）→TLC分画（CE-3-1〜CE-3-6）を経てCE-3-3を同定。SPA法（IC50 = 1.6 μg/ml）、TA法（BRL49653比33%）、3T3-L1分化試験、およびGC-MSによる10種脂肪酸同定（表1・表2）を詳述。",
        en: "Led by Dr. Yu-Sheng Chao (NHRI Division of Biotechnology & Pharmaceutics): ethyl acetate extraction, silica column (CE-1 to CE-9), preparative TLC (CE-3-1 to CE-3-6), SPA (IC50 1.6 μg/ml), TA (33% of BRL49653 max), 3T3-L1 differentiation, and GC-MS identification of 10 fatty acids in CE-3-3.",
        zh: "由國衛院生技製藥組趙宇生主任團隊完成：經乙酸乙酯萃取、矽膠管柱（CE-1〜CE-9）與薄層層析（CE-3-1〜CE-3-6）分離出 CE-3-3；SPA 半數抑制濃度 IC50 為 1.6 μg/ml、TA 轉錄活化為 BRL49653 之 33%，並完成表一（10 種脂肪酸）與表二（7 種標準品活性比較）。"
      }
    },
    {
      pages: "pp. 54–96",
      title: { ja: "第6部：PPARα/β/γ 分子生物学と疾患治療総説（統一企業研究員協力）", en: "Part VI: Molecular Biology of PPARα/β/γ & Disease Mechanisms", zh: "陸、PPAR 分子及其活性劑—21 世紀生醫分子總論" },
      summary: {
        ja: "統一企業股份有限公司（蔡棕麒・顏賢棟研究員）協力章。PPARの4ドメイン（A/B, C, D, E/F）、PPRE配列（TGACCTNTGA(T)CCT）、メタボリックシンドローム（WHO・EGIR基準と台湾有病率調査）、粥状動脈硬化（ICAM-1/VCAM-1, oxLDL, ABCA1/ApoA1）、NF-κB/IκB kinase抗炎症経路、自然免疫・T細胞免疫（Th1/Th2）、がん分化・アポトーシスおよび大腸ポリープ（APC）等の議論を含む学術総説。",
        en: "With Uni-President Enterprises researchers: covers PPAR domains (A/B, C, D, E/F), PPRE consensus sequence, metabolic syndrome (WHO/EGIR criteria & Taiwan prevalence), atherosclerosis (ICAM-1/VCAM-1, oxLDL, ABCA1/ApoA1), NF-κB/CRP/fibrinogen anti-inflammation, innate/T-cell immunity, and balanced discussion of PPARs in cancer.",
        zh: "統一企業研究員蔡棕麒、顏賢棟協助編撰：深入探討 PPAR 四大結構域、PPRE 序列、代謝症候群（WHO/EGIR 標準與台灣盛行率）、動脈硬化（oxLDL、ABCA1/ApoA1）、發炎與免疫調控（NF-κB、CRP、Th1/Th2），以及 PPARα/γ/δ 在多種癌症中促進分化或爭議機制之平衡討論。"
      }
    },
    {
      pages: "pp. 97–119",
      title: { ja: "巻末：国際学術参考文献リスト（226件以上）", en: "Appendix: Comprehensive Scientific Bibliography (226+ Citations)", zh: "附錄：國際期刊參考文獻（226 篇以上）" },
      summary: {
        ja: "Akiyama TE らに始まり、Cell、Nature、PNAS、J Biol Chem、Nat Med、Diabetes Care 等の国際査読誌論文226件以上をアルファベット順に収録。",
        en: "Alphabetical bibliography of 226+ peer-reviewed papers from Cell, Nature, PNAS, J Biol Chem, Nat Med, Diabetes Care, and Arterioscler Thromb Vasc Biol.",
        zh: "依作者姓氏排列收錄逾 226 篇 Cell、Nature、PNAS、Nat Med、J Biol Chem、Diabetes Care 等國際期刊文獻。"
      }
    }
  ],

  /* ---------- Proper Noun Concordance (固有名詞_中国語原本照合.md + 糖尿病DM.pdf) ---------- */
  properNouns: [
    { en: "Ih-Jen Su", zh: "蘇益仁", ja: "蘇益仁", source: "Booklet001.pdf p.1, 2" },
    { en: "International Cryptomonadales Company", zh: "國際引藻公司", ja: "国際引藻公司", source: "Booklet001.pdf p.17" },
    { en: "International Chlorella Co., Ltd. / Company", zh: "國際綠藻有限公司", ja: "International Chlorella Company（※糖尿病DM.pdf p.5で「國際綠藻有限公司」を確認）", source: "糖尿病DM.pdf p.1, 2, 5" },
    { en: "Dr. Shun-Te Wang / Prof. Wang Shun Te", zh: "王順德博士", ja: "Shun-Te Wang博士（※糖尿病DM.pdf p.5で「王順德博士」を確認）", source: "糖尿病DM.pdf p.5 / 引藻與 PPAR.pdf p.14" },
    { en: "National Health Research Institutes (NHRI)", zh: "國家衛生研究院", ja: "国家衛生研究院", source: "Booklet001.pdf p.1, 2, 10" },
    { en: "Division of Biotechnology and Pharmaceutics", zh: "生技製藥組", ja: "生技製薬組", source: "Booklet001.pdf p.10" },
    { en: "Department of Health, Taiwan", zh: "台灣衛生署", ja: "台湾衛生署", source: "Booklet001.pdf p.6" },
    { en: "American Nutrition Association", zh: "美國營養學會", ja: "米国栄養学会", source: "Booklet001.pdf p.3" },
    { en: "Chang-Gung University", zh: "長庚大學", ja: "長庚大学", source: "Booklet001.pdf p.8" },
    { en: "Shih / Shih SR", zh: "施信如", ja: "施信如", source: "Booklet001.pdf p.8" },
    { en: "Takeda", zh: "武田藥廠", ja: "武田薬廠", source: "Booklet001.pdf p.9" },
    { en: "International Cryptomonadales Biotechnology Co., Ltd.", zh: "國際引藻生物科技股份有限公司", ja: "国際引藻生物科技股份有限公司", source: "283896.jpg / 283899.jpg / 糖尿病DM.pdf p.5" },
    { en: "Dr. Yu-Sheng Chao (source-only in Chinese edition)", zh: "趙宇生主任", ja: "趙宇生（※中国語冊子p.10・119頁本p.52）", source: "Booklet001.pdf p.10" },
    { en: "Prof. Yu-Yun Lee, NCKU Dermatology (source-only in Chinese edition)", zh: "成大醫院皮膚科／李玉雲教授", ja: "李玉雲（※中国語冊子p.11）", source: "Booklet001.pdf p.11" }
  ],

  /* ---------- 26 Monograph References ---------- */
  references: [
    { number: 1, text: "Barak Y, Liao D, He W, et al. Effects of peroxisome proliferator-activated receptor delta on placentation, adiposity, and colorectal cancer. Proc Nat Acad Sci U S A 2002; 99:303 – 308." },
    { number: 2, text: "Barak Y, Liao D, He W, Ong ES, Nelson MC, Olefsky, JM, et al. Effects of peroxisme proliferator-activated receptor- on placentation, adiposity, and colorectal cancer. Proc Natl Acad Sci USA 2002;99:303-8." },
    { number: 3, text: "Belluzi A, Boschi S, Brignola C, Munarini A, Cariani G, Miglio F. Polyunsaturated fatty acids and inflammatory bowel disease. Am J Clin Nutr. 2000;71:339S-342S." },
    { number: 4, text: "Berger J, Leibowitz MD, Doebber TW, et al. Novel peroxisome proliferator-activated receptor- and PPAR- ligands produce distinct biological efeects. J Biol Chem 1999; 274:6718-25." },
    { number: 5, text: "Bhavani Prasad Kota, Tom Hsun-Wei Huang, Basil D Roufogalis. An overview on biological mechanisms of PPARs. Pharmacological Research 51 (2005) 85-94." },
    { number: 6, text: "Bisgaier CL, Essenburg AD, Barnett BC, Auerbach BJ, Haubenwallner S, Left T, White AD, Creger P, Pape ME, Rea TJ et al.: A novel compound that elevates high density lipoprotein and activates the peroxisome proliferator activated receptor. J Lipid Res 1998, 39:17-30." },
    { number: 7, text: "Burstein HJ, Demetri GD, Mueller E, et al. Use of the peroxisome proliferatoractivated receptor (PPAR) gamma ligand troglitazone as treatment for refractory breast cancer: a phase II study. Breast Cancer Res Treat 2003; 79:391-397." },
    { number: 8, text: "Chawla A, Barak Y, Nagy L, Liao D, Tontonoz P, Evans RM: PPARgamma dependent and independent effects on macrophagegene expression in lipid metabolism and inflammation. Nat Med 2001, 7:48-52." },
    { number: 9, text: "Chawla A2, Boisvert WA, Lee CH, Laffitte BA, Barak Y, Joseph SB, Liao D, Nagy L, Edwards PA, Curtiss LK et al.: A PPAR gamma -LXR-ABCA1 pathway in macrophages is involved in cholesterol efflux and atherogenesis. Mol Cell 2001, 7:161-171." },
    { number: 10, text: "Chen Z, Ishibashi S, Perrey S, Osuga J, Gotoda T, Kitamine T, Tamura Y, Okazaki H, Yahagi N, Iizuka Yet al.: Troglizone inhibits atherosclerosis in apolipoprotein E-knockout mice: pleiotropic effects on CD36 expression and HDL. Arterioscler Thromb Vasc Biol 2001, 21:372-377." },
    { number: 11, text: "Che-Yi Chao and Ching-jang Huang. Bitter Gourd (Momordica charantia) Extract Activates Peroxisome Proliferator-Activated Receptors and Upregulates the Expression of the Acyl CoA Oxidase Gene in H4IIEC3 Hepatoma Cells. J Biomed Sci 2003; 10:782-791." },
    { number: 12, text: "Chinetti G, Lestavel S, Bocher V, Remaley AT, Neve B, Torra IP, et al. PPAR-alpha and PPAR-gamma activators induce cholesterol removal from human macrophage foam cells through stimulation of the ABCA1 pathway. Nat Med 2001;7:53-8." },
    { number: 13, text: "Collins A R, Meehan WP, Kintscher U, Jakson S, Wakino S, Noh G, Palinski W, Hsueh WA, Law RE: Troglitazone inhibits formation of early atherosclerotic lesions in diabetic and nondiabetic low density lipoprotein receptor-deficient mice. Arterioscler Thromb Vasc Biol 2001, 21:365-371." },
    { number: 14, text: "Cunard R, Ricote M, DiCampli D, Archer DC, Kahn DA, Glass CK, Kelly CJ. Regulation of cytokine expression by ligands of peroxisome proliferator activated receptors. J Immunol 2002; 168:2795-2802." },
    { number: 15, text: "Gervois, P. et al. (2000) Regulation of lipid and lipoprotein metabolism by PPAR activators. Clin. Chem. Lab. Med. 38,3-11." },
    { number: 16, text: "Girnun GD, Smith WM, Drori S, et al. APC-dependent suppression of colon carcinogenesis by PPARgamma. Proc Natl Acad Sci U S A 2002; 99:13771-13776" },
    { number: 17, text: "Gordon A Francis, Jean-Se’ bastien Annicotte and Johan Auwerx. PPAR agonists in the treatment of atherosclerosis. Current opinion in Pharmacology 2003,3:186-191." },
    { number: 18, text: "Harini Sampath, B.Sc., and James M. Ntambi, Ph.D. Polyunsaturated Fatty Acid Regulation of Gene Expression. Nutrition Reviews. Vol. 62, No. 9.(2004) 333-339." },
    { number: 19, text: "Harman FS, Nicol CJ, Marin HE, Ward JM, Gonzales FJ, Peters JM. Perozisome proliferator-activated receptor- attenuates colon carcinogenesis. Nat Med 2004;10:481-3" },
    { number: 20, text: "Kersten S, Desvergne B, Wahli W, Roles of PPARs in health and disease. Nature. 2000 May 25;405(6785):421-4." },
    { number: 21, text: "Kliewer SA, Umesono K, Noonan DJ, Heyman RA, Evans RM. Convergence of 9-cis retinoic acid and peroxisome proliferator signaling pathways through heterodimer formation of their receptors. Nature 1992;358:771-4." },
    { number: 22, text: "Moore KJ, Rosen ED, Fitzgerald ML, Randow F, Andersson LP, Altshuler D, Milstone DS, Mortensen RM, Spiegelman BM, Freeman MW: The role of PPAR-gamma in macrophage differentiation and cholesterol uptake. Nat Med 2001, 7:41-47." },
    { number: 23, text: "Qixuan Chen, Laureen L, Y.Chan and Edmund T. S. Li. Bitter Melon (Momordica Charantia) Reduces Adiposity, Lowers Serum Insulin and Normalizes Glucose Tolerance in Rats Fed a High Fat Diet. J. Nutr. 133: 1088-1093, 2003." },
    { number: 24, text: "Rose DP. Effects of dietary fatty acids on breast and prostate cancers: evidence from in vitro experiments and animal studies. Am J Clin Nutr. 1997:66:1513S-1522S." },
    { number: 25, text: "Sarraf P, Mueller E, Jones D, et al. Differentiation and reversal of malignant changes in colon cancer through PPARgamma. Nat Med 1998; 4:1046-1052." },
    { number: 26, text: "Tontonoz P, Nagy L, Alvarez JG, Thomazy VA, Evans RM: PPARγ promotes monocyte/macrophage differentiation and uptake of oxidized LDL. Cell 1998,93:241-252." }
  ]
};

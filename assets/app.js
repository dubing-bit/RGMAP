/* ==========================================================================
   RGMAP Project Page Interactive Logic & Bilingual (EN / ZH) i18n
   Default language: English (en)
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    en: {
      page_title: "RGMAP: GNSS-Guided Robust Online Structure from Motion for UAV Orthophoto Mapping",
      nav_video: "Video",
      nav_demos: "Demos",
      nav_method: "Method",
      nav_results: "Results",
      nav_gallery: "Gallery",
      nav_software: "Software",
      nav_bibtex: "BibTeX",

      hero_eyebrow: "Online UAV Photogrammetry · Open-Source CPU-Only Windows Application",
      hero_title_main: "RGMAP:",
      hero_title_sub: "GNSS-Guided Robust Online Structure from Motion for UAV Orthophoto Mapping",
      aff1: "Henan University, College of Low-Altitude Technology and Aerospace Information, Henan 450046, China",
      aff2: "State Key Laboratory of Resources and Environmental Information System, Institute of Geographic Sciences and Natural Resources Research, Chinese Academy of Sciences, Beijing 100101, China",
      aff3: "Key Laboratory of Low Altitude Geographic Information and Air Route, Civil Aviation Administration of China, Beijing 100101, China",
      aff4: "University of Chinese Academy of Sciences, Beijing 100049, China",
      aff5: "Xuchang University, Henan 461000, China",
      aff6: "School of Remote Sensing and Information Engineering, Wuhan University, Wuhan 430079, China",
      correspondence: "Contact: Bing Du (dubing23@mails.ucas.ac.cn) · Code & Releases: github.com/dubing-bit/RGMAP",

      btn_code: "GitHub Repo",
      btn_video: "Paper Video",
      btn_demos: "Live Demos",
      btn_releases: "Windows App",
      btn_bibtex: "Cite / BibTeX",

      kpi1_label: "Mean Completeness",
      kpi1_sub: "100% registration on 27 / 28 UAV sequences (vs. 12 valid for ORB-SLAM3)",
      kpi2_label: "Mean Runtime / Image",
      kpi2_sub: "Real-time on 25 / 28 missions; 3.30× faster than Metashape (wall-clock)",
      kpi3_label: "Mean ATE (RMSE)",
      kpi3_sub: "83.4% lower than SfM-on-the-fly; outperforms Metashape (3.91 m)",
      kpi4_label: "Benchmark Scale",
      kpi4_sub: "28 sequences · 7 datasets · 14,372 images · 193.0 km flight path",

      sec_video_tag: "Paper Presentation",
      sec_video_title: "Overview Video",
      sec_video_desc: "A 3-minute walkthrough of RGMAP's motivation, four-stage GNSS-coupled online SfM pipeline, live desktop demos, and benchmark results.",
      video_caption_title: "RGMAP Narrated Paper Overview",
      video_caption_text: "Covers M1–M4 architecture, live urban & agricultural orthomosaicking, and 28-sequence evaluation.",
      video_badge_hd: "HD MP4 · 02:58",

      sec_abstract_tag: "Abstract & Contributions",
      sec_abstract_title: "Bridging Online Visual Tracking and Photogrammetric Reliability",
      abstract_text:
        "Real-time UAV orthophoto generation is vital for the low-altitude economy, industrial inspection, and emergency rescue, requiring camera poses at the rate images arrive. Existing online structure from motion (SfM) methods register images solely against previously triangulated landmarks, often suffering from tracking failures. Moreover, although GNSS data is inherently required for georeferenced orthophotos, prior works mostly limit it to a post-hoc similarity transformation rather than leveraging it across the pipeline to boost robustness. To address these limitations, we propose RGMAP, a robust GNSS-guided online SfM and orthophoto mosaicking framework that incorporates GNSS priors at four stages: selecting initial pairs by GNSS-measured camera separation, refining PnP poses with Sampson epipolar residuals from untriangulated matches, re-registering failed images using landmarks from GNSS-nearest registered cameras, and adding camera-position factors to bundle adjustment (BA) under a dynamically re-estimated visual-to-ENU similarity transformation. Registered images are concurrently rectified onto a georeferenced plane on the fly. Evaluated across 28 sequences from seven UAV datasets, RGMAP achieves 99.88% mean image registration completeness (100% on 27 sequences), 1.294 s mean processing time per image (3.30× and 2.71× wall-clock speedups over Metashape and OpenDroneMap), and 3.056 m mean ATE RMSE (83.4% lower than SfM on-the-fly). We release RGMAP as a lightweight, CPU-only Windows application to promote widespread adoption and rapid emergency deployment.",

      hl1_title: "GNSS-Guided Metric Seed Initialization",
      hl1_desc: "Selects geometrically well-conditioned initial pairs by ENU antenna separation and scales the initial translation directly to physical meters before map growth.",
      hl2_title: "Hybrid PnP + Untriangulated Epipolar Refinement",
      hl2_desc: "Couples 2D–3D landmark reprojection residuals with focal-scaled Sampson epipolar constraints from untriangulated 2D–2D frontier matches.",
      hl3_title: "Single-Map GNSS-Neighborhood Recovery",
      hl3_desc: "Recovers failed registrations using deduplicated landmarks from GNSS-nearest registered cameras, preventing multi-submap fragmentation across sorties.",
      hl4_title: "Two-Tier GNSS-Constrained Bundle Adjustment",
      hl4_desc: "Embeds lever-arm compensated GNSS position factors into sliding-window local BA and periodic whole-map BA to suppress scale and doming drift.",

      sec_demos_tag: "Live Desktop System",
      sec_demos_title: "Real-Time Orthomosaicking Demonstrations",
      sec_demos_desc: "Screen recordings of the standalone CPU-only RGMAP Windows application generating georeferenced orthomosaics incrementally as UAV images arrive.",
      demo1_pill: "Urban Scene",
      demo1_title: "Online Urban Orthomosaic Generation",
      demo1_desc: "Each refined map snapshot feeds an asynchronous worker that rectifies registered images onto a georeferenced plane and blends them seamlessly in the Windows UI.",
      demo2_pill: "Agricultural Scene",
      demo2_title: "Progressive Coverage Accumulation over Satellite Basemap",
      demo2_desc: "Watch newly acquired orthomosaic tiles expand live over the surrounding satellite basemap, maintaining geometric alignment across homogeneous farmland.",

      sec_method_tag: "Methodology",
      sec_method_title: "Four-Stage GNSS-Coupled Online SfM Pipeline",
      sec_method_desc: "Rather than applying GNSS only as a post-hoc similarity transform, RGMAP coordinates visual observations and geographic priors across initialization, pose refinement, recovery, and two-tier optimization.",
      zoom_hint: "Click to enlarge",
      fig_framework_cap: "Overview of the RGMAP framework. Incoming UAV images and asynchronous GNSS measurements flow through spatially guided matching, baseline-constrained seed initialization (M1), hybrid epipolar pose refinement (M2), single-map geographic relocalization (M3), and two-tier GNSS-constrained bundle adjustment (M4), while read-only map snapshots drive asynchronous planar orthorectification and multiband mosaicking.",

      tab_m1: "M1 · Seed Init",
      tab_m2: "M2 · Epipolar Refinement",
      tab_m3: "M3 · Geo Recovery",
      tab_m4: "M4 · GNSS-Constrained BA",
      tab_ortho: "Async Orthomosaic",

      m1_title: "M1: Spatially Guided Matching & GNSS Metric Seed Initialization",
      m1_p: "Incoming images are downscaled to working resolution L_max = 1920 with 3,000 grid-balanced ORB features. Candidate matching is restricted to the K_m spatially nearest predecessors in local ENU coordinates, eliminating O(N²) retrieval overhead. For initialization, RGMAP selects the candidate pair whose 3D GNSS antenna baseline B_pq is closest to an ideal target baseline B★ (above degeneracy bound B_min), verifies two-view parallax, and scales the essential-matrix translation directly by B_ab.",
      m1_li1: "Eliminates short-baseline degeneracy common in correspondence-count ranking.",
      m1_li2: "Falls back gracefully to temporal neighbors and visual-only initialization during GNSS dropouts.",
      m1_li3: "Establishes a well-conditioned metric initial landmark structure prior to incremental growth.",

      m2_title: "M2: Hybrid Pose Refinement with Untriangulated Epipolar Constraints",
      m2_p: "In low-overlap aerial strips, the advancing frontier of a new frame shares verified 2D–2D matches with registered neighbors that lack 3D landmarks prior to triangulation. Starting from an accepted P3P/EPnP pose, RGMAP jointly minimizes Cauchy-robustified 2D–3D landmark reprojection residuals and focal-scaled signed Sampson epipolar residuals from untriangulated 2D–2D correspondences.",
      m2_li1: "2D–3D landmark residuals anchor metric translation magnitude to the existing map.",
      m2_li2: "Scale-invariant Sampson epipolar residuals constrain rotation and translation direction across the newly overlapping frontier.",
      m2_li3: "Improves ATE on 4/6 ablation sequences (average -4.5% error) and reduces runtime by 7.9% across scenes.",
      fig_m2_cap: "Epipolar pose refinement with untriangulated observations (M2). Pair-only 2D–2D matches with unknown depth contribute signed Sampson distance residuals alongside mapped 2D–3D reprojection residuals.",

      m3_title: "M3: Geographically Constrained Pose Recovery in a Single-Map Architecture",
      m3_p: "When standard PnP fails due to repetitive agricultural textures, abrupt 180° strip turns, or multi-sortie jumps, conventional incremental SfM discards frames or spawns disconnected sub-maps. RGMAP queries up to K_r registered cameras within a GNSS search radius d_max, extracts a filtered and landmark-deduplicated 2D–3D correspondence set, and re-runs LO-RANSAC P3P/EPnP directly within the unified single map.",
      m3_li1: "Prunes perceptual-aliasing outliers from distant flight strips without re-matching features.",
      m3_li2: "Enforces a single-map invariant (0/6 split sequences in ablation vs. 3/6 without M3).",
      m3_li3: "Avoids costly sub-map creation and merging (e.g., 477 s vs. 750 s on MSRS/Factory; 340 s vs. 539 s on STSS).",

      m4_title: "M4: Two-Tier GNSS-Constrained Bundle Adjustment",
      m4_p: "Prior to each BA solve, RGMAP robustly re-estimates the visual-to-ENU Sim(3) alignment via weighted Umeyama SVD with scale-consistency consensus and collinearity-aware gimbal attitude regularization. Lever-arm compensated GNSS position factors are then jointly optimized with visual reprojection residuals in both a frame-rate sliding-window local BA and an event-triggered periodic whole-map BA.",
      m4_li1: "Preserves Schur-complement sparsity with only a 6×6 block-diagonal addition per GNSS camera.",
      m4_li2: "Periodic whole-map BA uses adaptive Huber loss and monotonic RMSE rollback to eliminate long-strip doming drift.",
      m4_li3: "Removing M4 causes mean ATE to surge by +320.3% across multi-sortie and long-corridor flights.",
      fig_m4_cap: "Two-tier GNSS-constrained bundle adjustment (M4). (a) Local sliding window jointly optimizes variable poses and landmarks under visual reprojection and GNSS priors. (b) Per-frame execution sequence with conditional periodic whole-map BA.",

      ortho_title: "Asynchronous Snapshot-Isolated Planar Orthomosaicking",
      ortho_p: "To prevent rasterization from stalling camera tracking, orthorectification and multiband blending execute asynchronously on a background thread consuming immutable map snapshots. Camera poses are mapped into a persistent anchor frame and projected onto the median-elevation horizontal plane in local ENU coordinates.",
      ortho_li1: "Viewing-elevation weights q_i = α_i · sin²(ϑ_i) automatically prioritize near-nadir observations to suppress building lean and ghosting.",
      ortho_li2: "Localized Laplacian pyramid multiband blending operates strictly inside a halo-padded overlap bounding box for seam-free compositing at native resolution.",
      ortho_li3: "Exports georeferenced WGS84/UTM GeoTIFF and PNG products with world files on the fly.",

      sec_results_tag: "Experiments & Analysis",
      sec_results_title: "Comprehensive Benchmark Across 28 UAV Sequences",
      sec_results_desc: "Evaluated on 7 real-world datasets (CAS, ClusterFusion, MSRS, Tongji-STSS, TerrainFusion, WHU, NPU; 14,372 images; 193.0 km) on a single laptop (Core i5-13500HX, 16 GB RAM, CPU-only for RGMAP).",

      res_tab_overview: "Accuracy vs. Speed",
      res_tab_heatmaps: "Completeness & Runtime",
      res_tab_ate: "Trajectory Accuracy",
      res_tab_gcp: "RTK Checkpoints (STSS)",
      res_tab_ablation: "Ablation Study",

      fig4_cap: "Synthesis of global trajectory accuracy (ATE_RMSE) versus per-frame processing latency (T_pf) on log–log axes across all 28 sequences. RGMAP occupies the favorable lower-left Pareto region with mean T_pf = 1.294 s/image and mean ATE = 3.056 m (median 2.366 m).",
      tbl_summary_method: "Method",
      tbl_summary_mode: "Mode",
      tbl_summary_valid: "Valid Seqs",
      tbl_summary_comp: "Mean Comp.",
      tbl_summary_tpf: "Mean T_pf (s)",
      tbl_summary_ate: "Mean ATE (m)",
      tbl_summary_ortho: "Online Ortho",
      mode_offline: "Offline",
      mode_online: "Online",
      yes_text: "Yes",
      no_text: "No",
      offline_only: "Offline",

      fig5_cap: "Per-sequence trajectory completeness (%) across all 28 sequences. Hatched gray cells denote complete failure (0%), and orange borders mark 100% registration. RGMAP reaches 100% on 27/28 sequences (mean 99.88%).",
      fig8_cap: "Per-image processing time T_pf (s/frame) across all 28 sequences. RGMAP runs faster than the physical UAV capture interval in 25 of 28 missions (mean 1.294 s/image, 1.022 FPS effective throughput).",

      fig6a_cap: "Sequence-level Sim(3)-aligned ATE_RMSE heatmap (meters). Orange borders mark the lowest error per sequence.",
      fig6b_cap: "Logarithmic dot-plot of cross-method positional error spread within each dataset group.",
      fig11_cap: "Detailed trajectory error profiles on NPU/phantom3-ieu-kfs, ClusterFusion/guanshanpark, MSRS/building, and STSS/STSS: frame-wise position error, ECDF (gray band = 2 m consumer GNSS noise floor), and 2D spatial error maps.",

      fig13_cap: "Spatial distribution and zoomed inspection of 9 RTK-surveyed ground checkpoints (cb01–cb09) on the STSS orthomosaic. Red dots show RTK ground truth; RGMAP achieves 0.576 m planar error standard deviation across the 6.67 km mission.",
      gcp_note: "Decomposing RGMAP's 2.561 m planar RMSE reveals a uniform systematic datum bias (ΔX = +1.087 m, ΔY = +2.227 m, 96.8% of total RMSE) from uncalibrated GNSS lever-arm/timing offsets, while internal geometric consistency reaches 0.576 m Std — closely approaching offline Metashape (0.420 m) and ODM (0.362 m).",

      ablation_caption: "Controlled leave-one-out ablation across 6 representative sequences. Disabling GNSS-BA (w/o 4) causes mean ATE to surge by +320.3%, disabling epipolar refinement (w/o 2) increases mean ATE by +4.5% and runtime by +7.9%, and disabling geographic recovery (w/o 3) splits 3/6 sequences into disconnected sub-maps.",
      abl_col_cfg: "Configuration",
      abl_col_split: "Split Seqs",
      abl_col_delta: "Mean ΔATE",
      abl_full: "Full RGMAP",
      abl_wo1: "w/o M1 (GNSS Seed Init)",
      abl_wo2: "w/o M2 (Epipolar Refinement)",
      abl_wo3: "w/o M3 (Geo Recovery)",
      abl_wo4: "w/o M4 (GNSS-Constrained BA)",

      sec_gallery_tag: "Mapping Quality",
      sec_gallery_title: "28-Sequence Orthomosaic Gallery & Fine-Grained Comparison",
      sec_gallery_desc: "Seam-free georeferenced orthomosaics generated online across compact farmland, >15 km² multi-sortie towns, desert ridges, and high-rise urban blocks.",
      fig9_cap: "Gallery of georeferenced digital orthomosaics generated incrementally by RGMAP across all 28 benchmark sequences from 7 UAV datasets.",
      fig10_cap: "Qualitative comparison of fine-grained structural details (top to bottom: Metashape, ODM, RGMAP): (a) lattice transmission tower in TerrainFusion/mavic-factory, (b) perimeter traditional high-rise complex in MSRS/temple, (c) full-corridor industrial mosaic in NPU/phantom3-factory-kfs, and (d) campus rooftop infrastructure and vehicles in STSS/STSS.",

      sec_sw_tag: "Open-Source Release",
      sec_sw_title: "Lightweight CPU-Only Windows Application & CLI",
      sec_sw_desc: "Designed for out-of-the-box field surveying and emergency response — no GPU, Python, Qt, or Linux container required.",
      sw_card1_title: "Standalone Desktop & Batch Pipeline",
      sw_card1_p: "RGMAP ships as a self-contained Windows 10/11 64-bit installer (RGMAP-Setup.exe) bundling all runtime libraries, GDAL/PROJ georeferencing data, and optional XFeat/LighterGlue models, alongside a headless CLI (RGMAP-cli.exe) for scripted batch reconstruction.",
      chip1: "CPU-Only Real-Time",
      chip2: "Windows 10/11 x64 Installer",
      chip3: "Headless CLI & Batch Scripts",
      chip4: "WGS84 / UTM GeoTIFF Export",
      chip5: "Live Satellite Basemap Overlay",
      chip6: "Optional XFeat + LighterGlue",
      sw_doc_repo: "GitHub Repository",
      sw_doc_datasets: "Public Benchmark Datasets",
      sw_card2_title: "Quick Build & Packaging (Windows)",

      sec_bib_tag: "Citation",
      sec_bib_title: "BibTeX & Acknowledgements",
      copy_btn: "Copy BibTeX",
      copied_btn: "Copied!",
      funding_html:
        "<strong>Funding Acknowledgements:</strong> This work was supported by the Strategic Priority Research Program of Chinese Academy of Sciences (No. XDB0740100), the Key Research and Development Program of Guangxi (GuikeAB25069501), and the National Key Research and Development Program of China (2023YFB3905700).",
      footer_note: "RGMAP Project Page · Henan University · LREIS / IGSNRR, CAS · Key Lab of Low Altitude Geographic Information & Air Route, CAAC."
    },

    zh: {
      page_title: "RGMAP：面向无人机正射制图的 GNSS 引导鲁棒在线运动恢复结构框架",
      nav_video: "论文视频",
      nav_demos: "实时演示",
      nav_method: "核心方法",
      nav_results: "实验评估",
      nav_gallery: "制图成果",
      nav_software: "开源软件",
      nav_bibtex: "引用",

      hero_eyebrow: "在线无人机摄影测量 · 开源纯 CPU Windows 桌面应用",
      hero_title_main: "RGMAP：",
      hero_title_sub: "面向无人机正射制图的 GNSS 引导鲁棒在线运动恢复结构框架",
      aff1: "河南大学 低空技术与空天信息学院，河南 450046",
      aff2: "中国科学院地理科学与资源研究所 资源与环境信息系统国家重点实验室，北京 100101",
      aff3: "中国民用航空局 低空地理信息与航路重点实验室，北京 100101",
      aff4: "中国科学院大学，北京 100049",
      aff5: "许昌学院，河南许昌 461000",
      aff6: "武汉大学 遥感信息工程学院，湖北武汉 430079",
      correspondence: "联系作者：Bing Du（dubing23@mails.ucas.ac.cn） · 开源仓库：github.com/dubing-bit/RGMAP",

      btn_code: "GitHub 仓库",
      btn_video: "论文介绍视频",
      btn_demos: "实时系统演示",
      btn_releases: "Windows 客户端",
      btn_bibtex: "引用 / BibTeX",

      kpi1_label: "平均轨迹完整度",
      kpi1_sub: "28 个序列中 27 个实现 100% 注册（ORB-SLAM3 仅 12 个有效）",
      kpi2_label: "平均单帧耗时",
      kpi2_sub: "25 / 28 任务快于实际拍摄间隔；墙钟耗时较 Metashape 提速 3.30×",
      kpi3_label: "平均绝对轨迹误差",
      kpi3_sub: "较 SfM-on-the-fly 降低 83.4%，优于离线 Metashape（3.91 m）",
      kpi4_label: "评测基准规模",
      kpi4_sub: "7 大数据集 · 28 个真实序列 · 14,372 张影像 · 193.0 km 航程",

      sec_video_tag: "论文总览",
      sec_video_title: "论文演示视频",
      sec_video_desc: "近 3 分钟完整介绍 RGMAP 的研究动机、四阶段 GNSS 耦合在线 SfM 架构、桌面端实时成图效果与 28 序列综合评测。",
      video_caption_title: "RGMAP 论文配音介绍视频",
      video_caption_text: "涵盖 M1–M4 核心算法模块、城区/农田在线正射拼接演示与多维度量化对比。",
      video_badge_hd: "高清 MP4 · 02:58",

      sec_abstract_tag: "摘要与主要贡献",
      sec_abstract_title: "弥合在线视觉追踪与摄影测量级可靠性之间的鸿沟",
      abstract_text:
        "实时无人机正射影像生成对低空经济、工业巡检和应急救援至关重要，要求系统随影像到达同步解算相机位姿并更新地图。现有在线运动恢复结构（SfM）方法仅依赖已三角化的三维路标进行影像注册，在低重叠或弱纹理航带中极易发生追踪失败；同时，尽管地理参考正射影像天然依赖 GNSS 数据，已有研究大多仅将其用于事后相似变换对齐，而未在整个估计流程中加以利用。为此，我们提出 RGMAP——一种 GNSS 引导的鲁棒在线 SfM 与正射镶嵌框架，在四个关键阶段深度耦合 GNSS 先验：（1）依据 GNSS 物理基线优选初始像对并赋予真实尺度；（2）利用未三角化匹配对的 Sampson 对极残差对 PnP 位姿进行混合精化；（3）当常规注册失败时，基于 GNSS 最近邻已注册相机的路标在单一地图内实施重定位恢复；（4）在动态重估的视觉–ENU 相似变换下，将相机位置因子嵌入局部与周期全局光束法平差（BA）。已注册影像同步在后台线程投影至地理参考平面并实时镶嵌。在 7 个无人机数据集共 28 个真实序列上，RGMAP 平均注册完整度达 99.88%（27 个序列达 100%），平均单帧耗时 1.294 s（墙钟耗时较 Metashape 和 OpenDroneMap 分别提速 3.30× 与 2.71×），平均 ATE RMSE 降至 3.056 m（较 SfM-on-the-fly 降低 83.4%）。我们同步开源轻量级、开箱即用的 Windows 纯 CPU 桌面程序，助力外业与应急场景快速部署。",

      hl1_title: "M1：GNSS 引导的尺度初始化",
      hl1_desc: "利用局部 ENU 坐标中的天线基线优选视差良好的初始像对，并将双视图相对平移直接缩放至真实米制尺度。",
      hl2_title: "M2：融合未三角化对极约束的混合位姿精化",
      hl2_desc: "将已建图 2D–3D 重投影残差与未三角化 2D–2D 匹配的焦距归一化 Sampson 对极残差联合优化，强化前缘区域位姿约束。",
      hl3_title: "M3：单地图架构下的 GNSS 邻域重定位",
      hl3_desc: "追踪失败时从 GNSS 最近邻已注册相机提取去重路标重新执行 PnP，杜绝跨架次与掉头时的子图分裂。",
      hl4_title: "M4：两级 GNSS 约束光束法平差",
      hl4_desc: "在滑动窗口局部 BA 与周期性全局 BA 中引入杆臂补偿的 GNSS 位置因子，有效抑制长航带尺度漂移与穹顶变形。",

      sec_demos_tag: "桌面端实时系统",
      sec_demos_title: "在线正射制图实时演示",
      sec_demos_desc: "纯 CPU Windows 桌面版 RGMAP 实录画面：随无人机影像序列流入，异步生成并实时叠加地理参考正射镶嵌图。",
      demo1_pill: "城市场景",
      demo1_title: "城市建筑区在线正射影像生成",
      demo1_desc: "每次地图优化后发布只读快照，后台线程实时完成单帧平面正射纠正与多波段无缝融合并在主界面动态呈现。",
      demo2_pill: "农田场景",
      demo2_title: "卫星底图上的正射覆盖实时累积",
      demo2_desc: "第二段实录展示了在弱纹理农田区域中，新生成的正射瓦片如何在在线卫星底图上持续无缝扩展并保持严格地理配准。",

      sec_method_tag: "核心方法",
      sec_method_title: "四阶段 GNSS 耦合在线 SfM 技术路线",
      sec_method_desc: "RGMAP 不再将 GNSS 局限于事后配准，而是按重建状态在初始化、位姿精化、失败恢复与两级 BA 中协同发挥视觉与地理先验作用。",
      zoom_hint: "点击查看大图",
      fig_framework_cap: "RGMAP 系统总体架构图。流入的无人机影像与异步 GNSS 观测依次经过空间邻域引导匹配、基线约束初始化（M1）、未三角化对极位姿精化（M2）、单地图地理邻域重定位（M3）及两级 GNSS 约束光束法平差（M4），并由只读地图快照驱动异步平面正射纠正与多波段镶嵌。",

      tab_m1: "M1 · 尺度初始化",
      tab_m2: "M2 · 对极位姿精化",
      tab_m3: "M3 · 地理邻域恢复",
      tab_m4: "M4 · GNSS 约束 BA",
      tab_ortho: "异步正射镶嵌",

      m1_title: "M1：空间邻域引导匹配与 GNSS 尺度初始化",
      m1_p: "输入影像按最长边 L_max = 1920 归一化并提取 3,000 个网格均匀分布的 ORB 特征。候选匹配仅在局部 ENU 空间中选取最近的 K_m 帧，避免 O(N²) 全局检索开销。初始化阶段选取 3D 天线基线 B_pq 最接近理想目标基线 B★（且大于退化下限 B_min）的像对，经双视图几何与视差检验后，直接按实测基线 B_ab 恢复米制平移尺度。",
      m1_li1: "克服传统按匹配点数排序易选中短基线相邻帧导致的三角化退化问题。",
      m1_li2: "在 GNSS 信号缺失时自动平滑回退至时间邻域匹配与纯视觉初始化。",
      m1_li3: "在增量建图启动前建立几何条件良好且具备物理尺度的初始路标结构。",

      m2_title: "M2：结合未三角化对极约束的混合位姿精化",
      m2_p: "在低重叠航带中，当前帧新覆盖的前缘区域往往与已注册邻帧共享大量已通过几何验证、但尚未三角化的 2D–2D 匹配点。RGMAP 以通过检验的 P3P/EPnP 位姿为初值，联合最小化已建图 2D–3D 路标重投影残差与未三角化 2D–2D 匹配的焦距缩放 Sampson 对极残差（均采用 Cauchy 鲁棒核）。",
      m2_li1: "已建图 2D–3D 重投影项负责锚定相机平移的真实尺度。",
      m2_li2: "尺度无关的 Sampson 对极项在不预先三角化的前提下有效约束前缘区域的旋转与平移方向。",
      m2_li3: "消融实验表明，在 4/6 序列上提升轨迹精度（平均降低 4.5% ATE）并平均减少 7.9% 运行时间。",
      fig_m2_cap: "基于未三角化观测的对极位姿精化示意图（M2）。未知深度的 2D–2D 纯像对匹配提供有符号 Sampson 距离残差，与已建图 2D–3D 重投影残差联合优化当前相机位姿。",

      m3_title: "M3：单地图架构下的地理邻域位姿恢复",
      m3_p: "当重复农田纹理、航带 180° 急转或跨架次跳变导致常规 PnP 失败时，传统在线 SfM 往往丢弃影像或新建割裂子图。RGMAP 在最大地理半径 d_max 内检索最多 K_r 个 GNSS 最近邻已注册相机，从现有匹配图中提取过滤并按三维点 ID 去重的 2D–3D 关联集合，在统一单地图内重新求解 LO-RANSAC P3P/EPnP。",
      m3_li1: "无需重新特征匹配即可剔除远距离航带带来的感知混淆误匹配，显著提升内点率。",
      m3_li2: "严格保持单地图连续性（消融实验中 0/6 分裂，移除 M3 后 3/6 序列发生子图分裂）。",
      m3_li3: "避免反复新建与合并子图的额外开销（如 MSRS/Factory 从 750 s 降至 477 s，STSS 从 539 s 降至 340 s）。",

      m4_title: "M4：两级 GNSS 约束光束法平差",
      m4_p: "每次平差前，RGMAP 通过加权 Umeyama SVD 与尺度一致性检验动态重估视觉系到 ENU 系的 Sim(3) 相似变换，并在直线单航带共线退化时引入云台姿态先验正则化滚转角。随后将杆臂补偿后的 GNSS 位置残差嵌入帧级滑动窗口局部 BA 与周期触发的全局锚定 BA。",
      m4_li1: "每个 GNSS 因子仅关联单个相机位姿，在 Schur 补消元中仅增加 6×6 块对角项，保持稀疏求解效率。",
      m4_li2: "周期全局 BA 采用自适应 Huber 核与单调 RMSE 回滚保护机制，彻底消除长航带穹顶弯曲。",
      m4_li3: "消融实验表明，移除 M4 将导致多架次与长走廊场景平均 ATE 暴增 +320.3%。",
      fig_m4_cap: "两级 GNSS 约束光束法平差示意图（M4）。(a) 局部滑动窗口在视觉重投影因子与 GNSS 位置先验下联合优化变量相机与路标；(b) 单帧执行流程及条件触发的周期性全局 BA。",

      ortho_title: "快照隔离的异步平面正射镶嵌",
      ortho_p: "为避免栅格化阻塞在线 SfM 主线程，正射纠正与多波段融合运行在独立后台线程中，消费不可变只读地图快照。系统将相机位姿映射至持久锚定坐标系，并反投影至局部 ENU 中位高程参考平面。",
      ortho_li1: "基于观测仰角权重 q_i = α_i · sin²(ϑ_i) 自动优先选取近天底像素，显著抑制高层建筑倾斜与重影。",
      ortho_li2: "局部拉普拉斯金字塔多波段融合仅在重叠外包框内计算色彩过渡，在保持原始分辨率的同时消除拼接缝。",
      ortho_li3: "支持边飞边出标准 WGS84/UTM 投影 GeoTIFF 与配准 PNG 成果。",

      sec_results_tag: "实验与分析",
      sec_results_title: "28 个真实无人机序列综合基准评测",
      sec_results_desc: "覆盖 CAS、ClusterFusion、MSRS、Tongji-STSS、TerrainFusion、WHU、NPU 共 7 大数据集（14,372 张影像，193.0 km 航程），统一在单台笔记本（i5-13500HX / 16 GB 内存，RGMAP 仅使用 CPU）上评测。",

      res_tab_overview: "精度与效率帕累托",
      res_tab_heatmaps: "完整度与单帧耗时",
      res_tab_ate: "轨迹精度对比",
      res_tab_gcp: "RTK 检查点验证 (STSS)",
      res_tab_ablation: "消融实验",

      fig4_cap: "28 个序列全局轨迹精度（ATE_RMSE）与单帧处理耗时（T_pf）双对数综合对比。RGMAP 位于最有利的左下帕累托前沿（平均耗时 1.294 s/帧，平均 ATE 3.056 m，中位 ATE 2.366 m）。",
      tbl_summary_method: "对比方法",
      tbl_summary_mode: "运行模式",
      tbl_summary_valid: "有效序列数",
      tbl_summary_comp: "平均完整度",
      tbl_summary_tpf: "平均耗时 (s/帧)",
      tbl_summary_ate: "平均 ATE (m)",
      tbl_summary_ortho: "在线正射",
      mode_offline: "离线批处理",
      mode_online: "在线流式",
      yes_text: "支持",
      no_text: "不支持",
      offline_only: "仅离线",

      fig5_cap: "28 个基准序列的逐序列轨迹完整度（%）热力图。斜线灰格代表完全失败（0%），橙框标注 100% 完整注册。RGMAP 在 27/28 序列达到 100%，均值高达 99.88%。",
      fig8_cap: "28 个基准序列的单帧平均耗时 T_pf（s/帧）热力图。RGMAP 在 25/28 任务中处理速度快于实际相机拍摄间隔（均值 1.294 s/帧，有效吞吐 1.022 FPS）。",

      fig6a_cap: "逐序列 Sim(3) 对齐绝对轨迹误差 ATE_RMSE 热力图（单位：米），橙框标注各序列最优精度。",
      fig6b_cap: "各数据集分组内不同方法位置误差分布的对数散点图。",
      fig11_cap: "四个代表性序列（NPU/phantom3-ieu-kfs、ClusterFusion/guanshanpark、MSRS/building、STSS/STSS）的详细轨迹误差曲线、误差累计分布 ECDF（灰色带为 2 m 消费级 GNSS 噪声水平）及 2D 空间轨迹误差图。",

      fig13_cap: "STSS 校园正射影像上 9 个 RTK 实测地面检查点（cb01–cb09）的空间分布与局部放大检验。红点为 RTK 真值；RGMAP 在 6.67 km 航程上的平面误差标准差仅为 0.576 m。",
      gcp_note: "将 RGMAP 的 2.561 m 平面 RMSE 进一步分解可见：未标定机载 GNSS 杆臂与曝光同步偏差引入了一致的系统偏移（ΔX = +1.087 m，ΔY = +2.227 m，占总 RMSE 的 96.8%），而其内部几何一致性标准差仅为 0.576 m，逼近离线 Metashape（0.420 m）与 ODM（0.362 m）。",

      ablation_caption: "在 6 个代表性序列上的控制变量消融实验。移除 GNSS 约束 BA（w/o 4）会导致平均 ATE 飙升 +320.3%；移除对极位姿精化（w/o 2）会导致平均 ATE 上升 +4.5%、耗时增加 +7.9%；移除地理邻域重定位（w/o 3）会导致 3/6 序列分裂为多个子图。",
      abl_col_cfg: "实验配置",
      abl_col_split: "分裂序列",
      abl_col_delta: "平均 ΔATE",
      abl_full: "完整 RGMAP",
      abl_wo1: "w/o M1（关闭 GNSS 初始化）",
      abl_wo2: "w/o M2（关闭对极精化）",
      abl_wo3: "w/o M3（关闭地理重定位）",
      abl_wo4: "w/o M4（关闭 GNSS 约束 BA）",

      sec_gallery_tag: "成图质量",
      sec_gallery_title: "28 序列在线正射图谱与局部细节对比",
      sec_gallery_desc: "涵盖紧凑农田、超过 15 km² 的多架次城镇、荒漠山脊与高密度校园建筑，全程在线输出无撕裂、色彩均衡的地理参考正射影像。",
      fig9_cap: "RGMAP 在 7 大无人机数据集共 28 个序列上在线生成的地理参考数字正射影像（DOM）全景图谱。",
      fig10_cap: "局部精细结构成图对比（自上而下依次为 Metashape、ODM、RGMAP）：(a) TerrainFusion/mavic-factory 高压钢格栅铁塔；(b) MSRS/temple 测区边缘高层传统建筑群；(c) NPU/phantom3-factory-kfs 长走廊工业厂区整体几何；(d) STSS/STSS 校园屋顶设施与车辆。",

      sec_sw_tag: "开源软件发布",
      sec_sw_title: "轻量级纯 CPU Windows 桌面端与命令行工具",
      sec_sw_desc: "面向一线测绘与应急救援打造，开箱即用——目标主机无需安装 GPU 驱动、Python、Qt 或 Linux 环境。",
      sw_card1_title: "独立桌面客户端与批处理流水线",
      sw_card1_p: "RGMAP 提供完整的 Windows 10/11 64 位安装包（RGMAP-Setup.exe），内置运行库、GDAL/PROJ 投影数据及可选 XFeat/LighterGlue 模型，同时附带无界面命令行工具（RGMAP-cli.exe）支持自动化批量重建。",
      chip1: "纯 CPU 实时运行",
      chip2: "Windows 10/11 64位安装包",
      chip3: "无界面 CLI 与批处理脚本",
      chip4: "WGS84 / UTM GeoTIFF 导出",
      chip5: "实时卫星底图叠加",
      chip6: "可选 XFeat + LighterGlue",
      sw_doc_repo: "访问 GitHub 仓库",
      sw_doc_datasets: "公开评测数据集",
      sw_card2_title: "源码编译与打包（Windows）",

      sec_bib_tag: "学术引用",
      sec_bib_title: "BibTeX 与资助致谢",
      copy_btn: "复制 BibTeX",
      copied_btn: "已复制！",
      funding_html:
        "<strong>基金资助：</strong>本研究得到中国科学院战略性先导科技专项（XDB0740100）、广西重点研发计划（桂科 AB25069501）及国家重点研发计划（2023YFB3905700）的资助。",
      footer_note: "RGMAP 项目主页 · 河南大学 · 中国科学院地理科学与资源研究所（LREIS） · 中国民航局低空地理信息与航路重点实验室。"
    }
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    try {
      localStorage.setItem("rgmap_lang", lang);
    } catch (_) {}
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("rgmap_lang");
    } catch (_) {}

    const initial = urlLang === "zh" || urlLang === "en"
      ? urlLang
      : (saved === "zh" || saved === "en" ? saved : "en");

    applyLanguage(initial);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tab-group]").forEach((group) => {
      const buttons = group.querySelectorAll(".tab-btn");
      const panels = group.querySelectorAll(".tab-panel");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-tab");
          buttons.forEach((b) => b.classList.toggle("active", b === btn));
          panels.forEach((p) =>
            p.classList.toggle("active", p.getAttribute("data-panel") === target)
          );
        });
      });
    });
  }

  function initLightbox() {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");

    function openLightbox(src, caption) {
      imgEl.src = src;
      capEl.textContent = caption || "";
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".figure-img-wrap").forEach((wrap) => {
      wrap.addEventListener("click", () => {
        const img = wrap.querySelector("img");
        const card = wrap.closest(".figure-card");
        const cap = card ? card.querySelector(".figure-caption") : null;
        if (img) {
          openLightbox(img.src, cap ? cap.textContent.trim() : img.alt);
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  function initBibtexCopy() {
    const btn = document.getElementById("copy-bibtex");
    const code = document.getElementById("bibtex-code");
    if (!btn || !code) return;

    btn.addEventListener("click", async () => {
      const text = code.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const labelEl = btn.querySelector("span");
      if (labelEl) {
        labelEl.textContent = I18N[currentLang].copied_btn;
        setTimeout(() => {
          labelEl.textContent = I18N[currentLang].copy_btn;
        }, 1800);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initTabs();
    initLightbox();
    initBibtexCopy();
  });
})();

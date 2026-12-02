# RGMAP: GNSS-Guided Robust Online Structure from Motion for UAV Orthophoto Mapping

**Project Homepage:** https://dubing-bit.github.io/RGMAP/

**Authors:** Bing Du, Xiaohan Liao, Huping Ye, Huanyin Yue, Yansong Duan, Zhengqiang Li, Jianli Liu, Yuyu Zhang

---

## Overview

RGMAP is a robust GNSS-guided online Structure from Motion (SfM) and real-time UAV orthophoto mapping framework that integrates GNSS priors across four tightly coupled stages:

1. **M1 — GNSS-Guided Metric Seed Initialization**
2. **M2 — Hybrid PnP + Untriangulated Epipolar Pose Refinement**
3. **M3 — Single-Map GNSS-Neighborhood Pose Recovery**
4. **M4 — Two-Tier GNSS-Constrained Bundle Adjustment**

Evaluated across 28 real-world UAV sequences from 7 benchmark datasets (14,372 images, 193.0 km), RGMAP achieves **99.88%** mean completeness (100% on 27/28 sequences), **1.294 s/image** mean runtime (real-time on 25/28 missions), and **3.056 m** mean ATE RMSE on CPU alone.

## Citation

```bibtex
@article{du2026rgmap,
  title   = {RGMAP: GNSS-guided robust online structure from motion for UAV orthophoto mapping},
  author  = {Du, Bing and Liao, Xiaohan and Ye, Huping and Yue, Huanyin and Duan, Yansong and Li, Zhengqiang and Liu, Jianli and Zhang, Yuyu},
  year    = {2026},
  url     = {https://github.com/dubing-bit/RGMAP}
}
```

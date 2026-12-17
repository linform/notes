---
title: 固体物理 · 复习速查与自测
description: 概念联系、解题流程、易错点与可展开答案的闭卷自测。
status: 已整理
tags:
  - 习题与自测
---

# 复习速查与自测

[课程概览](index.md) · [习题解析](exercises.md) · <a href="../../../downloads/solid-state-anki.csv" download="固体物理-Anki自测卡.csv">下载 Anki 记忆卡（CSV）</a>

<div class="notes-section-jump" markdown="1">

**本页速跳**：[期末考点地图](#exam-map)（[第 1–4 章书面要点](#exam-ch1-4) · [第 6–7 章补充重点](#exam-ch6-7) · [计算题专项](#exam-calc)） · [核心联系](#_2) · [声子/能带计算套路](#calc-patterns) · [磁有序与磁化率总表](#magnetism-chi-summary) · [能带解题流程](#_3) · [易错点检查](#_4) · [闭卷自测（64 题）](#self-test)（[第一章 Q1–Q5, Q59](#q01) · [第二章 Q33–Q34, Q60–Q61](#q33) · [第三章 Q6–Q11](#q06) · [单电子/Bloch Q12–Q19](#q12) · [统计/运动 Q20–Q26](#q20) · [紧束缚 Q27–Q29, Q62](#q27) · [DFT Q30–Q32](#q30) · [第五章 Q35–Q38](#q35) · [第六章 Q39–Q46, Q63](#q39) · [第七章 Q47–Q58, Q64](#q47)）

</div>

## 期末复习要点与考点地图 {#exam-map}

!!! exam "使用说明与重点分级"
    本清单依据课程发布的《固体物理（2班）复习要点》（第 1–4 章书面要点）及补充提示（第 6–7 章输运与磁学核心概念、声子与能带计算题）整理，与各章节页内的徽章、考点提示框和荧光高亮一一对应。

    - <span class="notes-badge notes-badge--exam">期末重点</span> 老师明确列出的核心概念、物理图像与必会结论。
    - <span class="notes-badge notes-badge--calc">计算重点</span> 高频推导与定量计算方向（尤其声子、能带及结构/结合/磁矩典型计算）。
    - <span class="notes-badge notes-badge--ext">拓展 · 未列入本次要点</span> [4.22–4.26 DFT](dft.md)、[第五章大部](free-electron-metals.md)（其中 5.2/5.3 与第 4/6 章衔接）、[6.6–6.10 自旋输运](spintronics-transport.md)、[7.9–7.12 磁各向异性与磁畴](anisotropy-domains.md) 保留全部正文，考前可先聚焦下方清单。
    - 下方复选框支持直接勾选，进度自动保存在当前浏览器本地；可按「全部 / 未掌握 / 计算重点」快速筛选。

<div class="notes-exam-checklist" data-checklist-id="solid-state-2026" markdown="1">

<div class="notes-exam-part" markdown="1">

### 第一至四章 · 书面复习要点 {#exam-ch1-4}

<div class="notes-exam-group" markdown="1">

#### 第一章 · 晶体结构（[进入本章](structure.md)） {#exam-ch1}

- [ ] <span data-exam-id="ch1-01"></span>**晶格、基元、布拉维格子、基矢、格矢、格点** <span class="notes-badge notes-badge--exam">期末重点</span> — 理解“晶体结构 = 布拉维格子 + 基元”与平移等价判定 · [1.1 晶格与基元](structure.md#11) · [自测 Q1](#q01)
- [ ] <span data-exam-id="ch1-02"></span>**复式晶格的基矢与原子坐标计算** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 掌握石墨烯、金刚石、NaCl、CsCl、HCP 的原胞基矢与分数坐标写法 · [1.1](structure.md#11) · [1.7 典型晶体结构](structure.md#17) · [自测 Q3](#q03)
- [ ] <span data-exam-id="ch1-03"></span>**原胞、WS 原胞、单胞（惯胞）** <span class="notes-badge notes-badge--exam">期末重点</span> — 体积不变性、通用三步取法与 WS 原胞（Voronoi 胞）构造 · [1.2 原胞与单胞](structure.md#12) · [自测 Q2](#q02)
- [ ] <span data-exam-id="ch1-04"></span>**晶格分类：三种立方格子的基矢** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — SC / BCC / FCC 原胞基矢、惯用胞格点数、配位数、致密度与 WS 原胞形状 · [1.3 三种立方格子](structure.md#13)
- [ ] <span data-exam-id="ch1-05"></span>**晶向、晶面的含义及记法** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $[uvw]$、$\langle uvw\rangle$、$(hkl)$、$\{hkl\}$ 记法，截距倒数化整与立方晶面间距公式 · [1.4 密勒指数](structure.md#14)
- [ ] <span data-exam-id="ch1-06"></span>**七大晶系，14 种布拉维格子** <span class="notes-badge notes-badge--exam">期末重点</span> — 晶胞轴长轴角约束、P/I/F/C/R 格心分布与晶体学旋转对称限制 · [1.6 七晶系与十四格子](structure.md#16) · [例 1](exercises.md#ex-01)
- [ ] <span data-exam-id="ch1-07"></span>**布拉格条件、劳厄方程** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $2d_{hkl}\sin\theta=n\lambda$、$\Delta\mathbf k=\mathbf G$ 及两者的严格等价关系 · [1.10 Bragg 与 Laue](structure.md#110-bragg-laue-ewald) · [例 2](exercises.md#ex-02)
- [ ] <span data-exam-id="ch1-08"></span>**倒格子与正格子；计算晶体倒格子格矢的方法** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$ 叉乘求法、体积互逆、$\mathbf G_{hkl}\perp(hkl)$ 及 BCC/FCC 互为倒格子 · [1.8 倒格子](structure.md#18) · [1.9](structure.md#19) · [例 3](exercises.md#ex-03)
- [ ] <span data-exam-id="ch1-09"></span>**布里渊区的概念** <span class="notes-badge notes-badge--exam">期末重点</span> — 倒空间的 WS 原胞构造、布拉格平面与 SC/BCC/FCC 第一 BZ 形状 · [1.9 第一布里渊区](structure.md#19) · [自测 Q2](#q02)
- [ ] <span data-exam-id="ch1-10"></span>**Ewald 球；基本的两种 XRD 测量方法（Laue、Weissenberg）** <span class="notes-badge notes-badge--exam">期末重点</span> — Ewald 球几何作图、Laue 法（白光定单晶）与 Weissenberg 法（单色转晶同步移片）原理对比 · [1.10 Ewald 球与 XRD 方法](structure.md#110-bragg-laue-ewald) · [自测 Q59](#q59)
- [ ] <span data-exam-id="ch1-11"></span>**结构因子（判断衍射峰是否存在），SC、BCC 和 FCC 的消光条件** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 几何结构因子求和与 SC/BCC/FCC/金刚石/NaCl 消光判据 · [1.11 结构因子与消光](structure.md#111) · [自测 Q4](#q04) · [Q5](#q05)

</div>

<div class="notes-exam-group" markdown="1">

#### 第二章 · 固体的结合（[进入本章](bonding.md)） {#exam-ch2}

- [ ] <span data-exam-id="ch2-01"></span>**晶体结合能；原子相互吸引和排斥能的起源** <span class="notes-badge notes-badge--exam">期末重点</span> — 参考态与正负号约定、长程静电吸引与短程泡利不相容/动能排斥 · [2.1 结合能与约定](bonding.md#21) · [自测 Q33](#q33)
- [ ] <span data-exam-id="ch2-02"></span>**晶体中的键合类型与判断** <span class="notes-badge notes-badge--exam">期末重点</span> — 离子/共价/金属/范德华/氢键的特征，结合电离能、亲和能与电负性差判断 · [2.2 电负性](bonding.md#22) · [2.3 成键类型](bonding.md#23)
- [ ] <span data-exam-id="ch2-03"></span>**马德隆常数；晶体平衡条件** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 交错求和条件收敛、$U'(r_0)=0$ 与 $U''(r_0)>0$（$n>1$）、由结合能求压力与体积模量 · [2.4 马德隆常数](bonding.md#24) · [2.5 压力与模量](bonding.md#25) · [例 4](exercises.md#ex-04) · [例 5](exercises.md#ex-05) · [自测 Q34](#q34)
- [ ] <span data-exam-id="ch2-04"></span>**三种强键合晶体之间的区别和联系** <span class="notes-badge notes-badge--exam">期末重点</span> — 离子键、共价键、金属键在电子局域性/方向性/饱和性/导电性上的差异与静电量子统一性 · [2.3 成键类型与强键对比](bonding.md#23) · [自测 Q60](#q60)
- [ ] <span data-exam-id="ch2-05"></span>**vdW 力的三种来源** <span class="notes-badge notes-badge--exam">期末重点</span> — 永久偶极取向力（Keesom）、诱导力（Debye）、量子涨落色散力（London）及 $-C_6/r^6$ 标度 · [2.3 范德华来源](bonding.md#23) · [自测 Q61](#q61)

</div>

<div class="notes-exam-group" markdown="1">

#### 第三章 · 晶格振动（[进入本章](phonons.md)） {#exam-ch3}

- [ ] <span data-exam-id="ch3-01"></span>**简谐近似；BvK 周期性边界条件** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 平衡位置泰勒展开取二次项、允许分立波矢 $q=2\pi j/(N_c a_{\mathrm{cell}})$ 与第一 BZ 内每条振动支的独立波矢数等于原胞数 $N_c$（$d$ 维每胞 $s$ 原子总模式数为 $dsN_c$） · [3.1 单原子链](phonons.md#31) · [3.2 波矢与模式数](phonons.md#32)
- [ ] <span data-exam-id="ch3-02"></span>**格波解的色散关系；长波极限与短波极限** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 一维单/双原子链 $\omega(q)$ 推导、$q\to0$ 声速与光学极限、区边界驻波（$v_g=0$）与频隙 · [3.1](phonons.md#31) · [3.3 双原子链](phonons.md#33) · [自测 Q7](#q07)
- [ ] <span data-exam-id="ch3-03"></span>**声学支与光学支；晶格中声学支与光学支数目** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 原胞含 $s$ 个原子时，$d$ 维晶体共有 $ds$ 支（$d$ 支声学、$d(s-1)$ 支光学），三维即 3 声学 + $3s-3$ 光学 · [3.3](phonons.md#33) · [3.4 三维振动](phonons.md#34) · [自测 Q6](#q06) · [Q8](#q08)
- [ ] <span data-exam-id="ch3-04"></span>**简正坐标的物理意义** <span class="notes-badge notes-badge--exam">期末重点</span> — 通过质量加权与幺正变换把耦合原子位移解耦为 $3sN_c$ 个彼此独立的简谐振子模式 · [3.4 动力学矩阵与简正坐标](phonons.md#34)
- [ ] <span data-exam-id="ch3-05"></span>**声子的概念与基本性质；平均声子数、声子平均能量** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 格波能量量子 $\hbar\omega$、玻色子（化学势 $\mu=0$）、准动量、$\bar n=(e^{\hbar\omega/k_BT}-1)^{-1}$ 与 $\bar E=(\bar n+\tfrac12)\hbar\omega$ · [3.5 声子量子化](phonons.md#35) · [自测 Q9](#q09)
- [ ] <span data-exam-id="ch3-06"></span>**声子的实验测量方法；典型的非简谐效应** <span class="notes-badge notes-badge--exam">期末重点</span> — 非弹性中子散射（全 BZ 色散）与拉曼/布里渊光散射（近 $q=0$）；热膨胀、有限热导率（U 过程）、声子寿命 · [3.6 非简谐效应](phonons.md#36) · [3.7 实验测量](phonons.md#37)
- [ ] <span data-exam-id="ch3-07"></span>**三种固体热容理论的区别和联系** <span class="notes-badge notes-badge--exam">期末重点</span> — 经典杜隆—珀蒂、爱因斯坦、德拜模型在态密度假设与高低温行为上的对比 · [3.8 杜隆—珀蒂](phonons.md#38) · [3.12 热容比较](phonons.md#312)
- [ ] <span data-exam-id="ch3-08"></span>**爱因斯坦模型的基本假设、结论（高低温极限）与不足** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 单一频率 $\omega_E$ 独立振子；高温还原 $3N_{\mathrm{at}}k_B$，低温指数衰减过快（忽略低频声学支） · [3.9 爱因斯坦模型](phonons.md#39)
- [ ] <span data-exam-id="ch3-09"></span>**德拜模型的基本假设、结论（高低温极限）与不足** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 弹性连续介质线性色散 + 截止频率 $\omega_D$ 守恒总模式数；三维低温 $T^3$ 律、高温 $3N_{\mathrm{at}}k_B$；忽略色散弯折与光学支 · [3.10 德拜态密度](phonons.md#310) · [3.11 德拜热容](phonons.md#311) · [例 6](exercises.md#ex-06) · [自测 Q10](#q10)

</div>

<div class="notes-exam-group" markdown="1">

#### 第四章 · 能带理论（[4.1–4.5](electron-models.md) · [4.6–4.11](bloch.md) · [4.12–4.17](electron-statistics.md) · [4.18–4.21](tight-binding.md)） {#exam-ch4}

- [ ] <span data-exam-id="ch4-01"></span>**定态薛定谔方程；能带理论中常用的近似及其物理意义** <span class="notes-badge notes-badge--exam">期末重点</span> — 绝热近似（Born–Oppenheimer）、独立电子近似、单电子/有效周期势近似的物理依据与边界 · [4.1 三种近似](electron-models.md#41) · [自测 Q11](#q11)
- [ ] <span data-exam-id="ch4-02"></span>**布洛赫定理；布洛赫函数的性质** <span class="notes-badge notes-badge--exam">期末重点</span> — $\psi_{n\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{n\mathbf k}(\mathbf r)$、平移相差相位因子 $e^{i\mathbf k\cdot\mathbf R}$、倒格矢周期性、电荷密度周期性与简约区表示 · [4.6 Bloch 定理](bloch.md#46-bloch) · [4.7 原胞问题](bloch.md#47) · [自测 Q13](#q13) · [Q14](#q14)
- [ ] <span data-exam-id="ch4-03"></span>**近自由电子近似：概念、非对角元和带隙的求解** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 弱周期势中心方程、非对角耦合项 $V_{\mathbf G-\mathbf G'}$、布里渊区边界二能级简并微扰开隙 $\Delta E=2|V_{\mathbf G}|$ 与驻波电荷分布 · [4.8 中心方程](bloch.md#48) · [4.10 非简并](bloch.md#410) · [4.11 简并开隙](bloch.md#411) · [例 7](exercises.md#ex-07) · [自测 Q16–Q18](#q16)
- [ ] <span data-exam-id="ch4-04"></span>**紧束缚近似：概念，利用最近邻近似求解能带结构** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 原子轨道线性组合（LCAO）、在位能与跃迁积分、一维链/简单立方 $s,p$ 带与石墨烯色散求解 · [4.18 紧束缚](tight-binding.md#418) · [4.19 一维/立方 s 带](tight-binding.md#419-s) · [4.20 p 轨道](tight-binding.md#420-p) · [4.21 石墨烯](tight-binding.md#421-dirac) · [例 8](exercises.md#ex-08) · [例 10](exercises.md#ex-10) · [自测 Q27–Q29](#q27)
- [ ] <span data-exam-id="ch4-05"></span>**两种近似的联系；带隙的起源** <span class="notes-badge notes-badge--exam">期末重点</span> — 近自由电子（弱势散射/布拉格驻波）与紧束缚（原子能级劈裂展宽）两端图像统一，带隙源于晶格周期势与对称性 · [4.18 两种近似对比](tight-binding.md#418) · [4.11 带隙物理](bloch.md#411) · [自测 Q62](#q62)
- [ ] <span data-exam-id="ch4-06"></span>**不同维度晶体中的电子态密度；费米面的概念** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 1D（$\varepsilon^{-1/2}$）、2D（常数）、3D（$\varepsilon^{1/2}$）自由电子 DOS 推导与自旋计数；零温等能面 $E_F$ 与费米面 · [4.12 电子态密度](electron-statistics.md#412) · [4.13 费米面](electron-statistics.md#413) · [例 12](exercises.md#ex-12) · [自测 Q20](#q20)
- [ ] <span data-exam-id="ch4-07"></span>**费米—狄拉克分布及其随温度的变化；电子热容随温度的变化特性** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $f(\varepsilon)$ 随 $T$ 仅在 $E_F\pm k_BT$ 展宽、Sommerfeld 展开、$C_{V,e}=\gamma T\propto T$ 与总热容 $C_V/T=\gamma+AT^2$ · [4.13](electron-statistics.md#413) · [4.14 电子热容](electron-statistics.md#414-sommerfeld) · [例 9](exercises.md#ex-09) · [自测 Q21–Q24](#q21)
- [ ] <span data-exam-id="ch4-08"></span>**导体、绝缘体、半导体的能带论解释；满带与非满带的导电性质** <span class="notes-badge notes-badge--exam">期末重点</span> — 按能带填充与价/导带带隙大小判别；为何每带容纳 $2N_c$ 电子、满带不导电而部分填充带导电 · [4.15 填充与导电性](electron-statistics.md#415) · [自测 Q14](#q14) · [Q19](#q19)
- [ ] <span data-exam-id="ch4-09"></span>**准动量、群速度与布洛赫振荡；电流的起源** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $\mathbf v_g=\frac1\hbar\nabla_{\mathbf k}\varepsilon$、$\hbar\dot{\mathbf k}=\mathbf F_{\mathrm{ext}}$、布洛赫振荡周期 $T_B=2\pi\hbar/(e|E|a)$ 及外场打破 $\pm\mathbf k$ 抵消产生净电流 · [4.16 半经典运动](electron-statistics.md#416) · [4.17 Bloch 振荡](electron-statistics.md#417-bloch) · [例 10](exercises.md#ex-10) · [自测 Q15](#q15) · [Q25](#q25)
- [ ] <span data-exam-id="ch4-10"></span>**有效质量的概念及应用** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 逆有效质量张量 $(m^{*-1})_{ij}=\frac{1}{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\partial k_j}$、能带底正质量与能带顶负质量（空穴图像）及在输运/光学中的应用 · [4.16 有效质量](electron-statistics.md#416) · [自测 Q26](#q26)

</div>

</div>

<div class="notes-exam-part" markdown="1">

### 第六至七章 · 重点概念与磁学要点 {#exam-ch6-7}

<div class="notes-exam-group" markdown="1">

#### 第六章 · 电子输运与玻尔兹曼方程（[进入本章](transport-boltzmann.md)） {#exam-ch6}

- [ ] <span data-exam-id="ch6-01"></span>**马西森定则与剩余电阻** <span class="notes-badge notes-badge--exam">期末重点</span> — $\rho(T)=\rho_0+\rho_{\mathrm{ph}}(T)$（杂质/缺陷散射与声子散射速率近似独立相加）；$T\to0$ 趋于常数的剩余电阻 $\rho_0$ 与剩余电阻比 RRR 的意义及偏离条件 · [6.2 马西森定则与剩余电阻](transport-boltzmann.md#62) · [自测 Q39](#q39) · [Q63](#q63)
- [ ] <span data-exam-id="ch6-02"></span>**玻尔兹曼方程与弛豫时间概念** <span class="notes-badge notes-badge--exam">期末重点</span> — 非平衡分布函数 $f(\mathbf r,\mathbf k,t)$、漂移项与碰撞项平衡、弛豫时间近似 $(\partial f/\partial t)_{\mathrm{coll}}=-(f-f_0)/\tau$ 的物理含义（撤去外场后指数弛豫回平衡的特征时间）与适用条件 · [6.4 玻尔兹曼方程](transport-boltzmann.md#64) · [例 14](exercises.md#ex-14) · [自测 Q42](#q42)

</div>

<div class="notes-exam-group" markdown="1">

#### 第七章 · 固体磁性（[7.1–7.4 磁学基础](magnetism-basics.md) · [7.5–7.8 磁有序与交换](magnetic-order-exchange.md)） {#exam-ch7}

- [ ] <span data-exam-id="ch7-01"></span>**原子与离子磁矩、角动量（L–S 耦合、洪德法则与轨道淬灭）** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — 轨道/自旋磁矩与总角动量 $\mathbf J=\mathbf L+\mathbf S$；洪德三法则确定基态谱项 $^{2S+1}L_J$；$3d$ 过渡金属轨道淬灭（$\mu_{\mathrm{eff}}\approx2\sqrt{S(S+1)}\mu_B$）与 $4f$ 稀土离子对比 · [7.2 原子磁矩与角动量](magnetism-basics.md#72-g) · [例 18](exercises.md#ex-18) · [自测 Q48](#q48)
- [ ] <span data-exam-id="ch7-02"></span>**朗德 $g$ 因子（Landé g-factor）** <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span> — $g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$（要求 $J>0$；纯轨道 $g_L=1$、纯自旋 $g_S=2$）的矢量投影推导与有效磁矩 $\mu_{\mathrm{eff}}=g_J\sqrt{J(J+1)}\mu_B$（$J=0$ 如 $\mathrm{Eu^{3+}}$ 基态 $\mu_J=0$，实际磁矩来自低激发态热占据及 Van Vleck 贡献） · [7.2 朗德 g 因子](magnetism-basics.md#72-g) · [例 19](exercises.md#ex-19)
- [ ] <span data-exam-id="ch7-03"></span>**磁有序有几种（铁磁、反铁磁、亚铁磁及非共线/复杂磁序）** <span class="notes-badge notes-badge--exam">期末重点</span> — 清晰列举铁磁（FM）、反铁磁（AFM）、亚铁磁（FiM）与螺旋/倾角/自旋玻璃等非共线与无序磁序的自旋排布和净磁矩特征 · [7.5 铁磁](magnetic-order-exchange.md#75) · [7.6 反铁磁/亚铁磁与复杂磁序](magnetic-order-exchange.md#76) · [磁序总表](#magnetism-chi-summary) · [自测 Q64](#q64)
- [ ] <span data-exam-id="ch7-04"></span>**各类磁性的磁化率 $\chi(T)$ 关系** <span class="notes-badge notes-badge--exam">期末重点</span> — 掌握朗之万抗磁（负常数）、朗之万/布里渊顺磁（居里定律 $\chi=C/T$）、泡利顺磁与朗道抗磁（近与 $T$ 无关且 $\chi_L=-\tfrac13\chi_P$）、铁磁居里—外斯定律（$\chi=C/(T-T_C)$）、反铁磁（$T>T_N$ 服从 $C/(T+\theta)$，$T<T_N$ 区分 $\chi_\parallel\to0$ 与 $\chi_\perp\approx\text{常数}$）与亚铁磁双曲线 $1/\chi-T$ 关系 · [7.3](magnetism-basics.md#73) · [7.4](magnetism-basics.md#74) · [7.5](magnetic-order-exchange.md#75) · [7.6](magnetic-order-exchange.md#76) · [磁化率总表](#magnetism-chi-summary) · [自测 Q49–Q52](#q49)
- [ ] <span data-exam-id="ch7-05"></span>**斯托纳判据（Stoner 判据）** <span class="notes-badge notes-badge--exam">期末重点</span> — 巡游电子能带劈裂的动能代价与交换能收益竞争，自发铁磁判据 $U\cdot\mathcal D(E_F)\ge 1$（或按单自旋态密度 $\tilde{\mathcal D}=\tfrac12\mathcal D$ 记为 $I\cdot\tilde{\mathcal D}(E_F)\ge 1$ / $I\cdot g(E_F)\ge 1$，其中 $I=2U$）及其对 Fe/Co/Ni 为铁磁、Pd/Pt 为增强顺磁的解释 · [7.8 Stoner 判据](magnetic-order-exchange.md#78) · [自测 Q54](#q54)

</div>

</div>

<div class="notes-exam-part" markdown="1">

### 高频计算题专项导航 {#exam-calc}

<div class="notes-exam-group" markdown="1">

- [ ] <span data-exam-id="calc-01"></span>**【声子计算】一维单/双原子链色散、声速、光学支频率与频隙** <span class="notes-badge notes-badge--calc">计算重点</span> — 列运动方程求 $\omega(q)$、检验长波/短波极限、数清声学/光学支个数 · [3.1–3.3](phonons.md#31) · [计算套路](#calc-patterns)
- [ ] <span data-exam-id="calc-02"></span>**【声子计算】德拜/爱因斯坦声子态密度、截止频率与高低温热容** <span class="notes-badge notes-badge--calc">计算重点</span> — 尤其一维/二维/三维德拜模型的 $\omega_D$、$T_D$、低温幂次与高温经典极限 · [3.9–3.11](phonons.md#39) · [例 6（一维德拜热容）](exercises.md#ex-06) · [计算套路](#calc-patterns)
- [ ] <span data-exam-id="calc-03"></span>**【能带计算】近自由电子中心方程、非对角元与简并微扰开隙** <span class="notes-badge notes-badge--calc">计算重点</span> — 傅里叶分解找非零 $V_{\mathbf G}$、判定简并度、对角化求能隙与驻波 · [4.8–4.11](bloch.md#48) · [例 7（二维周期势开隙）](exercises.md#ex-07) · [计算套路](#calc-patterns)
- [ ] <span data-exam-id="calc-04"></span>**【能带计算】紧束缚最近邻能带、带宽、群速度与有效质量** <span class="notes-badge notes-badge--calc">计算重点</span> — 写结构相位和、算一维/简单立方 $s,p$ 带或石墨烯色散，求一阶导群速度、二阶导逆有效质量张量 $(m^{*-1})_{ij}$（求逆得 $m^*$）与布洛赫振荡位移 · [4.16](electron-statistics.md#416) · [4.19–4.21](tight-binding.md#419-s) · [例 8](exercises.md#ex-08) · [例 10](exercises.md#ex-10)
- [ ] <span data-exam-id="calc-05"></span>**【能带/统计计算】不同维度电子态密度、费米能 $E_F$ 与电子热容** <span class="notes-badge notes-badge--calc">计算重点</span> — 1D/2D/3D 态密度 $D(\varepsilon)$、由电子密度求 $k_F,E_F,T_F$ 及低温 $C_{V,e}=\frac{\pi^2}{3}D(E_F)k_B^2T$ · [4.12–4.14](electron-statistics.md#412) · [例 9](exercises.md#ex-09) · [例 11](exercises.md#ex-11) · [例 12](exercises.md#ex-12)
- [ ] <span data-exam-id="calc-06"></span>**【基础计算】倒格子/结构因子消光、马德隆平衡与洪德法则/朗德 $g$ 因子** <span class="notes-badge notes-badge--calc">计算重点</span> — 易出小计算题：倒格子证明、XRD 面间距、一维马德隆常数、压缩压力与体积模量、$3d/4f$ 离子有效磁矩 · [例 2–5](exercises.md#ex-02) · [例 18–19](exercises.md#ex-18)

</div>

</div>

</div>

<!-- course:body -->

## 需要能独立解释的联系

| 联系 | 核心解释 |
| --- | --- |
| 晶格与衍射 | 周期平移允许特定倒格矢，基元决定相应振幅 |
| 结合与振动 | 平衡点的一阶导数为零，二阶曲率决定简谐力常数 |
| 振动与热容 | 色散决定态密度，量子统计决定每种模式的平均能量 |
| 原胞与模式数 | 每原胞 $s$ 个原子，三维每波矢就有 $3s$ 个振动模式 |
| 声子与电子 | 共用倒格子和布里渊区，但能量、统计及自由度不同 |
| 势阱与能带 | 局域能级经轨道耦合展宽；周期性决定 Bloch 形式，边界决定允许 $k$ |
| 倒格矢与开隙 | 平面波动量相差倒格矢才有周期势耦合；简并处需对角化 |
| DOS 与热容 | DOS 数“有多少态”，费米分布数“占多少态”，只有费米能附近参与低温激发 |
| 色散与动力学 | 一阶导数给群速度，二阶导数给逆有效质量 |
| 轨道与 Dirac 点 | 两子格形成两条 π 带；结构相位和在 $K$ 点抵消，使两带接触 |
| 模型与 DFT | NFE／TB 用给定势或跃迁理解能带；DFT 自洽近似基态有效势和总能量 |
| Drude 与 Sommerfeld | 二者都用独立自由电子，但量子统计把热激发、导电与热导都压缩到费米面附近 |
| 周期势与电阻 | 理想周期晶格中 Bloch 波无散射；电阻源于声子热振动与杂质缺陷破坏周期性 |
| 散射与玻尔兹曼方程 | 外场使费米球平移、散射拉回平衡；大角度权重 $(1-\cos\theta)$ 导致低温 $\rho\propto T^5$ |
| 自旋通道与磁阻 | 铁磁体两自旋 $3d$ 态密度不等，并联双通道和自旋守恒隧穿分别产生 GMR 与 TMR |
| SOC 与霍尔家族 | 自旋轨道耦合把纵向电荷流转化为横向纯自旋流（SHE）与反常霍尔电压（AHE） |
| 原子磁矩与晶体场 | 孤立离子服从洪德法则与朗德 $g$ 因子；晶体中 $3d$ 轨道淬灭而 $4f$ 受外层屏蔽 |
| 交换作用与分子场 | Weiss 分子场本质是泡利原理叠加库仑静电的量子交换积分，并非真实强磁场 |
| 各向异性与磁畴 | 交换能与退磁能竞争催生磁畴，与各向异性能平衡决定畴壁宽度 $\delta\propto\sqrt{A/K}$ |

## 声子与能带高频计算套路 {#calc-patterns}

| 题型模块 | 核心公式骨架 | 标准解题步骤 | 高频失分点 |
| --- | --- | --- | --- |
| **一维单/双原子链色散** | 单原子：$\omega=2\sqrt{\beta/m}\left\lvert\sin\frac{qa}{2}\right\rvert$<br>双原子：$\omega_\pm^2=\beta\left(\frac{1}{m}+\frac{1}{M}\right)\pm\beta\sqrt{\left(\frac{1}{m}+\frac{1}{M}\right)^2-\frac{4\sin^2(qa)}{mM}}$ | 1. 明确原胞长度（最近邻距 $a$ 的双原子链原胞长为 $2a$）与质量约定（取 $M>m$、约化质量 $\mu=\frac{mM}{m+M}$）<br>2. 代入格波试探解写 $2\times2$ 久期方程<br>3. 检查长波极限（$q\to0$：声学支 $\omega=v_s\lvert q\rvert$，光学支 $\omega_O=\sqrt{2\beta/\mu}$）与区边界（$q=\pi/(2a)$：声学支 $\sqrt{2\beta/M}$、光学支 $\sqrt{2\beta/m}$） | 把双原子链原胞误当成 $a$；区边界写成 $\pi/a$；忘记支数公式 $d$ 声学 + $d(s-1)$ 光学 |
| **德拜态密度与热容** | 归一：$\int_0^{\omega_D}g(\omega)\,d\omega=d\cdot N_{\mathrm{at}}$<br>热容：$C_V=\frac{\partial}{\partial T}\int_0^{\omega_D}\frac{\hbar\omega\,g(\omega)}{e^{\hbar\omega/k_BT}-1}\,d\omega$ | 1. 由 $\omega=v_s q$ 与 $d$ 维波矢空间体积求 $g(\omega)\propto\omega^{d-1}$<br>2. 由总模式数定截止频率 $\omega_D$ 与德拜温度 $\Theta_D=\hbar\omega_D/k_B$<br>3. 换元 $x=\hbar\omega/(k_BT)$：高温 $x\ll1$ 展开得经典值，低温上限取 $\infty$ 得 $C_V\propto T^d$ | 漏算偏振支数（三维 3 支、一维 1 支）；忘记先做态密度归一化；误把零点能对 $T$ 求导 |
| **近自由电子微扰与带隙** | 中心方程：$\sum_{\mathbf G'}\left[(\varepsilon_{\mathbf k+\mathbf G}^{(0)}-\varepsilon)\delta_{\mathbf G\mathbf G'}+V_{\mathbf G-\mathbf G'}\right]C_{n\mathbf k}(\mathbf G')=0$<br>孤立二能级开隙：$\Delta E=2\lvert V_{\mathbf G}\rvert$ | 1. 势能写为傅里叶级数 $\sum V_{\mathbf Q}e^{i\mathbf Q\cdot\mathbf r}$ 读出全部非零 $V_{\mathbf Q}$<br>2. 找满足 $\lvert\mathbf k+\mathbf G_1\rvert^2=\lvert\mathbf k+\mathbf G_2\rvert^2$ 且 $\mathbf G_1-\mathbf G_2=\mathbf Q$ 的简并平面波 $\mathbf k+\mathbf G_1,\mathbf k+\mathbf G_2$<br>3. 写简并子空间矩阵求本征值与带隙 | 把 $2v\cos(gx)=v(e^{igx}+e^{-igx})$ 的系数 $v$ 误当成 $2v$；多重简并硬套 $2\times2$ 矩阵 |
| **紧束缚能带与动力学** | $\varepsilon(\mathbf k)=\varepsilon_c+\sum_{\boldsymbol\delta}t(\boldsymbol\delta)e^{i\mathbf k\cdot\boldsymbol\delta}$（$\varepsilon_c=\varepsilon_{\mathrm{at}}+t_0$；$s$ 带 $t_1<0$，$p$ 带 $t_\sigma>0,t_\pi<0$）<br>$\mathbf v_g=\frac1\hbar\nabla_{\mathbf k}\varepsilon$，$(m^{*-1})_{ij}=\frac{1}{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\partial k_j}$ | 1. 列出全部最近邻矢量 $\boldsymbol\delta$ 与带符号跃迁积分<br>2. 求和合并为余弦项，读出带顶、带底与总带宽 $W$<br>3. 求一阶导得群速度、二阶导得逆有效质量张量并求逆，高对称点判简并顺序 | 遗漏 $p$ 轨道方向依赖导致 $t_\sigma,t_\pi$ 异号；对有效质量张量逐元素取倒数而非矩阵求逆；混淆跃迁能 $t$ 与时间 $t$ |
| **不同维度电子态密度与热容** | 抛物线自由电子：1D $D\propto\varepsilon^{-1/2}$；2D $D=\text{常数}$；3D $D\propto\varepsilon^{1/2}$<br>低温电子热容：$C_{V,e}=\frac{\pi^2}{3}D(E_F)k_B^2T$ | 1. 先声明计入自旋简并 2 及总量/单位体积口径<br>2. 由 $N_e=\int_0^{E_F}D(\varepsilon)\,d\varepsilon$ 反解 $k_F,E_F,T_F$<br>3. 低温电子热容直接套 Sommerfeld 公式，三维金属总热容写 $C_V/T=\gamma+AT^2$ | 自旋因子 2 漏计或重复计；混淆总 DOS $D$ 与单位体积 DOS $\mathcal D$ |
| **晶体/结合/磁矩常考小算** | $\mathbf b_i=\frac{2\pi}{\Omega}(\mathbf a_j\times\mathbf a_k)$；$S_{hkl}=\sum_\kappa f_\kappa e^{-i2\pi(hx_\kappa+ky_\kappa+lz_\kappa)}$<br>$U'(r_0)=0$；$g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$（$J>0$） | 1. 倒格子用叉乘验算正交与体积互逆<br>2. 离子平衡先消去 $B$ 再求 $U(r_0),p,K_0$<br>3. 磁矩先按洪德三法则定 $S,L,J$，再区分 $3d$（轨道淬灭）与 $4f$（用 $g_J\sqrt{J(J+1)}$；注意 $J=0$ 边界） | XRD 把 $2\theta$ 当 $\theta$；结合能混用每原子与每离子对；$3d$ 离子忘记轨道淬灭 |

## 磁有序分类与磁化率 $\chi(T)$ 关系总表 {#magnetism-chi-summary}

> 下表磁化率公式均采用**标准索末菲 SI 制**（换至高斯 CGS 制时，含 $\mu_B/\mu_{\mathrm{eff}}$ 的式子去掉 $\mu_0$ 并采用 $\mu_B=\frac{e\hbar}{2m_e c}$，朗之万抗磁式须将 $\mu_0$ 换为 $1/c^2$，数值满足 $\chi_{\mathrm{SI}}=4\pi\chi_{\mathrm{CGS}}$）；$N$ 表示单位体积原子/离子数，$\mathcal D(E_F)$ 表示包含双自旋的单位体积总顺磁态密度。

| 磁性类别 | 微观起源与自旋排布 | 特征温度 | 磁化率 $\chi(T)$ 规律 | $1/\chi - T$ 曲线与典型判别特征 |
| --- | --- | --- | --- | --- |
| **朗之万抗磁性** | 外场感生轨道电子拉莫尔进动（楞次定律），无固有磁矩；一切物质皆具备 | 无 | $\chi_{\mathrm{dia}} = -\frac{\mu_0 N Z e^2 \langle r^2\rangle}{6m_e} < 0$（与 $T$ 无关） | 负常数，极弱（$\sim -10^{-5}$）；常被顺磁/铁磁掩盖 |
| **朗道抗磁性** | 传导电子回旋运动量子化为朗道能级引起自由能升高 | 无 | $\chi_{\mathrm{Landau}} = -\frac{1}{3}\chi_{\mathrm{Pauli}} < 0$（近与 $T$ 无关） | 自由电子气总磁化率 $\chi_{\mathrm{Pauli}}+\chi_{\mathrm{Landau}}=+\frac{2}{3}\chi_{\mathrm{Pauli}}$ |
| **泡利顺磁性** | 传导电子费米面附近自旋向上/向下塞曼劈裂，受泡利原理压制 | $T_F$ | $\chi_{\mathrm{Pauli}} = \mu_0 \mu_B^2 \mathcal D(E_F) > 0$（近与 $T$ 无关） | 比经典居里顺磁弱 $\sim T/T_F$ 量级；金属顺磁主项 |
| **局域顺磁性**（朗之万 / 布里渊） | 互不耦合的孤立固有磁矩在外场取向与热扰动竞争 | 无 | 高温弱场服从**居里定律** $\chi = \frac{C}{T}$，$C=\frac{\mu_0 N \mu_{\mathrm{eff}}^2}{3k_B}$ | $1/\chi$ 过原点直线；强场低温按布里渊函数 $B_J(\alpha)$ 饱和 |
| **铁磁性（FM）** | 正交换积分（$J>0$）或满足 **Stoner 判据** $U\mathcal D(E_F)\ge 1$（单自旋记法 $I\tilde{\mathcal D}(E_F)\ge 1$，$I=2U$），自旋长程平行排列，存在自发磁化与磁滞 | 居里温度 $T_C$ | $T>T_C$：**居里—外斯定律** $\chi = \frac{C}{T - \Theta_p}$（分子场 $\Theta_p = T_C > 0$，实验上 $\Theta_p \gtrsim T_C$） | $1/\chi$ 直线在正温轴截距为 $+\Theta_p \gtrsim T_C$，趋近 $T_C$ 发散；$T<T_C$ 出现自发磁化（低温服从 Bloch $T^{3/2}$ 律） |
| **反铁磁性（AFM）** | 负交换积分（$J<0$，常为超交换），两等价子格磁矩大小相等、方向严格反平行，净磁矩为零 | 奈尔温度 $T_N$ | $T>T_N$：$\chi = \frac{C}{T + \theta}$（负截距 $-\theta<0$）<br>$T<T_N$：$\chi_\parallel(T\to0)\to0$，$\chi_\perp\approx\text{常数}$，多晶 $\chi_{\mathrm{poly}}(0)\approx\frac23\chi(T_N)$ | $1/\chi$ 高温直线外推交于负温轴 $-\theta$；$\chi(T)$ 在 $T=T_N$ 处出现尖峰极大值 |
| **亚铁磁性（FiM）** | 两不等价子格（$M_A\ne M_B$）反平行耦合，未完全抵消而保留净自发磁化（如 $\mathrm{Fe_3O_4}$、YIG） | $T_C$（亚铁磁居里/奈尔温度） | 高温 $1/\chi = \frac{T}{C} + \frac{1}{\chi_0} - \frac{\sigma}{T-\Theta}$ | $1/\chi - T$ 呈**向下弯曲（上凸）的 Néel 双曲线**（高温渐近线交于负温轴，低温快速弯向 $+T_C$ 处归零）；可出现磁化补偿点 $T_M$ |
| **螺旋 / 倾角 / 自旋玻璃 / 超顺磁** | 交换竞争（如 $J_1/J_2$ 或 DMI）形成非共线螺旋/斯格明子；随机阻挫形成自旋玻璃（$T_g$ 尖峰）；单畴纳米颗粒低于阻塞温度 $T_B$ 冻结、高于 $T_B$ 热翻转无磁滞 | $T_g$ / $T_B$ | 自旋玻璃在 $T_g$ 出现 ZFC/FC 分叉与尖峰；超顺磁服从大磁矩朗之万函数 | 属于复杂/低维或纳米尺度磁序扩展类型 |

## 能带题的最短解题流程

1. 写出晶格、基底、边界、单位和电子数；先确定求的是能量、态密度还是响应。
2. 弱周期势先作傅里叶分解；局域轨道模型先列在位能与跃迁，保持厄米性。
3. 画零级分支并定位简并；非简并处微扰，多重简并处扩大矩阵。
4. 需要物性时再填充：$D\to N_e,\mu,C_V$，$\varepsilon(\mathbf k)\to\mathbf v,m^*$。
5. 检查自由电子／孤立原子极限、量纲、自旋计数及是否误把局部结论推广为全局。

## 易错点检查

- [ ] 写结构时同时给出布拉维格子、基元种类和坐标。
- [ ] 写坐标与指数时注明采用原胞还是惯用胞基矢。
- [ ] 计算 XRD 时先把 $2\theta$ 除以 2，再检查允许反射。
- [ ] 计算强度用振幅模平方，区分几何条件和结构因子消光。
- [ ] 计算结合能时写清正负约定及每原子／每离子对单位。
- [ ] 双原子链的原胞长度取 $2a$，区边界取 $\pi/(2a)$。
- [ ] 区分经典分立波矢、模式频率和量子化的能量占据。
- [ ] 数模式时使用 $N_c$、$s$ 和 $N_{\mathrm{at}}$，另算声子占据数。
- [ ] 德拜模型先将 $g(\omega)$ 积分归一化，再求热容。
- [ ] 热导公式使用单位体积热容，势阱波函数检查归一化。
- [ ] Bloch 波只要求晶格平移相差相位；全样品周期边界另行施加。
- [ ] 中心方程先列 $V_{\mathbf Q}$，非对角耦合查 $\mathbf G-\mathbf G'$，平均势单独处理。
- [ ] 区分平面波索引与最终带号；多重简并不套单个二阶矩阵。
- [ ] 区分局部反交叉与全局带隙，判断导电性还要给电子填充。
- [ ] DOS 声明总量／每体积和自旋因子；热容在固定电子数下展开。
- [ ] 区分 $E_F$ 与 $\mu(T)$，经典极限比较 $\varepsilon-\mu$ 和 $k_BT$。
- [ ] 有效质量先求能量 Hessian；张量求逆与逐元素倒数不同。
- [ ] 跃迁能量与时间采用不同符号，检查 $T_B$ 的 $2\pi$ 及散射条件。
- [ ] TB 说明轨道相位、跃迁符号、边界条件；非正交轨道保留重叠矩阵。
- [ ] 石墨烯区分 C—C 距离与晶格常数，区分 $sp^2$ 的 σ 键与 $p_z$ 的 π 带。
- [ ] DFT 统一原子单位和外势符号；$E_{xc}$、$v_{xc}$ 与 KS 本征值各不相同。
- [ ] 区分 SCF 自洽、基组／$k$ 网格收敛，以及泛函近似误差。
- [ ] 金属电子论中区分功函数 $W=\chi-E_F$ 与势阱总深度 $\chi$；检查 Richardson–Dushman 的 $T^2$ 因子。
- [ ] 磁场输运区分电导率分量 $\sigma_{xx}(B)$ 衰减与电阻率矩阵求逆 $\rho_{xx}=\sigma_{xx}/(\sigma_{xx}^2+\sigma_{xy}^2)$。
- [ ] 写相空间速度分布时用 $h^3=(2\pi\hbar)^3$，勿与 $\hbar^3$ 混淆。
- [ ] 区分 Jullière 公式中的电导比 $(G_P-G_{AP})/G_{AP}$ 与电阻比 $(R_{AP}-R_P)/R_P$。
- [ ] 磁学计算先锁定 SI 与 CGS（emu）单位制：$\chi_{\mathrm{SI}}=4\pi\chi_{\mathrm{CGS}}$，区分 $\mu_B\,(\mathrm{J/T})$ 与 $\mu_0\mu_B\,(\mathrm{Wb\cdot m})$。
- [ ] 计算 $3d$ 离子磁矩时记住晶体场轨道淬灭（近纯自旋值），而 $4f$ 离子用总角动量 $J$。
- [ ] 区分分子场近似的低温指数规律与真实三维磁振子激发的 Bloch $T^{3/2}$ 律。
- [ ] 区分体材料 Bloch 畴壁（平行于畴壁平面旋转，在薄膜中会转出膜面）与超薄膜 Néel 畴壁（垂直于畴壁平面、始终保持在膜面内旋转）。

<span id="self-test"></span>

## 闭卷自测

先作答，再展开答案。每章末的自测来自这里，同一道题只维护一份答案。

<!-- question:q01 -->
<span id="q01"></span>

??? question "为什么蜂窝格子需要双原子基元？"
    沿连接两个子格的最近邻位移平移，不能使整套原子位置与原排列重合；平移格子是三角格子

<!-- /question -->

<!-- question:q02 -->
<span id="q02"></span>

??? question "BCC 的 WS 原胞和第一布里渊区各是什么形状？"
    实空间 WS 原胞为截角八面体；倒空间第一布里渊区为菱形十二面体

<!-- /question -->

<!-- question:q03 -->
<span id="q03"></span>

??? question "为什么 CsCl 的布拉维格子是 SC？"
    角点与体心原子种类不同，体心位移不是晶格平移

<!-- /question -->

<!-- question:q04 -->
<span id="q04"></span>

??? question "FCC 的 $(100),(110),(111),(200)$ 哪些允许？"
    单原子 FCC 允许 $(111),(200)$

<!-- /question -->

<!-- question:q05 -->
<span id="q05"></span>

??? question "金刚石的 $(200),(220),(222)$ 哪些允许？"
    $(220)$ 允许；$(200),(222)$ 由双原子基元消光

<!-- /question -->

<!-- question:q06 -->
<span id="q06"></span>

??? question "原胞含 4 个原子时有多少声学和光学支？"
    三维共有 12 支，其中 3 支声学、9 支光学

<!-- /question -->

<!-- question:q07 -->
<span id="q07"></span>

??? question "单原子链区边界 $v_g=0$，原子是否静止？"
    仍振动，零群速度表示该模式没有通常波包意义下的传播速度

<!-- /question -->

<!-- question:q08 -->
<span id="q08"></span>

??? question "光学模是否一定红外活性？"
    需要相应偶极变化与选择定则，不能由分支名称直接判断

<!-- /question -->

<!-- question:q09 -->
<span id="q09"></span>

??? question "零点振动存在，为什么简谐零点能不贡献热容？"
    固定频率下零点能不随温度变化，温度导数为零

<!-- /question -->

<!-- question:q10 -->
<span id="q10"></span>

??? question "一维和三维线性色散德拜模型低温热容为何不同？"
    态密度分别为常数与 $\omega^2$，产生 $T$ 与 $T^3$

<!-- /question -->

<!-- question:q11 -->
<span id="q11"></span>

??? question "BO 近似是否允许声子量子化？"
    允许；核经典化是额外近似

<!-- /question -->

<!-- question:q12 -->
<span id="q12"></span>

??? question "无限深势阱为什么没有 $n=0$ 态？"
    它对应处处为零的波函数，不能归一化

<!-- /question -->

<!-- question:q13 -->
<span id="q13"></span>

??? question "Bloch 波函数是否具有原胞周期？"
    一般只有周期部分 $u$ 与密度有原胞周期，$\psi$ 平移后多出相位

<!-- /question -->

<!-- question:q14 -->
<span id="q14"></span>

??? question "每条带可以容纳多少电子？"
    每带 $N_c$ 个 $k$ 态，自旋简并时容纳 $2N_c$ 个电子

<!-- /question -->

<!-- question:q15 -->
<span id="q15"></span>

??? question "准动量是否等于真实动量？"
    一般不等；Bloch 波可含多个 $\hbar(\mathbf k+\mathbf G)$ 分量

<!-- /question -->

<!-- question:q16 -->
<span id="q16"></span>

??? question "把自由电子抛物线折回第一 BZ，会开带隙吗？"
    不会；开隙需要具体耦合，且受简并结构和对称性限制

<!-- /question -->

<!-- question:q17 -->
<span id="q17"></span>

??? question "$V(x)=2v\cos(gx)$ 的第一处区边界分裂是多少？"
    弱势两态近似为 $2\lvert v\rvert$，不是 $4\lvert v\rvert$

<!-- /question -->

<!-- question:q18 -->
<span id="q18"></span>

??? question "$\Gamma$ 点出现简并是否表示最低带简并？"
    未必；空晶格的 $+G$ 与 $-G$ 高能分支可在此简并

<!-- /question -->

<!-- question:q19 -->
<span id="q19"></span>

??? question "高对称路径上有间隔能证明全局禁带吗？"
    不能，需检查整个 BZ 的导带最低点与价带最高点

<!-- /question -->

<!-- question:q20 -->
<span id="q20"></span>

??? question "三维自由电子 DOS 的自旋 2 应计几次？"
    只计一次；若 $D$ 已包含它，粒子数积分外不再乘 2

<!-- /question -->

<!-- question:q21 -->
<span id="q21"></span>

??? question "$f(\mu)=1/2$ 是否说明禁带中有半占据态？"
    不说明；占据函数可以在不存在态的能量处取值

<!-- /question -->

<!-- question:q22 -->
<span id="q22"></span>

??? question "化学势是否总随温度降低？"
    不是；固定电子数时低温趋势取决于 $D'(E_F)$，一维抛物线带先升高

<!-- /question -->

<!-- question:q23 -->
<span id="q23"></span>

??? question "为什么金属电子低温热容是 $T$ 而非经典常数？"
    热激发窗口宽约 $k_BT$，可参与的态数也正比于 $T$

<!-- /question -->

<!-- question:q24 -->
<span id="q24"></span>

??? question "$C_V/T$ 对 $T^2$ 的截距和斜率是什么？"
    在 $C_V=\gamma T+AT^3$ 区间，分别为电子系数 $\gamma$ 与晶格系数 $A$

<!-- /question -->

<!-- question:q25 -->
<span id="q25"></span>

??? question "恒电场为何可能产生振荡而非持续加速？"
    $k$ 线性变化，但群速度由周期能带的一阶导数决定

<!-- /question -->

<!-- question:q26 -->
<span id="q26"></span>

??? question "把 Hessian 的各元素取倒数是否得到质量张量？"
    不是；先除以 $\hbar^2$ 得逆质量张量，再作矩阵求逆

<!-- /question -->

<!-- question:q27 -->
<span id="q27"></span>

??? question "一维最近邻链带宽是多少？"
    $4\lvert t_1\rvert$；简单立方单 $s$ 轨道是 $12\lvert t_1\rvert$

<!-- /question -->

<!-- question:q28 -->
<span id="q28"></span>

??? question "有两个轨道就必然绝缘吗？"
    不必；两带可相交或重叠，石墨烯最近邻 π 模型就是反例

<!-- /question -->

<!-- question:q29 -->
<span id="q29"></span>

??? question "石墨烯中性点 DOS 为零是否意味着整条带没有态？"
    不是；仅 Dirac 点附近线性趋零，其他能量存在大量态和鞍点奇性

<!-- /question -->

<!-- question:q30 -->
<span id="q30"></span>

??? question "KS 本征值求和为什么不等于总能量？"
    Hartree 项重复计数，且 $\int n v_{xc}$ 需换回 $E_{xc}$，还要计核—核能

<!-- /question -->

<!-- question:q31 -->
<span id="q31"></span>

??? question "SCF 收敛是否保证计算结果已可信？"
    还需基组、$k$ 网格等数值收敛，并检查泛函和赝势的适用性

<!-- /question -->

<!-- question:q32 -->
<span id="q32"></span>

??? question "静态基态 DFT 能否直接描述激光实时动力学？"
    不能直接；须使用适当的时间依赖理论及动力学处理

<!-- /question -->

<!-- question:q33 -->
<span id="q33"></span>

??? question "结合能取负值与取正值的约定能否混用？"
    不能。先声明参考态和每原子／每离子对的计量单位，再统一符号后比较。

<!-- /question -->

<!-- question:q34 -->
<span id="q34"></span>

??? question "怎样从势能曲线判断平衡位置与稳定性？"
    平衡位置满足一阶导数为零；沿所考察形变方向的局部稳定还要求二阶导数为正。

<!-- /question -->

<!-- question:q35 -->
<span id="q35"></span>

??? question "经典 Drude 模型为何恰好给出接近实验的洛伦兹数？"
    经典模型高估电子热容约两个量级，同时用热速率平方低估费米速率平方约两个量级，二者在乘积 $c_V v^2$ 中发生双重误差抵消。

<!-- /question -->

<!-- question:q36 -->
<span id="q36"></span>

??? question "热电子发射中，量子理论与经典理论对功函数的解释有何不同？"
    经典理论将功函数等同于整个金属势阱深度 $\chi$ 且前置因子 $\propto T^{1/2}$；量子理论因电子已填满至 $E_F$，功函数为 $W=\chi-E_F$，发射电流服从 $j=A_0 T^2 e^{-W/(k_BT)}$。

<!-- /question -->

<!-- question:q37 -->
<span id="q37"></span>

??? question "两块功函数不同的金属接触平衡后，哪一块电势更高？"
    功函数较小的金属初始费米能级更高，电子流向功函数较大的金属直至费米能级拉齐，因此功函数较小的金属带正电、电势更高：$V_A - V_B = (W_B - W_A)/e$。

<!-- /question -->

<!-- question:q38 -->
<span id="q38"></span>

??? question "为什么中低温区金属的 Wiedemann–Franz 定律会偏离？"
    在中低温区，小角度非弹性声子散射会显著降低热流（缩短 $\tau_\kappa$），但对改变电子动量方向效率低（$\tau_\sigma$ 仍大），导致 $\tau_\kappa < \tau_\sigma$，实验洛伦兹数低于 $\frac{\pi^2}{3}(k_B/e)^2$；在更低的极低温区（弹性杂质散射主导），定律重新恢复成立。

<!-- /question -->

<!-- question:q39 -->
<span id="q39"></span>

??? question "为什么严格周期势场中的电子不产生电阻？实际电阻源于什么？"
    严格周期势的本征态是永不衰减的 Bloch 波，群速度恒定；实际电阻来自晶格热振动（声子，本征电阻）和杂质、缺陷（剩余电阻）对周期性的破坏。

<!-- /question -->

<!-- question:q40 -->
<span id="q40"></span>

??? question "各向同性单带常弛豫时间模型中，$\sigma_{xx}(B)$ 随磁场减小，纵向电阻率 $\rho_{xx}$ 为何不变？"
    横向开路条件 $j_y=0$ 建立的霍尔电场恰好抵消洛伦兹力，电阻率张量须对电导率张量作矩阵求逆，结果 $\rho_{xx}=\sigma_{xx}/(\sigma_{xx}^2+\sigma_{xy}^2)=1/\sigma_0$ 与 $B$ 无关。

<!-- /question -->

<!-- question:q41 -->
<span id="q41"></span>

??? question "纯金属低温声子电阻率为何服从 Bloch $T^5$ 律而非 $T^3$ 律？"
    低温下总声子数密度 $\bar n_p \propto T^3$，同时仅长波小波矢声子被激发（$\bar q\propto T$），导致单次碰撞的动量衰减权重 $(1-\cos\bar\theta)\propto \bar q^2 \propto T^2$，二者相乘给出 $\rho_l\propto T^5$。

<!-- /question -->

<!-- question:q42 -->
<span id="q42"></span>

??? question "由玻尔兹曼方程导出的直流电导率张量为何只是费米面上的面积分？"
    因为非平衡偏离 $f_1 \propto -\partial f_0/\partial\varepsilon$，在 $T\ll T_F$ 时近似为 $\delta(\varepsilon - E_F)$，仅费米面附近电子可被外场重新占据并贡献净电流。

<!-- /question -->

<!-- question:q43 -->
<span id="q43"></span>

??? question "GMR 的双电流通道模型中，为何反平行态（AP）电阻高于平行态（P）？"
    平行态下多数自旋在两层均受弱散射形成低阻短路通道（$R_P=\frac{2R_\uparrow R_\downarrow}{R_\uparrow+R_\downarrow}$），反平行态下两个自旋通道都在其中一层遭遇强散射（$R_{AP}=\frac{1}{2}(R_\uparrow+R_\downarrow)\ge R_P$）。

<!-- /question -->

<!-- question:q44 -->
<span id="q44"></span>

??? question "在 Jullière 模型中，如何由电极自旋极化率写出 TMR，且 MgO 势垒为何大幅提升 TMR？"
    $\mathrm{TMR}=(R_{AP}-R_P)/R_P=(G_P-G_{AP})/G_{AP}=2P_1P_2/(1-P_1P_2)$；单晶 $\mathrm{MgO}(001)$ 势垒对 $\Delta_1$ 对称性布洛赫波具有极强相干自旋过滤效应，使有效极化率远高于非晶 $\mathrm{Al_2O_3}$。

<!-- /question -->

<!-- question:q45 -->
<span id="q45"></span>

??? question "纯自旋流与普通电流、自旋极化电流有何区别？"
    纯自旋流中自旋向上与向下电子沿相反方向等量运动，净电荷流 $I_e=I_\uparrow+I_\downarrow=0$ 而自旋角动量流 $I_s=I_\uparrow-I_\downarrow\ne 0$，因此不伴随焦耳热耗散。

<!-- /question -->

<!-- question:q46 -->
<span id="q46"></span>

??? question "如何在实验中区分常霍尔效应、反常霍尔效应与自旋霍尔效应？"
    常霍尔电压随外场线性无磁滞；反常霍尔电压在低场呈与磁化同步的磁滞回线与饱和平台；自旋霍尔效应无横向电荷电压（$V_H=0$），须通过 Kerr 光学成像、Spin-LED 或非局域/自旋泵浦 ISHE 电压间接测出。

<!-- /question -->

<!-- question:q47 -->
<span id="q47"></span>

??? question "磁学中 SI 制与高斯 CGS 制的体积磁化率及磁场强度如何换算？"
    $\chi_{\mathrm{SI}}=4\pi\chi_{\mathrm{CGS}}$；$1\ \mathrm{Oe}=\frac{10^3}{4\pi}\ \mathrm{A\cdot m^{-1}}$；$1\ \mathrm{Gs}=10^{-4}\ \mathrm{T}$；$1\ \mathrm{emu/cm^3}=10^3\ \mathrm{A\cdot m^{-1}}$。

<!-- /question -->

<!-- question:q48 -->
<span id="q48"></span>

??? question "为什么 $3d$ 过渡金属离子实验磁矩接近纯自旋值，而 $4f$ 稀土离子符合总角动量 $J$ 公式？"
    $3d$ 电子位于最外层，受周围强非球对称晶体场锁定发生轨道角动量淬灭；$4f$ 电子深埋在满壳层 $5s^2 5p^6$ 之内受到屏蔽，晶体场远弱于自旋轨道耦合，轨道矩得以保留。

<!-- /question -->

<!-- question:q49 -->
<span id="q49"></span>

??? question "朗之万轨道抗磁性为何与温度无关且所有物质都具备？"
    外磁场使所有轨道电子以相同方向发生拉莫尔进动，产生反向附加磁矩，该机制不依赖热占据统计且对满壳层电子同样成立，只是在顺磁/铁磁体中常被更强正磁化率掩盖。

<!-- /question -->

<!-- question:q50 -->
<span id="q50"></span>

??? question "自由电子气的泡利顺磁与朗道抗磁磁化率有何关系？为何几乎与温度无关？"
    SI 制下 $\chi_P=\mu_0\mu_B^2\mathcal D(E_F)$（高斯 CGS 制去 $\mu_0$，即 $\mu_B^2\mathcal D(E_F)$），$\chi_L=-\frac{1}{3}\chi_P$，净贡献为 $+\frac{2}{3}\chi_P$；因简并费米气体仅费米面附近电子能翻转自旋响应磁场，响应比例固定由 $\mathcal D(E_F)$ 决定而不随 $1/T$ 变化。

<!-- /question -->

<!-- question:q51 -->
<span id="q51"></span>

??? question "Weiss 分子场是真实磁场吗？实验与理论如何证实其本质？"
    不是。BCC Fe 分子场等效值达 $\sim 10^3\ \mathrm{T}$，但 1922 年 Dorfman 的 $\beta$ 射线穿透镍箔实验未见强磁偏转；微观上它是泡利不相容原理叠加静电库仑作用的量子交换积分的平均场表现。

<!-- /question -->

<!-- question:q52 -->
<span id="q52"></span>

??? question "反铁磁体在 $T > T_N$ 和 $T < T_N$ 时的磁化率各有何特征？"
    高于 $T_N$ 服从负截距居里–外斯定律 $\chi=C/(T+\theta)$；低于 $T_N$ 时，平行自旋轴的 $\chi_\parallel$ 随 $T\to 0$ 趋于零，垂直自旋轴的 $\chi_\perp=1/\lvert w_2\rvert$（即 $-1/w_2$，因反铁磁子格间分子场系数 $w_2<0$）基本为常数。

<!-- /question -->

<!-- question:q53 -->
<span id="q53"></span>

??? question "超交换、双交换与 RKKY 作用分别发生在哪类材料中、倾向何种磁序？"
    超交换多见于同价绝缘氧化物（如 NiO），$180^\circ$ 键常致反铁磁；双交换见于混合价锰氧化物（如 LSMO），巡游电子跃迁驱动铁磁金属态；RKKY 见于稀土与金属多层膜，借传导电子呈周期性铁磁/反铁磁振荡。

<!-- /question -->

<!-- question:q54 -->
<span id="q54"></span>

??? question "写出 Stoner 铁磁判据，并说明为何二维真实薄膜不受 Mermin–Wagner 定理禁止而具铁磁性？"
    Stoner 判据为 $U\mathcal D(E_F)\ge 1$（高斯 CGS 制 $U=\mu_B^2 w$，SI 制 $U=\mu_0\mu_B^2 w$；按单自旋态密度写作 $I\tilde{\mathcal D}(E_F)\ge 1$，要求高交换能且窄带高费米面态密度，如 Fe、Co、Ni）；Mermin–Wagner 定理仅禁止各向同性短程二维海森堡模型，真实薄膜总存在磁各向异性打开磁振子能隙，使 $T_C\sim J/\ln(J/K)>0$。

<!-- /question -->

<!-- question:q55 -->
<span id="q55"></span>

??? question "形状各向异性与表面各向异性如何竞争决定超薄膜磁矩的面内或垂直取向？"
    薄膜退磁能（SI 制 $\frac{1}{2}\mu_0 M_s^2\cos^2\theta$，高斯 CGS 制 $2\pi M_s^2\cos^2\theta$）倾向将磁矩压在面内，而界面/表面各向异性按 $2K_s/d$ 随膜厚减小迅速增强；当膜厚 $d$ 低于临界厚度时垂直表面项胜出，形成垂直磁各向异性（PMA）。

<!-- /question -->

<!-- question:q56 -->
<span id="q56"></span>

??? question "Bloch 畴壁的宽度和单位面积壁能如何依赖交换劲度 $A$ 与各向异性常数 $K_u$？薄膜减薄为何转为 Néel 壁？"
    严格变分给出 $\delta_B=\pi\sqrt{A/K_u}$、$\gamma_B=4\sqrt{AK_u}$；减薄至几十纳米以下时，Bloch 壁在上下膜面产生大量面磁荷使退磁能激增，改为面内旋转的 Néel 壁反而总能更低。

<!-- /question -->

<!-- question:q57 -->
<span id="q57"></span>

??? question "想以原子级分辨率成像磁畴、或区分多层膜中不同元素的磁畴，应分别选用哪种显微技术？"
    原子级分辨率选用自旋极化扫描隧道显微镜（SP-STM）；元素分辨磁畴成像选用同步辐射磁圆二色光电子显微镜（XMCD-PEEM）。

<!-- /question -->

<!-- question:q58 -->
<span id="q58"></span>

??? question "实际铁磁体的矫顽力为何通常远小于 Stoner–Wohlfarth 一致转动理论极限 $H_K$？"
    宏观磁体并非整体一致旋转，而是优先在晶界或缺陷处低场形核产生反磁畴，再由畴壁移动和克服钉扎势垒（巴克豪森跳跃）完成翻转，所需磁场远低于 $H_K$。

<!-- /question -->

<!-- question:q59 -->
<span id="q59"></span>

??? question "Laue 法与 Weissenberg 法在光源、晶体状态和主要用途上有何区别？"
    Laue 法用**连续白光 X 射线**照射**固定单晶**，由原点内切的两极限 Ewald 球间倒格点出峰，适合快速测定单晶取向与对称性（波长未知，难精测晶格常数）；Weissenberg 法用**单色 X 射线**照射**绕轴转动的单晶**，用狭缝选出单一层线并令底片同步平移以消除斑点重叠，适合精确定标指标与测定未知单晶结构。

<!-- /question -->

<!-- question:q60 -->
<span id="q60"></span>

??? question "离子键、共价键与金属键三种强键合晶体的核心区别和内在联系是什么？"
    区别：离子键靠正负离子静电吸引（无明显方向性、硬脆、固态绝缘）；共价键靠电子对共享（强方向性与饱和性、低配位数）；金属键靠共有化自由电子与离子实结合（无方向性、高配位数、导电延展性好）。联系：三者本质均源于静电库仑作用叠加量子力学（泡利排斥与电子离域降能），真实晶体常随电负性差与轨道交叠呈连续过渡。

<!-- /question -->

<!-- question:q61 -->
<span id="q61"></span>

??? question "范德华（vdW）相互作用有哪三种来源？它们各自的物理图像是什么？"
    ① **Keesom 取向力**（永久偶极—永久偶极热平均吸引）；② **Debye 诱导力**（永久偶极诱导邻近分子产生感应偶极）；③ **London 色散力**（电子云量子涨落产生瞬时偶极并诱导邻近偶极，一切原子/非极性分子均具备，无延迟近似下吸引势 $\propto -C_6/r^6$）。

<!-- /question -->

<!-- question:q62 -->
<span id="q62"></span>

??? question "近自由电子近似与紧束缚近似分别从什么极限出发？二者有何联系，带隙各如何起源？"
    近自由电子从**弱周期势下的平面波**出发，带隙源于布里渊区边界 Bragg 反射形成对称/反对称驻波的能量劈裂（$\Delta E=2|V_{\mathbf G}|$）；紧束缚从**孤立原子局域轨道（强束缚极限）**出发，带隙源于分立原子能级展宽后未交叠留下的能量间隔或成键—反键/子格劈裂。二者描述同一周期晶体的两端渐近极限，共享 Bloch 定理、周期边界与每带 $2N_c$ 容量，带隙本质皆源于晶格周期势与对称性。

<!-- /question -->

<!-- question:q63 -->
<span id="q63"></span>

??? question "什么是马西森定则与剩余电阻？为何实际金属极低温电阻不会降为零？"
    马西森定则指出杂质/缺陷散射与声子热散射近似独立，总散射率相加，故 $\rho(T)=\rho_0+\rho_{\mathrm{ph}}(T)$；当 $T\to 0$ 时声子冻结（$\rho_{\mathrm{ph}}\to 0$），但晶体中不可避免存在杂质、空位、位错与晶界等静态周期破缺，产生与温度无关的有限**剩余电阻率 $\rho_0$**，因此非超导金属极低温电阻趋于常数 $\rho_0$。

<!-- /question -->

<!-- question:q64 -->
<span id="q64"></span>

??? question "铁磁、反铁磁、亚铁磁三种共线磁有序的 $1/\chi\text{–}T$ 高温曲线分别呈什么特征？"
    **铁磁体（FM）**：$T>T_C$ 服从居里—外斯定律，$1/\chi$ 为直线，外推交横轴于**正温度** $+\Theta_p \gtrsim T_C$；**反铁磁体（AFM）**：$T>T_N$ 为直线，外推交横轴于**负温度** $-\theta$，且 $\chi(T)$ 在 $T=T_N$ 处呈尖峰；**亚铁磁体（FiM）**：$1/\chi=\frac{T}{C}+\frac{1}{\chi_0}-\frac{\sigma}{T-\Theta}$ 呈**向下弯曲（上凸）的 Néel 双曲线**，高温渐近线交于负温轴，低温快速弯向 $+T_C$ 归零。

<!-- /question -->

对于蜂窝格子，判断平移是否成立要比较整套原子排列，不能只比较一根最近邻连线；对于声子问题，先数自由度、再判断极限，最后检验公式，通常能快速发现漏因子或错误符号；对于输运与磁学问题，务必先核对 SI/CGS 单位制、张量求逆与自旋/轨道贡献，再检查高低温极限与对称性。

<!-- /course:body -->

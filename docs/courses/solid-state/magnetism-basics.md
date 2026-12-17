---
title: 第七章（一）　磁学量、原子磁矩与顺抗磁性
description: 梳理磁学基本物理量与 SI/CGS 单位换算，从原子电子结构、洪德法则与朗德 g 因子理解轨道淬灭，推导朗之万抗磁、朗之万/布里渊顺磁及传导电子泡利顺磁与朗道抗磁。
status: 已整理
tags:
  - 固体磁性
  - 原子磁矩
  - 顺磁性
  - 抗磁性
  - 态密度
---

# 第七章（一）　磁学量、原子磁矩与顺抗磁性

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：统一区分 $\mathbf B,\mathbf H,\mathbf M,\mathbf J$ 以及体积/质量/摩尔磁化率并熟练完成 SI 与 CGS（emu）换算；运用洪德三条法则与朗德 $g$ 因子计算 $3d/4f$ 离子磁矩并解释 $3d$ 轨道角动量淬灭；推导朗之万抗磁性、经典/量子顺磁性（居里定律）以及金属传导电子的泡利顺磁与朗道抗磁。

    **前置知识**：原子物理（四个量子数、角动量耦合）、统计物理（Boltzmann 分布与配分函数）、[第五章 金属电子论](free-electron-metals.md)（费米面态密度）。

    **对应课件**：S19（`7固体物理-固体磁性1.pptx`，55 页）、S20（`7固体物理-固体磁性2.pptx`，40 页）、S21（`7固体物理-固体磁性3基础班.pptx`，第 1–36 页），本地存档于 `ref/固体物理/`。

    **对照阅读**：Stephen Blundell, *Magnetism in Condensed Matter* 第 1–2 章；J. M. D. Coey, *Magnetism and Magnetic Materials* 第 1–4 章；姜寿亭、李卫《凝聚态磁性物理》；Kittel 第 11 章。

    **期末考查重点**：**7.2 节（原子与离子磁矩、角动量、洪德法则与朗德 $g$ 因子）**，以及 **7.3–7.4 节（抗磁、局域顺磁、泡利顺磁与朗道抗磁的磁化率 $\chi(T)$ 关系）**。

    [期末考点地图](review.md#exam-map) · [磁有序与磁化率总表](review.md#magnetism-chi-summary) · [中文教材入口](references.md#chinese-books) · [全部课件索引](index.md#course-sources)

<!-- course:body -->

## 7.1 磁学发展脉络与基本磁学量

来源：S19，第 3–54 页。

固体磁性的核心归结为两个层次的问题：（1）单个原子为何携带磁矩（**原子磁矩**）；（2）大量原子磁矩在固体中如何协作排列（**磁有序与交换相互作用**）。

### 从实验发现到电子自旋

- **历史四阶段**：古代（磁石、指南针）$\to$ 近代早期（1600 年 William Gilbert《论磁石》提出地磁场）$\to$ 电磁时代（1820–1900 年 Oersted、Ampère、Faraday、Maxwell 统一电磁理论）$\to$ 量子时代（1900–1935 年量子力学揭示自旋与交换作用，1930 年第六届索尔维会议以“磁学”为主题汇聚了 Stern、Gerlach、Zeeman、Weiss、Langevin、Bohr、Pauli、Dirac、Heisenberg 等先驱）。
- **Stern–Gerlach 实验（1922）**：高温银原子（$4d^{10}5s^1$，总轨道角动量 $L=0$）束穿过非均匀磁场，在收集屏上劈裂为**两条**而非奇数条离散斑纹，直接证实了角动量空间量子化与电子自旋的二值性。
- **电子自旋与旋磁效应**：1925 年 Uhlenbeck 与 Goudsmit 正式提出电子内禀自旋（此前 Kronig 因 Pauli 反对未发表）；**Einstein–de Haas 效应**（改变铁磁棒磁化状态导致其机械旋转）从宏观角动量守恒证实磁矩确源于电子角动量。

### 基本磁学物理量（SI 制）

为避免用磁性循环定义磁场，现代电磁学用运动电荷所受洛伦兹力 $\mathbf F = q\mathbf v\times\mathbf B$ 定义**磁感应强度（磁通密度）** $\mathbf B$（单位：$\mathrm{T} = \mathrm{Wb\cdot m^{-2}}$）。在磁介质中：

$$
\boxed{\mathbf B = \mu_0(\mathbf H + \mathbf M) = \mu_0\mathbf H + \mathbf J,\qquad \mu_0 = 4\pi\times 10^{-7}\ \mathrm{H\cdot m^{-1}}}.
$$

| 物理量 | 符号 | SI 定义与含义 | SI 单位 |
| --- | --- | --- | --- |
| 磁场强度 | $\mathbf H$ | $\mathbf H = \mathbf B/\mu_0 - \mathbf M$，反映传导电流与退磁场贡献 | $\mathrm{A\cdot m^{-1}}$ |
| 磁化强度 | $\mathbf M$ | 单位体积内的环形电流磁矩矢量和 $\mathbf M = (\sum \boldsymbol\mu_m)/V$ | $\mathrm{A\cdot m^{-1}}$ |
| 磁极化强度 | $\mathbf J$（旧书偶记 $\mathbf I$） | 单位体积磁偶极矩 $\mathbf J = \mu_0\mathbf M$ | $\mathrm{T}\;(\mathrm{Wb\cdot m^{-2}})$ |
| 比磁化强度 | $\sigma$ | 单位质量磁矩 $\sigma = M/\rho_m$（$\rho_m$ 为质量密度） | $\mathrm{A\cdot m^2\cdot kg^{-1}}$ |
| 体积磁化率 | $\chi$ | $\mathbf M = \chi\mathbf H$（线性介质，一般为张量），相对磁导率 $\mu_r = 1+\chi$ | 无量纲 |
| 质量磁化率 | $\chi_m$ | $\chi_m = \chi/\rho_m$；由梯度场磁能 $U = -\frac{1}{2\mu_0}\chi_m m B^2$ 求导得受力（磁场沿 $x$ 方向且沿 $z$ 有梯度时）$F_z = -\frac{\partial U}{\partial z} = \frac{1}{\mu_0}\chi_m m B_x\frac{\partial B_x}{\partial z}$ | $\mathrm{m^3\cdot kg^{-1}}$ |
| 摩尔（克分子）磁化率 | $\chi_{\mathrm{mol}}$ | $\chi_{\mathrm{mol}} = M_{\mathrm{mol}}\chi_m = V_m\chi$（$V_m$ 为摩尔体积） | $\mathrm{m^3\cdot mol^{-1}}$ |

### SI 制与高斯 CGS（emu）单位换算速查

磁学文献长期并存 **SI 制**与**高斯 CGS（emu）制**。二者本构关系相差一个 $4\pi$ 因子：

$$
\text{SI：}\;\mathbf B = \mu_0(\mathbf H + \mathbf M),\quad \mu_r = 1+\chi;\qquad
\text{CGS：}\;\mathbf B = \mathbf H + 4\pi\mathbf M,\quad \mu = 1+4\pi\chi_{\mathrm{CGS}}.
$$

| 物理量 | 符号 | SI 单位 | CGS（emu）单位 | 换算关系（$\text{CGS}\to\text{SI}$） |
| --- | --- | --- | --- | --- |
| 磁场强度 | $H$ | $\mathrm{A\cdot m^{-1}}$ | $\mathrm{Oe}$（奥斯特） | $1\ \mathrm{Oe} = \frac{10^3}{4\pi}\ \mathrm{A\cdot m^{-1}} \approx 79.58\ \mathrm{A\cdot m^{-1}}$ |
| 磁感应强度 | $B$ | $\mathrm{T}$ | $\mathrm{Gs}$（高斯） | $1\ \mathrm{Gs} = 10^{-4}\ \mathrm{T}$ |
| 磁化强度 | $M$ | $\mathrm{A\cdot m^{-1}}$ | $\mathrm{emu/cm^3}\;(\text{或 }\mathrm{Gs})$ | $1\ \mathrm{emu/cm^3} = 10^3\ \mathrm{A\cdot m^{-1}}$ |
| 比磁化强度 | $\sigma$ | $\mathrm{A\cdot m^2\cdot kg^{-1}}$ | $\mathrm{emu/g}$ | $1\ \mathrm{emu/g} = 1\ \mathrm{A\cdot m^2\cdot kg^{-1}}$ |
| 磁极化强度 | $J$ | $\mathrm{T}$ | $\mathrm{Gs}$（对应 $4\pi M$ 需区分） | $1\ \mathrm{emu/cm^3}\;(\text{即 }M=1\ \mathrm{Gs}) \leftrightarrow J = 4\pi\times 10^{-4}\ \mathrm{T}$ |
| 磁通量 | $\Phi$ | $\mathrm{Wb}$ | $\mathrm{Mx}$（麦克斯韦） | $1\ \mathrm{Mx} = 10^{-8}\ \mathrm{Wb}$ |
| 磁矩 | $\mu_m$ | $\mathrm{A\cdot m^2}\;(\mathrm{J/T})$ | $\mathrm{emu}\;(\mathrm{erg/Gs})$ | $1\ \mathrm{emu} = 10^{-3}\ \mathrm{A\cdot m^2}$ |
| 体积磁化率 | $\chi$ | 无量纲 | 无量纲（常写 $\mathrm{emu/(cm^3\cdot Oe)}$） | $\chi_{\mathrm{SI}} = 4\pi\,\chi_{\mathrm{CGS}}$ |
| 质量磁化率 | $\chi_m$ | $\mathrm{m^3\cdot kg^{-1}}$ | $\mathrm{emu/(g\cdot Oe)}$ | $\chi_{m,\mathrm{SI}} = 4\pi\times 10^{-3}\,\chi_{m,\mathrm{CGS}}$ |
| 摩尔磁化率 | $\chi_{\mathrm{mol}}$ | $\mathrm{m^3\cdot mol^{-1}}$ | $\mathrm{emu/(mol\cdot Oe)}$ | $\chi_{\mathrm{mol,SI}} = 4\pi\times 10^{-6}\,\chi_{\mathrm{mol,CGS}}$ |
| 能量密度 | $E/V$ | $\mathrm{J\cdot m^{-3}}$ | $\mathrm{erg\cdot cm^{-3}}$ | $1\ \mathrm{erg\cdot cm^{-3}} = 0.1\ \mathrm{J\cdot m^{-3}}$ |
| 相对磁导率 | $\mu_r$ | 无量纲 | 无量纲 | $\mu_{r,\mathrm{SI}} = \mu_{\mathrm{CGS}}$ |

其中 $\chi_{\mathrm{SI}} = 4\pi\,\chi_{\mathrm{CGS}}$ 可由 $M,H$ 换算直接验证：因 $1\ \mathrm{emu/cm^3} = 10^3\ \mathrm{A/m}$ 而 $1\ \mathrm{Oe} = \frac{10^3}{4\pi}\ \mathrm{A/m}$，故

$$
\chi_{\mathrm{SI}} = \frac{M_{\mathrm{SI}}}{H_{\mathrm{SI}}} = \frac{10^3 M_{\mathrm{CGS}}}{(10^3/4\pi)H_{\mathrm{CGS}}} = 4\pi\,\chi_{\mathrm{CGS}}.
$$

!!! warning "本章单位制总览（严格对齐课件原单位制）"
    第 7 章课件（S19–S25）在不同小节中先后使用了三套磁学单位约定：标准环形电流 SI 制（即**索末菲 Sommerfeld SI 约定**，$\mathbf B=\mu_0(\mathbf H+\mathbf M)$，显式带 $\mu_0$，玻尔磁子 $\mu_B = \frac{e\hbar}{2m_e} \approx 9.274\times 10^{-24}\ \mathrm{A\cdot m^2\,(J/T)}$）、**高斯 CGS 制**（$\mu_0=1$，磁场用 $\mathrm{Oe/Gs}$，能量密度用 $\mathrm{erg/cm^3}$，带光速 $c$ 或 $4\pi$ 因子）以及传统磁学教材常用的**肯奈利（Kennelly）SI 约定（磁极化强度制）**（定义磁极化强度 $I = \mu_0 M$、磁偶极矩玻尔磁子 $M_B = \mu_0\mu_B \approx 1.1654\times 10^{-29}\ \mathrm{Wb\cdot m}$，其公式结构与高斯 CGS 制同构、不显含 $\mu_0$）。为便于对照课件复习与考试，**本章正文严格按各节对应课件的原单位制书写**，并在每节开头以 `【标准 SI 制】`、`【高斯 CGS 制】`、`【肯奈利 SI / 高斯同构】` 标明所用体系及换算方法。

## 7.2 原子磁矩、洪德法则与朗德 g 因子

来源：S20，第 6–38 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

由于质子质量比电子大近 2000 倍，原子核磁矩比电子磁矩小 3 个量级，宏观固体磁性主要由**未填满电子壳层**的电子磁矩决定（满壳层总轨道与总自旋角动量均为零，对永久磁矩无贡献）。

### 轨道磁矩、自旋磁矩与角动量耦合

经典环流磁矩 $\mu = IA = (-e/T)(\pi r^2) = -\frac{e}{2m_e}L$（利用 $L = 2\pi m_e r^2/T$），由此给出==单电子轨道磁矩 $\boldsymbol\mu_l = -\frac{e}{2m_e}\mathbf l = -g_l \mu_B \frac{\mathbf l}{\hbar}$（轨道 $g$ 因子 $g_l = 1$）；而电子自旋具有反常自旋 $g$ 因子 $g_s \approx 2$==（Dirac 相对论方程给出精确值 2，QED 修正至 $2.0023$）：

$$
\boldsymbol\mu_L = -\mu_B \frac{\mathbf L}{\hbar},\qquad
\boldsymbol\mu_S = -2\mu_B \frac{\mathbf S}{\hbar},\qquad
\boxed{\mu_B = \frac{e\hbar}{2m_e} \approx 9.274\times 10^{-24}\ \mathrm{J\cdot T^{-1}}}.
$$

多电子未满壳层的角动量合成有两种极限：

- **L–S 耦合（Russell–Saunders 耦合）**：适用于原子序数较小的原子（包含全部 $3d$ 过渡族与 $4f$ 稀土族基态），电子间静电交换耦合强于自旋轨道耦合，先合成 $\mathbf L = \sum\mathbf l_i$、$\mathbf S = \sum\mathbf s_i$，再由自旋轨道耦合 $\lambda\,\mathbf L\cdot\mathbf S$ 合成总角动量 $\mathbf J = \mathbf L + \mathbf S$（量子数 $J$ 取 $|L-S|, \dots, L+S$）。
- **j–j 耦合**：适用于重原子（$Z > 82$），单电子自旋轨道耦合占主导，先合成 $\mathbf j_i = \mathbf l_i + \mathbf s_i$，再合成 $\mathbf J = \sum\mathbf j_i$。

### 洪德法则（Hund's Rules）

确定 L–S 耦合下孤立原子/离子未满支壳层的基态量子数 $(S, L, J)$：

1. ==**最大自旋法则**：在泡利不相容原理允许范围内，使总自旋量子数 $S$ 取**最大值**==（电子尽量分占不同轨道且自旋平行，电子云空间反对称、互距最远，降低库仑排斥能）。
2. ==**最大轨道角动量法则**：在满足法则 1 的前提下，使总轨道角动量量子数 $L$ 取**最大值**==（电子同向绕核运动，减少迎面相遇概率，进一步降低库仑排斥）。
3. **总角动量耦合方向法则**（源于自旋轨道耦合 $\hat H_{\mathrm{so}} = \lambda\,\mathbf L\cdot\mathbf S$）：
    - 壳层电子数**不超过半满**时，单电子耦合常数 $\xi > 0$ 使 $\lambda > 0$，要求 $\mathbf L$ 与 $\mathbf S$ 反平行以降低能量，故 ==$J = |L - S|$==（如 $\mathrm{Nd^{3+}}\;4f^3$：$S=3/2, L=6 \implies J = 9/2$）；
    - 壳层电子数**超过半满**时，按正空穴等效导致有效 $\lambda < 0$，倾向平行耦合，故 ==$J = L + S$==（如 $\mathrm{Fe^{2+}}\;3d^6$：$S=2, L=2 \implies J = 4$）；
    - 恰好半满时 $L = 0$，故 $J = S$。

### 朗德 g 因子（Landé g-factor）推导

因 $g_s = 2 \ne g_l = 1$，总磁矩 $\boldsymbol\mu = -\mu_B(\mathbf L + 2\mathbf S)/\hbar = -\mu_B(\mathbf J + \mathbf S)/\hbar$ **不与总角动量 $\mathbf J$ 共线**，而是绕 $\mathbf J$ 快速进动。静态实验观测到的是==总磁矩沿 $\mathbf J$ 方向的矢量投影（定义**朗德 $g$ 因子** $g_J$）==：

$$
\boldsymbol\mu_{\mathrm{eff}} = \frac{\boldsymbol\mu\cdot\mathbf J}{J^2}\mathbf J = -\frac{\mu_B}{\hbar}\frac{(\mathbf J + \mathbf S)\cdot\mathbf J}{J^2}\mathbf J \equiv -g_J \mu_B \frac{\mathbf J}{\hbar}.
$$

利用 $L^2 = (\mathbf J - \mathbf S)^2 = J^2 + S^2 - 2\mathbf J\cdot\mathbf S \implies \mathbf J\cdot\mathbf S = \frac{1}{2}(J^2 + S^2 - L^2)$，将算符平方替换为量子力学本征值 $J(J+1)\hbar^2$ 等：

$$
\boxed{g_J = 1 + \frac{J(J+1) + S(S+1) - L(L+1)}{2J(J+1)}
= \frac{3}{2} + \frac{S(S+1) - L(L+1)}{2J(J+1)}}.
$$

对应的顺磁有效磁矩（单位 $\mu_B$）与沿外场方向最大饱和投影分别为：

$$
\mu_{\mathrm{eff}} = g_J\sqrt{J(J+1)}\,\mu_B,\qquad \mu_{\mathrm{sat}} = g_J J\,\mu_B.
$$

### 轨道角动量淬灭（Orbital Quenching）：3d 与 4f 对比

将洪德法则计算值与顺磁盐实验值对照，出现显著分野（S20 第 32–35 页）：

| 体系 | 磁性电子壳层位置 | 与晶体场作用强弱 | 磁矩实验符合公式 | 物理原因 |
| --- | --- | --- | --- | --- |
| **$3d$ 过渡金属离子**（如 $\mathrm{Cr^{3+}, Fe^{2+}}$） | 位于最外层（半径大） | 强晶体场分裂 $d$ 轨道（$t_{2g}, e_g$），远大于 SOC | ==$\mu_{\mathrm{eff}} \approx 2\sqrt{S(S+1)}\,\mu_B$（**纯自旋值**）== | **轨道淬灭**：非球对称晶体场将轨道波函数锁定为实数驻波（$\langle L_z\rangle = 0$），轨道磁矩被“冻结”；仅残余微弱 SOC 恢复少量轨道矩 |
| **$4f$ 稀土离子**（如 $\mathrm{Nd^{3+}, Tb^{3+}}$） | 深埋内层，外有满壳层 $5s^2 5p^6$ 屏蔽 | 晶体场弱，远小于 SOC | ==$\mu_{\mathrm{eff}} \approx g_J\sqrt{J(J+1)}\,\mu_B$== | $4f$ 电子几乎保留自由离子行为，轨道与自旋磁矩共同贡献（$\mathrm{Sm^{3+}, Eu^{3+}}$ 因激发态 $J$ 多重态间距与 $k_BT$ 相当而有范弗莱克修正） |

量子力学上，$3d$ 轨道淬灭极其简洁：角动量算符 $\hat L_z = -i\hbar\frac{\partial}{\partial\phi}$ 既是厄米算符（期望值必为实数）又在坐标表象下为纯虚算符；当非球对称晶体场解除简并将轨道锁死为实函数（如 $d_{x^2-y^2} \propto (|+2\rangle + |-2\rangle)/\sqrt{2}$）时，期望值 $\langle\psi|\hat L_z|\psi\rangle$ 必须同时为实数与纯虚数，因而严格强制 $\langle\hat L_z\rangle = 0$。

![原子磁矩 L–S 耦合朗德因子、3d 轨道淬灭与朗道能级管凝聚](../../assets/solid-state/ls-coupling-landau.png)

*图：朗德因子几何投影与 $3d$ 实驻波轨道角动量淬灭机理（左、中，7.2 节），以及外磁场下三维传导电子在垂直平面凝聚为同心朗道圆环（朗道能级管截面，右，7.4 节）。*

!!! exam "考点聚焦：原子/离子磁矩、角动量与朗德 g 因子"
    - **三步算磁矩**：① 写未满支壳层电子排布 $\to$ ② 由**洪德三法则**定基态 $(S, L, J)$（最大 $S$ $\to$ 最大 $L$ $\to$ 不超半满取 $J=|L-S|$、超半满取 $J=L+S$、半满 $L=0\Rightarrow J=S$）$\to$ ③ 当 $J>0$ 时，代入**朗德 $g$ 因子** $g_J = 1 + \frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$，得有效磁矩 $\mu_{\mathrm{eff}} = g_J\sqrt{J(J+1)}\,\mu_B$。
    - **两个特例与 $J=0$ 边界**：当 $J>0$ 时，纯轨道磁矩（$S=0, J=L$）给出 $g_L = 1$，纯自旋磁矩（$L=0, J=S$）给出 $g_S = 2$；若 $J=0$（$L=S\ne0$，如 $4f^6\;\mathrm{Eu^{3+}}$），$g_J$ 呈 $0/0$ 无定义、基态多重态 $\mu_J=0$，实验室温有效磁矩来源于低激发 $J$ 态热占据及 Van Vleck 顺磁贡献。
    - **晶体环境修正（核心区分）**：$3d$ 过渡金属离子因最外层 $d$ 轨道受强晶体场锁定为实驻波而发生**轨道角动量淬灭**（$L_{\mathrm{eff}}=0$），实验磁矩适用**唯自旋公式** $\mu_{\mathrm{eff}} \approx 2\sqrt{S(S+1)}\,\mu_B$；$4f$ 稀土离子受外层 $5s^25p^6$ 屏蔽、晶体场弱于 SOC，保留完整 $J$ 与 $g_J\sqrt{J(J+1)}\,\mu_B$。

## 7.3 抗磁性与朗之万经典/量子顺磁性

来源：S21，第 10–31 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

按磁化率符号与有无长程磁有序，物质磁性分为两大类、六小类：

- **无序弱磁性**（$|\chi| \ll 1$）：抗磁性（$\chi < 0$，所有物质均具备的本底）、顺磁性（$\chi > 0$）、超顺磁性（单畴纳米颗粒集团）；
- **有序强磁性**：铁磁性（FM）、反铁磁性（AFM）、亚铁磁性（Ferrimagnetism）。

### 轨道电子抗磁性：朗之万经典理论

> 单位约定：**【标准 SI 制】**（对齐 S21 第 18–21 页；换作高斯 CGS 制时 $\omega_L = \frac{eH}{2m_e c}$，$\chi_{\mathrm{dia}}^{\mathrm{CGS}} = -\frac{NZe^2}{6m_e c^2}\overline{r^2}$）。

外磁场穿过原子内绕核运动的电子轨道时，由法拉第电磁感应产生切向感生电场 $2\pi\rho E_\phi = -\pi\rho^2\dot B$，使电子获得额外切向速度 $\Delta v_\phi = \frac{eB}{2m_e}\rho = \omega_L\rho$ 与附加角动量 $\Delta L_z = m_e\omega_L\rho^2$，其感生磁矩恒与外场**反向**（楞次定律）。从力学角度看，电子轨道角动量 $\mathbf L$ 受到磁场力矩 $\frac{d\mathbf L}{dt} = \boldsymbol\mu_l\times\mathbf B = -\frac{e}{2m_e}\mathbf L\times\mathbf B$，绕磁场方向以**拉莫尔频率（Larmor frequency）**进动：

$$
\omega_L = \frac{eB}{2m_e} = \frac{\mu_0 e}{2m_e}H.
$$

无论原轨道是左旋还是右旋，进动方向完全一致，对所有轨道电子产生同向的附加角动量 $\Delta L = m_e\omega_L\overline{\rho^2}$（$\rho^2 = x^2 + y^2$ 为垂直磁场平面的均方半径）与反向附加磁矩 $\Delta\mu = -\frac{e}{2m_e}\Delta L = -\frac{\mu_0 e^2}{4m_e}\overline{\rho^2}H$。对球对称电荷分布，$\overline{x^2} = \overline{y^2} = \overline{z^2} = \frac{1}{3}\overline{r^2} \implies \overline{\rho^2} = \frac{2}{3}\overline{r^2}$。若单位体积有 $N$ 个原子、每原子有 $Z$ 个电子，得到**朗之万抗磁磁化率**：

$$
\boxed{\chi_{\mathrm{dia}} = \frac{NZ\Delta\mu}{H} = -\frac{N Z \mu_0 e^2}{6m_e}\overline{r^2}}.
$$

其典型量级为 $-10^{-6}\text{–}-10^{-5}$，==**与温度和磁场基本无关**==；在有机分子（如苯环、石墨）中电子云非球对称，抗磁磁化率呈现明显各向异性。超导体则是宏观量子效应导致的完全抗磁性（Meissner 效应，$\chi = -1$）。

### 局域磁矩顺磁性：朗之万经典理论与布里渊量子理论

> 单位约定：**【肯奈利（Kennelly）SI / 高斯 CGS 同构记法】**（对齐 S21 第 27–31 页：记磁极化强度 $I = \mu_0 M_{\mathrm{SI}}$、玻尔磁子 $M_B = \mu_0\mu_B = 1.1654\times 10^{-29}\ \mathrm{Wb\cdot m}$，并以 $M$ 记单个原子的磁偶极矩，避免与宏观磁化强度 $M_{\mathrm{SI}}$ 混淆，公式不显含 $\mu_0$；在高斯 CGS 制下令 $\mu_0=1$ 并将 $I\to M_{\mathrm{CGS}},\, M_B\to\mu_B^{\mathrm{CGS}}$，公式形式完全一致）。

设单位体积有 $N$ 个彼此无相互作用的永久磁矩。

1. **经典朗之万理论（取向连续）**：单磁矩大小为 $M$，与外场夹角 $\theta$ 处势能 $U = -M H\cos\theta$。令无量纲参数 $\alpha = \frac{M H}{k_BT}$，单磁矩配分函数 $Z = \int_0^\pi e^{\alpha\cos\theta}\sin\theta\,d\theta = \frac{2\sinh\alpha}{\alpha}$，利用 $\langle\cos\theta\rangle = \frac{d\ln Z}{d\alpha}$ 得：

    $$
    I = N M\langle\cos\theta\rangle = N M\frac{d\ln Z}{d\alpha} = N M\,L(\alpha),
    $$

    其中**朗之万函数** $L(\alpha) = \coth\alpha - \frac{1}{\alpha}$。在常规实验条件下（如 $T=300\ \mathrm{K}, H=1\ \mathrm{MA/m}$），$\alpha \approx 0.003 \ll 1$，展开 $L(\alpha) = \frac{\alpha}{3} - \frac{\alpha^3}{45} + \cdots$，立即导出==**居里定律（Curie's Law）**==：

    $$
    \boxed{\chi = \frac{I}{H} = \frac{N M^2}{3k_BT} = \frac{C}{T}}.
    $$

2. **量子布里渊理论（角动量空间量子化）**：总角动量沿外场投影仅允许取 $2J+1$ 个分立值 $J_z = J, J-1, \dots, -J$，势能 $U(J_z) = -g_J M_B J_z H$。定义 $\alpha = \frac{g_J J M_B H}{k_BT}$，将积分换为等比求和得量子配分函数

    $$
    Z_J = \sum_{J_z=-J}^{J} e^{\alpha J_z/J} = \frac{\sinh\!\left(\frac{2J+1}{2J}\alpha\right)}{\sinh\!\left(\frac{\alpha}{2J}\right)},
    $$

    对 $\ln Z_J$ 关于 $\alpha$ 求导即导出 $\langle J_z/J\rangle = \frac{d\ln Z_J}{d\alpha} = B_J(\alpha)$，即**布里渊函数（Brillouin function）**：

    $$
    I = N g_J J M_B\,B_J(\alpha),\qquad
    \boxed{B_J(\alpha) = \frac{2J+1}{2J}\coth\!\left(\frac{2J+1}{2J}\alpha\right) - \frac{1}{2J}\coth\!\left(\frac{\alpha}{2J}\right)}.
    $$

    - **极限验证**：当 $J \to \infty$ 时，分立取向趋于连续，$B_\infty(\alpha) = L(\alpha)$；当 $J = 1/2$ 时，$B_{1/2}(\alpha) = \tanh\alpha$。
    - **高温弱场展开**（$\alpha \ll 1$）：利用 $\coth u \approx \frac{1}{u} + \frac{u}{3}$ 展开得 $B_J(\alpha) \approx \frac{(2J+1)^2-1}{12J^2}\alpha = \frac{J+1}{3J}\alpha$，给出量子居里定律：

        $$
        \boxed{\chi = \frac{N g_J^2 J(J+1) M_B^2}{3k_BT} = \frac{N M_{\mathrm{eff}}^2}{3k_BT} = \frac{C}{T}},\qquad M_{\mathrm{eff}} = g_J\sqrt{J(J+1)}\,M_B.
        $$

    - **单位制换算提醒**：按肯奈利 SI 约定，$I/H = \mu_0 M_{\mathrm{SI}}/H$ 的量纲为 $\mathrm{H\cdot m^{-1}}$；换回标准 SI 无量纲体积磁化率时，除以 $\mu_0$ 并代入 $M_B = \mu_0\mu_B$，立得 $\chi_{\mathrm{SI}} = \frac{N\mu_0 g_J^2 J(J+1)\mu_B^2}{3k_BT}$（$\alpha = \frac{\mu_0 g_J J\mu_B H}{k_BT}$）。
    - **低温强场饱和**（$\alpha \gg 1$，如液氦温区与强磁场）：$B_J(\alpha) \to 1$，$I \to N g_J J M_B$，钾铬矾（$J=3/2$）、铁铵矾（$J=5/2$）、硫酸钆（$J=7/2$）的实验数据以 $H/T$ 为横坐标与对应 $B_J(\alpha)$ 曲线高度吻合。

## 7.4 传导电子磁性：泡利顺磁与朗道抗磁

来源：S21，第 32–36 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

Li、Na、K 等碱金属以及 Al 等简单金属不含局域未满 $d/f$ 壳层，却表现出微弱且==**几乎与温度无关的顺磁性**（$\chi \sim 10^{-5}$）==，经典居里定律（$\propto 1/T$）完全失效——这正是简并费米气体的量子效应。

### 泡利自旋顺磁性（Pauli Paramagnetism）

> 单位约定：**【标准 SI 制】**（对齐 S21 第 32–33 页；换作高斯 CGS 制时令 $\mu_0=1$，即 $\chi_P^{\mathrm{CGS}} = \mu_B^2\mathcal D(E_F) = \frac{3n\mu_B^2}{2E_F}$，与下方朗道抗磁及 7.8 节 Stoner 推导直接衔接）。

外磁场 $\mathbf H$ 使传导电子两个自旋子带发生塞曼劈裂：自旋磁矩平行外场（$\uparrow$）的子带能量下移 $-\mu_0\mu_B H$，反平行（$\downarrow$）的子带能量上移 $+\mu_0\mu_B H$。热平衡要求两子带共享同一化学势 $E_F$，故子带数密度分别为 $n_\uparrow = \frac{1}{2}\int_0^{E_F+\mu_0\mu_B H}\mathcal D(\varepsilon)\,d\varepsilon$ 与 $n_\downarrow = \frac{1}{2}\int_0^{E_F-\mu_0\mu_B H}\mathcal D(\varepsilon)\,d\varepsilon$（设 $\mathcal D(E_F)$ 为包含双自旋的单位体积总态密度，故单自旋子带态密度为 $\frac{1}{2}\mathcal D(E_F)$）。每有 $\delta n \approx \frac{1}{2}\mathcal D(E_F)\mu_0\mu_B H$ 个电子从 $\downarrow$ 翻转为 $\uparrow$，净自旋布居差即增加 $n_\uparrow - n_\downarrow = 2\delta n$：

$$
n_\uparrow - n_\downarrow = \frac{1}{2}\int_{E_F - \mu_0\mu_B H}^{E_F + \mu_0\mu_B H} \mathcal D(\varepsilon)\,d\varepsilon
\approx \mathcal D(E_F)\,\mu_0\mu_B H.
$$

每个翻转电子贡献的净磁矩方向对齐外场（$M = \mu_B(n_\uparrow - n_\downarrow)$），得**泡利顺磁磁化率**：

$$
\boxed{\chi_P = \frac{M}{H} = \mu_0\mu_B^2\mathcal D(E_F) = \frac{3 n \mu_0\mu_B^2}{2 E_F}}.
$$

与 $S=1/2,\,g=2$ 孤立电子气的非简并（玻尔兹曼统计）居里磁化率 $\chi_{\mathrm{Curie}} = \frac{n\mu_0 g^2 S(S+1)\mu_B^2}{3k_BT} = \frac{n\mu_0\mu_B^2}{k_BT}$ 相比，泡利顺磁率被压缩了 $\frac{3}{2}\frac{T}{T_F} \sim 10^{-2}$ 倍且几乎不随温度变化（根源与电子热容相同：==仅费米面附近电子可翻转自旋，深层电子被泡利不相容原理锁死==）。

### 朗道轨道抗磁性（Landau Diamagnetism）

> 单位约定：**【高斯 CGS 制】**（对齐 S21 第 34–36 页：$\omega_c = \frac{eH}{m_e c}$，$\mu_B = \frac{e\hbar}{2m_e c} = \frac{eh}{4\pi m_e c}$；换回标准 SI 制时 $\omega_c = \frac{eB}{m_e}$、$\chi_L^{\mathrm{SI}} = -\frac{1}{3}\mu_0\mu_B^2\mathcal D(E_F)$，==比值 $\chi_L/\chi_P = -1/3$ 与单位制无关==）。

除自旋外，传导电子在磁场中绕磁感线作回旋运动，垂直磁场平面内的动能被量子化为分立的**朗道能级（Landau levels）**（以 $\ell = 0,1,2,\dots$ 标记能级量子数，以 $n_e$ 表示电子数密度）：

$$
E(\ell, p_z) = \frac{p_z^2}{2m_e} + \left(\ell + \frac{1}{2}\right)\hbar\omega_c
= \frac{p_z^2}{2m_e} + \frac{ehH}{2\pi m_e c}\left(\ell + \frac{1}{2}\right)
= \frac{p_z^2}{2m_e} + 2\mu_B H\left(\ell + \frac{1}{2}\right).
$$

由等间距动量环面积 $\Delta(\pi p_\perp^2) = 2\pi m_e \hbar\omega_c = \frac{ehH}{c}$ 乘以含自旋因子的相空间态密度 $2\frac{V\,dp_z}{h^3}$，立得每个朗道能级在 $dp_z$ 内的简并度 $g_\ell = \frac{2eVH}{h^2 c}\,dp_z$（注：课件 S21 第 35 页将此处的 $h$ 误印作 $\hbar$，见参考资料勘误表）。对 $\ell$ 和 $p_z$ 求和得单粒子配分函数 $Z$；由热力学势求磁化强度 $M = n_e k_B T\frac{\partial\ln Z}{\partial H}$：

$$
Z = \frac{2eVH}{c h^2}\frac{\sqrt{2\pi m_e k_B T}}{2\sinh\!\left(\frac{\mu_B H}{k_B T}\right)}
= \frac{e V H}{c h^2}\frac{\sqrt{2\pi m_e k_B T}}{\sinh\!\left(\frac{\mu_B H}{k_B T}\right)},\qquad
M = n_e k_B T\frac{\partial\ln Z}{\partial H} = -n_e\mu_B\left[\coth\!\left(\frac{\mu_B H}{k_B T}\right) - \frac{k_B T}{\mu_B H}\right].
$$

可见量子朗道能级轨道响应给出的恰好是**负朗之万函数** $M = -n_e\mu_B L(\mu_B H/k_BT)$（而在经典统计力学中，体内回旋轨道与边界跳跃轨道的磁矩严格抵消，即**玻尔–范李文 Bohr–van Leeuwen 定理**：经典自由电子气抗磁率为严格零，朗道抗磁性是纯粹的量子效应）。在高温低场（$\mu_B H \ll k_BT$）量子非简并（玻尔兹曼统计）极限下得 $\chi_{\text{抗磁}}^{\mathrm{MB}} = -\frac{1}{3}\frac{n_e\mu_B^2}{k_B T}$（仍显含 $\mu_B^2 \propto \hbar^2$，经典极限 $\hbar\to 0$ 时归零）；对简并金属，仅费米面附近宽约 $k_BT$ 的电子（有效浓度 $n' = \mathcal D(E_F)k_BT = \frac{3}{2}\frac{n_e k_BT}{E_F}$）参与响应，代入即得高斯 CGS 制下的**朗道抗磁磁化率**（严格推导由 Euler–Maclaurin 求和给出）：

$$
\boxed{\chi_L = -\frac{1}{2}\frac{n_e\mu_B^2}{E_F} = -\frac{1}{3}\mu_B^2\mathcal D(E_F) = -\frac{1}{3}\chi_P}.
$$

- **自由电子气净磁化率**：$\chi_{\mathrm{cond}} = \chi_P + \chi_L = +\frac{2}{3}\chi_P > 0$，总体呈弱顺磁性。

![布里渊与朗之万顺磁曲线及传导电子泡利顺磁塞曼劈裂](../../assets/solid-state/pauli-brillouin.png)

- **实际金属的修正**：当考虑能带有效质量 $m^*$ 时（取 $g \approx 2$），泡利顺磁涉及电子真实自旋磁矩 $\mu_B$，仅通过态密度 $\mathcal D(E_F) \propto m^*$ 随质量线性变化（$\chi_P \propto m^*$）；而朗道抗磁涉及回旋频率 $\omega_c \propto 1/m^*$，给出 $\chi_L \propto (m_e/m^*)^2 \mathcal D(E_F) \propto 1/m^*$，故一般能带中 $\chi_L/\chi_P = -\frac{1}{3}(m_e/m^*)^2$。在有效质量极小的半金属（如 Bi）中，朗道抗磁性可远超泡利顺磁性而呈现强抗磁性；对 Cu、Ag、Au 等贵金属，填满的 $d$ 壳层离子实朗之万抗磁超过传导电子净顺磁，故宏观表现为抗磁性。

<!-- /course:body -->

## 本章小结

固体磁学从精确区分 $\mathbf B,\mathbf H,\mathbf M,\mathbf J$ 及 SI/CGS 单位制起步。微观上，未满壳层电子按洪德法则与 L–S 耦合形成原子磁矩，并通过朗德 $g$ 因子联系总角动量；在晶体中 $3d$ 轨道角动量被强晶体场淬灭，而 $4f$ 轨道矩受屏蔽保留。弱磁性涵盖一切物质共有的朗之万轨道抗磁、局域磁矩服从居里定律的朗之万/布里渊顺磁，以及简并传导电子与温度无关的泡利顺磁与朗道抗磁（$\chi_L = -\frac{1}{3}\chi_P$）。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q47,q48,q49,q50 -->

[本章课件习题（洪德法则算磁矩、朗德因子证明、Cu 磁化率单位辨析）](exercises.md#ex-18) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第六章（二）　磁阻效应与自旋输运](spintronics-transport.md) · [下一单元：第七章（二）　磁有序、交换相互作用与能带磁性](magnetic-order-exchange.md)

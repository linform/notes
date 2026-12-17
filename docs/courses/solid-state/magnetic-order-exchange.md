---
title: 第七章（二）　磁有序、交换相互作用与能带磁性
description: 推导 Weiss 分子场理论、居里–外斯定律与 Arrott 图，对比反铁磁与亚铁磁子格理论；从氢分子出发阐明 Heisenberg 交换、超交换、双交换、DMI、RKKY 与 Kondo 效应，并掌握 Stoner 能带磁性与 Mermin–Wagner 定理。
status: 已整理
tags:
  - 固体磁性
  - 铁磁性
  - 反铁磁性
  - 交换相互作用
  - 自旋波
---

# 第七章（二）　磁有序、交换相互作用与能带磁性

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：用 Weiss 分子场图解法求居里温度 $T_C$、导出居里–外斯定律与 Arrott 图，并辨析分子场在临界区与低温自旋波区的偏离；掌握反铁磁（Néel 温度、$\chi_\parallel/\chi_\perp$）与亚铁磁（补偿点）双子格理论；理清直接交换、超交换、双交换、DMI、RKKY 与 Kondo 效应的物理图像；推导 Stoner 铁磁判据并理解二维体系中的 Mermin–Wagner 定理与磁各向异性稳定作用。

    **前置知识**：[第七章（一）磁学量、原子磁矩与顺抗磁性](magnetism-basics.md)（朗之万/布里渊函数、泡利顺磁性）、[第四章 能带理论](tight-binding.md)（电子态密度与波函数重叠）。

    **对应课件**：S21（`7固体物理-固体磁性3基础班.pptx`，第 37–82 页）、S22（`7固体物理-固体磁性4-磁相互作用.pptx`，60 页）、S23（`7固体物理-固体磁性5-基础班.pptx`，第 1–32 页），本地存档于 `ref/固体物理/`。

    **对照阅读**：Blundell *Magnetism in Condensed Matter* 第 4–6 章；Kittel 第 12 章；姜寿亭、李卫《凝聚态磁性物理》。

    **期末考查重点**：**7.5–7.6 节（磁有序的种类：铁磁/反铁磁/亚铁磁/非共线与自旋玻璃，及各类磁性的磁化率 $\chi(T)$ 与 $1/\chi - T$ 关系）**、**7.8 节（斯托纳判据 / Stoner 判据）**。

    [期末考点地图](review.md#exam-map) · [磁有序与磁化率总表](review.md#magnetism-chi-summary) · [中文教材入口](references.md#chinese-books) · [全部课件索引](index.md#course-sources)

<!-- course:body -->

## 7.5 铁磁自发磁化与分子场理论

来源：S21，第 37–56 页；S22，第 2–4、25–26 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

铁磁性（如 BCC Fe $T_C \approx 1043\ \mathrm{K}$、HCP Co $1388\text{–}1403\ \mathrm{K}$、FCC Ni $631\ \mathrm{K}$）最显著的特征是在==**居里温度 $T_C$ 以下无需外场即可存在自发磁化**==，在 $T_C$ 处发生二级相变（比热呈 $\lambda$ 峰、电阻率斜率转折），高于 $T_C$ 转变为顺磁态。

### Weiss 分子场假说与自洽图解

> 单位约定：**【肯奈利（Kennelly）SI / 高斯 CGS 同构记法】**（对齐 S21 第 43–54 页：用磁极化强度 $I = \mu_0 M$、玻尔磁子 $M_B = \mu_0\mu_B$ 与分子场 $H_m = wI$，不显含 $\mu_0$；在高斯 CGS 制下直接以 $M_{\mathrm{CGS}},\,\mu_B^{\mathrm{CGS}}$ 代换即可；换回标准 SI 磁化强度 $M$ 与 $\mu_B = e\hbar/(2m_e)$ 时，将 $M_B\to\mu_0\mu_B$、$C\to\frac{N\mu_0\mu_{\mathrm{eff}}^2}{3k_B}$；注意不要将本节磁极化强度 $I$ 与 7.8 节斯托纳参数 $I = 2U$ 混淆）。

1907 年 Pierre Weiss 提出平均场思想：每个原子磁矩除受外磁场 $H$ 作用外，还感受到周围磁矩产生的等效**分子场（molecular field）** $H_m = wI$（$w > 0$ 为分子场系数，记有效总场 $H_{\mathrm{tot}} = H + wI$）。将其直接代入 7.3 节量子布里渊顺磁公式（经典极限以原子磁矩 $M$ 与 $L(\alpha)$ 代换）：

$$
I = I_0\,B_J(\alpha),\qquad
\alpha = \frac{g_J J M_B (H + wI)}{k_BT},\qquad I_0 = N g_J J M_B.
$$

当外场 $H = 0$ 时，由上述二式联立消去 $I$，得到自洽联立方程：

$$
\frac{I}{I_0} = B_J(\alpha),\qquad \frac{I}{I_0} = \frac{k_BT}{g_J J M_B w I_0}\,\alpha.
$$

![Weiss 分子场自洽图解与各类磁序逆磁化率温变](../../assets/solid-state/weiss-curie-curves.png)

在 $(I/I_0)\text{–}\alpha$ 图上（图示纵轴以无量纲比值 $M/M_0 = I/I_0$ 示意），曲线 $B_J(\alpha)$ 在原点斜率为 $\frac{J+1}{3J}$，直线斜率正比于温度 $T$：

- **$T > T_C$**：直线在原点斜率大于曲线斜率，仅有零解 $I=0$（顺磁态）；
- **$T < T_C$**：直线与曲线存在非零交点，给出有限**自发磁化强度** $I_s(T) > 0$；
- **$T = T_C$**：直线与曲线在原点相切，令斜率 $\left.\frac{dB_J}{d\alpha}\right|_{\alpha=0} = \frac{J+1}{3J} = \frac{k_BT_C}{g_J J M_B w I_0}$，直接确定**居里温度**：

$$
\boxed{T_C = \frac{N g_J^2 J(J+1) M_B^2 w}{3k_B} = \frac{N M_{\mathrm{eff}}^2 w}{3k_B} = C w,\qquad
C = \frac{N M_{\mathrm{eff}}^2}{3k_B}}.
$$

（经典朗之万情形对应 $T_C = \frac{NM^2 w}{3k_B}$。）实测 Fe、Co、Ni 的 $I_s(T)/I_s(0)$ 曲线与 $J = 1/2$ 的布里渊曲线最为接近，再次印证 $3d$ 铁磁体磁矩主要来自自旋。对 BCC Fe（$N = 8.54\times 10^{28}\ \mathrm{m^{-3}}$，$M = 2.2\,M_B$）估算分子场量级可达 $H_m = wNM \sim 2.2\times 10^7\ \mathrm{Oe}$（对应等效磁感应强度 $\mu_0 H_m \approx 2.2\times 10^3\ \mathrm{T}$）——比经典磁偶极场大 3–4 个量级。1922 年 Dorfman 用高速 $\beta$ 射线穿透 $20\ \mu\mathrm{m}$ 镍箔未观测到强洛伦兹偏转，证实==**分子场并非真实磁场，而是静电库仑交换作用的等效内建场**==。

### 居里–外斯定律、Arrott 图与低温偏离

1. **高温顺磁磁化率（$T > T_C$，小场 $\alpha \ll 1$）**：展开 $B_J(\alpha) \approx \frac{J+1}{3J}\alpha$ 得 $I = \frac{C}{T}(H + wI)$，解出==**居里–外斯定律（Curie–Weiss Law）**==：

    $$
    \boxed{\chi = \frac{I}{H} = \frac{C}{T - \Theta_f},\qquad \Theta_f = Cw = T_C\;\text{（平均场近似下）}}.
    $$

2. **临界区与 Arrott 图**：在 $T \to T_C$ 附近，实际磁体因**短程自旋涨落**导致顺磁外推温度 $\Theta_p$ 略高于真实铁磁居里点 $T_C$（$1/\chi$ 曲线在 $T_C$ 附近略微上弯）。将 $L(\alpha)$ 展开至 $\alpha^3$ 项（$I = A_1\alpha - B_1\alpha^3$，其中 $A_1 = NM/3,\; B_1 = NM/45$），代入 $\alpha = \frac{M(H+wI)}{k_BT}$ 并在三次项中作弱外场近似 $\alpha^3 \approx \left(\frac{MwI}{k_BT}\right)^3$（等价于反演 $\alpha \approx \frac{I}{A_1} + \frac{B_1}{A_1^4}I^3$ 后在近临界区 $T\approx\Theta_f$ 将 $\Theta_f^3/T$ 替换为 $T^2$），整理得到平均场线性关系（S21 第 51–52 页）：

    $$
    \boxed{I^2 = \frac{k_B^3 T^2}{B_1 M^3 w^3}(\Theta_f - T) + \frac{A_1}{B_1}\frac{k_B^2 T^2}{M^2 w^3}\,\frac{H}{I}}
    \qquad\text{（推广临界指数版：}M^{1/\beta} \text{ 对 }(H/M)^{1/\gamma}\text{）}.
    $$

    等价地，由朗道自由能展开 $F(M) = \frac{a}{2}(T-T_C)M^2 + \frac{b}{4}M^4 - HM$ 求极值 $\partial F/\partial M = 0$，立即写成简洁的标度形式 $M^2 = \frac{a}{b}(T_C - T) + \frac{1}{b}\frac{H}{M}$。将不同温度的等温磁化数据画成 **$I^2$ 对 $H/I$（或 $M^2$ 对 $H/M$，Arrott plot）**：$T < T_C$ 截距为正（$I_s^2 > 0$），$T > T_C$ 截距为负，**恰好穿过原点的那条等温线对应的温度即为严格确定的居里温度 $T_C$**。在 $T \to T_C^-$ 临界行为上，平均场预言临界指数 $\beta = 1/2$（$I_s = \sqrt{\frac{k_B^3}{B_1 M^3 w^3}}\,T(\Theta_f - T)^{1/2}$），而实际三维海森堡铁磁体受涨落修正为 $\beta \approx 1/3$（约 $0.365$）。

3. **低温磁化强度与自旋波（Bloch $T^{3/2}$ 律）**：分子场理论在 $T \to 0$ 时预言经典线性下降 $1 - T/(3T_C)$ 或量子指数衰减 $1 - \frac{1}{J}e^{-3T_C/[T(J+1)]}$，与实验显著不符。因为低温下主导热激发的不是孤立单自旋翻转，而是长波集体的**自旋波（磁振子，magnon）**，其色散 $\hbar\omega_q = D q^2$ 类似声子但呈二次关系。三维热激发磁振子总数为 $\Delta M \propto \int_0^\infty \frac{q^2\,dq}{e^{Dq^2/(k_BT)}-1} = \frac{1}{2}\left(\frac{k_BT}{D}\right)^{3/2}\int_0^\infty \frac{x^{1/2}\,dx}{e^x - 1} \propto T^{3/2}$（与 7.8 节中二维、一维积分的红外发散形成鲜明对比），给出著名的 **Bloch $T^{3/2}$ 定律**：

    $$
    \boxed{\frac{M(T)}{M(0)} = 1 - A_B T^{3/2}}.
    $$

## 7.6 反铁磁、亚铁磁与复杂磁序

来源：S21，第 57–82 页；S22，第 5–23 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

### 反铁磁性（Antiferromagnetism, AFM）

典型材料如 $\mathrm{MnO, NiO, CoO, FeF_2, MnF_2, Cr_2O_3, IrMn}$。==近邻自旋等大反平行排列，零场净磁矩为零==，宏观磁化率很小（$10^{-5}\text{–}10^{-2}$）。1949 年 Shull 与 Smart 通过**中子衍射**（中子携带磁矩，对磁周期敏感）在 $\mathrm{MnO}$ 低于 $T_N$ 时观测到晶格周期翻倍的额外磁布拉格峰，首次直接证实反铁磁长程有序。

将晶格划分为对称的 A、B 两套磁性子格子（$\mathbf M_A = -\mathbf M_B$），记同子格内分子场系数为 $w_1$、异子格间反铁磁系数为 $w_2 < 0$：

$$
\mathbf H_{mA} = w_1\mathbf M_A + w_2\mathbf M_B,\qquad \mathbf H_{mB} = w_2\mathbf M_A + w_1\mathbf M_B.
$$

- **奈尔温度（Néel temperature）与高温顺磁区（$T > T_N$）**：每个子格分担一半磁性原子，故各自居里常数为 $C/2$（沿用课件 S22 第 6 页高斯 CGS / 肯奈利同构记法，$C = \frac{Nm^2}{3k_B}$ 为总居里常数）。由 $\mathbf M_A = \frac{C}{2T}(\mathbf H + w_1\mathbf M_A + w_2\mathbf M_B)$ 与 $\mathbf M_B = \frac{C}{2T}(\mathbf H + w_2\mathbf M_A + w_1\mathbf M_B)$ 相减（令 $H=0$）得 $T_N = \frac{C}{2}(w_1 - w_2)$；相加则得总磁化强度 $\mathbf M = \mathbf M_A + \mathbf M_B = \frac{C}{2T}[2\mathbf H + (w_1+w_2)\mathbf M]$，==给出负渐近温度 $\theta_a$ 的居里–外斯定律==（几何阻挫强时 $T_N$ 被压低，实验中常以**阻挫度 $f = |\theta|/T_N$** 衡量，强阻挫体系 $f \gg 1$）：

$$
\boxed{\chi = \frac{C}{T - \theta_a} = \frac{C}{T + \theta},\qquad \theta_a = \frac{C}{2}(w_1 + w_2) < 0\;(\text{当 }|w_2| > w_1\text{ 时}),\quad \theta = -\theta_a > 0}.
$$

- **低温各向异性磁化率（$T < T_N$）**：
    - 外场**平行**于反铁磁自旋轴（$\chi_\parallel$）：$\chi_\parallel = \frac{3CL'(\alpha)}{T - \frac{3}{2}CL'(\alpha)(w_1+w_2)}$（经典朗之万模型，$L'(\alpha)=dL/d\alpha$，其中 $\alpha = \frac{m(w_1-w_2)M_0(T)}{k_B T}$ 为零场子格分子场无量纲参数），在 $T \to T_N^-$ 时由 $L'(0)=1/3$ 严格连续衔接至 $\chi(T_N)=\frac{C}{T_N-\theta_a}=-\frac{1}{w_2}=\chi_\perp$；绝对零度下两子格完全反平行饱和锁定，外场无法改变各自大小且无横向力矩，故 $\chi_\parallel(0) = 0$；升温热扰动助推响应，$\chi_\parallel$ 单调增至 $T_N$ 处极大值；
    - 外场**垂直**于自旋轴（$\chi_\perp$）：外场使两子格（各具大小 $M_0$）对称向磁场方向微倾小角 $\phi \ll 1$。由子格力矩平衡 $\mathbf M_A\times(\mathbf H + w_2\mathbf M_B) = 0$（注意同子格分子场 $w_1\mathbf M_A \parallel \mathbf M_A$ 无力矩，而 $\mathbf M_A$ 与 $\mathbf M_B$ 夹角为 $\pi - 2\phi$），得 $M_0 H\cos\phi + w_2 M_0^2\sin(2\phi) = 0 \implies H \approx -2w_2 M_0\phi$；总感应磁化强度 $M = 2M_0\sin\phi \approx 2M_0\phi = -H/w_2$，可见 $M_0(T)$ 在比值中**严格相消**，直接给出与温度无关的常数 $\boxed{\chi_\perp = -\frac{1}{w_2} = \chi(T_N)}$。各向同性多晶粉体平均满足 $\chi_{\mathrm{poly}}(T) = \frac{1}{3}\chi_\parallel(T) + \frac{2}{3}\chi_\perp$，因而在 $T \to 0$ 时趋于 $\chi_{\mathrm{poly}}(0) = \frac{2}{3}\chi(T_N)$。

### 亚铁磁性（Ferrimagnetism）

A、B 两子格反平行耦合，但==**磁矩大小或原子数目不等**==（例如尖晶石铁氧体 $\mathrm{Fe_3O_4}$ 中 A 位为 $\mathrm{Fe^{3+}}(5\mu_B)$，B 位含等量 $\mathrm{Fe^{3+}}(5\mu_B)$ 与 $\mathrm{Fe^{2+}}(4\mu_B)$，两 $\mathrm{Fe^{3+}}$ 抵消后每分子净剩 $4\mu_B$；又如石榴石铁氧体 **YIG** $\mathrm{Y_3Fe_5O_{12}}$ 与具补偿点的 **GdIG** $\mathrm{Gd_3Fe_5O_{12}}$、稀土–过渡金属合金 $\mathrm{Co_{1-x}Tb_x, GdFeCo}$）。

- **高温 $1/\chi$ 双曲线特征**：亚铁磁体分子场理论由两个不等的子格居里常数 $C_A \ne C_B$ 及子格间耦合系数导出 ==$1/\chi$ 对 $T$ 不再是直线，而是向下弯曲（上凸）的 Néel 双曲线==（其中常数 $\chi_0,\,\sigma,\,\Theta$ 均由 $C_A,C_B$ 及各分子场系数决定）：

$$
\frac{1}{\chi} = \frac{T}{C} + \frac{1}{\chi_0} - \frac{\sigma}{T - \Theta}.
$$

- **磁补偿点（$T_M$）与角动量补偿点（$T_A$）**：由于两子格磁化强度随温度衰减速率不同，在特定温度 $T_M$（如 GdIG 的 $T_M \approx 290\ \mathrm{K}$）处净磁化强度 $M_s = \lvert M_A(T_M) - M_B(T_M)\rvert = 0$；此时外场塞曼力矩 $\mu_0 M_s H$ 趋于零而子格间反铁磁交换耦合仍存在，故**矫顽场 $H_c$ 发散**，且跨越 $T_M$ 时反常霍尔回线反号。又因两子格朗德因子 $g_A \ne g_B$，净角动量抵消点 $T_A$ 与 $T_M$ 略有分离。接近补偿点的亚铁磁体兼具反铁磁的太赫兹超快动力学与铁磁的易探测性，是高速低功耗 MRAM 的前沿材料。

### 非共线磁序、自旋玻璃与超顺磁极限

| 磁序类型 | 结构特征与代表体系 | 关键物理机制与应用 |
| --- | --- | --- |
| **螺旋磁性（Helimagnetism）** | 层内铁磁、层间夹角旋转（如 $\mathrm{MnAu_2}$ 邻层夹角 $51^\circ$，重稀土 $\mathrm{Tb, Dy, Ho, Er}$） | 最近邻与次近邻交换竞争或 RKKY 振荡耦合 |
| **手性斯格明子（Skyrmion）** | 拓扑保护的二维涡旋状非共线自旋织构（如 B20 型 $\mathrm{MnSi}$、$\mathrm{Pt/Co/W}$ 超薄膜） | 空间反演破缺下的 DMI 与交换能竞争 |
| **自旋玻璃与混磁性** | 磁矩取向无序冻结（如稀磁合金 $\mathrm{Cu\text{-}Mn}$） | 铁磁与反铁磁作用随机竞争（阻挫），表现场冷（FC）与零场冷（ZFC）曲线分叉 |
| **超顺磁性（Superparamagnetism）** | 颗粒半径小于临界值（如 Fe $\sim 12.5\ \mathrm{nm}$、HCP Co $\sim 4\ \mathrm{nm}$）的单畴纳米颗粒集团 | 热涨落能 $k_BT$ 可比拟各向异性能垒 $K_uV$，导致零场剩磁与矫顽力消失、无磁滞、不同温度磁化曲线按 $H/T$ 重合 |

!!! tip "超顺磁极限与高密度磁记录技术"
    硬磁盘的每个记录位（bit）本质上是一个小铁磁晶粒群。信息需稳定保存 $\sim 10$ 年要求能垒 $K_u V / (k_BT) \gtrsim 40\text{–}60$。当比特体积 $V$ 持续缩小时，热扰动会使磁矩自发翻转（**超顺磁极限**）。为突破这一瓶颈，磁存储先后采用了**垂直磁记录**（提升至 $\sim 1\ \mathrm{Tb/in^2}$）、高各向异性材料（如 $L1_0$-FePt）以及**热辅助磁记录（HAMR）**：写入瞬间用激光局部加热介质降低矫顽场，冷却后依靠高 $K_u$ 牢固锁定数据。

![磁有序核心实验诊断曲线：Arrott 图、反铁磁各向异性、亚铁磁补偿点与 Bethe–Slater 曲线](../../assets/solid-state/magnetic-phase-curves.png)

*图：集中展示磁有序与相变的核心诊断曲线——包括 Arrott 图严格判定 $T_C$（7.5 节）、反铁磁 $\chi_\parallel$ 与 $\chi_\perp$ 各向异性及亚铁磁磁补偿点 $T_M$（7.6 节），以及直接交换积分随 $r_{ab}/r_d$ 演化的 Bethe–Slater 曲线（7.7 节）。*

!!! exam "考点聚焦：磁有序分类与磁化率 $\chi(T)$ / $1/\chi$-$T$ 关系对比"
    - **磁有序谱系分类**：
        - **共线长程有序**：**铁磁（FM）**（自旋平行等大，$M_s \ne 0$）、**反铁磁（AFM）**（两套子格反平行等大，$M_s = 0$）、**亚铁磁（FiM）**（两套子格反平行但磁矩或原子数不等，$M_s \ne 0$，可存在磁补偿点 $T_M$）；
        - **非共线与无序冻结/纳米极限**：**螺旋磁序 / 倾角反铁磁 / 斯格明子**（交换竞争或 DMI 诱导）、**自旋玻璃**（随机阻挫冻结，FC/ZFC 分叉）、**超顺磁**（单畴纳米颗粒 $k_BT \sim K_u V$，无磁滞且 $M(H,T)$ 按 $H/T$ 标度）。
    - **各类磁性 $\chi(T)$ 与 $1/\chi\text{–}T$ 特征速记表**：

    | 磁性类型 | 特征温区与 $\chi(T)$ 公式 | $\chi(T)$ 曲线特征 | $1/\chi\text{–}T$ 曲线特征 |
    | --- | --- | --- | --- |
    | **抗磁性**（朗之万 / 朗道） | $\chi < 0$（$-10^{-6}\text{–}-10^{-5}$），与 $T$ 无关 | 负常数水平线（超导 Meissner 态 $\chi=-1$） | 负常数（通常不作 $1/\chi$） |
    | **局域顺磁**（居里定律） | $\chi = C/T > 0$ | 随 $T$ 降低单调双曲上升 | 过原点的正斜率直线（$T$ 轴截距为 $0$） |
    | **金属传导电子**（泡利 + 朗道） | $\chi_{\mathrm{cond}} = \chi_P + \chi_L = \frac{2}{3}\chi_P > 0$ | 弱顺磁常数（$\sim 10^{-5}$），近与 $T$ 无关 | 近似水平线 |
    | **铁磁性（FM）** | $T > T_C$：$\chi = \frac{C}{T - \Theta_f}$（$\Theta_f > 0$） | $T \to T_C^+$ 处发散；$T < T_C$ 出现自发磁化 | 顺磁区为直线，延拓交横轴于**正温度** $+\Theta_f \approx T_C$ |
    | **反铁磁性（AFM）** | $T > T_N$：$\chi = \frac{C}{T + \theta}$（$\theta > 0$）；$T < T_N$：$\chi_\parallel \to 0,\; \chi_\perp \approx \chi(T_N)$ | $T = T_N$ 处现**尖峰**；低温多晶趋于 $\frac{2}{3}\chi(T_N)$ | 高温段为直线，延拓交横轴于**负温度** $-\theta$ |
    | **亚铁磁性（FiM）** | $T > T_C$：$\frac{1}{\chi} = \frac{T}{C} + \frac{1}{\chi_0} - \frac{\sigma}{T - \Theta}$ | $T \to T_C^+$ 发散；$T < T_C$ 可在 $T_M$ 处净磁化过零 | 呈**向下弯曲（上凸）的 Néel 双曲线**，高温趋直线、近 $T_C$ 陡降 |

## 7.7 交换相互作用的微观机制

来源：S22，第 27–59 页。

分子场的本质不是磁偶极作用，而是**泡利不相容原理（全同费米子波函数反对称）与电子静电库仑相互作用**结合产生的纯粹量子力学效应——**交换相互作用（Exchange Interaction）**。

### 1. 直接交换与 Heisenberg 模型（氢分子推导）

> 单位约定：**【高斯 CGS 静电单位】**（对齐 S22 第 32–35 页，库仑项不写 $\frac{1}{4\pi\varepsilon_0}$；换回 SI 制时在所有 $e^2$ 前补乘 $\frac{1}{4\pi\varepsilon_0}$）。

考虑含两个电子（1、2）和两个原子核（$a, b$，间距 $R$）的氢分子体系。总哈密顿量分解为两孤立原子 $\hat H_a(1) + \hat H_b(2)$（其中 $\hat H_a(1) = -\frac{\hbar^2}{2m_e}\nabla_1^2 - \frac{e^2}{r_{a1}}$）与原子间微扰 $W(1,2) = \frac{e^2}{R} + \frac{e^2}{r_{12}} - \frac{e^2}{r_{a2}} - \frac{e^2}{r_{b1}}$。

全同费米子总波函数必须反对称，故空间部分与自旋部分必然反搭配：

- **自旋单重态（$S=0$，反对称自旋 $\phi_A$ + 对称空间）**：$\Psi_{\mathrm{I}} = C_1[\psi_a(1)\psi_b(2) + \psi_a(2)\psi_b(1)]\phi_A(1,2)$，$C_1^2 = \frac{1}{2(1+\Delta^2)}$；
- **自旋三重态（$S=1$，对称自旋 $\phi_S$ + 反对称空间）**：$\Psi_{\mathrm{II}} = C_2[\psi_a(1)\psi_b(2) - \psi_a(2)\psi_b(1)]\phi_S(1,2)$，$C_2^2 = \frac{1}{2(1-\Delta^2)}$，

其中重叠积分 $\Delta = \int \psi_a^*(1)\psi_b(1)\,d\tau_1$。一级微扰给出两态能量：

$$
E_{\mathrm{I}} = 2E_0 + \frac{e^2}{R} + \frac{K + A}{1+\Delta^2},\qquad
E_{\mathrm{II}} = 2E_0 + \frac{e^2}{R} + \frac{K - A}{1-\Delta^2},
$$

其中经典库仑积分 $K = \iint |\psi_a(1)|^2 V_{ab} |\psi_b(2)|^2 d\tau_1 d\tau_2$，**交换积分** $A = \iint \psi_a^*(1)\psi_b^*(2) V_{ab} \psi_a(2)\psi_b(1)\,d\tau_1 d\tau_2$（无经典对应，式中 $V_{ab} = e^2(\frac{1}{r_{12}} - \frac{1}{r_{b1}} - \frac{1}{r_{a2}})$）。

考虑完整重叠时的严格劈裂给出 $J_{\mathrm{eff}} = \frac{E_{\mathrm{I}}-E_{\mathrm{II}}}{2} = \frac{A - K\Delta^2}{1 - \Delta^4}$；忽略高阶重叠（$\Delta \ll 1$）时 $E_{\mathrm{I}} - E_{\mathrm{II}} \approx 2A$。利用 $(\mathbf s_1\cdot\mathbf s_2)_{\mathrm{triplet}} - (\mathbf s_1\cdot\mathbf s_2)_{\mathrm{singlet}} = \frac{1}{4} - \left(-\frac{3}{4}\right) = 1$（由 $\mathbf s_1\cdot\mathbf s_2 = \frac{1}{2}[S(S+1)-\frac{3}{2}]$），将两态能量统一写成 **Heisenberg 交换哈密顿量**：

$$
\boxed{\hat H_{\mathrm{ex}} = -2A\,\mathbf s_1\cdot\mathbf s_2\quad\text{（多格点：}\hat H_{\mathrm{ex}} = -\sum_{i<j} 2J_{ij}\,\mathbf S_i\cdot\mathbf S_j\text{）}}.
$$

- **$A > 0$（铁磁耦合）**：三重态（平行自旋）能量更低。正的电子–电子排斥项 $1/r_{12}$ 占优需要电子云尽量远离核（较大角动量 $3d$ 轨道且适当原子间距，即 **Bethe–Slater 曲线**：Fe、Co、Ni 位于 $A>0$ 峰区，而 Mn、Cr 及 $\mathrm{H_2}$ 分子为 $A<0$ 反铁磁耦合）。
- **与 Weiss 分子场的严格对应**：对配位数为 $Z$ 的近邻铁磁体作平均场近似，单个自旋感受到的近邻平均作用为 $\hat H_i \approx -2ZA\,\mathbf S_i\cdot\langle\mathbf S\rangle = -(g M_B\mathbf S_i)\cdot\mathbf H_m$；结合总磁极化强度 $I = N g M_B\langle\mathbf S\rangle$ 得 $H_m = w I = \frac{2ZA}{N(gM_B)^2} I$，再代回 7.5 节居里温度公式 $T_C = Cw = \frac{N(gM_B)^2 S(S+1)}{3k_B}w$，立得分子场系数与交换积分的微观联系（居里温度表达式与单位制无关）：

$$
\boxed{w = \frac{2 Z A}{N (g M_B)^2}\;\text{（高斯 CGS 写 }\frac{2ZA}{N(g\mu_B)^2}\text{，标准 SI 写 }\frac{2ZA}{N\mu_0(g\mu_B)^2}\text{）},\qquad
T_C = \frac{2 Z A S(S+1)}{3k_B}}.
$$

### 2. 间接交换：超交换与双交换

在 $\mathrm{MnO, NiO, Fe_3O_4}$ 等非导电过渡金属氧化物中，磁性阳离子相距较远（$\sim 4.2\ \text{Å}$），直接波函数重叠极弱，须通过中间非磁阴离子（如 $\mathrm{O^{2-}}$ 的 $2p$ 轨道）传递交换作用：

- **超交换作用（Superexchange，Anderson）**：两同价磁性离子隔着满壳层 $\mathrm{O^{2-}}$ 呈 $180^\circ$ 直线排布时，若两阳离子自旋**反平行**，氧的 $p$ 电子可虚拟跃迁至一侧同时另一电子与之耦合，二阶微扰降低动能 $\Delta E_{\mathrm{AFM}} \sim -t^2/U$（其中 $t$ 为跃迁矩阵元、$U$ 为在位库仑排斥能）；若自旋平行则受泡利不相容原理阻断。因此 $180^\circ$ 超交换通常导致**强反铁磁耦合**（如 NiO 的 $T_N \approx 520\ \mathrm{K}$），而按 **Goodenough–Kanamori 规则**，当金属–氧–金属键角呈 $90^\circ$ 时，阳离子分别与两个正交的氧 $p$ 轨道耦合，泡利阻塞解除而转呈弱铁磁耦合。
- **双交换作用（Double Exchange，Zener）**：发生在**混合价态**磁性离子之间（如钙钛矿锰氧化物 $\mathrm{La_{1-x}Sr_xMnO_3}$ 中的 $\mathrm{Mn^{3+}}(t_{2g}^3 e_g^1)\text{–}\mathrm{O^{2-}}\text{–}\mathrm{Mn^{4+}}(t_{2g}^3 e_g^0)$，以及 $\mathrm{Fe_3O_4}$ 的 B 位 $\mathrm{Fe^{2+}}/\mathrm{Fe^{3+}}$）。在强洪德耦合下，巡游的 $e_g$ 电子跃迁时自旋保持不变，其跃迁概率振幅正比于两核心自旋量子态的旋量内积 $\langle\uparrow_{\hat n_2}|\uparrow_{\hat n_1}\rangle = \cos(\theta/2)$（$\theta$ 为相邻局域磁矩夹角）；仅当两侧核心自旋**平行（铁磁排列，$\theta=0$）**时电子才能自由跨越 $\mathrm{O^{2-}}$ 通道。因此双交换同时驱动**铁磁有序与高电导（金属态）**，并在相变点附近诱发**庞磁阻效应（CMR）**。

### 3. 反对称交换：Dzyaloshinskii–Moriya 相互作用（DMI）

当体系同时具备**空间反演对称性破缺**（如非中心对称立方 B20 晶体 $\mathrm{MnSi, Fe_{0.5}Co_{0.5}Si}$，或重金属/铁磁超薄膜界面如 $\mathrm{Mn/W(110), Pt/Co/W}$）和强**自旋轨道耦合**时，出现反对称交换项：

$$
\boxed{\mathcal H_{\mathrm{DM}} = -\mathbf D_{ij}\cdot(\mathbf S_i \times \mathbf S_j)}.
$$

依据 Moriya 对称性定则，若两格点 $i,j$ 连线中点存在空间反演中心，反演操作交换 $i \leftrightarrow j$ 而不改变赝矢量 $\mathbf S$ 的符号，故 $\mathbf S_i\times\mathbf S_j \to \mathbf S_j\times\mathbf S_i = -\mathbf S_i\times\mathbf S_j$，对称性直接强制 $\mathbf D_{ij} = \mathbf 0$；而在重金属/铁磁薄膜界面，法向 $\hat{\mathbf z}$ 破缺镜面反演对称性，允许 $\mathbf D_{ij} \propto \hat{\mathbf r}_{ij}\times\hat{\mathbf z}$ 垂直于键向且躺于膜面内。叉积倾向于使相邻自旋**相互垂直**并锁死唯一旋转**手性（chirality）**：$\mathbf D \perp \mathbf R_{ij}$（界面 DMI）产生摆线型自旋螺旋（cycloidal spiral）与 Néel 型斯格明子；$\mathbf D \parallel \mathbf R_{ij}$（体 DMI）产生螺旋型自旋结构（helical spiral）与 Bloch 型斯格明子。

![典型磁有序自旋构型与超交换、双交换及 DMI 相互作用机理示意](../../assets/solid-state/magnetic-orders-exchange.png)

### 4. 传导电子媒介：RKKY 相互作用与 Kondo 效应

- **RKKY 相互作用（Ruderman–Kittel–Kasuya–Yosida）**：稀土金属 $4f$ 壳层半径极小、无直接重叠，局域磁矩 $\mathbf m_n$ 通过 $s\text{-}f$（或 $s\text{-}d$）交换极化周围传导电子海，由于费米面在 $k=k_F$ 处存在突变截断，电子海自旋密度产生波矢为 $2k_F$ 的 **Friedel 空间振荡**；另一局域磁矩感受该振荡极化，从而在铁磁与反铁磁耦合间周期交替。在三维体系中，精确空间函数及其大距离渐近行为（$2k_F R \gg 1$）为：

$$
\boxed{J_{\mathrm{RKKY}}(R) \propto -F(2k_FR) = \frac{\sin(2k_FR) - 2k_FR\cos(2k_FR)}{(2k_FR)^4} \sim -\frac{\cos(2k_FR)}{(2k_FR)^3}},
$$

（在任意 $D$ 维电子气中渐近衰减按 $(2k_FR)^{-D}$ 标度；按接触作用 $\hat H_{sf} = -A_{sf}\delta(\mathbf r-\mathbf R_n)\mathbf S_n\cdot\boldsymbol\sigma$ 与 $\hat H_{\mathrm{RKKY}} = -J(R)\mathbf S_1\cdot\mathbf S_2$ 约定，三维渐近完整系数为 $J(R) = -\frac{2A_{sf}^2 m_e k_F}{(2\pi)^3\hbar^2}\frac{\cos(2k_FR)}{R^3}$，其中 $A_{sf}$ 为量纲 $\mathrm{J\cdot m^3}$ 的接触 $s\text{-}f$ 交换常数，区别于 7.7.1 节的直接交换积分），振荡周期为 $\Lambda = \pi/k_F$（仅几个原子层）。该理论完美解释了重稀土螺旋磁结构、$\mathrm{NiCo/Ru/NiCo}$ 与 $\mathrm{Fe/Cr}$ 多层膜的**层间耦合振荡**（Parkin 1991）以及 SP-STM 观测到的单原子尺度耦合振荡。

- **稀磁半导体（DMS, Diluted Magnetic Semiconductors）**：将少量磁性过渡金属离子（如 $\mathrm{Mn^{2+}}$）掺入非磁半导体（典型如 $\mathrm{Ga_{1-x}Mn_xAs}$，H. Ohno 等），利用半导体中的空穴载流子传递类似 RKKY/Zener 的长程铁磁交换作用。因其载流子浓度可通过**外加栅极电压（电场）**调控，从而能够电学调控居里温度 $T_C$ 与铁磁开关，是半导体自旋电子学的重要体系（S22 第 58–59 页）。

- **近藤效应（Kondo Effect，1964）**：向非磁金属（如 Cu）中掺入极微量磁性杂质（如 $0.06\%\text{–}0.3\%\ \mathrm{Fe}$）时，低温下电阻率非但不再单调下降，反而在某一极小值温度以下**随降温对数上升**：

$$
\rho(T) = \rho_0 + \alpha T^2 + b T^5 + c_m \ln\frac{\mu}{T},
$$

其中 $\alpha T^2$ 为电子–电子散射贡献，$b T^5$ 为低温声子贡献，$\mu$ 为费米能/能带宽度特征能标（$k_B\mu \sim E_F$）。降温过程中单调衰减的声子项 $b T^5$ 与单调上升的磁散射项 $c_m\ln(\mu/T)$ 互相竞争，在极小值温度 $T_{\min} \propto c_m^{1/5}$ 处产生标志性的**电阻率极小值**。其源于传导电子与局域磁性杂质自旋间的反铁磁 $s\text{-}d$ 交换产生的高阶自旋翻转散射通道；在低于**近藤温度 $T_K$** 时微扰对数项发散（近藤难题），实际物理态是传导电子云把杂质磁矩屏蔽成非磁性的多体单重态，电阻趋于有限幺正极限。

## 7.8 巡游电子磁性与低维磁序

来源：S23，第 11–32 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

### Stoner 能带磁性模型与 Stoner 判据

> 单位约定：**【高斯 CGS 制】**（对齐 S23 第 19–22 页，无显式 $\mu_0$；换回标准 SI 制时取 $U \equiv \mu_0\mu_B^2 w$，无量纲判据 $U\mathcal D(E_F)\ge 1$ 形式完全不变）。

孤立原子局域模型（洪德法则）预言原子磁矩应为整数个玻尔磁子（或简分数），却无法解释==铁磁过渡金属的**非整数实验磁矩**==：$\mathrm{Fe}: 2.216\,\mu_B$、$\mathrm{Co}: 1.715\,\mu_B$、$\mathrm{Ni}: 0.616\,\mu_B$。

**Stoner 巡游电子模型**指出，金属中的 $3d$ 与 $4s$ 电子杂化形成能带；在分子场/交换作用下，自旋向上（多数带）与自旋向下（少数带）发生相对能量劈裂 $\Delta$，两自旋子带填充至同一费米能级 $E_F$，净磁矩 $|\mu| = \mu_B(N_e^{\mathrm{maj}} - N_e^{\mathrm{min}})$ 取决于费米面切割 $3d$ 态密度的连续面积差，自然给出非整数磁矩（并由自旋分辨光电子能谱直接证实）。

**何时才会发生自发能带劈裂？** 在高斯 CGS 制泡利顺磁（$m = \mu_B^2\mathcal D(E_F)H$）的基础上引入分子场 $H = H_a + w m$（记交换参数 $U \equiv \mu_B^2 w$，其中 $\mathcal D(E_F)$ 为包含双自旋的单位体积总顺磁态密度；若按单自旋态密度 $\tilde{\mathcal D}(E_F) = \frac{1}{2}\mathcal D(E_F)$ 定义斯托纳参数 $I = 2U$——注意区分此处的斯托纳参数 $I$ 与 7.5 节中的磁极化强度 $I$——二者乘积 $I\tilde{\mathcal D}(E_F) = U\mathcal D(E_F)$ 完全等价）：

1. **磁化率发散判据**：$m = \mu_B^2\mathcal D(E_F)(H_a + wm) \implies \chi = \frac{\mu_B^2\mathcal D(E_F)}{1 - U\mathcal D(E_F)} = \frac{U\mathcal D(E_F)}{1 - U\mathcal D(E_F)}\frac{1}{w}$。当 $U\mathcal D(E_F) \to 1$ 时磁化率发散（**Stoner 增强**，如 Pd、Pt 接近 1 而呈强顺磁）；当 $U\mathcal D(E_F) \ge 1$ 时顺磁态失稳，极微弱扰动即可触发自发磁化。
2. **能量极小推导**：从顺磁态把费米面下宽 $\Delta E$ 内的 $\delta n = \frac{1}{2}\mathcal D(E_F)\Delta E$ 个少数自旋翻转并填充到费米面上宽 $\Delta E$ 的多数自旋空态：
    - 动能代价：被激发电子从平均能量 $E_F - \frac{1}{2}\Delta E$ 跃迁至 $E_F + \frac{1}{2}\Delta E$，每个电子净增满额能量 $\Delta E$（故无额外 $1/2$ 因子），总代价 $\Delta E_K = \delta n \cdot \Delta E = \frac{1}{2}\mathcal D(E_F)(\Delta E)^2$；
    - 净磁化强度：$m = 2\mu_B\delta n = \mu_B\mathcal D(E_F)\Delta E$；
    - 分子场自能降低：为避免成对相互作用重复计数，对分子场做功积分 $-\int_0^m w m'\,dm'$，出现因子 $1/2$，得 $\Delta E_m = -\frac{1}{2} w m^2 = -\frac{1}{2}U\big[\mathcal D(E_F)\Delta E\big]^2$。

总能量变化 $\Delta E_{\mathrm{tot}} = \frac{1}{2}\mathcal D(E_F)\big[1 - U\mathcal D(E_F)\big](\Delta E)^2 < 0$，立即给出==**斯托纳判据（Stoner Criterion）**==：

$$
\boxed{U\mathcal D(E_F) \ge 1\quad\text{（或单自旋态密度记法 }I\tilde{\mathcal D}(E_F) \ge 1\text{）}}.
$$

![RKKY 间接交换振荡耦合与 Stoner 巡游电子能带劈裂示意](../../assets/solid-state/exchange-stoner.png)

这解释了为何整个周期表元素中==只有窄 $3d$ 能带且费米面恰位于高态密度峰处的 **Fe、Co、Ni** 满足铁磁自发劈裂==（$4s/4p$ 带太宽、$\mathcal D(E_F)$ 太低；Cu 的 $3d$ 带已全满，$E_F$ 落在低态密度 $4s$ 带）。

**刚带模型（Rigid-Band Model）**进一步假设相近元素合金（如 $\mathrm{Ni_{1-x}Cu_x, Ni_{1-x}Fe_x}$）的能带形状不变，仅随 $(3d+4s)$ 总价电子数 $n_v^{\mathrm{alloy}} = (1-x)n_v^A + x n_v^B$（例如从纯 Ni 的 $n_v=10$ 到纯 Cu 的 $n_v=11$，每掺入一个 Cu 原子净增加 $1$ 个价电子）移动费米面，从而简明解释了 $\mathrm{Ni_{1-x}Cu_x}$ 随 Cu 含量增加（$x \le 0.6$）每原子平均磁矩按 $\mu(x) = (0.6 - x)\,\mu_B$ 线性下降、至 $x \approx 0.6$ 刚好填满 Ni 少数自旋 $3d$ 态的 $0.6$ 个空穴而归零，以及 Slater–Pauling 曲线规律。

!!! exam "考点聚焦：Stoner 判据（斯托纳判据）"
    - **物理竞争机制**：当两自旋子带相对 $E_F$ 分别发生对称移动 $\Delta E$（两子带总劈裂为 $2\Delta E$）时，存在两项能量竞争——将费米面下电子激发到费米面以上导致**费米动能增加** $\Delta E_K = \frac{1}{2}\mathcal D(E_F)(\Delta E)^2 > 0$；同时同自旋电子间库仑交换作用使**分子场自能降低** $\Delta E_m = -\frac{1}{2}U[\mathcal D(E_F)\Delta E]^2 < 0$。
    - **判据公式**：总能量净降低（等价于增强磁化率 $\chi = \frac{\mu_B^2\mathcal D(E_F)}{1 - U\mathcal D(E_F)}$【高斯 CGS 制；SI 制分子补乘 $\mu_0$】发散失稳）要求 $U\cdot\mathcal D(E_F) \ge 1$（或按单自旋态密度 $\tilde{\mathcal D}(E_F) = \frac{1}{2}\mathcal D(E_F)$ 记为 $I\cdot\tilde{\mathcal D}(E_F) \ge 1$，亦常记作 $I\cdot g(E_F) \ge 1$），其中 $I = 2U$ 为斯托纳交换参数、$\mathcal D(E_F)$ 为含双自旋的单位体积总顺磁态密度。
    - **典型元素应用**：要求交换作用强且费米面态密度高。**Fe、Co、Ni** 的 $3d$ 能带窄且 $E_F$ 处于高态密度峰附近，满足判据而呈巡游铁磁性（并给出非整数磁矩）；**Pd、Pt** 虽未达到 $1$（不自发铁磁），但乘积接近 $1$，呈现显著的 **Stoner 顺磁增强**。

### 低维磁序：Mermin–Wagner 定理与二维磁性材料

1966 年 **Mermin–Wagner 定理**严格证明：**具有连续对称性且仅含短程相互作用的各向同性一维和二维海森堡模型，在任何有限温度 $T > 0$ 下不存在长程自发磁化（$T_C = 0$）**。直观上，用三维类似的磁振子色散 $\hbar\omega_k = D k^2$ 计算热激发自旋波总数：

$$
\text{二维：}\bar N \propto \int_0^\infty \frac{2\pi k\,dk}{e^{Dk^2/(k_BT)}-1} \propto \int_0^\infty \frac{dx}{e^x - 1} \to \infty,\qquad
\text{一维：}\bar N \propto \int_0^\infty \frac{dk}{e^{Dk^2/(k_BT)}-1} \to \infty.
$$

长波低能自旋波（Goldstone 模）的红外发散在任何有限温度下都会彻底摧毁长程磁序。

**为何实际单原子层超薄膜与二维范德华磁体（如 2017–2018 年发现的 $\mathrm{CrI_3, Cr_2Ge_2Te_6, Fe_3GeTe_2}$）却能在有限温度保持铁磁性？** 因为真实材料总存在**磁各向异性 $K > 0$**（打破连续旋转对称性，向 Ising 模型过渡），在磁振子谱的 $k=0$ 处打开激发能隙 $\Delta_g \propto K$，截断红外发散，将二维磁振子总数积分收敛为有限值：

$$
\bar N_{\mathrm{2D}} \propto \int_0^{k_{\max}} \frac{2\pi k\,dk}{e^{(\Delta_g + Dk^2)/(k_BT)} - 1} \sim \frac{k_BT}{D}\ln\!\left(\frac{k_BT}{\Delta_g}\right)
\implies \boxed{T_C \sim \frac{J}{\ln(J/K)}}
$$

（Bander & Mills 1988），使二维体系获得有限居里温度。此外，超薄膜居里温度随厚度 $d$ 减小遵循**有限尺寸标度律** $\frac{T_C(\infty) - T_C(d)}{T_C(\infty)} = (c/d)^\lambda$，从而自然过渡到下一单元的核心主题——磁各向异性。

<!-- /course:body -->

## 本章小结

Weiss 分子场以极简平均场思想统一了铁磁、反铁磁与亚铁磁相变，导出居里–外斯定律、Néel 温度与 Arrott 图；而在临界涨落区与低温自旋波（Bloch $T^{3/2}$ 律）处则暴露了忽略短程关联的局限。微观上，直接 Heisenberg 交换、氧化物超交换/双交换、反演破缺 DMI 以及传导电子媒介 RKKY 编织出全部磁序谱系；在巡游金属中，Stoner 判据 $U\mathcal D(E_F)\ge 1$ 决定了 Fe、Co、Ni 的自发能带劈裂与非整数磁矩；而在二维极限下，正是磁各向异性打破 Mermin–Wagner 定理限制、稳定了二维铁磁序。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q51,q52,q53,q54,q64 -->

[核心概念联系与易错点](review.md#_2) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第七章（一）　磁学量、原子磁矩与顺抗磁性](magnetism-basics.md) · [下一单元：第七章（三）　磁各向异性、磁畴与技术磁化](anisotropy-domains.md)

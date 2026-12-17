---
title: 第六章（二）　磁阻效应与自旋输运
description: 系统梳理 OMR、AMR、GMR、TMR 磁阻家族与 Mott 双电流通道、Jullière 模型；对比常霍尔、反常霍尔、自旋霍尔与量子霍尔效应，并掌握非局域自旋阀与自旋泵浦探测原理。
status: 已整理
tags:
  - 电子输运
  - 磁阻效应
  - 霍尔效应
  - 自旋输运
  - 自旋轨道耦合
---

# 第六章（二）　磁阻效应与自旋输运

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分 OMR、AMR、GMR、TMR 的物理机制、量级与应用；能用 Mott 双电流模型推导 GMR、用 Jullière 模型推导 TMR；理清霍尔效应家族（OHE、AHE、SHE/ISHE 及量子家族）的对称性与微观起源；理解非局域自旋阀（NLSV）与铁磁共振自旋泵浦（Spin Pumping）如何实现纯自旋流的电学注入与探测。

    **前置知识**：[第六章（一）电子输运与玻尔兹曼方程](transport-boltzmann.md)（磁场下洛伦兹力与经典霍尔效应）；量子力学中的电子自旋与自旋轨道耦合（SOC）。

    **对应课件**：S18（`固体物理2班-第6章-电子输运3（磁电部分）.ppt`，86 页，本地存档于 `ref/固体物理/`）。

    **对照阅读**：自旋电子学与磁阻：Fert (2007) / Grünberg (2007) 诺贝尔奖演讲、Sinova et al. *Rev. Mod. Phys.* 87, 1213 (2015)（自旋霍尔效应综述）、Nagaosa et al. *Rev. Mod. Phys.* 82, 1539 (2010)（反常霍尔效应综述）。

    **期末范围提示**：<span class="notes-badge notes-badge--ext">拓展 · 未列入本次要点</span> 本单元未出现在本次书面/口头复习要点中，正文完整保留供拓展理解，考前冲刺可优先回到[期末考点地图](review.md#exam-map)。

    [全部课件索引](index.md#course-sources) · [来源与订正](references.md)

<!-- course:body -->

## 6.6 磁阻效应家族：OMR 与 AMR

来源：S18，第 4–14 页。

**磁阻（Magnetoresistance, MR）**指材料电阻随外磁场（或内部磁化取向）变化的现象，通常定义为

$$
\mathrm{MR} = \frac{R(H) - R(0)}{R(0)}\quad\text{或}\quad \frac{R_{\mathrm{AP}} - R_{\mathrm{P}}}{R_{\mathrm{P}}}.
$$

其中以低阻态 $R_{\mathrm{P}}$ 为分母的称为“乐观定义（optimistic MR）”，原则上可超过 $100\%$（如现代 MTJ 达数百百分比）；而以高阻态 $R_{\mathrm{AP}}$ 为分母的“悲观定义” $(R_{\mathrm{AP}}-R_{\mathrm{P}})/R_{\mathrm{AP}}$ 则恒不超过 $100\%$。自旋电子学中的磁阻家族涵盖 OMR、AMR、GMR、TMR、利用铁磁金属/顺磁绝缘体双交换或临界涨落实现的**庞磁阻（CMR，见 7.7 节）**，以及重金属/磁性绝缘体界面特有的**自旋霍尔磁阻（SMR，见 [6.9 节](#69)）**等六类机制：

![磁阻效应家族（OMR–SMR）物理机制与量级总览](../../assets/solid-state/mr-family-overview.png)

### 普通磁阻（OMR, Ordinary Magnetoresistance）

在非磁金属或半导体中，外磁场通过洛伦兹力使载流子轨道弯曲，缩短沿电场方向的有效平均自由程。对于单一各向同性抛物线能带和常弛豫时间，霍尔电场恰好补偿洛伦兹力（见 6.1 节）；但当存在**电子与空穴双载流子**、各向异性费米面或依赖能量的 $\tau(\varepsilon)$ 时，不同群体的霍尔偏转无法同时完全抵消，导致纵向电阻率随磁场增大而上升（弱场通常 $\Delta\rho/\rho_0 \propto (\mu B)^2$）。普通金属中因 $\mu B \ll 1$，需要数特斯拉强磁场才显现显著 OMR；高迁移率体系（如石墨烯/h-BN 异质结、Bi、外尔半金属）在强场下可出现数百至数千百分比的巨大 OMR。

### 各向异性磁阻（AMR, Anisotropic Magnetoresistance）

1857 年由 William Thomson（开尔文勋爵）在磁性 Fe、Ni 中首次发现。在铁磁金属中，电阻率取决于**电流方向 $\mathbf j$ 与自发磁化方向 $\mathbf M$ 之间的夹角 $\varphi$**：

$$
\boxed{\rho(\varphi) = \rho_\perp + (\rho_\parallel - \rho_\perp)\cos^2\varphi}.
$$

- **微观起源**：**自旋轨道耦合（SOC）**使 $3d$ 电子云随磁化方向 $\mathbf M$ 一起转动。当电流 $\mathbf j \parallel \mathbf M$（$\varphi = 0$）时，垂直于 $\mathbf M$ 分布的 $d$ 轨道平面迎向流动的 $s$ 传导电子，散射截面较大，呈**高阻态**（$\rho_\parallel$）；当 $\mathbf j \perp \mathbf M$（$\varphi = \pi/2$）时，散射截面减小，呈**低阻态**（$\rho_\perp$），故常见 $3d$ 铁磁体满足 $\rho_\parallel > \rho_\perp$。
- **量级与特点**：室温下 Ni、坡莫合金（$\mathrm{Ni_{80}Fe_{20}}$）的 AMR 约 $1\%\text{–}3\%$，在仅数 $\mathrm{kA/m}$（几十奥斯特）的小磁场下即可随磁化翻转饱和，曾广泛用于早期磁传感与磁头。

## 6.7 巨磁阻（GMR）与隧道磁阻（TMR）

来源：S18，第 15–34 页。

### Mott 双电流通道模型与巨磁阻（GMR）

传统电子学把电流视为无自旋区分的单通道；1936 年 Mott 指出，在低于居里温度的铁磁过渡金属中，自旋向上（$\uparrow$）与自旋向下（$\downarrow$）的 $3d$ 能带因交换劈裂在费米面处具有**截然不同的态密度** $\mathcal D_\uparrow(E_F) \ne \mathcal D_\downarrow(E_F)$。只要自旋翻转散射长度远大于电子平均自由程，两个自旋通道便近似独立并联导电，且多数自旋与少数自旋承受不同的散射电阻（记作 $R_\uparrow$ 与 $R_\downarrow$，通常少数自旋 $d$ 态密度更高，散射更强）。

1986 年 Peter Grünberg 发现 $\mathrm{Fe/Cr/Fe}$ 三层膜中，通过非磁金属 Cr 的层间 RKKY 振荡耦合（见 7.7 节），适当厚度下两层 Fe 的零场磁化呈**反平行（AP）排列**。1988 年 Albert Fert 团队（$(\mathrm{Fe/Cr})_{60}$ 超晶格）与 Grünberg 团队分别独立发现外磁场将磁化拉至**平行（P）排列**时电阻剧降，即**巨磁阻效应（GMR，2007 年诺贝尔物理学奖）**。

用最简双铁磁层等效电路分析两个独立并联的自旋通道（每通道串联经过两层铁磁膜，层厚须在纳米量级、小于电子平均自由程）：

- **平行态（P）**：一通道两层均为低阻 $R_\uparrow + R_\uparrow = 2R_\uparrow$（形成短路主通道），另一通道为 $2R_\downarrow$，并联总电阻：

$$
R_{\mathrm{P}} = \frac{(2R_\uparrow)(2R_\downarrow)}{2R_\uparrow + 2R_\downarrow} = \frac{2R_\uparrow R_\downarrow}{R_\uparrow + R_\downarrow}.
$$

- **反平行态（AP）**：无论 $\uparrow$ 还是 $\downarrow$ 电子，都必然在其中一层遇低阻、在另一层遇高阻，两通道串联电阻均为 $R_\uparrow + R_\downarrow$，并联总电阻：

$$
R_{\mathrm{AP}} = \frac{1}{2}(R_\uparrow + R_\downarrow).
$$

通分作差 $R_{\mathrm{AP}} - R_{\mathrm{P}} = \frac{1}{2}(R_\uparrow+R_\downarrow) - \frac{2R_\uparrow R_\downarrow}{R_\uparrow+R_\downarrow} = \frac{(R_\uparrow - R_\downarrow)^2}{2(R_\uparrow + R_\downarrow)} \ge 0$，再除以 $R_{\mathrm{P}}$ 即得巨磁阻比值：

$$
\boxed{\mathrm{GMR} \equiv \frac{R_{\mathrm{AP}} - R_{\mathrm{P}}}{R_{\mathrm{P}}} = \frac{(R_\uparrow - R_\downarrow)^2}{4 R_\uparrow R_\downarrow} \ge 0}.
$$

实验测量分为**面内电流（CIP）**与**垂直电流（CPP）**两种几何：CIP 要求各膜层厚度 $t < l_{\mathrm{mfp}}$（电子平均自由程），否则自旋在到达另一铁磁层前即发生动量散射；CPP 仅要求 $t < L_{sf}$（自旋扩散长度，常远大于 $l_{\mathrm{mfp}}$），可避免非磁间隔层分流效应，因而通常测得更大的 GMR 比值。为在极小磁场下获得灵敏开关响应，S. S. P. Parkin 等发展了**自旋阀（Spin Valve）**结构（如 $\mathrm{IrMn/Co/Cu/Co}$）：利用反铁磁层（IrMn）的交换偏置将一层铁磁体钉扎为**参考层（pinned layer）**，另一层为易翻转的**自由层（free layer）**，成功推动了硬盘读出磁头记录密度提升三个量级。

### 隧道磁阻（TMR）与磁隧道结（MTJ）

若把 GMR 结构中的非磁金属隔离层换成厚度仅 $1\text{–}2\ \mathrm{nm}$ 的超薄绝缘势垒层（如非晶 $\mathrm{Al_2O_3}$ 或单晶 $\mathrm{MgO}$），构成**铁磁/绝缘体/铁磁磁隧道结（MTJ）**，电子通过量子隧穿跨越势垒。

按费米黄金定则并假设隧穿过程自旋守恒，每个自旋通道的隧穿电导正比于两侧铁磁电极费米面处同自旋态密度之积（**Jullière 模型**，1975；以下比值中体系体积相消，且此处下标 $\uparrow/\downarrow$ 指沿各电极自身磁化 $\mathbf M_i$ 方向的局域多数/少数自旋，与文末示意图中固定的实验室坐标系自旋标记区分）：

$$
G_{\mathrm{P}} \propto \mathcal D_{1,\uparrow} \mathcal D_{2,\uparrow} + \mathcal D_{1,\downarrow} \mathcal D_{2,\downarrow}, \qquad
G_{\mathrm{AP}} \propto \mathcal D_{1,\uparrow} \mathcal D_{2,\downarrow} + \mathcal D_{1,\downarrow} \mathcal D_{2,\uparrow}.
$$

定义第 $i$ 个铁磁电极的自旋极化率 $P_i = \frac{\mathcal D_{i,\uparrow} - \mathcal D_{i,\downarrow}}{\mathcal D_{i,\uparrow} + \mathcal D_{i,\downarrow}}$，引入归一化子带权重 $n_i^{\uparrow,\downarrow} = \frac{\mathcal D_{i,\uparrow/\downarrow}}{\mathcal D_{i,\uparrow}+\mathcal D_{i,\downarrow}} = \frac{1 \pm P_i}{2}$，立即写出

$$
G_{\mathrm{P}} \propto n_1^\uparrow n_2^\uparrow + n_1^\downarrow n_2^\downarrow = \frac{1 + P_1 P_2}{2}, \qquad
G_{\mathrm{AP}} \propto n_1^\uparrow n_2^\downarrow + n_1^\downarrow n_2^\uparrow = \frac{1 - P_1 P_2}{2},
$$

利用 $G = 1/R$，得到 **Jullière TMR 公式**（若采用半金属电极 $P_1 = P_2 = 1$，则理论 $\mathrm{TMR} \to \infty$）：

$$
\boxed{\mathrm{TMR} \equiv \frac{R_{\mathrm{AP}} - R_{\mathrm{P}}}{R_{\mathrm{P}}} = \frac{G_{\mathrm{P}} - G_{\mathrm{AP}}}{G_{\mathrm{AP}}} = \frac{2 P_1 P_2}{1 - P_1 P_2}}.
$$

!!! note "从非晶 $\mathrm{Al_2O_3}$ 到单晶 $\mathrm{MgO}$ 的飞跃"
    1995 年 Moodera 与 Miyazaki 在 $\mathrm{CoFe/Al_2O_3/Co}$ 室温下实现 $30\%\text{–}40\%$ 的 TMR；2004–2005 年 Parkin、Yuasa 等在单晶 $\mathrm{CoFeB/MgO/CoFeB}$ 结中利用 $\mathrm{MgO}(001)$ 势垒对 $\Delta_1$ 对称性布洛赫波的**相干自旋过滤**效应，将室温 TMR 推高至 $>200\%$（乃至 $>600\%$）。MTJ 兼具高阻值、CMOS 兼容和非易失特性，成为新一代 **TMR 读出磁头**与 **MRAM（磁性随机存储器，1 MTJ + 1 NMOS）** 的核心单元。传统 Toggle 磁场写入在大密度下受功耗与超顺磁稳定性矛盾制约，因而现代 MRAM 转向自旋转移矩（STT）与自旋轨道矩（SOT）电学写入。

### 四类主要磁阻效应对比

| 效应 | 典型结构 | 核心物理机制 | 室温典型幅度 | 代表应用 |
| --- | --- | --- | --- | --- |
| **OMR** | 非磁金属、半导体、半金属 | 洛伦兹力（需多带或各向异性） | 金属极小；高迁移率材料可达 $10^2\text{–}10^3\%$（需强场） | 强场传感、费米面表征 |
| **AMR** | 单层铁磁膜（Ni、Py） | SOC 导致散射截面依赖 $\mathbf j\cdot\mathbf M$ 夹角 | $1\%\text{–}3\%$ | 角度/弱磁传感器、早期磁头 |
| **GMR** | FM/NM/FM 金属多层膜或自旋阀 | Mott 双电流通道自旋相关散射 | $10\%\text{–}80\%$ | 硬盘读头、磁编码器 |
| **TMR** | FM/I/FM 磁隧道结（如 $\mathrm{CoFeB/MgO/CoFeB}$） | 自旋守恒量子隧穿与势垒对称性过滤 | $100\%\text{–}600\%$ | 现代硬盘读头、STT/SOT-MRAM |

## 6.8 霍尔效应家族：常霍尔、反常霍尔与量子霍尔

来源：S18，第 35–44 页。

沿样品纵向通入电流，在横向探测电压或自旋积累，构成凝聚态物理中最核心的**霍尔效应大家族**：

| 效应 | 所需条件 | 驱动机制 | 横向观测特征 | 代表物理与用途 |
| --- | --- | --- | --- | --- |
| **经典霍尔效应（OHE）** | 外磁场 $\mathbf B$ | 洛伦兹力 | 横向霍尔电压 $V_H$，无自旋积累 | 测载流子浓度与类型、高斯计 |
| **反常霍尔效应（AHE）** | 铁磁体自发磁化 $\mathbf M$ | SOC + 自旋极化不对称 | 横向霍尔电压 $V_H$ 且伴随自旋积累 | 表征铁磁翻转、垂直磁各向异性 |
| **自旋霍尔效应（SHE）** | 非磁强 SOC 导体（无需 $\mathbf B,\mathbf M$） | 自旋轨道耦合（SOC） | $V_H = 0$，但两侧边缘产生相反**自旋积累**（纯自旋流） | 电荷–自旋高效转换、SOT 器件 |
| **量子霍尔效应（QHE）** | 低温强场二维电子气（2DEG） | 朗道能级与手性边缘态 | 霍尔电导量子化 $\sigma_{xy}=\nu e^2/h$，纵电阻为零 | 电阻量子基准（1985/1998 诺奖） |
| **量子自旋霍尔效应（QSHE）** | 二维拓扑绝缘体（零磁场） | 强 SOC 引发能带反转 | 时间反演保护的螺旋边缘态（相反自旋反向无耗散输运） | 拓扑自旋电子学 |
| **量子反常霍尔效应（QAHE）** | 磁性拓扑绝缘体（零磁场） | 强 SOC + 铁磁交换劈裂 | 零外场下量子化霍尔平台 $\sigma_{xy}=e^2/h$ | 无耗散手性边缘导电（薛其坤等 2013 首次观测） |

在铁磁金属中，实测横向霍尔电阻率通常写为常霍尔项与反常霍尔项之和：

$$
\boxed{\rho_{xy} = R_0 B + R_S \mu_0 M},
$$

其中常霍尔系数 $R_0 = R_H = \frac{1}{nq}$ 与 6.1 节经典霍尔系数完全一致（注：自旋电子学文献惯常将横向霍尔电阻率记作 $\rho_{xy}$，对应 6.1 节矩阵约定下的 $\rho_H \equiv \rho_{yx} = -\rho_{xy}$），而反常霍尔项在低场下常远大于常霍尔项，且直接复刻磁化强度 $M(H)$ 的磁滞回线。拓扑量子霍尔亚家族则按对称性破缺与边缘态手性一脉相承：强外磁场破缺时间反演对称性（TRS）产生**量子霍尔效应（QHE）**的单向手性边缘态；零外场下强 SOC 诱导能带反转且保持 TRS，产生**量子自旋霍尔效应（QSHE）**中受 TRS 保护的自旋–动量锁定螺旋边缘态；若进一步引入铁磁交换劈裂在零磁场下主动破缺 TRS，则压制其中一条螺旋分支，留下单一无耗散手性边缘导电通道，即**量子反常霍尔效应（QAHE）**。

![巨磁阻 Mott 双自旋通道模型与霍尔效应家族几何对比](../../assets/solid-state/gmr-hall-mechanisms.png)

### 电荷流、自旋极化流与纯自旋流

将电流拆分为自旋向上流 $I_\uparrow$ 与自旋向下流 $I_\downarrow$，定义**电荷流** $I_e = I_\uparrow + I_\downarrow$ 与**自旋流** $I_s = I_\uparrow - I_\downarrow$（对应角动量传输）：

- **纯电荷流（普通金属）**：$I_\uparrow = I_\downarrow \implies I_e \ne 0,\; I_s = 0$；
- **自旋极化电流（铁磁金属）**：$I_\uparrow \ne I_\downarrow$ 且同向 $\implies I_e \ne 0,\; I_s \ne 0$；
- **纯自旋流（Pure Spin Current）**：相反自旋电子沿相反方向等量运动（$I_\uparrow = -I_\downarrow$）$\implies \boxed{I_e = 0,\; I_s \ne 0}$。纯自旋流只传输自旋角动量而不伴随净电荷搬运，因而理论上**不产生净电荷流导致的欧姆焦耳热耗散**（扩散型纯自旋流在自旋扩散长度尺度上仍存在自旋弛豫耗散），是后摩尔时代低功耗自旋器件的重要载体。

## 6.9 自旋霍尔效应与逆自旋霍尔效应

来源：S18，第 45–61 页。

### 电荷–自旋互易转换（DSHE 与 ISHE）

1971 年 Dyakonov 与 Perel 从理论上预言，1999 年 Hirsch 重新引起关注：**自旋霍尔效应（Direct Spin Hall Effect, DSHE）**指在具有强 SOC 的非磁导体（如 Pt、Ta、W、GaAs）中通入纵向电荷流 $\mathbf j_c$ 时，自旋向上与自旋向下的电子向相反横向偏转，产生垂直于 $\mathbf j_c$ 的纯自旋流 $\mathbf j_s$；反过来，向材料注入纯自旋流 $\mathbf j_s$ 会在横向产生可测电压/电荷流 $\mathbf j_c$，称为**逆自旋霍尔效应（Inverse Spin Hall Effect, ISHE）**。二者满足正交叉乘几何关系：

$$
\boxed{\mathbf j_s = \theta_{\mathrm{SH}}\,\frac{\hbar}{2e}\,(\mathbf j_c \times \hat{\boldsymbol\sigma}),\qquad
\mathbf j_c = \theta_{\mathrm{SH}}\,\frac{2e}{\hbar}\,(\mathbf j_s \times \hat{\boldsymbol\sigma})},
$$

其中 $\hat{\boldsymbol\sigma}$ 为自旋极化方向单位矢量，无量纲系数 $\theta_{\mathrm{SH}} = \frac{2e}{\hbar}\frac{\sigma_{\mathrm{SH}}}{\sigma}$（若 $\sigma_{\mathrm{SH}}$ 取等效电导率单位则简记为 $\sigma_{\mathrm{SH}}/\sigma$）称为**自旋霍尔角**，度量电荷流与自旋流之间的转换效率（对重金属 Pt、$\beta$-Ta、$\beta$-W，$|\theta_{\mathrm{SH}}|$ 可达 $0.05\text{–}0.4$）。从微观图像看，为何 DSHE 与 ISHE 二者采用同一形式 $\times\hat{\boldsymbol\sigma}$？在纯自旋流 $\mathbf j_s$ 中，$\uparrow$ 与 $\downarrow$ 电子既沿**相反方向**运动，又因 SOC 承受**相反手性**的横向偏转，负负得正之下两种自旋电子反而共同偏往**同一侧**样品边缘，从而净电荷在横向积累形成可测电压！上式按**角动量流密度**单位（$\mathrm{J\cdot m^{-2}}$）书写 $\mathbf j_s$，故出现转换因子 $\frac{\hbar}{2e}$；若改用“等效电荷流密度”单位（$\mathrm{A\cdot m^{-2}}$）定义 $\mathbf j_s$，则可省去 $\frac{\hbar}{2e}$ 因子（如课件 S18 第 46、68 页写法；叉乘次序与 $\theta_{\mathrm{SH}}$ 正负号约定相互配套，实验上常取 Pt 的 $\theta_{\mathrm{SH}}>0$ 为正基准）。

### 微观物理机制（与反常霍尔效应同源）与自旋霍尔磁阻（SMR）

AHE 与 SHE 共享三类 SOC 微观机制，由 6.1 节电阻率张量求逆公式 $\rho_{yx} = \frac{\sigma_{xy}}{\sigma_{xx}^2 + \sigma_{xy}^2}$ 在弱霍尔角极限（$|\sigma_{xy}| \ll \sigma_{xx}$）立得 $\rho_{ah} \approx \frac{\sigma_{xy}}{\sigma_{xx}^2} = \sigma_{xy}\rho_{xx}^2$，从而直接导出实验中区分三类机制的标度律：

1. **内禀机制（Intrinsic）**：源于完整晶体能带在 SOC 下产生的非零**贝里曲率（Berry curvature）**，给波包速度增加反常速度项 $\mathbf v_a \propto -\dot{\mathbf k}\times\boldsymbol\Omega(\mathbf k)$，对应 $\sigma_{xy}^{\mathrm{int}} \propto \tau^0 = \text{const} \implies \rho_{ah} \propto \rho_{xx}^2$。
2. **外禀斜散射（Skew Scattering，Smit 1958）**：电子在杂质势场的相对论等效磁场 $\mathbf B_{\mathrm{eff}} \propto \mathbf v\times\nabla V$ 下发生自旋相关的不对称偏转，其电导率 $\sigma_{xy}^{\mathrm{skew}} \propto \tau \propto \sigma_{xx} = 1/\rho_{xx}$，代入即得特征标度 $\rho_{ah} \propto \rho_{xx}$，在高纯低阻导体中常占主导。
3. **外禀侧跳（Side Jump，Berger 1970）**：波包经杂质散射后中心发生与自旋相关的横向位移 $\Delta y$，对应 $\sigma_{xy}^{\mathrm{sj}} \propto \tau^0$，标度同样为 $\rho_{ah} \propto \rho_{xx}^2$，几乎不依赖散射势半径与符号。

此外，将强 SOC 重金属与磁性绝缘体组成双层膜（如 Pt/YIG）时，会产生特有的**自旋霍尔磁阻（SMR, Spin Hall Magnetoresistance）**：通入 Pt 的电流经 DSHE 产生垂直流向界面的纯自旋流；当界面自旋极化 $\hat{\boldsymbol\sigma} \parallel \mathbf M$ 时，自旋流被绝缘体界面反射回 Pt 并经 ISHE 转化为与原电流同向的附加电流（呈**低阻态**），而当 $\hat{\boldsymbol\sigma} \perp \mathbf M$ 时，自旋角动量作为自旋转移矩被界面吸收，削弱了反射 ISHE 电流（呈**高阻态**），据此可通过全电学电阻测量间接读取磁性绝缘体的表面磁化取向。

### 早期光学探测（半导体体系）

因 SHE 不产生横向霍尔电压（$V_H=0$），最早的两类实验验证均在半导体中借助光学手段完成：

- **磁光克尔显微术（Kerr Microscopy，Kato & Awschalom, *Science* 2004）**：在 n-GaAs 三维薄层中直接用扫描 Kerr 旋转角成像样品两侧边缘相反符号的自旋积累；
- **自旋发光二极管（Spin-LED，Wunderlich et al., *PRL* 2005）**：在二维空穴气边缘，不同自旋极化载流子与电子复合发出不同手性的圆偏振光（选择定则），由圆偏振度反推边缘自旋积累。

## 6.10 自旋注入、探测与器件应用

来源：S18，第 62–84 页。

光学方法受限于直接带隙半导体且 SOC 较弱。要在重金属（Pt、Au、Pd 等）中测量更强的自旋霍尔效应，发展出两类核心**全电学测量架构**：

### 1. 非局域自旋阀（NLSV, Non-Local Spin Valve）

在铁磁电极（FM）与非磁通道（NM，如 Cu、Al）之间通入电流，将自旋极化注入 NM；远离电流回路的一侧不存在电荷流，仅存在由化学势劈裂（$\mu_\uparrow \ne \mu_\downarrow$）驱动的纯自旋扩散流。一维稳态自旋扩散方程 $\frac{d^2\Delta\mu_s}{dx^2} = \frac{\Delta\mu_s}{L_{sf}^2}$（其中 $L_{sf} = \sqrt{D\tau_{sf}}$ 为**自旋扩散长度**，$D$ 为扩散常数、$\tau_{sf}$ 为自旋弛豫时间）直接给出随距离的指数衰减规律（强 SOC 重金属如 Pt 因自旋翻转散射剧烈、$\tau_{sf}$ 极短，导致 $L_{sf}$ 仅数纳米）：

$$
\Delta\mu_s(x) \propto e^{-x/L_{sf}}.
$$

| 非磁金属 | 典型 $L_{sf}$ | SOC 与探测策略 |
| --- | ---: | --- |
| Al | $\sim 800\ \mathrm{nm}$ | SOC 极弱，$L_{sf}$ 极长，适合作为纯自旋输运通道（Valenzuela & Tinkham 2006 首次在金属中实现电学 ISHE） |
| Au | $\sim 80\ \mathrm{nm}$ | 中等 $L_{sf}$ |
| Pd | $\sim 10\ \mathrm{nm}$ | 较强 SOC |
| Pt | $2\text{–}10\ \mathrm{nm}$ | 强 SOC，$L_{sf}$ 极短；直接做长通道信号衰减殆尽 |

为了测得强 SOC 金属（如 Pt、Ir 掺杂 Cu、Bi 掺杂 Cu）的 SHE，采用**自旋吸收（Spin-Sink）几何**：以长 $L_{sf}$ 的 Cu 作为主传输桥，在中间下方插入窄条强 SOC 金属（如 Pt）将纯自旋流垂直“吸入”其中，并直接读取横向 ISHE 电压（Niimi, Wei, Otani 等，*PRL* 2012）。

### 2. 铁磁共振自旋泵浦（Spin Pumping）

利用微波在铁磁/非磁重金属双层膜（如 $\mathrm{Ni_{81}Fe_{19}/Pt}$）中激发铁磁共振（FMR），磁化强度 $\mathbf M(t)$ 的进动与阻尼遵循 **Landau–Lifshitz–Gilbert（LLG）方程**：

$$
\boxed{\frac{d\mathbf M}{dt} = -\gamma\mu_0\mathbf M\times\mathbf H_{\mathrm{eff}} + \frac{\alpha}{M}\left(\mathbf M\times\frac{d\mathbf M}{dt}\right)},
$$

其中 $\gamma$ 为旋磁比，$\alpha$ 为无量纲 Gilbert 阻尼系数（与 7.9 节 FMR 阻尼参数 $G$ 对应：高斯 CGS 制下 $\alpha = G/(\gamma M_s)$，标准 SI 制下对应 $\alpha = G/(\gamma\mu_0 M_s)$；上式第一项描述磁矩绕有效场 $\mathbf H_{\mathrm{eff}}$ 的保守拉莫尔进动，第二项描述使其弛豫回 $\mathbf H_{\mathrm{eff}}$ 方向的阻尼力矩，采用**【标准 SI 制】**，高斯 CGS 制等价写法见 7.9 节）。进动的铁磁磁矩跨过 FM/NM 界面垂直向上泵出纯自旋流（Tserkovnyak et al. 2002；Saitoh et al. 2006；注意此处 $\mathbf J_s$ 矢量的方向表示注入自旋的**极化方向**，而空间传输方向垂直于界面，与 6.9 节沿空间流向定义的 $\mathbf j_s$ 区分）：

$$
\boxed{\mathbf J_s = \frac{\hbar g_r^{\uparrow\downarrow}}{4\pi M^2}\left(\mathbf M\times\frac{\partial\mathbf M}{\partial t}\right)},
$$

其中 $g_r^{\uparrow\downarrow}$ 为界面自旋混合电导。在小进动锥角 $\theta \ll 1$ 下令 $\mathbf M(t) \approx M_s[\hat{\mathbf z} + \theta(\hat{\mathbf x}\cos\omega t + \hat{\mathbf y}\sin\omega t)]$，直接展开外积：

$$
\mathbf M\times\frac{\partial\mathbf M}{\partial t} \approx M_s^2\omega\Big[\theta^2\hat{\mathbf z} - \theta(\hat{\mathbf x}\cos\omega t + \hat{\mathbf y}\sin\omega t)\Big],
$$

立见该自旋流既包含沿静磁化方向的**直流分量（DC）**（正比于进动锥角平方 $\theta^2 \propto P_{\mathrm{MW}}$），也包含比 DC 分量大 1–2 个量级的**高频交流分量（AC）**（正比于锥角与微波场幅度 $\theta \propto \sqrt{P_{\mathrm{MW}}}$，Dahai Wei et al., *Nature Commun.* 2014 首次直接探测到 AC-ISHE）。进入 Pt 层后经 ISHE 转化为可测横向电压，在共振场 $H_{\mathrm{FMR}}$ 处呈现对称洛伦兹峰，且磁化反向时电压反号。

### 自旋霍尔器件应用：SOT-MRAM

DSHE 与 ISHE 共同构成片上全电学自旋源与探测器。将重金属（W/Ta/Pt）置于磁隧道结自由层下方：通过重金属通入面内电荷流 $\to$ 经 DSHE 产生垂直注入自由层的纯自旋流 $\to$ 施加**自旋轨道矩（SOT）**驱动自由层磁矩超快翻转（写入）$\to$ 经 MTJ 的 **TMR** 效应读出“0/1”态。这种读写通道物理分离的 **SOT-MRAM** 兼具高速（亚纳秒）、高耐久与极低功耗，是自旋电子学的重要前沿方向。

![隧道磁阻自旋守恒隧穿机理与非局域自旋阀及 SOT-MRAM 器件结构](../../assets/solid-state/tmr-spintronics-devices.png)

<!-- /course:body -->

## 本章小结

将电子的自旋自由度与自旋轨道耦合引入输运，催生了超越经典欧姆/霍尔规律的新效应谱系：Mott 双电流通道与自旋守恒隧穿分别解释了 GMR 与 TMR，重塑了高密度磁存储；自旋轨道耦合把电荷流与无焦耳热的纯自旋流通过 DSHE/ISHE 双向耦合起来，而 NLSV 自旋吸收与 FMR 自旋泵浦为定量研究纯自旋流提供了关键实验工具。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q43,q44,q45,q46 -->

[本章课件习题（霍尔效应家族、SHE 探测与磁阻对比）](exercises.md#ex-15) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第六章（一）　电子输运与玻尔兹曼方程](transport-boltzmann.md) · [下一单元：第七章（一）　磁学量、原子磁矩与顺抗磁性](magnetism-basics.md)

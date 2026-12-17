---
title: 第四章（三）　电子统计与运动
description: 各维电子态密度推导，费米-狄拉克分布与 Sommerfeld 低温电子热容，能带填充导电判据，以及波包群速度、有效质量张量与空穴图像。
status: 已整理
tags:
  - 态密度
  - 费米统计
  - 热容
  - 有效质量
---

# 第四章（三）　电子统计与运动

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：统一态密度的总量、体积和自旋约定；固定电子数理解低温热容，并由色散求群速度与质量张量。

    **前置知识**：费米分布、定积分、二阶导数；周期势与带号约定见上一页。

    **原始 PPTX**：[S12 · 31 页 · 8.1 MiB](../../assets/solid-state/slides/s12.pptx){ download="固体物理（2班）4.能带理论（4）.pptx" }。

    **对照阅读**：DOS 与电子热容：Simon；费米面、群速度和有效质量：Tong 第 3 章。

    **期末考查重点**：不同维度电子态密度与费米面、费米—狄拉克分布随温度变化与电子热容、导体/绝缘体/半导体能带解释及满带/非满带导电性、准动量/群速度/布洛赫振荡/电流的起源、有效质量概念及应用；属**能带计算题核心单元**。

    [期末考点地图](review.md#exam-map) · [能带计算套路](review.md#calc-patterns) · [Simon 官方全文 PDF](references.md#simon) · [Tong 全文与分章 PDF](references.md#tong) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 4.12 电子态密度：从整个布里渊区计数

来源：S12，第 2–7 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

定义样品总态密度 $D(\varepsilon)$，使 $D(\varepsilon)d\varepsilon$ 为能量区间内的单电子态数；若单位体积态密度为 $\mathcal D$，则 $D=\mathcal V\mathcal D$（注意课件 S12 第 4 页定义的 $D(\varepsilon)=\frac{1}{2\pi^2}(\frac{2m}{\hbar^2})^{3/2}\sqrt\varepsilon$ 不含体积因子，对应本文的单位体积态密度 $\mathcal D(\varepsilon)$；配图中将能量自变量简记为 $E$，即本节的 $\varepsilon$）。在三维 BvK 周期边界条件下，每个分立 $\mathbf k$ 态占据的倒空间小胞体积为 $(2\pi)^3/\mathcal V$（故倒空间态密度为 $\mathcal V/(2\pi)^3$）。自旋简并且能带未单独计入自旋时，

$$
D(\varepsilon)=\frac{2\mathcal V}{(2\pi)^3}
\sum_n\int_{\mathrm{BZ}}d^3k\,
\delta(\varepsilon-\varepsilon_n(\mathbf k)).
$$

在非临界等能面上，利用等能面 $\varepsilon$ 与 $\varepsilon+d\varepsilon$ 间的法向薄壳厚度 $dk_\perp=d\varepsilon/|\nabla_{\mathbf k}\varepsilon_n(\mathbf k)|$（即 $d^3k=dS\,dk_\perp$），可改写为 $D=2\mathcal V(2\pi)^{-3}\sum_n\int dS/|\nabla_{\mathbf k}\varepsilon_n|$，因此色散平坦处可积聚较多态。驻点处需另行分析奇性。**沿一条高对称线均匀取点，不能代替整个布里渊区的 DOS 积分。**

以三维自由电子带底为零，能量低于 $\varepsilon$ 的态数为

$$
\mathcal N(\varepsilon)=\frac{2\mathcal V}{(2\pi)^3}\frac{4\pi k^3}3
=\frac{\mathcal V}{3\pi^2}\left(\frac{2m_e\varepsilon}{\hbar^2}\right)^{3/2}.
$$

求导得

$$
\boxed{D_{\mathrm{3D}}(\varepsilon)=\frac{\mathcal V}{2\pi^2}
\left(\frac{2m_e}{\hbar^2}\right)^{3/2}\sqrt\varepsilon},\qquad\varepsilon>0.
$$

同理对二维面积 $A$、一维长度 $L$ 的抛物线色散先计能量低于 $\varepsilon$ 的态数（注意一维包含 $\pm k$ 区间总长 $2k$，均含自旋 2）：

$$
\mathcal N_{\mathrm{2D}}(\varepsilon)=\frac{2A}{(2\pi)^2}\pi k^2=\frac{Am_e\varepsilon}{\pi\hbar^2},\qquad
\mathcal N_{\mathrm{1D}}(\varepsilon)=\frac{2L}{2\pi}(2k)=\frac{2L}{\pi\hbar}\sqrt{2m_e\varepsilon},
$$

对 $\varepsilon$ 求导即得

$$
D_{\mathrm{2D}}=\frac{Am_e}{\pi\hbar^2},\qquad
D_{\mathrm{1D}}=\frac L{\pi\hbar}\sqrt{\frac{2m_e}{\varepsilon}}.
$$

一般各向同性单调色散 $\varepsilon=\alpha k^P$（$\alpha,P>0$）在 $d$ 维满足 $\mathcal N\propto k^d\propto\varepsilon^{d/P}$，求导即得 ==$D(\varepsilon)\propto\varepsilon^{d/P-1}$（抛物线带 $P=2$ 时 3D $\propto\varepsilon^{1/2}$、2D 为常数、1D $\propto\varepsilon^{-1/2}$）==。因此二维 Dirac 锥（$d=2,P=1$）的 DOS 正比于相对 Dirac 点能量的绝对值。这个幂律不适用于二维鞍点，石墨烯 $M$ 点的 van Hove 奇性需要从鞍点色散单独求得。

## 4.13 费米面、化学势与有限温度占据

来源：S12，第 8–17 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

对互不作用／有效独立电子，单个自旋态的平均占据为

$$
f(\varepsilon;\mu,T)=\frac1{e^{(\varepsilon-\mu)/(k_BT)}+1},
\qquad
N_e=\int D(\varepsilon)f(\varepsilon;\mu,T)d\varepsilon.
$$

若 $D$ 已含自旋简并，积分外不要再乘 2。$\mu=(\partial F/\partial N_e)_{T,\mathcal V}$ 由固定电子数条件确定；$f(\mu)=1/2$ 是分布函数的性质，并不保证能谱中存在能量恰为 $\mu$ 的态。

零温金属由低到高填充至 $E_F=\mu(0)$。==费米面由等能面 $\varepsilon_n(\mathbf k)=E_F$ 定义==，一维通常是点、二维是线、三维是面。对于带隙绝缘体，零温化学势可位于禁带内，不能把它简单等同于「最高已占据能级」，也没有穿过禁带的费米面。

三维自由电子令 $n_e=N_e/\mathcal V$，由费米球内总态数 $N_e=\frac{2\mathcal V}{(2\pi)^3}\frac{4}{3}\pi k_F^3=\frac{\mathcal V k_F^3}{3\pi^2}$ 得到

$$
\boxed{k_F=(3\pi^2n_e)^{1/3}},\qquad
E_F=\frac{\hbar^2k_F^2}{2m_e},\quad
T_F=\frac{E_F}{k_B},\quad v_F=\frac{\hbar k_F}{m_e}.
$$

典型金属的费米能与费米温度分别在 $E_F\sim 2\text{–}10\ \mathrm{eV}$、$T_F\sim 10^4\text{–}10^5\ \mathrm K$ 量级；因此即便在室温（$300\ \mathrm K\ll T_F$，$k_BT\approx 0.026\ \mathrm{eV}\ll E_F$），金属电子气仍处于深度量子简并状态。当 $T\ll T_F$ 时，==费米—狄拉克分布随温度变化仅在 $\mu$ 附近宽约 $k_BT$ 的窗口内发生展宽（热激发电子仅占极少数）==。经典 Boltzmann 极限要求有关能量满足 $\varepsilon-\mu\gg k_BT$，此时 $f\approx e^{-(\varepsilon-\mu)/(k_BT)}$；仅写 $\varepsilon\gg\mu$ 不足以判断。

![各维度自由电子态密度对比与费米分布热激发窗口](../../assets/solid-state/dos-fermi-window.png)

## 4.14 Sommerfeld 展开与电子热容

来源：S12，第 13–19 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

以下固定 $N_e$ 和体积，并要求 DOS 在 $E_F$ 附近足够平滑，温度远低于相关能量尺度。由于 $T\ll T_F$ 时费米分布 $f(\varepsilon)$ 仅在 $\mu$ 附近宽约几个 $k_BT$ 的窗口内从 $1$ 陡降至 $0$，其导数 $-\partial f/\partial\varepsilon$ 是集中在 $\varepsilon=\mu$ 处的尖峰函数（完整分部积分推导见 5.2 节）。

Sommerfeld 展开把费米分布积分转化为

$$
\int\Phi(\varepsilon)f\,d\varepsilon
=\int^{\mu}\Phi(\varepsilon)d\varepsilon
+\frac{\pi^2}{6}(k_BT)^2\Phi'(\mu)+O(T^4).
$$

对粒子数取 $\Phi=D$，令 $\mu=E_F+\delta\mu$ 并保留 $T^2$ 项：

$$
0=D(E_F)\delta\mu+\frac{\pi^2}{6}(k_BT)^2D'(E_F),
$$

$$
\boxed{\mu(T)=E_F-\frac{\pi^2}{6}(k_BT)^2\frac{D'(E_F)}{D(E_F)}+O(T^4)}.
$$

物理上看，三维抛物线带满足 $D'(E_F)>0$，费米能上方可用态比下方多；升温激发电子时，为保持总电子数 $N_e$ 不变，化学势必须向下移动，给出 $\mu=E_F[1-\pi^2(T/T_F)^2/12+\cdots]$；相反，一维抛物线带因 $D'<0$ 而低温先升高。二维常 DOS 的 $T^2$ 修正为零，但从带底 $\varepsilon=0$ 直接精确积分：

$$
N_e=D_{\mathrm{2D}}\int_0^\infty\frac{d\varepsilon}{e^{(\varepsilon-\mu)/(k_BT)}+1}
=D_{\mathrm{2D}}k_BT\ln\left(1+e^{\mu/(k_BT)}\right)=D_{\mathrm{2D}}E_F,
$$

解得精确结果为

$$
\mu(T)=k_BT\ln\left(e^{E_F/(k_BT)}-1\right)
=E_F+k_BT\ln\left(1-e^{-E_F/(k_BT)}\right),
$$

可见低温存在指数级微小的下降 $O(k_BTe^{-E_F/(k_BT)})$——渐近级数形式下的 Sommerfeld 展开把积分下限延拓到 $-\infty$，因而漏掉了这一来自带底的指数小项；故不能说所有维度的化学势都随温度按同一个公式降低。

总电子能量 $U=\int\varepsilon D(\varepsilon)f\,d\varepsilon$。用 $\Phi=\varepsilon D$ 展开，代入 $\Phi'(\mu)=D(\mu)+\mu D'(\mu)$ 并保留至 $T^2$ 阶：

$$
U(T)-U(0)
\approx E_FD(E_F)\delta\mu+\frac{\pi^2}{6}(k_BT)^2\big[D(E_F)+E_FD'(E_F)\big],
$$

代入刚求出的 $D(E_F)\delta\mu=-\frac{\pi^2}{6}(k_BT)^2D'(E_F)$，其中 $E_FD'(E_F)$ 项恰好精确抵消，留下

$$
U(T)-U(0)=\frac{\pi^2}{6}D(E_F)(k_BT)^2+O(T^4),
$$

$$
\boxed{C_{V,e}=\gamma T+O(T^3),\qquad
\gamma=\frac{\pi^2}{3}k_B^2D(E_F)}.
$$

（注意此处 $\gamma$ 采用样品总态密度 $D(E_F)$，对应总热容 $C_{V,e}$；5.2 节中讨论单位体积热容 $c_{V,e}$ 时使用单位体积态密度 $\mathcal D(E_F)$。）直观量级上，仅有费米面附近 $\sim D(E_F)k_BT$ 个电子各自吸收 $\sim k_BT$ 的热激发能量，故 $\Delta U\sim [D(E_F)k_BT](k_BT)=D(E_F)(k_BT)^2$，求导即得 ==$C_{V,e}=\gamma T=\frac{\pi^2}{3}k_B^2D(E_F)T$（低温与 $T$ 呈线性且远小于经典值）==。三维自由电子有 $U(0)=3N_eE_F/5$、$D(E_F)=3N_e/(2E_F)$，故 $C_{V,e}=(\pi^2/2)N_ek_B T/T_F$，热容远小于经典估计；不能给所有电子套用经典能量均分。

普通三维金属的足够低温区常拟合 ==$C_V=\gamma T+AT^3$（电子线性项 + 声子立方项）==。画 $C_V/T$ 对 $T^2$，截距为 $\gamma$、斜率为 $A$；交叉温度约为 $\sqrt{\gamma/A}$，由材料决定。

## 4.15 能带填充与导电性

来源：S12，第 20–23 页；S11，第 24–26 页 · <span class="notes-badge notes-badge--exam">期末重点</span>

在普通独立电子能带图像中，由于每个能带（计及自旋 2）在第一布里渊区内共容纳 $2N_c$ 个态、即**每个原胞 2 个电子**，由此得到基本的电子计数判据：==若每原胞价电子数为奇数则必含半满带而为金属；若为偶数则可能成带绝缘体／半导体（有正带隙）或因能带交叠而为金属==（如 Na 每原胞 1 个价电子为金属，Si 每双原子原胞含 8 个价电子为半导体，Mg 每原子 2 个价电子因交叠为金属）。此外，金属的化学势切过可导电的部分填充能带；若零温价带全满、导带全空，且二者间有正的全局带隙，则是带绝缘体。半导体与绝缘体没有统一的严格带隙数值分界，还需结合温度、掺杂和应用情境。

「导带」通常指半导体／绝缘体价带上方的能带，零温时可以完全空着，并非「部分填充能带」的同义词。金属在某些能量或某些 $\mathbf k$ 处仍可有带隙；关键是费米能附近的填充结构。石墨烯的理想 Dirac 点又是能带相接的特殊情形，不能用普通有限 DOS 金属图像直接替代。

通常群速度和电流为

$$
\mathbf v_n(\mathbf k)=\frac1\hbar\nabla_{\mathbf k}\varepsilon_n(\mathbf k),
\qquad
\mathbf j=-\frac{2e}{\mathcal V}\sum_{n\mathbf k}f_{n\mathbf k}\mathbf v_n(\mathbf k).
$$

其中 $e>0$ 为基本电荷大小（电子电荷为 $-e$），前因子 $2$ 来自自旋简并。对任意时间反演对称能带（$\varepsilon_n(-\mathbf k)=\varepsilon_n(\mathbf k)$），$\mathbf v_n(-\mathbf k)=-\mathbf v_n(\mathbf k)$，于是满带中 $+\mathbf k$ 与 $-\mathbf k$ 态的电流贡献两两相消；更一般地，==满带对整个 BZ 积分 $\int_{\mathrm{BZ}}\nabla_{\mathbf k}\varepsilon_n\,d^3k=0$，因此满带不导电==。==只有部分填充带在电场下才能改变 $\mathbf k$ 空间占据分布并产生净电流==。这里讨论通常的带内纵向输运；Berry 曲率的横向响应和带间激发需另行处理。获得稳态 Ohm 电流还需要散射／弛豫机制，不能从无散射的静态能带独自推出电阻率。

直接／间接带隙也有光学意义：光子动量通常很小，直接带间跃迁近似保持 $\mathbf k$；间接带边跃迁往往需要声子等协助动量守恒。实际吸收还取决于跃迁矩阵元与选择定则，能量允许并不保证强吸收。

## 4.16 半经典运动与有效质量

来源：S12，第 24、26–31 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

在外场缓慢变化、波包主要留在同一孤立能带、忽略 Berry 修正的条件下，==半经典运动方程为 $\dot{\mathbf r}=\frac1\hbar\nabla_{\mathbf k}\varepsilon_n$ 与 $\hbar\dot{\mathbf k}=-e(\mathbf E+\dot{\mathbf r}\times\mathbf B)$==：

$$
\dot{\mathbf r}=\frac1\hbar\nabla_{\mathbf k}\varepsilon_n,
\qquad \hbar\dot{\mathbf k}=-e(\mathbf E+\dot{\mathbf r}\times\mathbf B),
\quad e>0.
$$

由能量守恒校验可见其自洽性：外力做功 $d\varepsilon_n=\mathbf F_{\mathrm{ext}}\cdot\mathbf v\,dt$，而按色散微分为 $d\varepsilon_n=\nabla_{\mathbf k}\varepsilon_n\cdot\dot{\mathbf k}\,dt=\hbar\mathbf v\cdot\dot{\mathbf k}\,dt$，两者对比即对应 $\hbar\dot{\mathbf k}=\mathbf F_{\mathrm{ext}}$。对速度求时间导数并用链式法则，

$$
\dot v_i=\frac{d}{dt}\left(\frac1\hbar\frac{\partial\varepsilon_n}{\partial k_i}\right)
=\sum_j\frac1{\hbar^2}\frac{\partial^2\varepsilon_n}{\partial k_i\partial k_j}(\hbar\dot k_j),
$$

由此定义逆有效质量张量

$$
\boxed{(m^{*-1})_{ij}=\frac1{\hbar^2}
\frac{\partial^2\varepsilon_n}{\partial k_i\partial k_j}},
\qquad \dot v_i=\sum_j(m^{*-1})_{ij}F_j.
$$

这里 $m^{*-1}$ 是矩阵；求 $m^*$ 需要矩阵求逆，不能对每个非对角元素分别取倒数。主轴坐标下二次带底可写为 $\varepsilon_c+\sum_i\hbar^2q_i^2/(2m_i^*)$。

一维 ==$m^*=\hbar^2/(d^2\varepsilon/dk^2)$：带底正曲率对应正质量，带顶负曲率对应负电子有效质量==。接近满带时，用缺失电子形成的正电荷空穴描述，电子与空穴的符号对应关系如下：

| 物理量 | 空穴与缺失电子的对应关系 | 物理含义 |
| --- | --- | --- |
| 波矢与能量 | $\mathbf k_h=-\mathbf k_e,\;\varepsilon_h=\varepsilon_{\max}-\varepsilon_e$ | 缺失 $\mathbf k_e$ 态使总准动量少 $\hbar\mathbf k_e$，激发能向上计 |
| 群速度 | $\mathbf v_h=\frac1\hbar\nabla_{\mathbf k_h}\varepsilon_h=\mathbf v_e$ | 空穴随未被填满空位的波包速度一起运动 |
| 等效电荷 | $q_h=+e$ | 满带中性背景下移走 $-e$ 电子净余正电荷 |
| 有效质量 | $m_h^*=-m_e^*>0$ | 价带顶附近负电子质量翻转为正空穴质量 |

结合 $\hbar\dot{\mathbf k}_h=-\hbar\dot{\mathbf k}_e=+e(\mathbf E+\mathbf v_h\times\mathbf B)$，立即可验证空穴运动方程 $m_h^*\dot{\mathbf v}_h=+e(\mathbf E+\mathbf v_h\times\mathbf B)$。有效质量描述晶格势已包含在色散中的响应，不应再另加一份相同的周期势力而重复计数。

![一维周期能带、群速度与有效质量对应关系](../../assets/solid-state/band-velocity-mass.png)

**实验联系**：各向同性抛物线带的回旋频率 $\omega_c=eB/|m^*|$；椭球色散中若 $\mathbf B=B\hat{\mathbf z}$（$\mathbf E=\mathbf 0$），联立方程 $m_x^*\dot v_x=-eBv_y$ 与 $m_y^*\dot v_y=eBv_x$（以电子为例）消去 $v_y$ 得 $\ddot v_x=-\frac{e^2B^2}{m_x^*m_y^*}v_x$，即回旋频率 $\omega_c=eB/\sqrt{m_x^*m_y^*}$，故回旋质量为 $\sqrt{m_x^*m_y^*}$（正质量载流子）。DOS 质量、输运质量和回旋质量由不同方向／平均方式决定，一般不能直接混同。回旋共振需散射足够弱，通常要求 $\omega_c\tau\gtrsim1$。

!!! exam "考点聚焦：满带不导电、电流的起源与有效质量应用"
    - **电流的起源（为何满带不导电、非满带才导电）**：平衡态下由时间反演对称性有 $\varepsilon(\mathbf k)=\varepsilon(-\mathbf k)$、$\mathbf v_g(-\mathbf k)=-\mathbf v_g(\mathbf k)$ 且 $f_0(\mathbf k)=f_0(-\mathbf k)$，成对 $+\mathbf k$ 与 $-\mathbf k$ 状态的流速严格抵消，宏观净电流为零。对**满带**，外场驱动 $\mathbf k$ 整体平移（$\hbar\dot{\mathbf k}=-e\mathbf E$），但布里渊区周期性使所有态仍铺满整个布里渊区，故满带不能产生净电流；对**非满带**，外场使占据分布在 $\mathbf k$ 空间发生偏移（并与散射弛豫达成稳态），打破 $\pm\mathbf k$ 对称抵消，从而形成宏观净电流——**本质上仅费米面附近的电子净贡献导电**。
    - **有效质量的概念及应用**：有效质量把晶格周期势的复杂内力全部吸收进张量 $(m^{*-1})_{ij}=\frac{1}{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\partial k_j}$ 中，使电子对外场的响应写为牛顿第二定律形式 $\dot v_i=\sum_j(m^{*-1})_{ij}F_{\mathrm{ext},j}$；其中带底 $m^*>0$、带顶 $m^*<0$（在价带顶引入带正电 $+e$、正有效质量 $m_h^*=-m_e^*>0$ 的空穴图像），广泛应用于**金属／半导体电导率、迁移率、回旋共振频率 $\omega_c=eB/m_c^*$ 与态密度有效质量**等计算。

## 4.17 Bloch 振荡：恒力不一定使速度一直增大

来源：S12，第 24–25 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

一维恒电场下 $\hbar\dot k=-eE$，因能带以 $2\pi/a$ 为周期，==电子速度随时间周期振荡而非一直加速，布洛赫振荡周期 $T_B=\frac{2\pi\hbar}{e|E|a}$==：

$$
\boxed{T_B=\frac{2\pi\hbar}{e|E|a}},\qquad
\omega_B=\frac{e|E|a}{\hbar}.
$$

采用 4.19 节紧束缚最近邻色散 $\varepsilon(k)=\varepsilon_c-2J\cos(ka)$（为与 `band-velocity-mass.png` 及 4.19 节记号统一，取 $J=-t_1=|t_1|>0$，带宽 $W=4J=4|t_1|$），在恒定电场下得

$$
k(t)=k_0-\frac{eEt}{\hbar},\qquad
v(t)=\frac1\hbar\frac{d\varepsilon}{dk}=\frac{2Ja}{\hbar}\sin[k(t)a],
$$

利用 $dt=-\frac{\hbar}{eE}dk$ 对时间积分，给出实空间往复振荡轨迹：

$$
x(t)-x(0)=\int_0^t v(t')\,dt'=-\frac{2Ja}{eE}\int_{k_0}^{k(t)}\sin(ka)\,dk
=\frac{2J}{eE}\{\cos[k(t)a]-\cos(k_0a)\}.
$$

这一空间局域化（Wannier–Stark 局域化）也可从**实空间倾斜能带与能量守恒**直观看出：外电场使电势能线性倾斜，总能量守恒 $\varepsilon(k(t))+eEx(t)=\text{常数}$ 把电子限定在带宽 $W$ 对应的空间窗口内，因而峰—峰振幅恒为 $\Delta x_{\mathrm{pp}}=W/(e|E|)=4|t_1|/(e|E|)$。

![恒定外电场下的 Bloch 振荡与实空间倾斜能带](../../assets/solid-state/bloch-oscillation-tilted.png)

左图（a）展示无散射晶体中 $k(t)$ 线性扫过布里渊区并经布拉格反射折叠，引发速度 $v_g(t)$ 与实空间位置 $x(t)$ 的周期振荡；右图（b）用倾斜能带说明能量守恒如何直接给出受限振幅 $\Delta x=W/(e|E|)$ 及强场下的带间 Zener 隧穿。

这里 $J$ 为固定的正跃迁能量，$t$ 为时间。实际晶体中难见布洛赫振荡：==观察条件要求 $T_B\lesssim\tau$，普通晶体所需电场过高（$\sim 10^7\,\mathrm{V/cm}$），易被散射或 Zener 隧穿破坏==（强场下能带剧烈倾斜，使电子直接水平穿过禁带 $\Delta$ 跃迁至更高能带，从而破坏单带布拉格反射）；仅增大电场并不保证观察成功。因此往往需借助人工超晶格增大周期 $a$ 来降低临界电场。

按 $T_B=\tau$ 估计：$a=3\,\text{Å}$、$\tau=10^{-14}\,\mathrm s$ 给出约 $1.38\times10^7\,\mathrm{V/cm}$；超晶格 $a=10\,\mathrm{nm}$、$\tau=10^{-13}\,\mathrm s$ 时约为 $4.14\times10^4\,\mathrm{V/cm}$。较大的周期有利于降低所需电场，数值需保留 $2\pi$ 因子。

<!-- /course:body -->

## 本章小结

电子统计由可用态和占据共同决定。低温热激发集中在化学势附近；半经典运动分别由外场改变波矢和能带梯度决定速度。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q20,q21,q22,q23,q24,q25,q26 -->

[对应练习与检查方向](exercises.md#ex-09) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第四章（二）　周期势与带隙](bloch.md) · [下一单元：第四章（四）　紧束缚与石墨烯](tight-binding.md)

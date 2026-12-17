---
title: 第五章　金属电子论
description: 从经典 Drude 自由电子气出发，过渡到 Sommerfeld 量子自由电子模型、电导与热导率、Wiedemann–Franz 定律、热电子发射功函数与接触电势差。
status: 已整理
tags:
  - 自由电子模型
  - 费米统计
  - 热容
  - 电导率
  - 功函数
---

# 第五章　金属电子论

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分 Drude 经典模型与 Sommerfeld 量子模型的适用边界；完整复现自由电子电导率、热导率与 Wiedemann–Franz 定律推导；理解热电子发射（Richardson–Dushman 定律）中经典与量子功函数的差异，以及金属接触电势差的物理起源。

    **前置知识**：热力学与统计物理（理想气体输运、Maxwell–Boltzmann 分布、Fermi–Dirac 分布）；能带视角下的电子态密度与 Sommerfeld 展开见[第四章（三）](electron-statistics.md)。

    **对应课件**：S15（`固体物理2班-第5章-金属电子论(x2).pptx`，64 页，本地存档于 `ref/固体物理/`）。

    **对照阅读**：Drude 与 Sommerfeld 金属模型：Simon 第 3–4 章、Kittel 第 6 章；热电子发射与接触电势差：黄昆《固体物理学》第 6 章、阎守胜《固体物理基础》。

    **期末范围提示**：<span class="notes-badge notes-badge--ext">拓展 · 衔接要点</span> 本章未在本次复习要点中单列，但 **5.2 节（Sommerfeld 展开与电子热容）** 与 **5.3 节（弛豫时间动力学）** 分别与第 4、6 章考点直接衔接，考前可按需对照[期末考点地图](review.md#exam-map)。

    [Simon 官方全文 PDF](references.md#simon) · [中文教材入口](references.md#chinese-books) · [全部课件索引](index.md#course-sources)

<!-- course:body -->

## 5.1 Drude 经典自由电子气模型

来源：S15，第 3–16 页。

百余种化学元素中约有 75 种在常态下呈金属态。金属中原子由**原子核 + 芯电子**构成的离子实与脱离束缚的**价电子**组成。1900 年 Drude 借用气体分子运动论，建立最简自由电子气模型，包含两条核心假定：

1. **凝胶模型（自由电子近似）**：忽略周期晶格势细节，将离子实视为维持电中性的均匀正电荷背景。
2. **独立电子近似**：忽略电子与电子之间的库仑排斥相互作用。

### 电子密度与 Wigner–Seitz 半径

模型的唯一独立微观参量是价电子数密度 $n$：

$$
\boxed{n = \frac{N}{\mathcal V} = N_A \frac{Z \rho_m}{M_{\mathrm{mol}}}},
$$

其中 $N_A = 6.022\times 10^{23}\ \mathrm{mol^{-1}}$，$Z$ 为每原子贡献的价电子数，$\rho_m$ 为质量密度（$\mathrm{kg/m^3}$），$M_{\mathrm{mol}}$ 为摩尔质量（$\mathrm{kg/mol}$；若直接代入以 $\mathrm{g/mol}$ 计的原子量 $A$，则应写为 $10^3 N_A Z \rho_m / A$）。

金属的典型值 $n \sim 10^{28}\text{–}10^{29}\ \mathrm{m^{-3}}$，比常温常压理想气体分子密度（$\sim 10^{25}\ \mathrm{m^{-3}}$）高出三四个量级。将每个电子平均占据体积等效为半径 $r_s$ 的球体（Wigner–Seitz 半径），并以玻尔半径 $a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} \approx 0.0529\ \mathrm{nm}$ 为单位衡量：

$$
\frac{1}{n} = \frac{4}{3}\pi r_s^3 \implies r_s = \left(\frac{3}{4\pi n}\right)^{1/3}.
$$

多数金属的 $r_s/a_0$ 介于 $2\text{–}3$（例如 Cu：$n = 8.47\times 10^{28}\ \mathrm{m^{-3}}$，$r_s \approx 0.141\ \mathrm{nm}$，$r_s/a_0 \approx 2.67$），碱金属在 $3\text{–}6$ 之间。$r_s$ 表示电子平均占据的空间尺度而非电子自身尺寸。

### 经典欧姆定律与 Wiedemann–Franz 定律

在碰撞机制上，Drude 设想电子两次碰撞间作直线匀加速运动，碰撞后动量完全无规化。若平均自由程为 $\bar l$、平均热运动速率为 $\bar v$，早期的等碰撞间隔模型取自由加速平均时间 $\tau/2$，给出漂移速度 $\mathbf v_d \approx \frac{1}{2}\mathbf a\tau = -\frac{e\bar l}{2m_e\bar v}\mathbf E$；而在严格无记忆泊松散射图像中，距上次碰撞已历经时间 $t$ 的概率分布为 $P(t) = \frac{1}{\tau}e^{-t/\tau}$，平均时间间隔为 $\int_0^\infty t P(t)\,dt = \tau$，从而无因子 $1/2$（见 [5.3 节](#53)）。按早期 Drude 估算给出电导率

$$
\sigma_{\mathrm{Drude,0}} = \frac{ne^2\bar l}{2m_e\bar v} = \frac{ne^2\tau}{2m_e}.
$$

结合气体分子运动论热导率 $\kappa = \frac{1}{3}c_V \bar v \bar l \approx \frac{1}{3}c_V \overline{v^2}\tau$、经典单原子气体比热 $c_V = \frac{3}{2}nk_B$ 及均方速率 $\overline{v^2} = \frac{3k_BT}{m_e}$：

$$
\frac{\kappa}{\sigma_{\mathrm{Drude,0}} T}
= \frac{\frac{1}{3}\left(\frac{3}{2}nk_B\right)\left(\frac{3k_BT}{m_e}\right)\tau}{\frac{ne^2\tau}{2m_e}\,T}
= 3\left(\frac{k_B}{e}\right)^2 \approx 2.23\times 10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}
$$

（若采用严格弛豫时间电导率 $\sigma = \frac{ne^2\tau}{m_e}$，则上式变为 $L_{\mathrm{classic}} = \frac{3}{2}\left(\frac{k_B}{e}\right)^2 \approx 1.11\times 10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$）。这一常比值定性解释了 1853 年的经验 **Wiedemann–Franz 定律**，但纯属**双重误差抵消**的巧合：对比 [5.2 节](#52-sommerfeld) 的量子结果，经典热容高估了约两个量级（$c_{V,\mathrm{cl}}/c_{V,q} = \frac{3}{\pi^2}\frac{T_F}{T} \sim 10^2$），而经典均方速率相比真实费米速率又低估了约两个量级（$\overline{v^2}/v_F^2 = \frac{3}{2}\frac{T}{T_F} \sim 10^{-2}$），二者在乘积 $c_V v^2$ 中恰好互相补偿（仅相差常数因子 $\frac{9}{2\pi^2}$）。

### 经典理论的三大困难

| 物理量 | 经典 Drude 预测 | 实验事实 | 根源与解决途径 |
| --- | --- | --- | --- |
| 电子热容 $c_{V,e}$ | $\frac{3}{2}nk_B$（常数） | 室温仅约预测值的 $1/200$，且 $c_{V,e} \propto T$ | 电子服从 Fermi–Dirac 统计，仅费米面附近 $\sim k_BT/E_F$ 比例电子参与热激发 |
| 平均自由程 $\bar l$ | $0.1\text{–}1.0\ \mathrm{nm}$（离子实间距量级） | 室温 $\sim 10\text{–}100\ \mathrm{nm}$，极低温可达 $\sim 10^8$ 原子间距 | 周期势中 Bloch 波无散射；泡利不相容原理极大压低电子–电子散射 |
| 金属电阻率温变 | $\bar v\propto\sqrt T \implies \rho\propto\sqrt T$ | 高温 $\rho\propto T$，低温 $\rho\propto T^5+\rho_0$ | 电阻源于声子与杂质对 Bloch 电子的散射（见第六章） |

此外，经典统计也无法解释金属顺磁磁化率几乎不随温度变化（泡利顺磁性，见第七章）。Tolman 惯性实验测得金属载流子荷质比与自由电子一致，说明问题不在“自由电子”图像本身，而在于**误用了经典统计与经典碰撞图像**。

## 5.2 Sommerfeld 量子自由电子气模型

来源：S15，第 18–48 页；与第四章（三）4.12–4.14 节互为印证。

1927 年 Sommerfeld 保留独立电子与均匀正背景假定，将经典统计替换为量子力学与 Fermi–Dirac 统计。在边长 $L$、体积 $\mathcal V = L^3$ 的立方体中施加 Born–von Kármán 周期边界条件：

$$
\psi_{\mathbf k}(\mathbf r) = \frac{1}{\sqrt{\mathcal V}} e^{i\mathbf k\cdot\mathbf r}, \qquad
k_\alpha = \frac{2\pi}{L} n_\alpha \quad (n_\alpha \in \mathbb Z,\; \alpha=x,y,z), \qquad
\varepsilon(\mathbf k) = \frac{\hbar^2 k^2}{2m_e}.
$$

每个分立 $\mathbf k$ 点占据倒空间体积 $(2\pi/L)^3 = 8\pi^3/\mathcal V$，因而 $\mathbf k$ 点密度为 $\mathcal V/(8\pi^3)$。零温下按泡利不相容原理（每 $\mathbf k$ 态容纳 2 个相反自旋）由低能向高能填满半径为 $k_F$ 的**费米球**：

$$
N = 2\cdot\frac{\mathcal V}{8\pi^3}\cdot\frac{4}{3}\pi k_F^3 = \frac{\mathcal V k_F^3}{3\pi^2}
\implies \boxed{k_F = (3\pi^2 n)^{1/3},\quad E_F = \frac{\hbar^2}{2m_e}(3\pi^2 n)^{2/3},\quad T_F = \frac{E_F}{k_B}}.
$$

普通金属 $E_F \approx 2\text{–}10\ \mathrm{eV}$，$T_F \approx 10^4\text{–}10^5\ \mathrm{K}$，$v_F = \hbar k_F/m_e \sim 10^6\ \mathrm{m/s}$。由三维态密度定义 $\mathcal D(\varepsilon) = \frac{1}{\mathcal V}\frac{dN}{d\varepsilon}$，即使在 $T = 0\ \mathrm{K}$，电子仍具有极高的零点动能：

$$
\mathcal D(\varepsilon) = \frac{1}{2\pi^2}\left(\frac{2m_e}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}
= \frac{3n}{2E_F}\left(\frac{\varepsilon}{E_F}\right)^{1/2}, \qquad
\bar\varepsilon(0) = \frac{1}{n}\int_0^{E_F} \varepsilon\,\mathcal D(\varepsilon)\,d\varepsilon = \frac{3}{5}E_F.
$$

### 有限温度下的 Sommerfeld 积分展开

在 $T \ll T_F$ 时，Fermi–Dirac 分布 $f(\varepsilon) = [e^{(\varepsilon-\mu)/(k_BT)}+1]^{-1}$ 仅在 $\mu$ 附近宽约几个 $k_BT$ 的窗口内明显变化（$\varepsilon-\mu=\pm 3k_BT$ 时 $f\approx 0.05$ 与 $0.95$），其导数 $-\partial f/\partial\varepsilon$ 是集中在 $\varepsilon=\mu$ 的尖峰函数。考察一般积分 $I = \int_0^\infty H(\varepsilon)f(\varepsilon)\,d\varepsilon$，引入原函数 $Q(\varepsilon) = \int_0^\varepsilon H(\varepsilon')\,d\varepsilon'$，分部积分后利用 $Q(0)=0, f(\infty)=0$：

$$
I = \int_0^\infty Q(\varepsilon)\left(-\frac{\partial f}{\partial\varepsilon}\right)d\varepsilon.
$$

将 $Q(\varepsilon)$ 在 $\mu$ 处泰勒展开，并把下限近似延拓至 $-\infty$（因 $\mu/(k_BT) \gg 1$，误差指数小）；由于核函数 $-\partial f/\partial\varepsilon$ 关于 $\varepsilon=\mu$ 为偶函数，展开中的奇次幂项（包括一阶导数 $Q'(\mu)$ 项）积分严格为零，结合 $Q''(\mu) = H'(\mu) \approx H'(E_F)$ 与标准积分 $\int_{-\infty}^\infty \xi^2 \frac{e^\xi}{(e^\xi+1)^2}\,d\xi = \frac{\pi^2}{3}$，得：

$$
\boxed{I = Q(\mu) + \frac{\pi^2}{6}(k_BT)^2 Q''(\mu) + O(T^4)
\approx Q(E_F) + (\mu-E_F)H(E_F) + \frac{\pi^2}{6}(k_BT)^2 H'(E_F)}.
$$

分别取 $H(\varepsilon) = \mathcal D(\varepsilon)$（粒子数守恒 $n = \text{const}$）和 $H(\varepsilon) = \varepsilon\mathcal D(\varepsilon)$（单位体积内能 $u$）。前者给出一般化学势修正 $(\mu-E_F)\mathcal D(E_F) = -\frac{\pi^2}{6}(k_BT)^2\mathcal D'(E_F)$；代入后者 $H'(E_F) = \mathcal D(E_F) + E_F\mathcal D'(E_F)$ 时，$(\mu-E_F)E_F\mathcal D(E_F)$ 与 $\frac{\pi^2}{6}(k_BT)^2 E_F\mathcal D'(E_F)$ **对任意能带结构与空间维度均严格抵消**，从而普遍得到：

$$
u(T) = u_0 + \frac{\pi^2}{6}\mathcal D(E_F)(k_BT)^2,
\qquad
\boxed{c_{V,e} = \left(\frac{\partial u}{\partial T}\right)_V = \frac{\pi^2}{3}k_B^2\mathcal D(E_F)T \equiv \gamma T}.
$$

进一步代入三维自由电子的具体关系 $\mathcal D'(\varepsilon) = \frac{1}{2}\mathcal D(\varepsilon)/\varepsilon$、$\mathcal D(E_F) = \frac{3n}{2E_F}$ 与 $u_0 = \frac{3}{5}nE_F$，立得三维自由电子气的化学势、内能与热容：

$$
\boxed{\mu(T) = E_F\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2 + O\!\left(\frac{T^4}{T_F^4}\right)\right]},\qquad
u(T) = u_0\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right],\qquad
c_{V,e} = \frac{\pi^2}{2}nk_B\frac{T}{T_F}.
$$

物理上只需做量纲估算即可理解这一线性热容：费米面附近仅约 $\sim T/T_F$ 比例的电子被热激发，每个电子平均获得 $\sim k_BT$ 的热能，故 $\Delta u \sim n\frac{T}{T_F}\cdot k_BT \implies c_{V,e} \sim nk_B\frac{T}{T_F}$。室温下 $T/T_F \sim 10^{-2}$，电子热容仅约经典值的百分之一量级，圆满解决了经典比热难题；极低温时晶格热容 $c_{V,\mathrm{ph}} \propto T^3$ 衰减更快，电子线性热容 $\gamma T$ 成为主导（实验常以摩尔热容 $C_V/T=\gamma+AT^2$ 作图提取截距 $\gamma$ 与斜率 $A$，对应每摩尔态密度 $D_{\mathrm{mol}}(E_F)=V_m\mathcal D(E_F)$）。

![金属 Sommerfeld 展开核函数与低温热容线性诊断](../../assets/solid-state/sommerfeld-heat-capacity.png)

*图：Fermi–Dirac 分布导数核函数 $-\partial f/\partial\varepsilon$ 在 $\mu$ 处的偶对称尖峰特性（左），以及极低温金属热容 $C_V/T\text{–}T^2$ 线性外推分离电子比热系数 $\gamma$ 与声子 $T^3$ 项（右）。*

## 5.3 弛豫时间动力学、电导率与量子热导率

来源：S15，第 49–54 页（参阅阎守胜《固体物理基础》）。

### 弛豫时间动力学方程与欧姆定律

引入**弛豫时间** $\tau$，假定电子在任意无穷小时间间隔 $dt$ 内发生碰撞的几率为 $dt/\tau$，碰撞后动量完全随机化（平均值为零）。设 $t$ 时刻电子平均动量为 $\mathbf p(t)$，经过 $dt$ 后：

- 未碰撞部分（几率 $1-dt/\tau$）在外力 $\mathbf F(t)$ 作用下动量变为 $\mathbf p(t) + \mathbf F(t)\,dt$；
- 发生碰撞部分（几率 $dt/\tau$）在碰撞后动量清零，残余加速贡献仅为 $O(dt^2)$，可忽略。

因此一阶近似下

$$
\mathbf p(t+dt) = \left(1-\frac{dt}{\tau}\right)\big[\mathbf p(t) + \mathbf F(t)\,dt\big]
\implies \boxed{\frac{d\mathbf p(t)}{dt} = \mathbf F(t) - \frac{\mathbf p(t)}{\tau}}.
$$

以漂移速度 $\mathbf v_d = \mathbf p/m_e$ 改写为 $m_e\frac{d\mathbf v_d}{dt} = \mathbf F(t) - m_e\frac{\mathbf v_d}{\tau}$，可见散射的宏观效果等价于一个速度线性阻尼力。对恒定电场 $\mathbf E$ 的稳态（$d\mathbf v_d/dt=0,\;\mathbf F=-e\mathbf E$）：

$$
\mathbf v_d = -\frac{e\tau}{m_e}\mathbf E, \qquad
\mathbf j = -ne\mathbf v_d = \frac{ne^2\tau}{m_e}\mathbf E
\implies \boxed{\sigma = \frac{ne^2\tau}{m_e}}.
$$

!!! note "经典图像与量子图像中 $\sigma = ne^2\tau/m_e$ 的本质差异"
    形式上电导率仍包含总电子密度 $n$，但物理图像完全不同：在 Sommerfeld 图像下，外电场使整个费米球在 $\mathbf k$ 空间整体平移 $\delta\mathbf k = -e\mathbf E\tau/\hbar$，内层电子正负速度依然严格成对抵消，净电流实际上全部由**费米面附近约 $(v_d/v_F)$ 比例、以极高速度 $v_F$ 运动的电子**承载。这里的 $\tau$ 实为费米面电子的弛豫时间 $\tau(E_F)$（将在 6.5 节由玻尔兹曼方程严格导出）。

### 金属热导率与量子 Wiedemann–Franz 定律

金属中的热传导主要由传导电子承担。由于热流仅由费米面附近宽约 $k_BT$ 窗口内、以费米速率 $v_F$ 运动的电子携带（平均自由程 $l_F = v_F\tau$，各向同性下 $\langle v_x^2\rangle = \frac{1}{3}v_F^2$），故量子热导率公式中的特征速率是 $v_F$ 而非经典热运动速率 $\bar v$。由 $\mathbf J_Q = -\kappa\nabla T$，结合动理学热导率 $\kappa = \frac{1}{3}c_{V,e} v_F^2 \tau$，将量子电子比热 $c_{V,e} = \frac{\pi^2}{2}nk_B^2 T/E_F$ 与 $E_F = \frac{1}{2}m_e v_F^2$ 代入：

$$
\kappa = \frac{1}{3}v_F^2\tau \cdot \frac{\pi^2}{2}\frac{nk_B^2 T}{\frac{1}{2}m_e v_F^2}
= \frac{\pi^2}{3}\frac{nk_B^2\tau}{m_e}T.
$$

与电导率 $\sigma = ne^2\tau/m_e$ 相除，与材料细节相关的 $n,\tau,m_e$ 全部消去，得到**量子洛伦兹数（Lorenz number）**：

$$
\boxed{L = \frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2 \approx 2.443\times 10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}}.
$$

| 金属 | $L\;(0^\circ\mathrm{C})$ | $L\;(100^\circ\mathrm{C})$ | 单位说明 |
| --- | ---: | ---: | --- |
| Cu | $2.23$ | $2.33$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |
| Ag | $2.31$ | $2.37$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |
| Au | $2.35$ | $2.40$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |
| Zn | $2.31$ | $2.33$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |
| Pb | $2.47$ | $2.56$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |
| Pt | $2.51$ | $2.60$ | $10^{-8}\ \mathrm{W\cdot\Omega\cdot K^{-2}}$ |

!!! warning "Wiedemann–Franz 定律的适用前提"
    导出 $L = \frac{\pi^2}{3}(k_B/e)^2$ 隐含了**电导弛豫时间 $\tau_\sigma$ 与热导弛豫时间 $\tau_\kappa$ 相等**，即电子散射近似为弹性散射。在高温（$T \gtrsim \Theta_D$）或极低温杂质散射主导区，定律成立极好；但在中等低温区（$T \ll \Theta_D$ 但仍由小角度非弹性声子散射主导），小角度散射对改变能量（热阻）有效、对改变动量方向（电阻）效率低，导致 $\tau_\kappa < \tau_\sigma$，实验 $L$ 值会低于理论值。

## 5.4 热电子发射与功函数

来源：S15，第 55–60 页（参阅黄昆《固体物理学》p. 286–288）。

把金属内的传导电子近似为处于深度为 $\chi$（亦记作 $E_0$）的有限势阱中。只有垂直表面（取为 $x$ 方向）动能超过势阱深度 $\frac{1}{2}m_e v_x^2 > \chi$ 的电子，才能克服表面势垒逸出金属，形成**热电子发射（thermionic emission）**电流。

### 经典统计推导

按 Maxwell–Boltzmann 速度分布，$d^3v$ 内单位体积电子数为 $dn = n_0\left(\frac{m_e}{2\pi k_BT}\right)^{3/2}e^{-m_ev^2/(2k_BT)}\,dv_x dv_y dv_z$。单位时间内穿过单位面积发射表面的电子来自表面内侧高为 $v_x\cdot 1$ 的通量柱体积（故被积函数多出一个 $v_x$ 因子），且平坦表面保持平行方向动量 $p_y, p_z$ 守恒，因此只有法向动能 $\frac{1}{2}m_e v_x^2 > \chi$ 的电子才能逸出：

$$
j_{\mathrm{cl}} = e\,n_0\left(\frac{m_e}{2\pi k_BT}\right)^{3/2}
\int_{-\infty}^\infty e^{-\frac{m_ev_y^2}{2k_BT}}\,dv_y
\int_{-\infty}^\infty e^{-\frac{m_ev_z^2}{2k_BT}}\,dv_z
\int_{\sqrt{2\chi/m_e}}^\infty v_x e^{-\frac{m_ev_x^2}{2k_BT}}\,dv_x.
$$

利用 $\int_{-\infty}^\infty e^{-av^2}\,dv = \sqrt{\pi/a}$ 与 $\int_{v_0}^\infty v_x e^{-av_x^2}\,dv_x = \frac{1}{2a}e^{-av_0^2}$，得

$$
j_{\mathrm{cl}} = n_0 e\left(\frac{k_BT}{2\pi m_e}\right)^{1/2} e^{-\chi/(k_BT)}.
$$

经典理论把实验测得的指数激活能（**功函数 / 逸出功** $W$）直接等同于整个势阱深度 $\chi$，且给出前置因子 $\propto T^{1/2}$。

### 量子统计推导（Richardson–Dushman 定律）

在量子自由电子理论中，$\mathbf v = \hbar\mathbf k/m_e$，单位体积内 $d^3v$ 对应的量子态数（含自旋 2）为

$$
2\frac{d^3k}{(2\pi)^3} = 2\left(\frac{m_e}{2\pi\hbar}\right)^3 d^3v = \frac{2m_e^3}{h^3}\,d^3v.
$$

对于能够逸出的高能电子，$\varepsilon = \frac{1}{2}m_e v^2 > \chi$，而在所有金属中 $\chi - E_F = W \sim 2\text{–}5\ \mathrm{eV} \gg k_BT$（即使在 $2000\ \mathrm{K}$，$k_BT \approx 0.17\ \mathrm{eV}$），同时 $T \ll T_F \implies \mu(T) \approx E_F$，因此 Fermi–Dirac 分布在高能尾部可精确近似为 Boltzmann 尾部：

$$
f(\varepsilon) = \frac{1}{e^{(\varepsilon - E_F)/(k_BT)} + 1} \approx e^{E_F/(k_BT)} e^{-m_ev^2/(2k_BT)}.
$$

于是量子速度分布 $dn = \frac{2m_e^3}{h^3} e^{E_F/(k_BT)} e^{-m_ev^2/(2k_BT)}\,d^3v$ 与经典分布相比，相空间前置系数 $\frac{2m_e^3}{h^3}$ **不含经典归一化因子中的 $T^{-3/2}$**：

$$
j = e\frac{2m_e^3}{h^3} e^{E_F/(k_BT)} \underbrace{\left(\int_{-\infty}^\infty e^{-\frac{m_ev_y^2}{2k_BT}}dv_y \int_{-\infty}^\infty e^{-\frac{m_ev_z^2}{2k_BT}}dv_z\right)}_{2\pi k_BT/m_e} \underbrace{\left(\int_{\sqrt{2\chi/m_e}}^\infty v_x e^{-\frac{m_ev_x^2}{2k_BT}}dv_x\right)}_{(k_BT/m_e)e^{-\chi/(k_BT)}}.
$$

三项积分相乘直接给出净 $T^2$ 温变，即 **Richardson–Dushman 热电子发射公式**：

$$
\boxed{j = A_0 T^2 e^{-W/(k_BT)}, \qquad
A_0 = \frac{4\pi m_e e k_B^2}{h^3} = \frac{m_e e k_B^2}{2\pi^2\hbar^3} \approx 1.20\times 10^6\ \mathrm{A\cdot m^{-2}\cdot K^{-2}} = 120\ \mathrm{A\cdot cm^{-2}\cdot K^{-2}}},
$$

$$
\boxed{W = \chi - E_F}.
$$

| 比较维度 | 经典电子论 | Sommerfeld 量子理论 |
| --- | --- | --- |
| 功函数 $W$ 的物理含义 | 等于整个势阱深度 $\chi$ | 等于真空能级与费米能级之差 $W = \chi - E_F$ |
| 发射电流前置温变 | $j \propto T^{1/2} e^{-W/(k_BT)}$ | $j = A_0 T^2 e^{-W/(k_BT)}$（含普适常数 $A_0$） |
| 对外层电子分布的依赖 | 依赖电子密度 $n_0$ | 理想金属 $A_0$ 与 $n_0$ 无关（实际材料受表面反射与能带有效质量修正） |

常见金属功函数平均值（单位：$\mathrm{eV}$，来源 S15 第 60 页）：

| 金属 | K | Na | Li | Mg | Al | Cu | Ag | Au | Pt |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 功函数 $W$（$\mathrm{eV}$） | $2.22$ | $2.28$ | $2.48$ | $3.67$ | $4.20$ | $4.45$ | $4.46$ | $4.89$ | $5.36$ |

## 5.5 接触电势差

来源：S15，第 61 页。

将功函数不同的两块金属 A、B（设 $W_A < W_B$）相互接触或用导线连接：

1. **接触前**：真空能级（静止自由电子能量）对齐时，金属 A 的费米能级高于金属 B（$E_{FA}^{\mathrm{abs}} = E_{\mathrm{vac}} - W_A > E_{FB}^{\mathrm{abs}} = E_{\mathrm{vac}} - W_B$）。
2. **电荷转移**：电子自发由高化学势（A）流向低化学势（B），使 A 带正电（电势升高至 $V_A$）、B 带负电（电势降低至 $V_B$）。
3. **热力学平衡**：当两金属的电化学势（统一费米能级 $E_F = E_{\mathrm{vac},A} - W_A = E_{\mathrm{vac},B} - W_B$）完全拉齐时，净电子流为零。由于电子带负电（$-e$），两金属外表面附近的局部真空能级满足：

$$
E_{\mathrm{vac},B} - E_{\mathrm{vac},A} = (-e V_B) - (-e V_A) = e(V_A - V_B) = W_B - W_A,
$$

从而立得**接触电势差（Volta 电势差）**：

$$
\boxed{V_A - V_B = \frac{1}{e}(W_B - W_A)}.
$$

由于 $W_A < W_B$，平衡后金属 A 电势更高（$V_A > V_B$），两金属外表面之间存在指向 B 的静电场。注意：在等温闭合回路中，两处异质结产生的接触电势差方向相反、大小严格抵消，因此总电动势为零，不能凭此持续输出电能；唯有当两结处于不同温度时才会出现净塞贝克（Seebeck）温差电动势。

![金属功函数、热电子发射势阱与双金属接触电势差示意](../../assets/solid-state/workfunction-contact.png)

<!-- /course:body -->

## 本章小结

Drude 模型抓住了“自由价电子 + 碰撞阻尼”的输运骨架，解释了欧姆定律与定性 Wiedemann–Franz 关系，却在热容、平均自由程和低温磁化率上失效。Sommerfeld 引入量子态计数与 Fermi–Dirac 统计，将热激发限制在费米面附近宽约 $k_BT$ 的薄层内，一举给出线性电子热容 $\gamma T$、准确的量子洛伦兹数 $L=\frac{\pi^2}{3}(k_B/e)^2$、Richardson–Dushman 定律与功函数 $W=\chi-E_F$，并为第六章的半经典输运与玻尔兹曼方程做好准备。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q35,q36,q37,q38 -->

[本章课件作业（$^3\mathrm{He}$ 费米温度与二维电子气）](exercises.md#ex-11) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第四章（五）　密度泛函与自洽计算](dft.md) · [下一单元：第六章（一）　电子输运与玻尔兹曼方程](transport-boltzmann.md)

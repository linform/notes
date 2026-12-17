---
title: 第七章（三）　磁各向异性、磁畴与技术磁化
description: 归纳六类磁各向异性及机理与四类测量法，由微磁学能量极小原理推导 Bloch/Néel 畴壁宽度与壁能，对比九种磁畴显微表征技术，并掌握技术磁化四阶段、Stoner–Wohlfarth 一致转动与磁后效应。
status: 已整理
tags:
  - 固体磁性
  - 磁各向异性
  - 磁畴
  - 技术磁化
  - 自旋轨道耦合
---

# 第七章（三）　磁各向异性、磁畴与技术磁化

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：分清磁晶、形状、表面、诱导、交换与磁弹六类磁各向异性的物理起源与能量表达式，掌握饱和磁场法、磁化功法、转矩法与 FMR 四种测量原理；从交换能与各向异性能竞争推导 Bloch 壁与 Néel 壁宽度和能量（含严格变分推导）；横向比较九类磁畴表征手段；理清初始磁化四阶段、剩磁比、Stoner–Wohlfarth 模型、钉扎与磁后效应。

    **前置知识**：[第七章（二）磁有序、交换相互作用与能带磁性](magnetic-order-exchange.md)（Heisenberg 交换、铁磁自发磁化与反铁磁）、[第六章（二）磁阻效应与自旋输运](spintronics-transport.md)（LLG 方程与 FMR）。

    **对应课件**：S23（`7固体物理-固体磁性5-基础班.pptx`，第 33–64 页）、S24（`261208 固体磁性6 第7节 磁畴.pptx`，67 页）、S25（`261215 固体磁性6 第8节 技术磁化.pptx`，32 页），本地存档于 `ref/固体物理/`。

    **对照阅读**：Alex Hubert & Rudolf Schäfer, *Magnetic Domains*；B. D. Cullity & C. D. Graham, *Introduction to Magnetic Materials*；戴道生、钱昆明《铁磁学》；姜寿亭《凝聚态磁性物理》。

    **期末范围提示**：<span class="notes-badge notes-badge--ext">拓展 · 未列入本次要点</span> 本单元未出现在本次书面/口头复习要点中，正文完整保留供拓展理解，考前冲刺可优先回到[期末考点地图](review.md#exam-map)。

    [中文教材入口](references.md#chinese-books) · [全部课件索引](index.md#course-sources)

<!-- course:body -->

## 7.9 磁各向异性的类型、机理与测量

来源：S23，第 33–64 页。

Heisenberg 交换作用 $-2J\,\mathbf S_i\cdot\mathbf S_j$ 只取决于相邻自旋的相对夹角，是**各向同性**的，它能使自旋平行排列却无法决定整体磁化指向晶体的哪个方向。决定易磁化轴与难磁化轴、进而区分软磁/硬磁/磁记录材料性能的核心参数是**磁各向异性（Magnetic Anisotropy）**——尽管其能量常数 $K$ 通常比交换能小 3 个量级。

### 六类磁各向异性总览

> 单位换算提醒：能量密度换算为 $1\ \mathrm{J\cdot m^{-3}} = 10\ \mathrm{erg\cdot cm^{-3}}$。以下能量密度与测量公式均严格按对应课件页的原单位制标注。

| 类型 | 典型能量密度形式（按课件原单位制） | 物理起源与关键特征 |
| --- | --- | --- |
| **1. 磁晶各向异性** | 单轴：$F_K = K_0 + K_1\sin^2\theta + K_2\sin^4\theta$<br>立方：$F_K = K_0 + K_1(\alpha_1^2\alpha_2^2 + \alpha_2^2\alpha_3^2 + \alpha_3^2\alpha_1^2) + K_2\alpha_1^2\alpha_2^2\alpha_3^2$ | 源于**自旋轨道耦合（SOC）**与晶体场耦合。时间反演对称性 $F(\mathbf M)=F(-\mathbf M)$ 禁止奇次幂项，而立方恒等式 $\alpha_1^2+\alpha_2^2+\alpha_3^2=1$ 消去二次项。代入典型晶向得能量：$\langle 100\rangle$ 为 $0$，$\langle 110\rangle$ 为 $\frac{1}{4}K_1$，$\langle 111\rangle$ 为 $\frac{1}{3}K_1+\frac{1}{27}K_2$。由此直接判定 BCC Fe（$K_1 \approx 4.2\times 10^5\ \mathrm{erg/cm^3} > 0$）易轴为 $\langle 100\rangle$、FCC Ni（$K_1 \approx -3\times 10^4\ \mathrm{erg/cm^3} < 0$）易轴为 $\langle 111\rangle$；HCP Co（$K_1 \approx 4.1\times 10^6\ \mathrm{erg/cm^3}$）呈强单轴易轴 $[0001]$。温度趋于 $T_C$ 时快速趋零 |
| **2. 形状各向异性** | **【SI，S23 P.57–58】**$F_d = \frac{1}{2}\mu_0(N_x M_x^2 + N_y M_y^2 + N_z M_z^2)$，$N_x+N_y+N_z=1$<br>（**【高斯 CGS】**$N_x+N_y+N_z=4\pi$，薄膜退磁能为 $2\pi M_s^2\cos^2\theta$） | 源于长程偶极退磁场 $\mathbf H_d = -\mathbf N\mathbf M$。球体各向同性（SI $1/3$，CGS $4\pi/3$）；无限大薄膜退磁能 $\frac{1}{2}\mu_0 M_s^2\cos^2\theta$（CGS 写 $2\pi M_s^2\cos^2\theta$，$\theta$ 为 $\mathbf M$ 与法线夹角）倾向将磁矩压在**面内** |
| **3. 表面/界面各向异性** | $K_{\mathrm{eff}} = K_V + \frac{2K_s}{d} - \frac{1}{2}\mu_0 M_s^2$（$d$ 为膜厚、两等效界面；$E = -K_{\mathrm{eff}}\cos^2\theta$，$K_{\mathrm{eff}} > 0$ 为垂直易轴） | 表面/界面原子对称性破缺。当 $K_s$ 足够大且膜厚 $d$ 减薄至临界厚度 $d_c$ 以下时，表面项可战胜体形状退磁能，产生**垂直磁各向异性（PMA）** |
| **4. 诱导各向异性** | 单轴项 $-K_u\cos^2\theta$ | 磁场退火、冷轧、斜入射生长诱导定向缺陷、原子对有序或织构，对工程软磁材料至关重要 |
| **5. 交换各向异性（交换偏置）** | $E_a = -K_d\cos\theta$（**单向**而非双轴！因界面 AFM 钉扎破坏反演对称） | FM/AFM 界面在磁场下冷却越过 $T_N$ 形成界面交换耦合（Meiklejohn & Bean 1956），表现为**磁滞回线沿磁场轴平移（偏置场 $H_{\mathrm{EB}}$）且矫顽力增大**，是自旋阀/MTJ 钉扎层的基础 |
| **6. 磁弹各向异性（逆磁致伸缩）** | $E_{me} = -\frac{3}{2}\lambda_s\sigma\cos^2\theta$（亦写作 $-\frac{1}{2}\lambda_s\sigma(3\cos^2\theta - 1)$） | 磁化引发晶格应变（磁致伸缩 $\lambda_s = \Delta l/l$），反之单轴机械应力 $\sigma$ 诱导磁各向异性（Fe 的 $\lambda_{100}>0, \lambda_{111}<0$；Ni 均为负） |

**单轴磁晶各向异性 $(K_1, K_2)$ 的平衡态相图判据**（令 $x = \sin^2\theta \in [0,1]$，考察二次函数 $f(x) = K_1 x + K_2 x^2$ 的端点值 $f(0)=0,\;f(1)=K_1+K_2$ 与导数 $f'(0)=K_1,\;f'(1)=K_1+2K_2$，S23 第 38 页；相图见 [7.12 节附图](#712)）：

- **易轴态（$\theta = 0$，$x=0$ 最小）**：$K_1 > 0$ 且 $K_1 + K_2 > 0$；
- **易面态（$\theta = \pi/2$，$x=1$ 最小）**：$K_1 + 2K_2 < 0$ 且 $K_1 + K_2 < 0$；
- **易锥态（$0 < \theta < \pi/2$，内部极小点 $x_0 \in (0,1)$）**：$K_1 < 0$ 且 $K_1 + 2K_2 > 0$，平衡圆锥角满足 $\sin^2\theta = -\frac{K_1}{2K_2}$。

### 磁晶各向异性的微观理论机理

1. **单离子模型（适用于 $3d$ 过渡金属）**：晶体场将 $d$ 轨道电子云锚定在特定晶向，当自旋试图转动时，SOC（$\hat H_{\mathrm{so}} = \xi\,\mathbf s\cdot\mathbf l$）拖拽轨道随之改变而付出能量代价。**Bruno 模型**给出各向异性能与轨道磁矩各向异性的定量联系：

    $$
    \Delta E_{\mathrm{so}} = \frac{\xi}{4\mu_B}\big(m_O^{\mathrm{easy}} - m_O^{\mathrm{hard}}\big) > 0,
    $$

    即**易磁化轴对应较大的轨道磁矩方向**（例如超薄 Co/Au(111) 中垂直轨道磁矩增强导致垂直各向异性）。

2. **双离子模型与 Néel 自旋对模型**：在 $4f$ 稀土中 SOC 强于晶体场，自旋转动带动整个 $4f$ 非球对称电荷云刚性旋转，改变与周围离子的静电势，产生极巨的磁晶各向异性（稀土永磁 $\mathrm{SmCo_5, Nd_2Fe_{14}B}$ 的基石）。Néel 将成对原子的耦合能按磁矩与键向夹角 $\psi$ 作勒让德多项式展开 $\omega(r,\psi) = g(r) + l(r)(\cos^2\psi - \frac{1}{3}) + q(r)(\cos^4\psi - \frac{6}{7}\cos^2\psi + \frac{3}{35}) + \cdots$：在体心/面心立方体材料中偶极阶 $l(r)$ 对三正交轴求和消去，首项贡献来自四次项 $q(r)$（立方各向异性）；而在**表面/界面**因缺少一侧近邻，$l(r)$ 项不再抵消，直接解释了强大的表面垂直磁各向异性！

### 四类磁各向异性实验测量方法

> 单位约定：**【高斯 CGS 制为主】**（严格对齐 S23 第 42–48 页；SI 制换算在对应条目括号内注明）。

| 方法 | 核心公式（按课件 S23 P.42–48 原单位制） | 适用条件与优缺点 |
| --- | --- | --- |
| **1. 难轴饱和磁场法** | **【高斯 CGS】**沿难轴（$\theta=\pi/2$）加磁场，$\mathbf M\cdot\mathbf H = M_s H\sin\theta$，总能 $U = K_0 + K_1\sin^2\theta + K_2\sin^4\theta - M_s H\sin\theta$，$\frac{\partial U}{\partial\theta}=0 \implies H = \frac{2K_1}{M_s}\left(\frac{M}{M_s}\right) + \frac{4K_2}{M_s}\left(\frac{M}{M_s}\right)^3$（$M=M_s\sin\theta$）；饱和场 $H_s = \frac{2K_1+4K_2}{M_s}$，$K_2=0$ 时 $H_K = \frac{2K_1}{M_s}$（SI 制分母补 $\mu_0$） | 严格要求**单畴一致转动**；若存在分畴则失效 |
| **2. 磁化功法（面积法）** | **【高斯 CGS】**$W = \int_0^{M_s} H\,dM\;(\mathrm{erg/cm^3})$（SI 制乘 $\mu_0$，单位 $\mathrm{J/m^3}$）；各向异性能等于难轴与易轴磁化曲线和纵轴围成面积之差 | 须从**退磁态**出发测初始磁化曲线，且忽略磁畴间耗散 |
| **3. 转矩法** | 设 $\theta,\phi$ 分别为 $\mathbf M,\mathbf H$ 与易轴夹角，磁矩平衡给出晶体回复转矩 $L(\theta) = -\frac{\partial F_K}{\partial\theta} = -M_s H\sin(\phi - \theta)$（即外场转矩 $M_s H\sin(\phi-\theta) = \frac{\partial F_K}{\partial\theta}$；**【高斯 CGS】**P.47；**【SI】**乘 $\mu_0$，P.46）；立方 $(001)$ 面 $F_K = K_0+K_1\sin^2\theta\cos^2\theta \implies L_{001} = -\frac{K_1}{2}\sin 4\theta$，$(110)$ 面 $L_{110} = -K_1\frac{2\sin 2\theta+3\sin 4\theta}{8} - K_2\frac{\sin 2\theta + 4\sin 4\theta - 3\sin 6\theta}{64}$ | 精度高、可直接傅里叶拟合分离 $K_1, K_2$（可用转矩磁强计，或结合 SQUID/VSM/MOKE/AMR 测磁矩偏角） |
| **4. 铁磁共振（FMR）** | **【高斯 CGS】**$\frac{1}{\gamma}\frac{\partial\mathbf M}{\partial t} = -(\mathbf M\times\mathbf H_{\mathrm{eff}}) + \frac{G}{\gamma^2 M_s^2}(\mathbf M\times\frac{\partial\mathbf M}{\partial t})$（对应 6.10 节无量纲 Gilbert 阻尼 $\alpha = G/(\gamma M_s)$）；共振条件 $\hbar\omega = g\mu_B H_{\mathrm{eff}}$。薄膜 Kittel 公式计入退磁场：面内进动受动态法向退磁场 $-4\pi M_z$ 刚化得 $\omega=\gamma\sqrt{H(H+4\pi M_s)}$、垂直磁化受静态退磁场 $-4\pi M_s$ 削弱得 $\omega=\gamma(H-4\pi M_s)$（SI 制将 $4\pi M_s \to M_s$ 且 $\gamma\to\gamma\mu_0$） | 转角测共振场 $H_{\mathrm{res}}(\phi)$，易轴处 $H_K$ 同向叠加故所需外加共振场**最小**；灵敏度极高，极适合超薄膜 |

## 7.10 磁畴起源、典型构型与畴壁计算

来源：S24，第 3–35、66–67 页。

既然铁磁体在 $T < T_C$ 下处处存在自发磁化，为什么一块普通铁钉平时对外不显磁性？1907 年 Weiss 提出第二大假说——**磁畴（Magnetic Domain）**：铁磁体自发分裂成许多小区域，每个磁畴内自旋高度饱和对齐，但不同磁畴取向各异使整体宏观净磁矩为零。

### 微磁学能量竞争与典型磁畴结构

磁畴结构由总自由能（微磁学四项能量，如 OOMMF 模拟框架）的极小值决定：

$$
\boxed{E_{\mathrm{tot}} = E_{\mathrm{ex}}\;(\text{交换能}) + E_d\;(\text{退磁/偶极能}) + E_K\;(\text{磁各向异性能}) + E_Z\;(\text{塞曼能})}.
$$

其中偶极相互作用能按课件 S24 第 5 页**【高斯 CGS 制】**写作（SI 制前置 $\frac{\mu_0}{4\pi}$）：

$$
E_{\mathrm{dipole}} = \frac{1}{2}\sum_{i\ne j}\frac{1}{r_{ij}^3}\left[\mathbf m_i\cdot\mathbf m_j - 3\frac{(\mathbf r_{ij}\cdot\mathbf m_i)(\mathbf r_{ij}\cdot\mathbf m_j)}{r_{ij}^2}\right].
$$

- **形成磁畴的驱动力**：若整块磁体保持单畴，表面产生大量自由磁荷与巨大外部杂散场（退磁能极高）；分裂为多个反平行磁畴或形成**闭合畴（closure domains）**、**磁涡旋（magnetic vortex）**可极大降低退磁能。
- **限制无限细分的阻力**：相邻磁畴之间的过渡区称为**畴壁（Domain Wall）**，畴壁内自旋偏离平行（增加交换能）且偏离易轴（增加各向异性能），因此磁畴尺寸停留在“退磁能减小量 = 畴壁能增加量”的平衡点。
- **典型构型与退磁能排序**：垂直各向异性体系中，细化表面磁荷分布可依次降低退磁能（**片状畴 > 棋盘畴 > 圆柱畴 > 波纹畴**），厚单晶表面还常出现分形细化的**树枝状磁畴**；外加垂直磁场可稳定孤立的**磁泡畴（bubble domain）**。面内四度磁晶各向异性体系常见 **Landau 闭合畴**（$90^\circ/180^\circ$ 畴壁闭合结构），图案化微盘中常见涡旋态，过渡膜厚处出现横结畴壁（cross-tie wall）。此外，在超薄膜中随膜厚或温度变化，单位面积有效各向异性能按课件 S24 第 18 页**【高斯 CGS 制】**写作 $E^{\mathrm{area}} = -K_{\mathrm{eff}}^{\mathrm{area}}\cos^2\theta = -(K_{\mathrm{cry}} - 2\pi M^2 d)\cos^2\theta$（其中 $K_{\mathrm{cry}}$ 为表面/界面垂直各向异性能面积密度，两边除以膜厚 $d$ 即还原为 7.9 节的体积有效各向异性常数 $K_{\mathrm{eff}}$，SI 制退磁项对应 $-\frac{1}{2}\mu_0 M^2 d$）；当垂直项与形状退磁项抵消时发生**自旋重取向相变（SRT, Spin Reorientation Transition）**，垂直单畴与面内态之间常出现规则的**条纹畴（stripe domain）**过渡区（S24 第 8、18、22 页）。

### Bloch 畴壁宽度与畴壁能推导

> 单位约定：**【标准 SI 制】**（对齐 S24 第 30–37 页：$A$ 单位 $\mathrm{J\cdot m^{-1}}$，$K_u$ 单位 $\mathrm{J\cdot m^{-3}}$，$\gamma$ 单位 $\mathrm{J\cdot m^{-2}}$，$1\ \mathrm{mJ\cdot m^{-2}} = 1\ \mathrm{erg\cdot cm^{-2}}$）。

在 $180^\circ$ 畴壁中，按磁矩旋转平面与畴壁面的几何关系分为两类：

- **Bloch 壁**：磁矩在**平行于畴壁的平面内**逐步旋转（体材料内不产生体磁荷 $\nabla\cdot\mathbf M = 0$，体材能量更低）；
- **Néel 壁**：磁矩在**垂直于畴壁的平面内**（保持在薄膜面内）旋转（不在薄膜上下表面产生面磁荷，超薄膜能量更低）。

![磁畴形成降低退磁能机理与 Bloch 壁和 Néel 壁三维自旋旋转构型](../../assets/solid-state/domains-bloch-neel.png)

#### 方法一：离散均匀转角估算（直观物理图像）

设简单立方晶格（常数 $a$）沿 $z$ 方向跨越 $N$ 个原子层完成 $180^\circ$ 旋转，相邻原子层自旋夹角均匀为 $\Delta\varphi = \pi/N$。对单对近邻自旋 $w_{ij} = -2JS^2\cos\Delta\varphi \approx -2JS^2 + JS^2(\pi/N)^2$，单位面积（含 $1/a^2$ 条自旋链、每链 $N$ 个间隔）的交换能与单轴各向异性能（$\langle\sin^2\varphi\rangle = 1/2$）为：

$$
\gamma_{\mathrm{ex}} = \frac{N}{a^2}\cdot JS^2\left(\frac{\pi}{N}\right)^2 = \frac{JS^2\pi^2}{a^2 N},\qquad
\gamma_K = \frac{1}{2} K_u N a.
$$

由极小值条件 $\frac{\partial(\gamma_{\mathrm{ex}} + \gamma_K)}{\partial N} = -\frac{JS^2\pi^2}{a^2 N^2} + \frac{K_u a}{2} = 0$，得平衡原子层数、畴壁宽度 $\delta = Na$ 与单位面积畴壁能 $\gamma$：

$$
N = \pi\sqrt{\frac{2JS^2}{K_u a^3}},\qquad
\delta_{\mathrm{unif}} = \pi\sqrt{\frac{2JS^2}{K_u a}},\qquad
\gamma_{\mathrm{unif}} = \pi\sqrt{\frac{2JS^2 K_u}{a}}.
$$

可见**交换作用越强，畴壁越宽**（倾向缓变以省交换能）；**各向异性越强，畴壁越窄**（倾向急转以减少停留在难轴的体积）。对 Fe 典型参数（$A \approx 1.5\times 10^{-11}\ \mathrm{J/m}$，$K \approx 4.2\times 10^4\ \mathrm{J/m^3}$），畴壁宽约 $40\text{–}60\ \mathrm{nm}$（约 $150\text{–}200$ 个晶格常数），畴壁能约 $1\text{–}3\ \mathrm{mJ/m^2}$；而强各向异性材料（如 Co 或 $\mathrm{Nd_2Fe_{14}B}$）畴壁仅几纳米宽。

#### 方法二：连续介质严格变分推导（Landau–Lifshitz 解）

引入**交换劲度常数（exchange stiffness）** $A = c\frac{JS^2}{a}$（其中 $c = 1, 2, 4$ 分别对应 SC、BCC、FCC 常规晶胞中的原子数）。连续单位面积畴壁总能泛函为（取壁中心 $\varphi(0)=0$ 对应难轴，两端 $\varphi(\pm\infty)=\pm\pi/2$ 对应易轴，故 $g(\varphi) = K_u\cos^2\varphi$）：

$$
\gamma[\varphi(z)] = \int_{-\infty}^\infty \left[A\left(\frac{d\varphi}{dz}\right)^2 + g(\varphi)\right]dz.
$$

由 Euler–Lagrange 变分方程 $2A\varphi'' - \frac{dg}{d\varphi} = 0$，利用首次积分恒等式 $\frac{d}{dz}[A(\varphi')^2 - g(\varphi)] = \varphi'(2A\varphi'' - \frac{dg}{d\varphi}) = 0$ 及边界条件 $z\to\pm\infty$ 时 $g\to 0,\; \varphi'\to 0$，得到**交换能密度与各向异性能密度处处相等**：

$$
A\left(\frac{d\varphi}{dz}\right)^2 = g(\varphi) = K_u\cos^2\varphi \implies
\frac{dz}{d\varphi} = \sqrt{\frac{A}{K_u}}\frac{1}{\cos\varphi} \implies
z = \Delta_0\ln\tan\!\left(\frac{\varphi}{2} + \frac{\pi}{4}\right),
$$

其中特征壁厚参数 $\Delta_0 = \sqrt{A/K_u}$，反解即得经典的 Landau–Lifshitz 畴壁轮廓 $\sin\varphi(z) = \tanh(z/\Delta_0)$。据此直接算出精确的 **Bloch 畴壁宽度（Lilley 切线定义）与畴壁能**：

$$
\boxed{\delta_B = \pi\left.\frac{dz}{d\varphi}\right|_{z=0} = \pi\Delta_0 = \pi\sqrt{\frac{A}{K_u}},\qquad
\gamma_B = \int_{-\infty}^\infty 2\sqrt{A g(\varphi)}\frac{d\varphi}{dz}\,dz = 2\sqrt{A K_u}\int_{-\pi/2}^{\pi/2}\cos\varphi\,d\varphi = 4\sqrt{A K_u}}.
$$

严格变分结果 $4\sqrt{AK_u}$ 低于均匀转角近似的 $\pi\sqrt{2AK_u} \approx 4.44\sqrt{AK_u}$（简单立方情形 $A = JS^2/a$），符合变分原理。

![Bloch 壁能量平衡与薄膜畴壁类型随厚度演化示意](../../assets/solid-state/domain-wall-energy.png)

### 薄膜中的 Néel 壁与厚度相变

在厚膜/体材料中，Néel 壁在壁内产生体磁荷（等效附加静磁能 $\frac{1}{2}\mu_0 M_s^2\cos^2\varphi$），使有效各向异性增至 $K_u + \frac{1}{2}\mu_0 M_s^2$，壁能 $\gamma_N = 4\sqrt{A(K_u + \frac{1}{2}\mu_0 M_s^2)} > \gamma_B$，故体材料稳定为 **Bloch 壁**。当薄膜减薄至几十纳米量级以下时，Bloch 壁在上下膜面露出的面磁荷产生巨大表面退磁能，而 Néel 壁面内旋转无表面磁荷，最终发生**厚膜 Bloch 壁 $\to$ 过渡区横结壁（Cross-tie wall） $\to$ 超薄膜 Néel 壁**的构型转变。

## 7.11 磁畴显微表征技术对比

来源：S24，第 36–64 页。

任何磁畴测量本质上都是“入射探针（光子/电子/力针尖）$\to$ 与局域磁矩或漏磁场相互作用 $\to$ 空间成像（全场显微或逐点扫描）”。下表横向归纳课程介绍的九类主流表征技术：

| 技术名称 | 探针与物理机理 | 典型分辨率 | 探测对象与核心优缺点 |
| --- | --- | --- | --- |
| **1. 粉纹法（Bitter 法）** | 胶体 $\mathrm{Fe_3O_4}$ 纳米颗粒被畴壁漏磁场吸附 | $\sim 1\ \mu\mathrm{m}$ | 简单直观，但分辨率低、只能勾勒畴壁杂散场、不能直接分辨 N/S 极性 |
| **2. 磁光克尔显微镜（MOKE）** | 线偏振光反射后偏振面随 $\mathbf M$ 旋转（磁光克尔效应） | $\sim 300\ \mathrm{nm}$（光学衍射极限） | 无损、可外加任意磁场实时动态观察，但空间分辨率受限于光波长 |
| **3. 洛伦兹透射电镜（Lorentz TEM）** | 高能透射电子受样品内 $\mathbf B$ 洛伦兹力偏转 | $5\text{–}20\ \mathrm{nm}$ | 高分辨观测面内畴壁与斯格明子（如 Tokura 组首次实空间拍摄）；需电子透明超薄样品 |
| **4. 电子全息（Electron Holography）** | 透射电子波相位受磁矢势 Aharonov–Bohm 调制 | $\sim 5\ \mathrm{nm}$ | 可定量重建样品内部与外部的磁力线分布 |
| **5. SEMPA** | 电子入射，分析出射二次电子的自旋极化度 | $10\text{–}30\ \mathrm{nm}$ | 直接给出表面磁矩矢量方向，要求超高真空与洁净表面 |
| **6. 磁圆二色光电子显微镜（XMCD-PEEM）** | 同步辐射圆偏振 X 射线在 $L_2/L_3$ 吸收边激发光电子 | $20\text{–}50\ \mathrm{nm}$ | 具备**元素分辨能力**（可分别成像多层膜不同磁性层），但外加磁场受限 |
| **7. 自旋极化低能电子显微镜（SPLEEM）** | 自旋极化低能电子反射率依赖表面磁化方向 | $\sim 20\ \mathrm{nm}$ | 可任意调节入射自旋方向合成三维矢量磁畴图，并支持外延生长中**实时成像**（$0.5\text{–}1\ \mathrm{s/帧}$） |
| **8. 磁力显微镜（MFM）** | 磁性涂覆原子力显微镜（AFM）针尖探测样品表面垂直杂散场梯度 $\partial H_z/\partial z$ | $10\text{–}50\ \mathrm{nm}$ | 无需真空、操作便捷（常测磁盘与涡旋核）；但主要敏感于垂直漏磁场，易受针尖磁场干扰 |
| **9. 自旋极化扫描隧道显微镜（SP-STM）** | 磁性针尖测量自旋相关隧穿电导 $dI/dU$（局域 TMR） | **原子尺度（$<0.1\ \mathrm{nm}$）** | 空间分辨率最高（可测单原子自旋、1 nm 超窄畴壁与原子级 RKKY），需超高真空与导电洁净表面 |

## 7.12 技术磁化、反磁化与磁动力学

来源：S25，第 1–31 页。

工程应用根据磁滞回线参数将磁性材料划分为三类：**软磁**（高磁导率、低矫顽力 $H_c$、低磁滞损耗）、**硬磁/永磁**（高 $H_c$、高剩磁 $B_r$、高最大磁能积 $(BH)_{\max}$）与**磁记录材料**（适中 $H_c$ 与高热稳定性）。

### 初始磁化曲线与三种微观磁化机制

从通过**热退磁**（加热至 $T_C$ 以上零场冷却）或**交流退磁**（施加幅度渐减至零的交变磁场）得到的宏观 $M=0$ 退磁态出发，设各磁畴体积分数为 $V_i$（无量纲，$\sum_i V_i = 1$），总磁化强度 $M = \sum_i M_s V_i \cos\theta_i$ 在外磁场下的增量分解为三项：

$$
\boxed{\Delta M_H = M_s\sum_i \cos\theta_i\,\Delta V_i\;(\text{畴壁位移 DWD})
+ M_s\sum_i V_i\,\Delta\cos\theta_i\;(\text{磁畴转动 DR})
+ \sum_i V_i\cos\theta_i\,\Delta M_s\;(\text{内禀顺磁化})}.
$$

对应初始磁化曲线的四个阶段：

1. **起始段（低场）**：可逆畴壁位移与可逆磁矩微转（定义起始磁导率 $\mu_i$）；
2. **陡峻段（中场）**：**不可逆畴壁位移**（多畴材料，伴随离散阶跃的**巴克豪森跳跃 Barkhausen jump**）或**不可逆磁畴转动**（单畴颗粒）主导，磁导率达最大 $\mu_m$；
3. **膝点以上（近饱和段）**：磁畴合并接近完成，主要为克服磁晶各向异性的可逆磁矩转动；
4. **高场趋近饱和段**：微弱的内禀饱和磁化强度增加（顺磁化过程 $\Delta M_s$）。

### 各向同性多晶体的理想剩磁比（Mr/Ms）

高场饱和后撤去外场至 $H=0$，各晶粒磁化矢量分别回落到与原磁场夹角最小的易磁化方向上：

- **单轴各向异性多晶**（取向均匀分布在半球 $0 \le \theta \le \pi/2$）：

$$
\boxed{M_r = M_s\langle\cos\theta\rangle = \frac{M_s}{2\pi}\int_0^{2\pi}d\varphi\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = \frac{1}{2}M_s = 0.50\,M_s}.
$$

- **立方晶系多晶**：三轴易磁化（$K_1 > 0$，6 个 $\langle 100\rangle$ 等价方向）给出 $M_r = 0.8312\,M_s$；四轴易磁化（$K_1 < 0$，8 个 $\langle 111\rangle$ 等价方向）给出 $M_r = 0.866\,M_s$。
- **一次反向直流退磁的微观非等价性**（S25 第 13–16 页）：若从饱和态施加反向直流场再撤去至宏观 $H=0, M=0$ 态，对畴壁位移主导的多晶，小角晶粒率先反向翻转，单轴情形由各向同性积分 $M = M_s\left(\int_{\theta_0}^{\pi/2}\cos\theta\sin\theta\,d\theta - \int_0^{\theta_0}\cos\theta\sin\theta\,d\theta\right) = M_s\left(\frac{1}{2} - \sin^2\theta_0\right) = 0$ 立得临界翻转角 $\theta_0 = 45^\circ$（立方三轴约 $31.75^\circ$、四轴约 $27.73^\circ$）；而对不可逆一致转动主导的单畴体系，最易翻转的是 $30^\circ\text{–}60^\circ$ 圆锥壳晶粒。这说明**同样宏观 $M=0$ 的退磁态，其微观磁畴分布高度依赖退磁历史**。

### 反磁化机制：一致转动、成核与畴壁钉扎

1. **Stoner–Wohlfarth 单畴一致转动模型（【标准 SI 制】，对齐 S25 第 18 页）**：设单畴粒子易轴与磁场夹角为 $\theta_0$，磁化强度 $\mathbf M_s$ 与磁场夹角为 $\theta$，单位体积自由能为：

    $$
    E(\theta) = -K_u\cos^2(\theta - \theta_0) - \mu_0 H M_s\cos\theta.
    $$

    引入各向异性场 $H_K = \frac{2K_u}{\mu_0 M_s}$ 与折合场 $h = H/H_K$，平衡与稳定条件为：

    $$
    \boxed{\frac{\partial E}{\partial\theta} = 0 \iff \sin[2(\theta - \theta_0)] + 2h\sin\theta = 0,\qquad \frac{\partial^2 E}{\partial\theta^2} \ge 0}.
    $$

    为求不可逆跳变边界（**Stoner–Wohlfarth 星形线**），令 $\psi = \theta_0 - \theta$（磁矩自易轴向磁场一侧偏转的夹角，故 $\theta = \theta_0 - \psi$），将折合磁场分解为平行与垂直易轴分量 $(h_\parallel, h_\perp) = (h\cos\theta_0, h\sin\theta_0)$，则无量纲自由能 $e = E/(2K_u) = -\frac{1}{2}\cos^2\psi - h_\parallel\cos\psi - h_\perp\sin\psi$。联立临界条件 $\partial e/\partial\psi = 0$ 与失稳拐点条件 $\partial^2 e/\partial\psi^2 = 0$：

    $$
    \sin\psi\cos\psi + h_\parallel\sin\psi - h_\perp\cos\psi = 0,\qquad
    \cos 2\psi + h_\parallel\cos\psi + h_\perp\sin\psi = 0,
    $$

    解该线性方程组得参数方程 $h_\parallel = -\cos^3\psi,\; h_\perp = \sin^3\psi$，消参即得星形线方程与不可逆翻转场：

    $$
    \boxed{h_\parallel^{2/3} + h_\perp^{2/3} = 1 \implies H_{\mathrm{sw}}(\theta_0) = H_K(\sin^{2/3}\theta_0 + \cos^{2/3}\theta_0)^{-3/2}}.
    $$

    当 $\theta_0 = 0$（沿易轴加场）时磁滞回线呈完美矩形，$H_{\mathrm{sw}} = H_c = H_K$；随着 $\theta_0$ 增大，$H_{\mathrm{sw}}(\theta_0)$ 在 $\theta_0 = 45^\circ$ 处取极小值 $H_K/2$；而当 $45^\circ < \theta_0 \le 90^\circ$ 时，磁化投影在到达星形线发生不可逆跳变前已可逆通过 $M = 0$（即 $\theta = \angle(\mathbf M_s, \mathbf H) = \pi/2$），将 $\theta = \pi/2,\; h = -H_c/H_K$ 代入平衡方程 $\sin[2(\pi/2-\theta_0)] + 2h = 0$ 即得实际矫顽场 $H_c = H_K\sin\theta_0\cos\theta_0 < H_{\mathrm{sw}}$（$\theta_0 = 90^\circ$ 沿难轴时无磁滞、线性可逆饱和）。

    ![铁磁体初始磁化四阶段、磁滞回线与 Stoner-Wohlfarth 一致转动](../../assets/solid-state/hysteresis-sw.png)

    ![单轴磁晶各向异性相图与 Stoner–Wohlfarth 星形线及翻转场演化](../../assets/solid-state/anisotropy-sw-astroid.png)

    *图：单轴 $(K_1, K_2)$ 磁晶各向异性易轴/易面/易锥相图（左，对应 7.9 节判据），以及 Stoner–Wohlfarth 星形线与不可逆翻转场 $H_{\mathrm{sw}}(\theta_0)$、可逆矫顽场 $H_c(\theta_0)$ 随加场角度的演化（右，对应 7.12 节推导）。*

2. **反磁畴成核与畴壁钉扎**：绝大多数宏观磁体的实际矫顽力远低于理论一致转动极限 $H_K$（**Brown 佯谬**），因为实际反磁化通过局部缺陷处**反磁畴形核（nucleation）**及随后**畴壁推移（propagation）**完成。晶体内的位错、晶界、第二相夹杂使畴壁能量随空间位置起伏，形成势垒将畴壁**钉扎（pinning）**：低场下畴壁在势阱内可逆弹性弯曲，当外场超过临界脱钉场时，畴壁突然跃过势垒触发不可逆的**巴克豪森跳跃**，导致能量耗散（磁滞损耗）与矫顽力增大。

### 动态磁滞、磁后效应与超快磁动力学

- **动态磁滞**：磁滞回线面积 $A$ 与矫顽场 $H_c$ 依赖磁场扫描频率 $\Omega$、幅值 $H_0$ 与温度（$A \propto H_0^\alpha \Omega^\beta T^{-\gamma}$），因此静态磁滞回线测量扫场速度不能过快。
- **磁后效应与热磁后效应（Néel–Arrhenius 律）**：阶跃磁场施加后，磁矩因热激活越过钉扎或各向异性能垒 $\Delta$ 需要弛豫时间：

$$
\boxed{\tau = \tau_0\exp\!\left(\frac{\Delta}{k_BT}\right),\qquad \tau_0 \sim 10^{-9}\ \mathrm{s}},
$$

宏观磁极化响应（肯奈利 SI 记法，对应标准 SI 的 $M(t)$）呈指数弛豫 $I_n(t) = I_{n0}(1 - e^{-t/\tau})$，温度越高弛豫越快。对纳米单畴粒子，当观测时间 $t_{\mathrm{meas}} > \tau$（温度高于阻塞温度 $T_B$）时即呈现超顺磁性（例如半径 $3.5\ \mathrm{nm}$ 的 Co 颗粒，在 $260\ \mathrm{K}$ 弛豫时间为 $332\ \mathrm{s}$，升温至 $340\ \mathrm{K}$ 骤降至 $0.6\ \mathrm{s}$，而半径增至 $5.0\ \mathrm{nm}$ 时在 $300\ \mathrm{K}$ 可稳定超过 $10^{12}$ 年）。

- **超快磁动力学与全光翻转**：利用飞秒激光**泵浦–探测（Pump–Probe）**技术，在皮秒乃至亚皮秒时间尺度可直接触发超快退磁甚至无外磁场的**全光磁翻转（All-Optical Switching）**，开启了太赫兹超快自旋电子学前沿。

<!-- /course:body -->

## 本章小结

磁各向异性（核心源于自旋轨道耦合与形状退磁场）为各向同性的交换作用锚定了空间取向；交换能、退磁能、各向异性能与塞曼能的微磁学竞争催生了千姿百态的磁畴与 Bloch/Néel 畴壁（$\delta\propto\sqrt{A/K},\; \gamma = 4\sqrt{AK}$）。理解多尺度磁畴表征手段，以及由畴壁位移、成核钉扎、Stoner–Wohlfarth 一致转动与热激活弛豫共同支配的技术磁化过程，构成了从固体物理走向磁性功能材料与自旋器件的完整桥梁。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q55,q56,q57,q58 -->

[核心概念联系与易错点](review.md#_2) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第七章（二）　磁有序、交换相互作用与能带磁性](magnetic-order-exchange.md) · [进入课件作业与解析](exercises.md)

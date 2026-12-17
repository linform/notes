---
title: 第四章（四）　紧束缚与石墨烯
description: 局域轨道 Bloch 和与跃迁矩阵元，一维链与简单立方 s 带色散，以及石墨烯双子格紧束缚哈密顿量、Dirac 锥线性色散与能带接触条件。
status: 已整理
tags:
  - 色散关系
  - 能带结构
  - 紧束缚
  - 石墨烯
---

# 第四章（四）　紧束缚与石墨烯

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：从局域轨道、邻居和跃迁矩阵建立紧束缚模型；区分轨道数、能带数、局部接触点和全局绝缘条件。

    **前置知识**：Bloch 定理、轨道正交与矩阵本征值；注意跃迁符号约定。

    **原始 PPTX**：[S13 · 27 页 · 7.4 MiB](../../assets/solid-state/slides/s13.pptx){ download="固体物理（2班）4.能带理论（5）.pptx" }。

    **对照阅读**：紧束缚：Tong 第 2 章；石墨烯：第 3 章。Sigrist 适合继续学习多轨道模型。

    **期末考查重点**：紧束缚近似概念、利用最近邻近似求解能带结构（一维链、简单立方 $s/p$ 带、石墨烯）、**近自由电子与紧束缚两种近似的联系及带隙起源**；属**能带计算题核心单元**。

    [期末考点地图](review.md#exam-map) · [能带计算套路](review.md#calc-patterns) · [Tong 全文与分章 PDF](references.md#tong) · [Sigrist 全文 PDF 与练习](references.md#sigrist) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 4.18 紧束缚：从局域轨道到能带

来源：S13，第 2–15 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

==近自由电子从平面波出发，紧束缚则从原子附近的局域轨道（强束缚极限）出发==。首先将单电子周期哈密顿量分解为单个原胞／原子的哈密顿量加上其余晶格势修正：

$$
H=H_{\mathrm{at}}(\mathbf r-\mathbf R)+\Delta V_{\mathbf R}(\mathbf r),
\qquad
H_{\mathrm{at}}(\mathbf r-\mathbf R)\phi_\alpha(\mathbf r-\mathbf R)=\varepsilon_{\mathrm{at}}\phi_\alpha(\mathbf r-\mathbf R).
$$

其中 $\Delta V_{\mathbf R}(\mathbf r)=V(\mathbf r)-V_{\mathrm{at}}(\mathbf r-\mathbf R)$ 是周围其余离子势产生的吸引修正（在近邻成键区通常 $\Delta V<0$）。以单带 $s$ 轨道为例，在位能修正为 $t_0=\langle\phi_{\mathbf 0}|\Delta V_{\mathbf 0}|\phi_{\mathbf 0}\rangle$（故有效在位能 $\varepsilon_c=\varepsilon_{\mathrm{at}}+t_0$），最近邻跃迁积分定义为 $t_1=\langle\phi_{\mathbf 0}|\Delta V_{\mathbf R_{\mathrm{nn}}}|\phi_{\mathbf R_{\mathrm{nn}}}\rangle$；对于无节点的同相 $s$ 轨道，重叠区波函数同号而 $\Delta V<0$，故通常有 $t_1<0$。

先考虑两个等价、已正交化的轨道 $\phi_B,\phi_C$，取实跃迁矩阵元 $t_1$：

$$
H=\begin{pmatrix}\varepsilon_c&t_1\\t_1&\varepsilon_c\end{pmatrix},
\quad
\psi_s=\frac{\phi_B+\phi_C}{\sqrt2},\quad
\psi_a=\frac{\phi_B-\phi_C}{\sqrt2}.
$$

两态能量分别为 $\varepsilon_c+t_1$ 和 $\varepsilon_c-t_1$。在常用的同相 $s$ 轨道约定下 $t_1<0$，对称组合 $\psi_s$ 为较低的成键态（$\varepsilon_c+t_1 = \varepsilon_c - |t_1|$），反对称组合 $\psi_a$ 为较高的反键态（$\varepsilon_c-t_1 = \varepsilon_c + |t_1|$），分裂恒为 $2|t_1|$（对齐 S13 第 8 页的 $\varepsilon_0 \mp |t|$ 写法；第 9 页示意图将分裂简标为 $2t$，此处显式保留绝对值以避免与 $t<0$ 混淆）。轨道相位改变会改变矩阵元符号和组合写法，物理能谱不变。

> **单位与符号对照（S13 / 4.17–4.20）**：课件 S13 第 6 页显式写 $H_0=-\frac{\hbar^2}{2m}\nabla^2+V_{\mathrm{atom}}$，而第 8、11 页与 S10–S11 一样切为 **Rydberg 型原子单位**（$\frac{\hbar^2}{2m_e}=1$），简记作 $H=-\nabla^2+V$；由于紧束缚矩阵元直接以能量参数 $\varepsilon_c,t_1$ 表示，能带表达式在两种写法下完全相同。全文跃迁符号统一对照：$s$ 轨道通常 $t_1<0$，4.17 节的 Bloch 振荡取正值参数 $J=|t_1|=-t_1>0$；4.20 节立方 $p$ 轨道则按轴向／垂直重叠分别取 $t_\sigma>0$、$t_\pi<0$。

若直接用有重叠 $S_{BC}=\langle\phi_B|\phi_C\rangle$ 的实轨道，则归一化需改为 $\sqrt{2(1\pm S_{BC})}$，由广义本征方程 $\det(H-\varepsilon S)=0$ 得能量 $(\varepsilon_c\pm H_{BC})/(1\pm S_{BC})$（此处 $H_{BC}=\langle\phi_B|H|\phi_C\rangle$ 为含 $\varepsilon_{\mathrm{at}}S_{BC}$ 项的完整非对角矩阵元）。不能一面保留显著重叠，一面按正交基直接对角化 $H$。

周期晶体中，对每种局域轨道构造 Bloch 和：

$$
\chi_{\alpha\mathbf k}(\mathbf r)=\frac1{\sqrt{N_c}}
\sum_{\mathbf R}e^{i\mathbf k\cdot\mathbf R}
\phi_\alpha(\mathbf r-\mathbf R-\boldsymbol\tau_\alpha).
$$

平移 $\mathbf R_0$ 并作求和指标代换 $\mathbf R'=\mathbf R-\mathbf R_0$，立即验证 Bloch 条件：

$$
\chi_{\alpha\mathbf k}(\mathbf r+\mathbf R_0)
=\frac1{\sqrt{N_c}}\sum_{\mathbf R}e^{i\mathbf k\cdot\mathbf R}\phi_\alpha(\mathbf r-(\mathbf R-\mathbf R_0)-\boldsymbol\tau_\alpha)
=e^{i\mathbf k\cdot\mathbf R_0}\chi_{\alpha\mathbf k}(\mathbf r).
$$

波函数在这些 Bloch 和中展开，利用晶格平移不变性 $\langle\phi_{\alpha\mathbf R_1}|H|\phi_{\beta\mathbf R_2}\rangle=t_{\alpha\beta}(\mathbf R_2-\mathbf R_1)$（令 $\mathbf R=\mathbf R_2-\mathbf R_1$ 且对 $\mathbf R_1$ 求和给出因子 $N_c$），==矩阵元化为实空间跃迁积分的傅里叶和 $H_{\alpha\beta}(\mathbf k)=\sum_{\mathbf R}t_{\alpha\beta}(\mathbf R)e^{i\mathbf k\cdot\mathbf R}$==：

$$
H_{\alpha\beta}(\mathbf k)=\langle\chi_{\alpha\mathbf k}|H|\chi_{\beta\mathbf k}\rangle
=\frac1{N_c}\sum_{\mathbf R_1,\mathbf R_2}e^{i\mathbf k\cdot(\mathbf R_2-\mathbf R_1)}\langle\phi_{\alpha\mathbf R_1}|H|\phi_{\beta\mathbf R_2}\rangle
=\sum_{\mathbf R}t_{\alpha\beta}(\mathbf R)e^{i\mathbf k\cdot\mathbf R}.
$$

==正交基下有 $M$ 个空间轨道基函数便得到 $M$ 条能带（未计自旋）==；非正交基须解广义久期方程 $\det[H(\mathbf k)-\varepsilon S(\mathbf k)]=0$。在位能修正 $t_0$ 是对角项，不能称为跨原胞的跃迁积分。

!!! exam "考点聚焦：近自由电子近似 vs 紧束缚近似的联系与带隙起源"
    | 比较维度 | 近自由电子近似（NFE） | 紧束缚近似（TB） |
    | --- | --- | --- |
    | 出发极限 | 弱周期势极限（$V(\mathbf r)$ 为微扰） | 强局域势／孤立原子极限（晶格势修正 $\Delta V$ 为微扰） |
    | 适用对象 | 简单金属、价带／导带巡游电子（近自由态） | 过渡金属 $d$ 带、共价键／离子晶体、分子晶体窄带 |
    | 基矢选择 | 平面波基底 $e^{i(\mathbf k+\mathbf G)\cdot\mathbf r}$ | 局域原子轨道的 Bloch 和 $\chi_{\alpha\mathbf k}(\mathbf r)$ |
    | 带隙如何形成 | 布拉格面简并平面波耦合分裂（驻波电荷积聚差异 $\Delta E=2\lvert V_{\mathbf G}\rvert$） | 孤立分立能级展宽为有限宽能带且彼此不交叠；或多子格／成键—反键劈裂 |

    - **两者的联系**：二者并非矛盾，而是描述同一周期晶体电子能带的**“弱势—强势”两端渐近极限**。它们共同遵循 **Bloch 定理**、BvK 周期边界条件与每条能带容纳 $2N_c$ 个电子的计数规则，且能带简并度、对称性与拓扑连通性由同一晶体空间群决定（当晶格间距从极大连续缩小时，紧束缚窄带逐渐展宽并过渡到巡游自由电子能带）。
    - **带隙的起源**：近自由电子图像中，带隙源于弱周期势在布里渊区边界（Bragg 面）将简并平面波耦合形成对称与反对称驻波，驻波在离子实与间隙处的静电势能差打开禁带；紧束缚图像中，带隙源于孤立原子的分立能级在有限跃迁积分下展宽为有限宽度的能带后彼此未能交叠而留下的能量间隔，或双子格／成键—反键杂化劈裂。**两者的根本原因均为晶格周期势与晶体对称性**。

## 4.19 一维链与简单立方 s 带

来源：S13，第 10–11、16–18、21–23 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

在位能 $\varepsilon_c=\varepsilon_{\mathrm{at}}+t_0$，最近邻实跃迁为带符号的 $t_1$。一维均匀链有最近邻 $\mathbf R=\pm a$，求和即得 ==$\varepsilon(k)=\varepsilon_c+2t_1\cos(ka)$，带宽 $W=4|t_1|$==：

$$
\boxed{\varepsilon(k)=\varepsilon_c+2t_1\cos(ka)},\qquad W=4|t_1|.
$$

$t_1<0$ 时带底在 $\Gamma$、带顶在 $\pi/a$（与 4.17 节及例 10 中的正跃迁能量记号对照：$J=-t_1=|t_1|$，故 $\varepsilon_c-2J\cos(ka)$ 与此处完全等价）。孤立原子极限 $t_1\to0$，整条带收缩为一个原子能级；波函数重叠增大通常使 $|t_1|$ 增大、带宽变宽，但具体符号由轨道和相位约定决定。

有限开边界 $N$ 原子链等价于在两端虚设格点 $n=0$ 与 $n=N+1$ 处施加波函数节点（$\sin[k(N+1)a]=0$），给出驻波量子化波矢 $k_j=j\pi/[(N+1)a]$，从而本征能量为

$$
\varepsilon_j=\varepsilon_c+2t_1\cos\frac{j\pi}{N+1},\qquad j=1,\ldots,N.
$$

这些能级一般不等间隔；原子数很大时才形成稠密的带。周期链的离散 $k$ 与开链的正弦本征态属于不同边界条件，不能混合计数。

简单立方格子每原胞一个 $s$ 轨道，六个最近邻 $\mathbf R_{\mathrm{nn}}\in\{(\pm a,0,0),(0,\pm a,0),(0,0,\pm a)\}$ 求和给出

$$
\boxed{\varepsilon_s(\mathbf k)=\varepsilon_c+2t_1
[\cos(k_xa)+\cos(k_ya)+\cos(k_za)]},\quad W=12|t_1|.
$$

对 $t_1<0$，$\Gamma$ 为带底、$R=(\pi/a,\pi/a,\pi/a)$ 为带顶；$X=(\pi/a,0,0)$ 的能量为 $\varepsilon_c+2t_1$。在 $\Gamma$ 附近作小 $k$ 展开（$\cos(k_ia)\approx 1-\frac12k_i^2a^2$）：

$$
\varepsilon_s(\mathbf k)\approx(\varepsilon_c+6t_1)+|t_1|a^2(k_x^2+k_y^2+k_z^2),
$$

与 $\frac{\hbar^2k^2}{2m^*}$ 对照即得 ==简单立方 $s$ 带 $\Gamma$ 点有效质量 $m^*=\hbar^2/(2|t_1|a^2)$（带宽 $W=12|t_1|$）==，把跃迁强度与电子响应联系起来。

多轨道形成多条带，但**不保证存在全局带隙**：杂化在局部可能开隙，其他动量处仍可重叠或受对称性保护相接。不能仅以「有多个轨道」判断绝缘。

## 4.20 简单立方 p 轨道：方向决定跃迁

来源：S13，第 19–20 页（完整作业结果见例 8） · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

沿 $p$ 轨道轴向的最近邻跃迁记为 $t_\sigma$（课件 S13 第 19–20 页、A1 及例 8 记作 $t_1>0$），垂直方向记为 $t_\pi$（课件及例 8 记作 $t_2<0$）。在立方轴向最近邻模型中，==不同 $p$ 轨道间的跃迁由镜面对称性严格禁戒（三套轨道彻底退耦）==：以沿 $x$ 轴键合的 $p_x$ 与 $p_y$ 轨道为例，关于 $y\to -y$ 镜面反射时，$p_x$ 轨道与键轴势场 $\Delta V$ 均为偶对称，而 $p_y$ 轨道为奇对称，从而上半区与下半区的交叠积分严格抵消，即 $\langle p_x(\mathbf 0)|H|p_y(\pm a\hat{\mathbf x})\rangle\equiv 0$。忽略自旋轨道耦合后，三套轨道彻底退耦：

$$
\begin{aligned}
\varepsilon_{p_x}&=\varepsilon_p+2t_\sigma\cos(k_xa)
+2t_\pi[\cos(k_ya)+\cos(k_za)],\\
\varepsilon_{p_y}&=\varepsilon_p+2t_\sigma\cos(k_ya)
+2t_\pi[\cos(k_xa)+\cos(k_za)],\\
\varepsilon_{p_z}&=\varepsilon_p+2t_\sigma\cos(k_za)
+2t_\pi[\cos(k_xa)+\cos(k_ya)].
\end{aligned}
$$

跃迁积分的符号由交叠区域波函数乘积与吸引势 $\Delta V<0$ 共同决定：==同取向 $p$ 轨道沿轴向“头碰头”异号交叠给出 $t_\sigma>0$，沿垂直轴“肩并肩”同号交叠给出 $t_\pi<0$==（左方正瓣与右方负瓣交叠 $\varphi_0\varphi_R<0$ 乘 $\Delta V<0$ 得正；正瓣对正瓣 $\varphi_0\varphi_R>0$ 乘 $\Delta V<0$ 得负）。因此方向重叠不仅解释各向异性（$|t_\sigma|>|t_\pi|$），还说明仅凭「距离更近」不能推出跃迁积分的正负。

![紧束缚模型轨道交叠与跃迁积分符号规律](../../assets/solid-state/tb-orbital-overlap.png)

图中对比了 $s$–$s$ 同号交叠（$t_1<0$）、$p_x$–$p_x$ 沿 $x$ 轴异号交叠（$t_\sigma>0$）、沿 $y/z$ 轴同号交叠（$t_\pi<0$）以及 $p_x$–$p_y$ 由镜面奇偶性严格抵消的四种最近邻情形。

## 4.21 石墨烯：两个子格与 Dirac 锥

来源：S13，第 24–27 页；联系 1.1 节 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

石墨烯的平面内 $sp^2$ 杂化轨道主要形成 $\sigma$ 键；==双轨道最近邻模型保留每个碳原子的一个垂直平面的 $p_z$ 轨道，描述 $\pi$ 与 $\pi^*$ 能带==。两个子格并非两种元素。

沿用 1.1 节的最近邻距离 $d$ 和原始基矢 $\mathbf a_{1,2}=\frac{3d}{2}\hat{\mathbf x}\mp\frac{\sqrt3d}{2}\hat{\mathbf y}$（不把 $d$ 与晶格常数 $\sqrt3d$ 混淆），$\boldsymbol\tau_A=\mathbf 0,\;\boldsymbol\tau_B=(\mathbf a_1+\mathbf a_2)/3=d\hat{\mathbf x}$。位于原胞 $\mathbf 0$ 的 $A_{\mathbf 0}$ 格点的三个最近邻 $B$ 原子分别属于 $\mathbf R=\mathbf 0,-\mathbf a_1,-\mathbf a_2$ 三个原胞；按原胞相位规范代入跃迁傅里叶和，逐步化简得

$$
\begin{aligned}
f(\mathbf k)&=1+e^{-i\mathbf k\cdot\mathbf a_1}+e^{-i\mathbf k\cdot\mathbf a_2}\\
&=1+e^{-3idk_x/2}\left(e^{i\sqrt3dk_y/2}+e^{-i\sqrt3dk_y/2}\right)
=1+2e^{-3idk_x/2}\cos\frac{\sqrt3dk_y}{2}.
\end{aligned}
$$

（若改用原子实空间位置相位规范的 Bloch 和，则非对角相位因子变为 $\tilde f(\mathbf k)=\sum_{j=1}^3e^{i\mathbf k\cdot\boldsymbol\delta_j}=e^{ik_xd}f(\mathbf k)$，仅相差纯相位而 $|\tilde f(\mathbf k)|=|f(\mathbf k)|$，能带色散完全相同。）

若跃迁为实数 $t_1$，在位能为 $\varepsilon_A,\varepsilon_B$：

$$
H(\mathbf k)=\begin{pmatrix}\varepsilon_A&t_1f(\mathbf k)\\
t_1f^*(\mathbf k)&\varepsilon_B\end{pmatrix},
\quad
\varepsilon_\pm=\bar\varepsilon\pm\sqrt{\Delta^2+t_1^2|f|^2},
$$

其中 $\bar\varepsilon=(\varepsilon_A+\varepsilon_B)/2$、$\Delta=(\varepsilon_A-\varepsilon_B)/2$。等价碳子格有 $\Delta=0$，且

$$
|f|^2=1+4\cos^2\frac{\sqrt3dk_y}{2}
+4\cos\frac{\sqrt3dk_y}{2}\cos\frac{3dk_x}{2}.
$$

六角第一布里渊区共有 6 个顶角，但交替的顶角互差倒格矢，每个顶角又被 3 个相邻布里渊区共享（$6\times\frac13=2$），因而==仅存在两个不等价能谷 $\mathbf K_\pm=(0,\pm\frac{4\pi}{3\sqrt3d})$，满足 $f(\mathbf K_\pm)=0$ 而两带在此接触==。令 $\mathbf k=\mathbf K_\pm+\mathbf q$ 作一阶泰勒展开：

$$
e^{-3idq_x/2}\approx 1-\frac{3id}{2}q_x,\qquad
\cos\left(\pm\frac{2\pi}{3}+\frac{\sqrt3d}{2}q_y\right)\approx-\frac12\mp\frac{3d}{4}q_y,
$$

代回得 $f(\mathbf K_\pm+\mathbf q)\approx\frac{3d}{2}(\mp q_y+iq_x)$，从而 $|f(\mathbf K_\pm+\mathbf q)|\approx\frac{3d}{2}|\mathbf q|$，==最低阶色散为线性 Dirac 锥 $\varepsilon_\pm\approx\bar\varepsilon\pm\hbar v_F|\mathbf q|$（$v_F=\frac{3|t_1|d}{2\hbar}$）==：

$$
\boxed{\varepsilon_\pm\approx\bar\varepsilon\pm\hbar v_F|\mathbf q|},
\qquad v_F=\frac{3|t_1|d}{2\hbar}.
$$

这便是 Dirac 锥。==中性石墨烯每个原胞 2 个 $p_z$ 电子恰好填满下支 $\pi$ 带，费米能级严格落在 Dirac 点上；若两子格在位能不等（$\Delta\ne 0$）则开隙 $2|\Delta|$==。两条带、两个子格并不自动意味着绝缘体；是否开隙由对称性与具体矩阵决定。

![石墨烯双子格紧束缚能带结构、六角布里渊区与狄拉克锥](../../assets/solid-state/graphene-bands.png){ width="800" }

图由上式绘制，取 $\bar\varepsilon=\Delta=0$，能量单位为 $|t_1|$：左图（a）标出六角第一布里渊区中两个不等价能谷 $\mathbf K_+,\mathbf K_-$ 与 $\Gamma\to M\to K\to\Gamma$ 路径；中图（b）给出沿该路径的 $\pi/\pi^*$ 能带（总带宽 $6|t_1|$，$M$ 处鞍点能量为 $\pm|t_1|$）；右图（c）展示一个 $K$ 点邻域的三维线性圆锥色散。

计及自旋简并 2 与谷简并 2，能量偏离 Dirac 点不超过 $|\varepsilon-\bar\varepsilon|$ 的圆锥内总态数为 $\mathcal N(\varepsilon)=\frac{2\cdot 2A}{(2\pi)^2}\pi q^2=\frac{A(\varepsilon-\bar\varepsilon)^2}{\pi(\hbar v_F)^2}$（$q=|\varepsilon-\bar\varepsilon|/(\hbar v_F)$），对能量求导即得低能线性总态密度 $D(\varepsilon)=2A|\varepsilon-\bar\varepsilon|/[\pi(\hbar v_F)^2]$。它在理想中性 Dirac 点为零；$M$ 附近的鞍点导致另一种 van Hove 奇性，不能把整个能带的 DOS 都近似为线性。

**与第一章的联系**：蜂窝结构的两原子基元在这里成为两分量轨道基底，三角布拉维格子给出 $\mathbf k$ 的周期性。结构因子决定衍射振幅，$f(\mathbf k)$ 决定本模型的子格间跃迁；二者都来自带相位求和，但分别属于不同物理量。

<!-- /course:body -->

## 本章小结

紧束缚把原胞轨道间的跃迁变成波矢依赖矩阵。轨道方向、基元和对称性共同决定色散，多个轨道不自动产生绝缘带隙。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q27,q28,q29,q62 -->

[对应练习与检查方向](exercises.md#ex-08) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第四章（三）　电子统计与运动](electron-statistics.md) · [下一单元：第四章（五）　密度泛函与自洽计算](dft.md)

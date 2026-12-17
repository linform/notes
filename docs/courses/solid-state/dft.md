---
title: 第四章（五）　密度泛函与自洽计算
description: Hartree 与 Hartree-Fock 方法，Hohenberg-Kohn 定理与 Kohn-Sham 自洽方程，总能量双计数修正，以及平面波截断能、k 点采样与赝势方法。
status: 已整理
tags:
  - 近似方法
  - 能带结构
  - 密度泛函理论
  - 自洽计算
---

# 第四章（五）　密度泛函与自洽计算

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分 Hartree、Hartree–Fock、HK 定理与 KS 辅助体系；说明总能量双计数修正，并区分自洽、数值收敛和近似误差。

    **前置知识**：量子变分、反对称波函数、泛函导数和轨道正交；先掌握能带模型。

    **原始 PPTX**：[S14 · 33 页 · 12.9 MiB](../../assets/solid-state/slides/s14.pptx){ download="固体物理（2班）4.能带理论（6）.pptx" }。

    **对照阅读**：KS 方程、平面波与赝势：MIT Lecture 8；公式来源和赝势库见原始论文及 Quantum ESPRESSO。

    **期末范围提示**：<span class="notes-badge notes-badge--ext">拓展 · 未列入本次要点</span> 本单元未出现在本次书面/口头复习要点中，正文完整保留供拓展理解，考前冲刺可优先回到[期末考点地图](review.md#exam-map)。

    [MIT 讲义 PDF](references.md#mit-dft) · [原始论文与工具](references.md#papers) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 4.22 从多电子问题到 Hartree 与 Hartree–Fock

来源：S14，第 5–15 页。

下面统一用 **Hartree 原子单位**：$\hbar=m_e=e=4\pi\varepsilon_0=1$，长度单位为 Bohr 半径 $a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}\approx 0.529\,\text{Å}$，能量单位为 Hartree（$1\,\mathrm{Ha}=\frac{\hbar^2}{m_ea_0^2}=2\,\mathrm{Ry}\approx 27.21\,\mathrm{eV}$）。固定离子位置后，

$$
H_e=\sum_i\left[-\frac12\nabla_i^2+v_{\mathrm{ext}}(\mathbf r_i)\right]
+\sum_{i<j}\frac1{|\mathbf r_i-\mathbf r_j|},
\qquad
v_{\mathrm{ext}}(\mathbf r)=-\sum_I\frac{Z_I}{|\mathbf r-\mathbf R_I|}.
$$

核—核能 $E_{II}$ 对固定结构是常量，比较结构总能量时仍须加入。多电子波函数依赖 $3N_e$ 个空间变量及自旋；哪怕每个空间坐标仅离散取 10 个格点，100 个电子的多体波函数就需要 $10^{300}$ 个网格数值，呈现严重的**维数灾难**。这里的困难来自多电子相关，不能仅靠使用一个原胞完全消除。

**独立电子不等于可把电子当作可区分粒子。** 若忽略反对称性直接取 Hartree 乘积试探波函数 $\Psi_H(x_1,\dots,x_{N_e})=\prod_{i=1}^{N_e}\phi_i(x_i)$，无法满足泡利不相容原理；正确形式需用正交自旋轨道构成反对称 Slater 行列式：

$$
\Psi=\frac1{\sqrt{N_e!}}\det[\phi_i(x_j)],
$$

$x_j=(\mathbf r_j,\sigma_j)$ 包含空间和自旋。以两电子 Slater 行列式 $\Psi(x_1,x_2)=\frac1{\sqrt2}[\phi_1(x_1)\phi_2(x_2)-\phi_2(x_1)\phi_1(x_2)]$ 计算库仑排斥期望值，立刻分出直接库仑积分 $J_{12}$ 与负号相减的交换积分 $K_{12}$：

$$
\left\langle\Psi\left|\frac1{|\mathbf r_1-\mathbf r_2|}\right|\Psi\right\rangle
=J_{12}-K_{12},
$$

其中 $J_{12}=\iint\frac{|\phi_1(x_1)|^2|\phi_2(x_2)|^2}{|\mathbf r_1-\mathbf r_2|}\,dx_1\,dx_2$、$K_{12}=\iint\frac{\phi_1^*(x_1)\phi_2^*(x_2)\phi_2(x_1)\phi_1(x_2)}{|\mathbf r_1-\mathbf r_2|}\,dx_1\,dx_2$（同自旋才非零）。仅对固定非相互作用单电子哈密顿量，多体能量才直接是所占轨道本征值之和。

Hartree 方法将排斥平均为总密度产生的静电势：

$$
v_H[n](\mathbf r)=\int\frac{n(\mathbf r')}{|\mathbf r-\mathbf r'|}d\mathbf r',
\qquad
E_H[n]=\frac12\iint\frac{n(\mathbf r)n(\mathbf r')}{|\mathbf r-\mathbf r'|}d\mathbf r\,d\mathbf r'.
$$

因 $\int n v_H=2E_H$，直接把每个电子受到的 Hartree 势能相加会重复计数。用完整密度还会引入电子与自身电荷分布作用的**自作用误差**，需要在相应理论中处理。

Hartree–Fock（HF）在单 Slater 行列式中变分，自动包含同自旋交换。交换算符为非局域积分算符，对**同自旋**占据轨道求和（显式包含自旋正交因子 $\delta_{\sigma_i\sigma_j}$）：

$$
(\hat v_x\phi_i)(\mathbf r)=
-\sum_{j\in\mathrm{occ}}\delta_{\sigma_i\sigma_j}\,\phi_j(\mathbf r)
\int\frac{\phi_j^*(\mathbf r')\phi_i(\mathbf r')}{|\mathbf r-\mathbf r'|}d\mathbf r'.
$$

它不能一般写成仅依赖当前位置的乘法势。当 $j=i$ 时，$\delta_{\sigma_i\sigma_i}=1$ 使交换项恰好与 Hartree 项中的 $i=j$ 项严格抵消（$J_{ii}-K_{ii}=0$），因此 **HF 严格无自作用**。物理上，HF 的反对称性在同自旋电子周围挖出了降低相遇概率的**费米（交换）空穴**，但因受限于单 Slater 行列式，缺少异自旋（以及部分同自旋）电子相互避让形成的**库仑（相关）空穴**；不能把「HF 不含相关能」解释为两个电子的位置完全统计独立。

## 4.23 密度泛函与 Hohenberg–Kohn 定理

来源：S14，第 16–18 页。

普通函数输入数值并输出数值；泛函输入整个函数并输出一个数。例如 $F[g]=\int_0^2g(x)dx$，输入 $g(x)=3x^2$ 后输出 8。泛函导数 $\frac{\delta F}{\delta n(\mathbf r)}$ 由一阶变分定义：

$$
\delta F[n]=\int\frac{\delta F}{\delta n(\mathbf r)}\delta n(\mathbf r)\,d\mathbf r,
$$

例如 Hartree 能量变分 $\delta E_H=\int v_H(\mathbf r)\delta n(\mathbf r)\,d\mathbf r$ 立即给出 $\frac{\delta E_H}{\delta n(\mathbf r)}=v_H(\mathbf r)$。电子密度 $n(\mathbf r)$ 是非负的**粒子数密度**，满足 $\int n=N_e$；电荷密度则为 $-en$。

在固定电子数和相互作用、通常非简并基态的条件下，**HK 第一定理**表明：基态密度确定外势，至多相差一个加法常数，从而确定哈密顿量与基态性质。**反证法思路**极为简洁：假设相差超过常数的两个外势 $v_1(\mathbf r),v_2(\mathbf r)$（对应哈密顿量 $\hat H_1,\hat H_2$ 与非简并基态 $|\Psi_1\rangle\ne|\Psi_2\rangle$）给出同一基态密度 $n(\mathbf r)$，由变分原理严格不等式得

$$
E_1=\langle\Psi_1|\hat H_1|\Psi_1\rangle
<\langle\Psi_2|\hat H_1|\Psi_2\rangle
=\langle\Psi_2|\hat H_2+\hat V_1-\hat V_2|\Psi_2\rangle
=E_2+\int\big[v_1(\mathbf r)-v_2(\mathbf r)\big]n(\mathbf r)\,d\mathbf r.
$$

将下标 $1\leftrightarrow 2$ 对调得到 $E_2<E_1+\int[v_2(\mathbf r)-v_1(\mathbf r)]n(\mathbf r)\,d\mathbf r$；两式相加即出现矛盾 $E_1+E_2<E_1+E_2$。定理并不表示只看一张密度图就能直接读出所有激发能。

定义与外势无关的普适泛函 $F[n]=\langle\Psi[n]|\hat T+\hat V_{ee}|\Psi[n]\rangle=T[n]+V_{ee}[n]$ 后，能量泛函写作

$$
E_v[n]=F[n]+\int v_{\mathrm{ext}}(\mathbf r)n(\mathbf r)d\mathbf r.
$$

**HK 第二定理**给出密度变分原理：对适当可表示、归一化的允许试探密度 $n(\mathbf r)$（对应基态 $|\Psi[n]\rangle$），由 Rayleigh–Ritz 原理立即得

$$
E_v[n]=\langle\Psi[n]|\hat H|\Psi[n]\rangle\ge\langle\Psi_0|\hat H|\Psi_0\rangle=E_0,
$$

即

$$
\boxed{E_v[n]\ge E_0},\qquad \min_nE_v[n]=E_0.
$$

基态密度取等号，简并情形需相应处理，不能一律写成严格大于。难点是精确的 $F[n]$ 未知：定理在形式上精确，实际计算的误差来自泛函近似及数值处理等环节。

## 4.24 Kohn–Sham 分解与总能量

来源：S14，第 19–22 页；对照 MIT OCW 的 KS 总能量写法。

直接用密度的显式泛函近似动能 $T[n]$（如 Thomas–Fermi 模型）误差很大，因为动能占总能量的主导部分。Kohn 与 Sham 引入具有相同基态密度的辅助非相互作用体系，将其单粒子动能 $T_s[n]$ 与经典静电排斥 $E_H[n]$ 显式分离出来，把较小且复杂的量子修正集中到交换关联泛函 $E_{xc}[n]\equiv(T[n]-T_s[n])+(V_{ee}[n]-E_H[n])$ 中：

$$
\boxed{E[n]=T_s[n]+\int n v_{\mathrm{ext}}\,d\mathbf r+E_H[n]+E_{xc}[n]+E_{II}}.
$$

这里 $E_{xc}$ 不仅包含交换，还包含真实相互作用体系与辅助体系的动能差及其余关联修正。本文使用自旋轨道及占据 $0\le f_i\le1$：

$$
n(\mathbf r)=\sum_i f_i|\phi_i(\mathbf r)|^2,\quad
T_s=\sum_i f_i\left\langle\phi_i\left|-\frac{\nabla^2}2\right|\phi_i\right\rangle.
$$

若用不分自旋的空间轨道，需相应改为最大占据 2，避免再重复计入自旋简并。周期晶体的 $i$ 包含能带、$\mathbf k$ 和自旋，使用 BZ 权重时要保持每原胞／全晶体的归一化一致。

引入 Lagrange 乘子 $f_i\varepsilon_i$ 施加轨道归一化约束，对轨道 $\phi_i^*(\mathbf r)$ 变分 $\delta\big(E[n]-\sum_i f_i\varepsilon_i[\int|\phi_i|^2d\mathbf r-1]\big)=0$，利用链式法则 $\frac{\delta E}{\delta\phi_i^*(\mathbf r)}=f_i\big[-\frac{\nabla^2}{2}+v_{\mathrm{ext}}+v_H[n]+v_{xc}[n]\big]\phi_i(\mathbf r)$，即得局域 KS 方程：

$$
\boxed{\left[-\frac{\nabla^2}2+v_{\mathrm{ext}}+v_H[n]+v_{xc}[n]\right]\phi_i
=\varepsilon_i\phi_i},\qquad
v_{xc}(\mathbf r)=\frac{\delta E_{xc}}{\delta n(\mathbf r)}.
$$

外势在前文已定义为电子—核吸引的负势，因此总能量中写 **$+\int n v_{\mathrm{ext}}$**，不能再额外加一个负号。$v_{xc}$ 是泛函导数，一般不是普通数值函数的偏导。（本文以 $\varepsilon_i$ 记 KS 单粒子本征值，以与下节单粒子平均交换关联能量密度 $\epsilon_{xc}$ 区分。）

将 KS 方程左乘 $f_i\phi_i^*$ 积分并对占据轨道求和，结合 $\int n v_H=2E_H$ 得

$$
\sum_i f_i\varepsilon_i
=T_s[n]+\int n v_{\mathrm{ext}}\,d\mathbf r+\int n v_H\,d\mathbf r+\int n v_{xc}\,d\mathbf r
=T_s[n]+\int n v_{\mathrm{ext}}\,d\mathbf r+2E_H[n]+\int n v_{xc}\,d\mathbf r.
$$

从中解出 $T_s+\int n v_{\mathrm{ext}}$ 代回 $E[n]$ 表达式，即得扣除双计数后的总能量公式：

$$
\boxed{E_{\mathrm{tot}}=\sum_i f_i\varepsilon_i-E_H[n]
+E_{xc}[n]-\int n(\mathbf r)v_{xc}(\mathbf r)d\mathbf r+E_{II}}.
$$

**KS 本征值之和不是总能量。** 上式消除 Hartree 重复计数，并把本征值和中出现的 $\int n v_{xc}$ 换回能量泛函 $E_{xc}$。该写法针对局域 KS 方程；使用非局域杂化交换、赝势等时要按相应实现处理能量项。

## 4.25 交换关联近似、自洽与平面波赝势

来源：S14，第 21–28 页。

| 层次 | 采用的信息 | 例子与注意事项 |
| --- | --- | --- |
| LDA | 局域密度，对照均匀电子气 | $E_{xc}^{\mathrm{LDA}}=\int n\epsilon_{xc}^{\mathrm{unif}}(n)d\mathbf r$，$v_{xc}^{\mathrm{LDA}}=\epsilon_{xc}^{\mathrm{unif}}(n)+n\frac{d\epsilon_{xc}^{\mathrm{unif}}}{dn}$ |
| GGA | 密度及其梯度 | 如 PBE；含梯度时要进行泛函变分 |
| meta-GGA | 再引入动能密度等信息 | 如 SCAN；实现与数值收敛需额外关注 |
| 杂化泛函 | 混合部分非局域 HF 交换 | 如 PBE0、B3LYP，通常属于广义 KS 框架 |

不是名称越复杂就对所有材料越准确。特别注意即使在最简单的 LDA 下，由于多出导数项 $n\frac{d\epsilon_{xc}^{\mathrm{unif}}}{dn}$，仍有 $\int nv_{xc}\,d\mathbf r=E_{xc}+\int n^2\frac{d\epsilon_{xc}^{\mathrm{unif}}}{dn}\,d\mathbf r\ne E_{xc}$，因此不可在总能量中省去交换关联双计数修正。比较结果前应明确泛函、自旋状态、结构和数值收敛条件。

自洽场（SCF）的逻辑闭环为

$$
n^{(j)}\ \longrightarrow\ (v_H,v_{xc})\ \longrightarrow\ H_{\mathrm{KS}}
\ \longrightarrow\ (\varepsilon_i,\phi_i,f_i)\ \longrightarrow\ n_{\mathrm{out}}^{(j)}.
$$

给定离子与初始密度，先由 Poisson 方程 $\nabla^2v_H=-4\pi n$ 求静电势（在倒空间平面波下直接化为代数关系 $v_H(\mathbf G)=\frac{4\pi n(\mathbf G)}{|\mathbf G|^2}$，$\mathbf G\ne\mathbf 0$），解 KS 方程，再按电子数填充更新密度。简单混合可写为

$$
n^{(j+1)}=(1-\alpha)n^{(j)}+\alpha n_{\mathrm{out}}^{(j)},\qquad0<\alpha\le1.
$$

检查密度残差、能量变化和电子数，而不是只看某一次本征值是否稳定。SCF 的非线性来自势依赖于待求密度；混合不当会振荡或收敛到不同亚稳态。周期带电体系的 Poisson 零模、补偿背景等还需专门处理。

![密度泛函理论 Kohn-Sham 自洽场迭代闭环流程图](../../assets/solid-state/kohn-sham-scf.png)

晶体中的周期 KS 势同样可以用 Bloch 定理和平面波中心方程处理。在 Hartree 原子单位下通常以

$$
\frac12|\mathbf k+\mathbf G|^2\le E_{\mathrm{cut}}
\quad\text{（SI 制下左侧为 }\frac{\hbar^2|\mathbf k+\mathbf G|^2}{2m_e}\text{）}
$$

截断平面波基底。由于价电子波函数必须与原子内层芯轨道（如 Si 的 $1s,2s$ 态）严格正交，全电子价轨道在原子核附近不可避免地剧烈振荡并出现多个径向节点；叠加奇异的 $-Z/r$ 库仑势，需要极大数量的平面波（极高 $E_{\mathrm{cut}}$）才能分辨这些近核振荡。**赝势方法**冻结化学惰性的芯电子，在截断半径 $r_c$ 内用平滑无节点的赝势与赝轨道替代真实核区，同时要求在成键区 $r\ge r_c$ 处赝势与赝轨道和全电子解**严格重合**，从而保留目标能区的散射与成键性质。

![平面波 DFT 中的赝势思想：势场平滑化与价轨道去节点](../../assets/solid-state/pseudopotential.png){ width="750" }

左图（a）对比 $r\to 0$ 发散的全电子势 $V_{\mathrm{AE}}(r)\sim -Z/r$ 与在截断半径 $r_c$ 内平滑化的赝势 $V_{\mathrm{PS}}(r)$；右图（b）以 Si $3s$ 径向波函数 $u_{3s}(r)=rR(r)$ 为例，展示因正交于 $1s/2s$ 芯态而剧烈振荡的全电子轨道与无节点赝轨道在 $r\ge r_c$ 处严格重合，并对比模守恒赝势（NCPP）、超软赝势（USPP）与投影缀加波（PAW）的构造特点。

实际计算至少分别检验 $E_{\mathrm{cut}}$、电荷密度截止、$k$ 网格和目标性质的收敛，不能用一次 SCF 收敛替代基组／BZ 积分收敛。赝势还要检查价电子配置、相对论／自旋处理、泛函兼容性与可迁移性；可参考 [Quantum ESPRESSO 官方赝势说明](https://pseudopotentials.quantum-espresso.org/)。

## 4.26 怎样理解计算出的“能带”

来源：S14，第 24、29–33 页，结合本章模型的适用范围。

| 方法／概念 | 主要输入与所得结果 | 能回答的问题与限制 |
| --- | --- | --- |
| 近自由电子 | 弱周期势的傅里叶分量 | 哪些平面波耦合、何处出现局部分裂 |
| 紧束缚 | 在位能、轨道与跃迁 | 轨道如何展宽、杂化、形成 Dirac 点等 |
| KS DFT | 离子、电子数、交换关联近似及数值设置 | 自洽基态密度、总能量与辅助单电子能谱 |

Bloch 定理是周期性的结论，不是额外的弱势或强束缚近似。NFE 与 TB 是选择不同基底、保留不同物理过程的模型；DFT 则处理有效势从何而来及多电子基态能量如何近似计算。

[KS 轨道](https://doi.org/10.1103/PhysRev.140.A1133)是构造基态密度的辅助对象，其所有本征值不能直接等同于实验加／减电子的准粒子能量。基本带隙定义为从体系移走一个电子的电离能 $I=E(N_e-1)-E(N_e)$ 与加入一个电子的电子亲和能 $A=E(N_e)-E(N_e+1)$ 之差；在精确局域 KS 框架下，由于交换关联势在整数电子数处存在[导数不连续修正](https://doi.org/10.1103/PhysRevLett.51.1888) $\Delta_{xc}$，基本带隙与 KS 单粒子带隙满足

$$
E_g^{\mathrm{fund}}=I-A=E_g^{\mathrm{KS}}+\Delta_{xc}.
$$

因此基本带隙 $I-A$、KS 带隙和含激子效应的光学吸收边是三个不同物理量。常用 LDA/GGA 常低估半导体基本带隙，但不能把这一趋势当作所有材料的严格误差公式。使用模型带隙时也要先问清比较的是哪一个量。

课件最后介绍了激光驱动相变、高次谐波、超快自旋等研究方向。这些作为学习动机保留；实际研究涉及实时电子动力学、TDDFT、电子—核运动等扩展，不能仅凭本节静态基态 KS 方程完成。复习时优先掌握“变分泛函—有效势—自洽密度—总能量”的主线，再阅读研究实例。

<!-- /course:body -->

## 本章小结

KS 方程通过密度构造有效势并迭代到自洽。本征值求和不是总能量；数值收敛也不能消除泛函和赝势的近似误差。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q30,q31,q32 -->

[对应练习与检查方向](review.md#q30) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第四章（四）　紧束缚与石墨烯](tight-binding.md) · [下一单元：第五章　金属电子论](free-electron-metals.md)

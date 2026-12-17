---
title: 第三章　晶格振动
description: 一维单原子与双原子链色散关系，三维动力学矩阵与简正坐标，声子量子化、热膨胀及爱因斯坦与德拜热容模型。
status: 已整理
tags:
  - 布里渊区
  - 色散关系
  - 声子
  - 态密度
  - 热容
---

# 第三章　晶格振动

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：从一维链方程推导色散并检查长波与区边界极限；正确数模式，解释声子和爱因斯坦、德拜热容模型。

    **期末考查重点**：简谐近似与 BvK 周期性边界条件、格波色散关系与长短波极限、声学/光学支物理图像及支数计数（$d$ 维每胞 $s$ 原子共 $ds$ 支）、简正坐标物理意义、声子性质与平均声子数/平均能量、声子测量方法（中子/拉曼/布里渊）与典型非简谐效应（热膨胀、U 过程热导）、三种固体热容理论区别与联系、爱因斯坦模型与德拜模型的基本假设/高低温极限/不足；**重点计算**：一维单/双原子链色散、声速、态密度、德拜截止频率与热容推导。

    **前置知识**：牛顿方程、简谐振子、复指数与玻色分布；倒格子见第一章。

    **原始 PPTX**：[S6 · 47 页 · 7.4 MiB](../../assets/solid-state/slides/s06.pptx){ download="固体物理（2班）3.晶格振动（1） (1).pptx" }；[S7 · 40 页 · 6.9 MiB](../../assets/solid-state/slides/s07.pptx){ download="固体物理（2班）3.晶格振动（2）.pptx" }；[S8 · 44 页 · 9.9 MiB](../../assets/solid-state/slides/s08.pptx){ download="固体物理（2班）3.晶格振动（3）.pptx" }。

    **对照阅读**：一维链与量子化：Tong 第 4 章；热容：Simon 的 Specific Heat 相关章节。

    [期末考点地图](review.md#exam-map) · [声子计算套路](review.md#calc-patterns) · [Tong 全文与分章 PDF](references.md#tong) · [Simon 官方全文 PDF](references.md#simon) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 3.1 简谐近似与一维单原子链

来源：S6，第 3–23、39 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

本节每个原子质量为 $m$，相邻平衡间距及原胞长度都为 $a$，仅保留最近邻相互作用。第 $\ell$ 个原子坐标为 $x_\ell=\ell a+u_\ell$。

把相邻原子的势能在平衡处展开，==忽略常数并保留二阶（简谐近似）==：

$$
\phi(a+u_{\ell+1}-u_\ell)
\approx\phi(a)+\frac12\beta(u_{\ell+1}-u_\ell)^2,
\quad\beta=\phi''(a).
$$

这里 $\phi'(a)=0$ 是无预应力的最近邻链模型的假设；一般晶体只要求总力在平衡处为零。

对整条链求和得简谐总势能 $U_{\mathrm{harm}}=\frac12\beta\sum_n(u_{n+1}-u_n)^2$。由 $F_\ell=-\partial U_{\mathrm{harm}}/\partial u_\ell$ 得第 $\ell$ 个原子的牛顿运动方程：

$$
m\ddot u_\ell=\beta(u_{\ell+1}-u_\ell)-\beta(u_\ell-u_{\ell-1})=\beta(u_{\ell+1}+u_{\ell-1}-2u_\ell).
$$

因为晶格具有离散平移不变性，各格点运动只差一个布洛赫相位因子，故试解行波 $u_\ell=Ae^{i(q\ell a-\omega t)}$。代入并消去共同因子 $Ae^{i(q\ell a-\omega t)}$，利用 $e^{iqa}+e^{-iqa}-2=2(\cos qa-1)=-4\sin^2(qa/2)$，得

$$
-m\omega^2=\beta(e^{iqa}+e^{-iqa}-2)
=-4\beta\sin^2\frac{qa}{2},
$$

$$
\boxed{\omega(q)=2\sqrt{\frac\beta m}\left|\sin\frac{qa}{2}\right|}.
$$

实际位移取复数解的实部。非负频率必须保留绝对值，或先明确只讨论 $q\ge0$。

## 3.2 波矢、模式数量与传播速度

来源：S6，第 12–23 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

==Born–von Kármán 周期边界条件 $u_{\ell+N_c}=u_\ell$== 给出

$$
e^{iqN_ca}=1,\qquad q=\frac{2\pi j}{N_ca},\qquad \Delta q=\frac{2\pi}{N_ca}.
$$

取第一布里渊区 $-\pi/a\le q<\pi/a$（总长度 $L_q=2\pi/a$），==独立波矢数为 $L_q/\Delta q=N_c$，恰好等于一维单原子链的自由度数==。两端点相差倒格矢 $2\pi/a$，不能重复计数。

由于原子只存在于离散位置 $x_\ell=\ell a$，有 $e^{i(q+2\pi/a)\ell a}=e^{iq\ell a}$，因此 $q$ 与 $q+G$ 在所有实体格点上给出完全相同的原子位移（**混叠等价性**）。分立波矢来自有限尺寸和周期边界，属于经典结果；模式能量的量子化是另一件事。

相速度 $v_p=\omega/q$，群速度 $v_g=d\omega/dq$。对正波矢区间 $0<q\le\pi/a$：

$$
v_p=\frac{2}{q}\sqrt{\frac\beta m}\sin\frac{qa}{2},\qquad
v_g=a\sqrt{\frac\beta m}\cos\frac{qa}{2}.
$$

| 极限 | 频率 | 振动与传播 |
| --- | --- | --- |
| $q\to0$ | $\omega\approx v_s\lvert q\rvert$，$v_s=a\sqrt{\beta/m}$ | 相邻原子近同相，成为连续弹性声波（对应宏观弹性模量 $v_s=\sqrt{Y/\rho}$，其中线密度 $\rho=m/a$、一维模量 $Y=\beta a$） |
| $\lvert q\rvert=\pi/a$ | $\omega_{\max}=2\sqrt{\beta/m}$ | 波长 $\lambda=2a$ 满足一维布拉格反射，相邻原子反相形成驻波：群速度 $v_g=0$，但相速度 $v_p=\frac{2}{\pi}v_s\ne0$ |

==区边界的群速度为零（能量不再传播），但原子仍在以最高频率反相剧烈振动==。用第一布里渊区波矢代表定义波长时，最短物理波长为 $2a$。

![一维单原子链声子色散与离散晶格波矢混叠等价性](../../assets/solid-state/phonon-1d-aliasing.png)

依据 S6 第 12–23 页绘制：左栏对比离散链色散与长波弹性声速线 $v_s|q|$；右栏直观展示波矢 $q$ 与 $q+2\pi/a$ 在所有离散格点上给出完全一致的原子位移。

## 3.3 一维双原子链

来源：S6，第 24–32、40–47 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

本节严格沿用课件记号：**最近邻间距**为 $a$，原胞长度为 $2a$，质量 $m$（偶格点 $2\ell$、振幅 $A$）与 $M$（奇格点 $2\ell+1$、振幅 $B$）交替排列，且 $M>m$，力常数均为 $\beta$。（提醒：Kittel 与 Tong 等教材常把**原胞长**记作 $a$，此时区边界写作 $\pm\pi/a$、色散根号内写 $\sin^2(qa/2)$，与本节完全等价。）本节约定下第一布里渊区为

$$
-\frac\pi{2a}\le q<\frac\pi{2a}.
$$

两条耦合牛顿方程为

$$
\begin{aligned}
m\ddot u_{2\ell}&=\beta(u_{2\ell+1}+u_{2\ell-1}-2u_{2\ell}),\\
M\ddot u_{2\ell+1}&=\beta(u_{2\ell+2}+u_{2\ell}-2u_{2\ell+1}).
\end{aligned}
$$

代入行波试解

$$
u_{2\ell}=Ae^{i(2\ell aq-\omega t)},\qquad
u_{2\ell+1}=Be^{i((2\ell+1)aq-\omega t)},
$$

利用 $e^{iqa}+e^{-iqa}=2\cos(qa)$，得齐次线性方程组：

$$
\begin{pmatrix}
2\beta-m\omega^2&-2\beta\cos(qa)\\
-2\beta\cos(qa)&2\beta-M\omega^2
\end{pmatrix}
\begin{pmatrix}A\\B\end{pmatrix}=0.
$$

非零解要求行列式为零，展开并利用 $4\beta^2[1-\cos^2(qa)]=4\beta^2\sin^2(qa)$ 得

$$
mM\omega^4-2\beta(m+M)\omega^2+4\beta^2\sin^2(qa)=0.
$$

解关于 $\omega^2$ 的二次方程得两条色散支：

$$
\boxed{
\omega_\pm^2(q)=\beta\left(\frac1m+\frac1M\right)
\pm\beta\sqrt{\left(\frac1m+\frac1M\right)^2
-\frac4{mM}\sin^2(qa)}
}.
$$

==减号为声学支，正号为光学支，每支含 $N_c$ 个模式，总共 $2N_c$ 个==，等于这个一维模型的自由度数。

**长波与区边界极限推导**：

- **$q\to0$**：$\sin(qa)\approx qa$，对根号用 $\sqrt{1-\epsilon}\approx1-\frac\epsilon2$ 展开：
    - 声学支：$\omega_-^2\approx\frac{2\beta}{m+M}(qa)^2\implies\omega_-\approx a\sqrt{\frac{2\beta}{M+m}}|q|$；代回第一行方程得 $B/A=(2\beta-m\omega^2)/(2\beta\cos qa)\to+1$，轻重原子同相平动。
    - 光学支：$\omega_+^2(0)=2\beta\left(\frac1m+\frac1M\right)=\frac{2\beta}{\mu}$（等价于约化质量 $\mu=\frac{mM}{m+M}$ 受两侧双弹簧 $2\beta$ 恢复力）；代回第一行得 $B/A\to-m/M$，即 ==$mA+MB=0$，原胞质心静止==，轻原子振幅为重原子的 $M/m$ 倍。
- **$|q|=\pi/(2a)$**：$\cos(qa)=0$，耦合矩阵直接变为对角阵，两套子格完全解耦！
    - 声学支：$\omega_-=\sqrt{2\beta/M}$，$A=0,B\ne0$（轻原子 $m$ 静止，重原子 $M$ 在两静止邻原子间以等效劲度 $2\beta$ 独立反相振动）；
    - 光学支：$\omega_+=\sqrt{2\beta/m}$，$B=0,A\ne0$（重原子 $M$ 静止，轻原子 $m$ 独立反相振动）。

| 情形 | 声学支（$\omega_-$） | 光学支（$\omega_+$） |
| --- | --- | --- |
| $q\to0$ | $\omega_-\approx a\sqrt{2\beta/(M+m)}\lvert q\rvert$；$B/A\to+1$ | $\omega_+(0)=\sqrt{2\beta(1/m+1/M)}$；$B/A\to-m/M$ |
| $\lvert q\rvert=\pi/(2a)$ | $\omega_-=\sqrt{2\beta/M}$；轻原子 $m$ 静止、重原子 $M$ 振动 | $\omega_+=\sqrt{2\beta/m}$；重原子 $M$ 静止、轻原子 $m$ 振动 |

两支之间的频率禁带为

$$
\sqrt{2\beta/M}<\omega<\sqrt{2\beta/m}.
$$

当 $m=M$ 时，根号化为 $\frac{2}{m}|\cos(qa)|$，得 $\omega_-=2\sqrt{\beta/m}|\sin(qa/2)|$、$\omega_+=2\sqrt{\beta/m}|\cos(qa/2)|$（对 $q\in[0,\pi/(2a)]$），禁带闭合——这正是把单原子链原胞人为加倍为 $2a$ 后将 $[\pi/(2a),\pi/a]$ 折回第一布里渊区的**区折叠**结果。

![一维双原子链声子色散曲线（声学支与光学支）及特征振动模式](../../assets/solid-state/diatomic-dispersion.png)

依据 S6 第 26–27 页重绘：横轴边界为 $\pm\pi/(2a)$（$a$ 为最近邻间距），灰虚线为等均质量 $\bar m=(M+m)/2$ 区折叠对照（长波端与声学支相切），两支在区边界均满足水平切线 $d\omega/dq=0$；右栏按 $A$（轻 $m$）、$B$（重 $M$）给出四个特征波矢处的相对振动模式。

光学支的名称来自极性晶体中的相对离子位移可产生振荡偶极，从而与光耦合。光学模是否红外活性或 Raman 活性，仍取决于对称性与选择定则。

## 3.4 三维晶体、动力学矩阵与简正坐标

来源：S6，第 33–37 页；S7，第 4–16、38–40 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

三维晶体有 $N_c$ 个原胞，每胞 $s$ 个原子。==每个波矢有 $3s$ 条振动支，其中 3 条声学支、$3s-3$ 条光学支，总模式数为 $3sN_c=3N_{\mathrm{at}}$==。

在高对称方向或近各向同性极限下，声学模可分为 1 条纵向 LA 和 2 条横向 TA；一般方向上极化可能混合。

令 $u_{\kappa\alpha}(\mathbf R)$ 为第 $\mathbf R$ 原胞内第 $\kappa$ 个原子沿笛卡尔方向 $\alpha\in\{x,y,z\}$ 的位移（为避免与前文力常数 $\beta$ 混淆，本节用 $\alpha,\alpha'$ 标示坐标分量）。在平衡位置作二阶泰勒展开得简谐势能 $U_{\mathrm{harm}}=\frac12\sum_{\mathbf R\kappa\alpha,\mathbf R'\kappa'\alpha'}\Phi_{\kappa\alpha,\kappa'\alpha'}(\mathbf R,\mathbf R')u_{\kappa\alpha}(\mathbf R)u_{\kappa'\alpha'}(\mathbf R')$，其中力常数矩阵为

$$
\Phi_{\kappa\alpha,\kappa'\alpha'}(\mathbf R,\mathbf R')
=\left.\frac{\partial^2U}
{\partial u_{\kappa\alpha}(\mathbf R)\partial u_{\kappa'\alpha'}(\mathbf R')}\right|_{u=0}.
$$

由晶格平移不变性，$\Phi(\mathbf R,\mathbf R')=\Phi(\mathbf 0,\mathbf R'-\mathbf R)$ 仅依赖相对格矢。写出牛顿方程 $m_\kappa\ddot u_{\kappa\alpha}(\mathbf R)=-\sum_{\mathbf R'\kappa'\alpha'}\Phi_{\kappa\alpha,\kappa'\alpha'}(\mathbf R,\mathbf R')u_{\kappa'\alpha'}(\mathbf R')$，并引入**质量加权**平面波试解 $u_{\kappa\alpha}(\mathbf R)=\frac{1}{\sqrt{m_\kappa}}\xi_{\kappa\alpha}(\mathbf q)e^{i(\mathbf q\cdot\mathbf R-\omega t)}$，即可消去不同原子的质量差异，把运动方程化为厄米矩阵本征值问题：

$$
D(\mathbf q)\vec{\xi}_{\mathbf q\nu}
=\omega_{\mathbf q\nu}^2\vec{\xi}_{\mathbf q\nu},
$$

其中采用胞相位 $e^{i\mathbf q\cdot\mathbf R}$ 约定时，**动力学矩阵**为

$$
D_{\kappa\alpha,\kappa'\alpha'}(\mathbf q)
=\frac1{\sqrt{m_\kappa m_{\kappa'}}}
\sum_{\mathbf R}\Phi_{\kappa\alpha,\kappa'\alpha'}(\mathbf 0,\mathbf R)
e^{i\mathbf q\cdot\mathbf R}.
$$

质量加权因子 $1/\sqrt{m_\kappa m_{\kappa'}}$ 保证 $D(\mathbf q)$ 是 $3s\times3s$ **厄米矩阵**（$D^\dagger(\mathbf q)=D(\mathbf q)$），从而保证本征值 $\omega_{\mathbf q\nu}^2$ 严格为实数、不同分支的极化本征矢 $\vec{\xi}_{\mathbf q\nu}$ 彼此正交完备。把基元位置 $\vec{\tau}_\kappa$ 也放入相位（原子相位约定，如 3.3 节所用的 $e^{i(2\ell+1)qa}$）只相当于对 $D(\mathbf q)$ 作对角幺正变换，改变本征矢相对相位，但不改变频率谱。

对应复简正坐标及其逆变换为

$$
Q_{\mathbf q\nu}=\frac1{\sqrt{N_c}}
\sum_{\mathbf R,\kappa,\alpha}
\sqrt{m_\kappa}\,\xi_{\kappa\alpha}^*(\mathbf q\nu)
u_{\kappa\alpha}(\mathbf R)e^{-i\mathbf q\cdot\mathbf R},
\qquad
u_{\kappa\alpha}(\mathbf R)=\frac1{\sqrt{N_cm_\kappa}}
\sum_{\mathbf q\nu}\xi_{\kappa\alpha}(\mathbf q\nu)
Q_{\mathbf q\nu}e^{i\mathbf q\cdot\mathbf R}.
$$

自由度由「原胞、原子、方向」改用「波矢、分支」描述，总数不变。因为实位移满足 $u^*=u$，必有 $Q_{-\mathbf q\nu}=Q_{\mathbf q\nu}^*$（适当选定相位约定）；将每对 $\pm\mathbf q$ 组合为两个独立的实简正坐标 $Q_{\mathbf q\nu}^{(1)}=\frac{1}{\sqrt2}(Q_{\mathbf q\nu}+Q_{\mathbf q\nu}^*)$、$Q_{\mathbf q\nu}^{(2)}=\frac{1}{i\sqrt2}(Q_{\mathbf q\nu}-Q_{\mathbf q\nu}^*)$，且质量已吸收进 $\sqrt{m_\kappa}u$（$Q_j$ 量纲为 $\sqrt{\mathrm{质量}}\times\mathrm{长度}$），哈密顿量立化为 ==$3N_{\mathrm{at}}$ 个彼此独立的一维单位质量谐振子之和==：

$$
H=\frac12\sum_j(P_j^2+\omega_j^2Q_j^2).
$$

**为何必有 3 条声学支与 $3s-3$ 条光学支？** 整块晶体沿任意方向 $\alpha'$ 整体刚性平移（所有 $u_{\kappa'\beta'}(\mathbf R')=c\delta_{\beta'\alpha'}$）对任意原子沿任意方向 $\alpha$ 均不产生恢复力，由此导出**声学求和规则** $\sum_{\mathbf R'\kappa'}\Phi_{\kappa\alpha,\kappa'\alpha'}(\mathbf 0,\mathbf R')=0$；代入 $\mathbf q=\mathbf 0$ 的动力学矩阵立知，对应三维整体平移的 3 个模式必有 $\omega=0$（即 3 条声学支），其余 $3s-3$ 个模式在 $\mathbf q=\mathbf 0$ 处频率非零（光学支）。若计算中出现 $\omega^2<0$（虚频），则说明所选参考晶格在该位移方向动力学不稳定，可能发生结构相变。

!!! exam "考点聚焦：声子色散计算要点与声学/光学支计数"
    - **一维单/双原子链极限与驻波**：
        - **长波极限（$q\to0$）**：单原子链与双原子链声学支均满足相邻原子**同相运动**，线性色散 $\omega=v_s|q|$（单原子链 $v_s=a\sqrt{\beta/m}$；最近邻间距为 $a$、原胞长为 $2a$ 的双原子链 $v_s=a\sqrt{2\beta/(M+m)}$）；双原子链光学支则**原胞质心不动、反相振动**（$mA+MB=0$），截距频率 $\omega_O=\sqrt{2\beta/\mu}$（约化质量 $\mu=\frac{mM}{m+M}$）。
        - **短波区边界**：单原子链 $|q|=\pi/a$ 处 $\omega_{\max}=2\sqrt{\beta/m}$；双原子链（取 $M>m$）在 $|q|=\pi/(2a)$ 处两子格解耦为声学支 $\omega_-=\sqrt{2\beta/M}$（轻原子静止）与光学支 $\omega_+=\sqrt{2\beta/m}$（重原子静止），均形成**驻波（群速度 $v_g=d\omega/dq=0$）**并打开**频率禁带**。
    - **支数计数通则**：$d$ 维晶体每原胞含 $s$ 个原子时，每个波矢 $\mathbf q$ 共有 **$ds$ 条振动支**：包含 **$d$ 条声学支**（源于 $\mathbf q=\mathbf 0$ 整体刚性平移，$\omega\to0$）和 **$d(s-1)$ 条光学支**（原胞内相对振动，$\mathbf q=\mathbf 0$ 频率非零）；三维情况即 $3$ 声学 + $3s-3$ 光学，全布里渊区共 $3sN_c=3N_{\mathrm{at}}$ 个模式。
    - **简正坐标的物理意义**：通过质量加权与幺正变换消去原子间弹性耦合，将实空间中彼此耦合的 $3N_{\mathrm{at}}$ 个原子坐标改写为波矢—分支空间的**独立简正模式**，使晶格总哈密顿量分解为 $3N_{\mathrm{at}}$ 个互不耦合的一维谐振子之和，从而为声子量子化与统计求和奠定基础。

## 3.5 晶格振动的量子化与声子

来源：S7，第 17–26 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

对每个非零频简正模施加正则对易关系 $[\hat Q_j,\hat P_{j'}]=i\hbar\delta_{jj'}$，并引入产生、湮灭算符

$$
\hat a_j=\frac{1}{\sqrt{2\hbar\omega_j}}(\omega_j\hat Q_j+i\hat P_j),\qquad
\hat a_j^\dagger=\frac{1}{\sqrt{2\hbar\omega_j}}(\omega_j\hat Q_j-i\hat P_j),
\qquad [\hat a_j,\hat a_{j'}^\dagger]=\delta_{jj'},
$$

即可将单模哈密顿量化为粒子数表象：

$$
\hat H_j=\hbar\omega_j\left(\hat a_j^\dagger\hat a_j+\frac12\right)=\hbar\omega_j\left(\hat n_j+\frac12\right),
\qquad
E_j(n_j)=\left(n_j+\frac12\right)\hbar\omega_j,\quad n_j=0,1,2,\ldots.
$$

==声子是晶格振动的一份激发量子：每增加一个声子，模式能量增加 $\hbar\omega$。模式数固定，占据数可变==；零点能 $\hbar\omega/2$ 属于该模式，即使声子数为零也存在。

声子具有**晶格准动量** $\hbar\mathbf q$，其定义允许相差 $\hbar\mathbf G$。它描述晶体内部的集体激发，不能脱离介质作为同一种自由粒子存在；值得注意的是，对任意 $\mathbf q\ne\mathbf 0$ 的简正模，因晶格求和 $\sum_{\mathbf R}e^{i\mathbf q\cdot\mathbf R}=0$，整个晶体的**真实物理质心动量严格为零**（只有 $\mathbf q=\mathbf 0$ 整体平动才携带真实动量）。

==热平衡下声子数不守恒，化学势为零==。由单模配分函数等比级数 $Z_j=\sum_{n=0}^\infty e^{-\beta_T\hbar\omega_j(n+1/2)}=\frac{e^{-\beta_T\hbar\omega_j/2}}{1-e^{-\beta_T\hbar\omega_j}}$（$\beta_T=1/(k_BT)$），对 $-\partial\ln Z_j/\partial\beta_T$ 求导立得==普朗克—玻色分布的平均声子数 $\bar n_j$ 与声子平均能量 $\langle E_j\rangle$==：

$$
\bar n_j=\frac1{e^{\hbar\omega_j/(k_BT)}-1},\qquad
\langle E_j\rangle=\hbar\omega_j\left(\bar n_j+\frac12\right).
$$

由谐振子位力定理（平均势能等于总能一半：$\frac12\omega_j^2\langle Q_j^2\rangle=\frac12\langle E_j\rangle$，或直接用 $\hat Q_j=\sqrt{\frac{\hbar}{2\omega_j}}(\hat a_j+\hat a_j^\dagger)$），对质量加权坐标立得热平均均方振幅：

$$
\langle Q_j^2\rangle=\frac\hbar{\omega_j}\left(\bar n_j+\frac12\right).
$$

低温时非零频模式的 $\bar n$ 指数减小，仍保留零点涨落；高温 $k_BT\gg\hbar\omega$ 时 $\langle E_j\rangle\approx k_BT$，恢复经典能量均分。

高温展开时要保持相同精度：$\bar n=1/x-1/2+O(x)$，其中 $x=\hbar\omega/(k_BT)$。因此 $\hbar\omega(\bar n+1/2)$ 的常数项互相抵消；只取 $\bar n\approx1/x$ 再保留零点项，容易得到不一致的次阶近似。

## 3.6 非简谐效应、热膨胀与热传导

来源：S7，第 27–30 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

严格简谐势关于平衡位置对称，升温增大位移涨落，但不改变平均位置。将单键势能保留到==三阶非简谐项 $V(x)=\frac12cx^2-gx^3$==（$g>0$ 表示压缩侧比拉伸侧更陡），经典热平均位移在 $gx^3\ll k_BT$ 展开下给出定量的**热膨胀**：

$$
\langle x\rangle=\frac{\int_{-\infty}^\infty x e^{-V(x)/(k_BT)}dx}{\int_{-\infty}^\infty e^{-V(x)/(k_BT)}dx}
\approx\frac{\int x(1+\frac{gx^3}{k_BT})e^{-cx^2/(2k_BT)}dx}{\int e^{-cx^2/(2k_BT)}dx}
=\frac{3g}{c^2}k_BT>0.
$$

![非简谐晶格势阱与热膨胀机理、声子三声子散射及热导率](../../assets/solid-state/anharmonic-potential.png)

依据 S7 第 27–30 页重绘升级：左栏对比对称简谐势与非对称实际势随升温导致的平均键长右移 $\langle r\rangle(T)>r_0$；右栏展示正常（N）过程与倒逆（U）过程的三声子散射矢量几何及绝缘体晶格热导率 $\kappa(T)$ 的典型峰形。

简谐模型中简正模互不散射。真实晶体的非简谐作用、缺陷和边界限制传播距离，使晶格热导有限。各向同性动力学近似为

$$
\mathbf j_Q=-\kappa_{\mathrm{th}}\nabla T,\qquad
\kappa_{\mathrm{th}}\approx\frac13c_Vv\ell_{\mathrm{ph}},
$$

其中 $c_V$ 是单位体积热容，$v$ 是代表性群速度，$\ell_{\mathrm{ph}}$ 是声子平均自由程（记号加下标以与原子编号 $\kappa,\ell$ 区分；使用样品总热容时应先除以体积）。

**正常过程（N）与倒逆过程（U）**：三声子散射满足能量守恒 $\omega_1+\omega_2=\omega_3$ 与准动量守恒：

$$
\text{N 过程：}\ \mathbf q_1+\mathbf q_2=\mathbf q_3\ (\in\text{1st BZ}),\qquad
\text{U 过程：}\ \mathbf q_1+\mathbf q_2=\mathbf q_3+\mathbf G\ (\mathbf G\ne\mathbf 0).
$$

N 过程保持声子系统总准动量守恒，单独存在时不会逆转热流；==只有当 $\mathbf q_1+\mathbf q_2$ 越过第一布里渊区边界并借由晶格吸收 $+\hbar\mathbf G$ 折回时（U 过程），热流方向才发生逆转从而产生本征热阻==。这直接解释了绝缘体热导率 $\kappa_{\mathrm{th}}(T)$ 的典型单峰：极低温下 U 过程被指数冻结（$\propto e^{-\Theta_D/(bT)}$），$\ell_{\mathrm{ph}}$ 受限于样品尺寸常数，故 $\kappa_{\mathrm{th}}\propto c_V\propto T^3$ 上升；升温越过峰值后 U 过程激活，高温 $T\gtrsim\Theta_D$ 时声子数 $\bar n\propto T$ 使 $\ell_{\mathrm{ph}}\propto 1/T$、$c_V\approx\text{const}$，于是 $\kappa_{\mathrm{th}}(T)\propto 1/T$ 下降。无限理想简谐体系需用弹道输运理解，不能直接套用有限平均自由程的扩散公式。

## 3.7 声子谱的实验测量

来源：S7，第 31–36 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

| 手段 | 主要信息 | 适用范围与限制 |
| --- | --- | --- |
| ==非弹性中子散射== | 能量与动量转移，==重建全布里渊区声子色散== | 可覆盖广泛波矢，需要中子源及合适样品 |
| Raman 散射 | 通常探测区中心附近的 Raman 活性振动 | 常用于光学声子、薄膜和二维材料表征 |
| Brillouin 散射 | 低频声学声子、声速和弹性信息 | 光学几何与穿透深度限制可测模式 |
| 泵浦—探测／超快电子衍射 | 非平衡晶格动力学和时间演化 | 需要结合激发、选择定则和时域模型分析 |

散射测量遵循能量守恒与晶格准动量守恒。==普通一阶光散射因光子波矢较小，主要探测 $q\approx0$==；高阶、多声子、缺陷辅助过程可以扩展这个范围。

## 3.8 热容与杜隆—珀蒂定律

来源：S8，第 3–19 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

总等容热容为 $C_V=(\partial U/\partial T)_V$，等压热容为 $C_P=(\partial H/\partial T)_p$。许多固体中二者接近，但并非恒等。

每个经典谐振子的动能和势能各贡献 $k_BT/2$，三维晶体有 $3N_{\mathrm{at}}$ 个模式，因此

$$
U_{\mathrm{vib}}\approx3N_{\mathrm{at}}k_BT,\qquad
C_V\approx3N_{\mathrm{at}}k_B.
$$

每摩尔**原子**为 $3R\approx24.94\ \mathrm{J\,mol^{-1}K^{-1}}$；含 $s$ 个原子的化学式单位对应每摩尔化学式单位 $3sR$。

这一经典极限要求主要振动模式满足 $k_BT\gg\hbar\omega$。金刚石等高特征频率材料即使在室温也不一定达到该极限。

## 3.9 爱因斯坦热容模型

来源：S8，第 20–26 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

==假设 $3N_{\mathrm{at}}$ 个模式均有相同频率 $\omega_E$==，定义 $\Theta_E=\hbar\omega_E/k_B$（课件 S8 记作 $T_E$）。对总振动能 $U_E$ 按 $C_V^E=\partial U_E/\partial T$ 求导（记 $x=\Theta_E/T$，利用 $\frac{\partial}{\partial T}(e^x-1)^{-1}=\frac{x}{T}\frac{e^x}{(e^x-1)^2}$），得：

$$
U_E=3N_{\mathrm{at}}\hbar\omega_E
\left(\frac12+\frac1{e^{\Theta_E/T}-1}\right),
$$

$$
\boxed{C_V^E=3N_{\mathrm{at}}k_B
\left(\frac{\Theta_E}{T}\right)^2
\frac{e^{\Theta_E/T}}{(e^{\Theta_E/T}-1)^2}}.
$$

高温 $x\ll1$ 时 $e^x\approx 1,\;e^x-1\approx x$，立得 $C_V^E\to3N_{\mathrm{at}}k_B$；低温 $x\gg1$ 时 $(e^x-1)^2\approx e^{2x}$，得指数冻结

$$
C_V^E\approx3N_{\mathrm{at}}k_B(\Theta_E/T)^2e^{-\Theta_E/T}.
$$

它说明能量量子化能使低温热容下降，但==单频谱缺少趋于零频率的声学模，因而不能给出普通三维晶体的低温 $T^3$ 律==。它可近似描述窄频率范围的光学模，但模型本身并未逐一建立真实的光学分支。

## 3.10 德拜态密度与截止频率

来源：S8，第 27–31、37–42 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

==德拜模型用各向同性连续弹性波近似振动谱：一条纵支、两条横支，$\omega=v_Lq$ 或 $v_Tq$==（课件 S8 将纵/横/平均声速记作 $C_l,C_t,C$，德拜温度记作 $T_D$；官方答案 A1 记作 $v,\theta_D$）。对体积 $\mathcal V=L^3$ 的三维晶体，BvK 周期边界给出波矢网格体积元 $\Delta^3q=(2\pi/L)^3=(2\pi)^3/\mathcal V$，故每支在 $\mathbf q$ 空间的模式密度为 $\mathcal V/(2\pi)^3$。半径 $q\to q+dq$ 的球壳体积为 $4\pi q^2dq$，代入 $q=\omega/v_\lambda,\;dq=d\omega/v_\lambda$ 即得单支频率态密度 $g_\lambda(\omega)d\omega=\frac{\mathcal V}{(2\pi)^3}4\pi q^2dq=\frac{\mathcal V\omega^2}{2\pi^2v_\lambda^3}d\omega$，三支相加得：

$$
g(\omega)=\frac{\mathcal V\omega^2}{2\pi^2}
\left(\frac1{v_L^3}+\frac2{v_T^3}\right).
$$

定义平均声速 $v_D$：

$$
\frac1{v_D^3}=\frac13\left(\frac1{v_L^3}+\frac2{v_T^3}\right),
\qquad g(\omega)=\frac{3\mathcal V\omega^2}{2\pi^2v_D^3}.
$$

==截止频率通过模式总数归一化 $\int_0^{\omega_D}g(\omega)d\omega=\frac{\mathcal V\omega_D^3}{2\pi^2v_D^3}=3N_{\mathrm{at}}$ 确定==（几何上等价于用半径 $q_D$ 的等体积球替代第一布里渊区，使 $\frac{\mathcal V}{(2\pi)^3}\cdot\frac43\pi q_D^3=N_{\mathrm{at}}$）：

$$
q_D=\left(\frac{6\pi^2N_{\mathrm{at}}}{\mathcal V}\right)^{1/3},
\quad\omega_D=v_Dq_D,\quad
\Theta_D=\frac{\hbar\omega_D}{k_B}.
$$

将 $\frac{3\mathcal V}{2\pi^2v_D^3}=\frac{9N_{\mathrm{at}}}{\omega_D^3}$ 代回即得简洁形式 $g(\omega)=9N_{\mathrm{at}}\omega^2/\omega_D^3$（$0\le\omega\le\omega_D$）。

![三维波矢空间德拜球壳态计数与晶格热容三大模型对比](../../assets/solid-state/debye-q-shell.png)

依据 S8 第 29–36 页重绘：左栏为球壳体积 $4\pi q^2dq$ 与德拜截断球 $q_D$；右栏取 $\Theta_E=\Theta_D$ 精确对比杜隆—珀蒂经典极限、爱因斯坦单频模型与德拜模型的热容曲线 $C_V(T)/(3N_{\mathrm{at}}k_B)$。

这是一种将全部 $3N_{\mathrm{at}}$ 个振动自由度用等效声学谱近似的热容模型。对于多原子原胞，真实声学支只有 $3N_c$ 个模式，光学支另占其余模式；德拜截止不等于真实晶体允许激发的严格边界。

## 3.11 德拜热容及高低温极限

来源：S8，第 32–36 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

总振动能为

$$
U_D=\int_0^{\omega_D}g(\omega)\hbar\omega
\left(\frac12+\frac1{e^{\hbar\omega/(k_BT)}-1}\right)d\omega.
$$

在频率不随温度变化的模型中，零点能与温度无关，不贡献热容。在积分号内对 $T$ 求导并作无量纲换元 $x=\hbar\omega/(k_BT)$（此时 $g(\omega)\hbar\omega\,d\omega=\frac{9N_{\mathrm{at}}}{\omega_D^3}\frac{(k_BT)^4}{\hbar^3}x^3dx$，$\frac{\partial}{\partial T}(e^x-1)^{-1}=\frac{x}{T}\frac{e^x}{(e^x-1)^2}$），整理得：

$$
\boxed{C_V^D=9N_{\mathrm{at}}k_B\left(\frac T{\Theta_D}\right)^3
\int_0^{\Theta_D/T}\frac{x^4e^x}{(e^x-1)^2}\,dx}.
$$

高温时 $x\le\Theta_D/T\ll1$，被积函数 $\approx x^2$，积分约为 $(\Theta_D/T)^3/3$，立得 $C_V^D\to3N_{\mathrm{at}}k_B$。

低温时将上限延至无穷大，先对 $-\frac{d}{dx}(e^x-1)^{-1}=\frac{e^x}{(e^x-1)^2}$ 分部积分化为黎曼 $\zeta(4)=\pi^4/90$ 标准积分：

$$
\int_0^\infty\frac{x^4e^x}{(e^x-1)^2}dx
=4\int_0^\infty\frac{x^3}{e^x-1}dx
=4\cdot\frac{\pi^4}{15}=\frac{4\pi^4}{15},
$$

代入即得著名的**德拜 $T^3$ 律**：

$$
\boxed{C_V^D\approx\frac{12\pi^4}{5}N_{\mathrm{at}}k_B
\left(\frac T{\Theta_D}\right)^3}.
$$

**量纲与维度直觉**：低温 $T\ll\Theta_D$ 下只有 $\hbar\omega\lesssim k_BT$（即 $q\lesssim q_D T/\Theta_D$）的声学模被热激发；在 $d$ 维空间，被激发模式占比为 $(T/\Theta_D)^d$，每模贡献热能 $\sim k_BT$，故总内能 $U\sim N_{\mathrm{at}}k_BT(T/\Theta_D)^d\implies$ ==$C_V\propto T^d$（三维为 $T^3$，二维石墨烯声学面内支为 $T^2$）==。低温晶格贡献由长波声学模主导，不代表所有温度下光学模都可忽略。

**补充：金属低温热容**常写为 $C_V\approx\gamma T+AT^3$。第一项来自电子，第二项来自晶格；这不是把电子项纳入德拜模型。

## 3.12 热容模型比较

来源：S8 综合对比。 · <span class="notes-badge notes-badge--exam">期末重点</span>

| 模型 | 谱的假设 | 高温晶格热容 | 低温行为 | 主要适用意义 |
| --- | --- | --- | --- | --- |
| 经典均分 | 能量连续 | $3N_{\mathrm{at}}k_B$ | 错误地保持常数 | 高温极限 |
| 爱因斯坦 | 单一非零频率 | $3N_{\mathrm{at}}k_B$ | 指数减小 | 体现量子化，近似窄谱模式 |
| 德拜 | 连续线性色散，$g\propto\omega^2$ | $3N_{\mathrm{at}}k_B$ | $T^3$ | 普通三维晶体低温晶格热容 |

!!! exam "考点聚焦：三种固体热容模型的联系、区别与高频考点"
    - **三者联系与演进**：**杜隆—珀蒂定律**是所有简谐晶格模型在高温经典极限（$k_BT\gg\hbar\omega$）的共同归宿 $C_V\to 3N_{\mathrm{at}}k_B$；**爱因斯坦模型**首次引入能量量子化解释低温热容归零；**德拜模型**进一步引入低频连续声学谱，成功给出三维晶体低温 $T^3$ 律。
    - **基本假设、高低温极限与不足对比**：
        - **杜隆—珀蒂（经典均分）**：假设振子能量连续，每模平均能 $k_BT$；只适用高温极限，无法解释低温 $C_V\to0$。
        - **爱因斯坦模型**：假设 $3N_{\mathrm{at}}$ 个振子独立且具有**单一频率 $\omega_E$**；高温恢复 $3N_{\mathrm{at}}k_B$，低温指数衰减 $C_V^E\propto (\Theta_E/T)^2e^{-\Theta_E/T}$；**不足**是忽略低频连续声学模，导致低温下降过快（实验为幂律而非指数）。
        - **德拜模型**：将振动谱近似为各向同性连续弹性介质的**线性色散**（$\omega=v_\lambda q$），并用**截止频率 $\omega_D$** 截断；高温恢复 $3N_{\mathrm{at}}k_B$，三维低温给出 $C_V^D=\frac{12\pi^4}{5}N_{\mathrm{at}}k_B(T/\Theta_D)^3$；**不足**是忽略布里渊区边界的色散弯折（非色散线性假设）以及多原子晶体中的高频光学支贡献。
    - **德拜模型计算必查三步**：① 由 $d$ 维 $\mathbf q$ 空间球/圆/线段壳层求出**态密度幂律 $g(\omega)\propto\omega^{d-1}$**；② 由总模式数归一化 $\int_0^{\omega_D}g(\omega)\,d\omega=N_{\text{总}}$（三维晶体取 $3N_{\mathrm{at}}$）定出 **$\omega_D$ 与 $\Theta_D=\hbar\omega_D/k_B$**；③ 无量纲换元 $x=\hbar\omega/(k_BT)$ 推导**低温 $C_V\propto T^d$** 与**高温经典极限 $N_{\text{总}}k_B$**。

<!-- /course:body -->

## 本章小结

先数晶格自由度，再求各支色散；声子数随温度变化，模式数由结构决定。低温热容的幂律来自低频态密度。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q06,q07,q08,q09,q10 -->

[对应练习与检查方向](exercises.md#ex-06) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第二章　晶体结合](bonding.md) · [下一单元：第四章（一）　单电子模型](electron-models.md)

---
title: 第四章（一）　单电子模型
description: 绝热近似、平均场与周期场近似，一维自由电子平面波归一化，以及无限深与有限深方势阱的能级与边界匹配。
status: 已整理
tags:
  - 近似方法
  - 费米统计
---

# 第四章（一）　单电子模型

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分绝热、独立电子与单电子模型中的近似；求自由电子和势阱的允许态，并检验归一化与边界条件。

    **前置知识**：薛定谔方程、波函数归一化、边界条件；简谐近似不等于电子近似。

    **原始 PPTX**：[S9 · 31 页 · 5.7 MiB](../../assets/solid-state/slides/s09.pptx){ download="固体物理（2班）4.能带理论（1）.pptx" }。

    **对照阅读**：自由电子及近似：Simon 的 Drude / Sommerfeld 模型；更系统的理论背景见 Göhmann。

    **期末考查重点**：本单元重点集中在 **4.1 节**（定态薛定谔方程与能带理论常用的三大近似及其物理意义）；4.2–4.5 为量子基础铺垫。

    [期末考点地图](review.md#exam-map) · [Simon 官方全文 PDF](references.md#simon) · [Göhmann 全文 PDF](references.md#gohmann) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 4.1 多体哈密顿量与三种近似

来源：S9，第 4–16、30 页 · <span class="notes-badge notes-badge--exam">期末重点</span>

电子坐标为 $\mathbf r_i$，原子核坐标为 $\mathbf R_I$，原子核电荷为 $Z_Ie$。与课件 S9（第 5、6、9、12–13、30 页）一致，以下非相对论库仑哈密顿量采用**高斯 CGS 静电单位**（库仑势能项不写 $\frac{1}{4\pi\varepsilon_0}$）：

$$
\begin{aligned}
\hat H={}&\sum_i\frac{\hat{\mathbf p}_i^2}{2m_e}
+\sum_I\frac{\hat{\mathbf P}_I^2}{2M_I}
+\frac12\sum_{i\ne j}\frac{e^2}{|\mathbf r_i-\mathbf r_j|}\\
&+\frac12\sum_{I\ne J}\frac{Z_IZ_Je^2}{|\mathbf R_I-\mathbf R_J|}
-\sum_{i,I}\frac{Z_Ie^2}{|\mathbf r_i-\mathbf R_I|}\qquad\text{【高斯 CGS】}.
\end{aligned}
$$

（换算至 SI 制时，只需将三个库仑势能项中的 $e^2$ 替换为 $\frac{e^2}{4\pi\varepsilon_0}$；S9 原课件将电—核吸引项误印为 $+$ 号，此处已按吸引作用订正为 $-$ 号。）电子—核项为负，电子—电子与核—核项为正。两个 $1/2$ 避免重复计数，求和排除同一粒子的自相互作用。

**Born–Oppenheimer 近似**：==由于电子与原子核的质量比极小（$m_e/M_I\sim 10^{-4}\text{–}10^{-5}\ll 1$），电子运动的特征速率远高于原子核振动速率（$v_e\gg v_I$）==，因而时间尺度清晰分离：电子几乎能瞬时弛豫到当前核构型 $\mathbf R=\{\mathbf R_I\}$ 对应的本征态上。将总波函数近似写为

$$
\Phi(\mathbf r,\mathbf R)\approx\Psi_\alpha(\mathbf r;\mathbf R)\Xi_\alpha(\mathbf R),
$$

代入总定态薛定谔方程 $\hat H\Phi=\mathcal E\Phi$，并==忽略核动能算符作用在电子波函数参数依赖上的非绝热耦合项==（即涉及 $\nabla_{\mathbf R_I}\Psi_\alpha$ 与 $\nabla_{\mathbf R_I}^2\Psi_\alpha$ 的项），问题解耦为两步：

1. **电子方程**（==固定核坐标 $\mathbf R$ 作为参数，先求电子态与能量面 $E_\alpha(\mathbf R)$==）：

    $$
    \hat H_e(\mathbf R)\Psi_\alpha(\mathbf r;\mathbf R)=E_\alpha(\mathbf R)\Psi_\alpha(\mathbf r;\mathbf R),
    $$

    其中 $\hat H_e(\mathbf R)=\sum_i\frac{\hat{\mathbf p}_i^2}{2m_e}+\frac12\sum_{i\ne j}\frac{e^2}{|\mathbf r_i-\mathbf r_j|}-\sum_{i,I}\frac{Z_Ie^2}{|\mathbf r_i-\mathbf R_I|}$。

2. **原子核方程**（核在绝热势能面 $U_\alpha(\mathbf R)=E_\alpha(\mathbf R)+V_{II}(\mathbf R)$ 上运动，其中 $V_{II}=\frac12\sum_{I\ne J}\frac{Z_IZ_Je^2}{|\mathbf R_I-\mathbf R_J|}$）：

    $$
    \left[\sum_I\frac{\hat{\mathbf P}_I^2}{2M_I}+U_\alpha(\mathbf R)\right]\Xi_\alpha(\mathbf R)=\mathcal E\,\Xi_\alpha(\mathbf R).
    $$

这一近似本身仍保留核的量子力学处理；将核运动进一步写为经典牛顿方程是额外近似，低温声子热容仍需要对核振动模式量子化。

**平均场／独立电子近似**：电子间的两体库仑排斥 $\frac12\sum_{i\ne j}\frac{e^2}{|\mathbf r_i-\mathbf r_j|}$ 将 $N_e\sim 10^{23}$ 个电子耦合在一起，使多体电子方程成为不可分离的 $3N_e$ 维耦合偏微分方程。==平均场近似用单一电子坐标的有效势 $V_{\mathrm{eff}}(\mathbf r)$ 替代显式两体耦合，将问题降维为单粒子轨道方程==（有效势概括离子实吸引与其余电子的平均静电／交换关联作用，详见 4.22–4.24 节的 Hartree、Hartree–Fock 与 Kohn–Sham 理论）；同时，费米子反对称性与交换关联效应仍须在相应理论中计入。

**周期场近似**：若布拉维晶格上的原子核处于静态周期平衡位置，其离子实势与自洽平均电子密度均具有晶格平移周期性，因而==有效单电子势对任意布拉维格矢 $\mathbf R$ 满足晶格平移周期性 $V_{\mathrm{eff}}(\mathbf r+\mathbf R)=V_{\mathrm{eff}}(\mathbf r)$==。缺陷、表面和瞬时晶格振动会破坏这一理想周期性。

最终得到==周期有效势中的单电子定态薛定谔方程==

$$
\left[-\frac{\hbar^2}{2m_e}\nabla^2+V_{\mathrm{eff}}(\mathbf r)\right]
\varphi(\mathbf r)=\varepsilon\varphi(\mathbf r).
$$

把电子自由度消去后得到的核有效势可能含多体项。因此「基本库仑哈密顿量含两体相互作用」与「经验原子势含三体或多体贡献」并不冲突。

## 4.2 自由电子与归一化

来源：S9，第 18–20 页。

一维自由电子满足

$$
-\frac{\hbar^2}{2m_e}\frac{d^2\varphi}{dx^2}=\varepsilon\varphi,
\quad\varphi_k(x)=Ae^{ikx},\quad
\varepsilon(k)=\frac{\hbar^2k^2}{2m_e}.
$$

无限空间的平面波是广义本征态，不能按普通平方可积函数归一化。可采用连续谱的 $\delta$ 归一化（取 $A=1/\sqrt{2\pi}$，使 $\int_{-\infty}^{\infty}\varphi_{k'}^*(x)\varphi_k(x)\,dx=\delta(k-k')$），或先置于长度 $L$ 的周期盒中施加周期边界条件（PBC）：

$$
\varphi_k(x+L)=\varphi_k(x)\implies e^{ikL}=1\implies k=\frac{2\pi j}{L}\quad (j\in\mathbb Z),
$$

此时归一化波函数为 $\varphi_k(x)=\frac1{\sqrt L}e^{ikx}$，相邻波矢间距为 $\Delta k=\frac{2\pi}{L}$，对应单位 $k$ 空间内的态密度为 $\frac{L}{2\pi}$。有限盒中 $k$ 分立，$L\to\infty$ 时变为连续谱。体材料固体物理通常优先采用周期边界条件而非硬壁边界，因为它保留了离散／连续平移不变性与行波本征态 $e^{ikx}$（具有确定动量 $\hbar k$），避免人工硬壁反射。实际局域粒子可用不同 $k$ 的平面波叠加成波包描述。

## 4.3 无限深势阱

来源：S9，第 21–24 页。

取 $V(x)=0$（$0<x<L$），区间外 $V=\infty$。由阱内通解 $\varphi(x)=A\sin(kx)+B\cos(kx)$ 与边界条件出发：

$$
\varphi(0)=0\implies B=0,\qquad
\varphi(L)=0\implies\sin(kL)=0\implies k_n=\frac{n\pi}{L}.
$$

代入归一化积分 $\int_0^L\sin^2(n\pi x/L)\,dx=L/2$ 得

$$
\boxed{\varphi_n(x)=\sqrt{\frac2L}\sin\frac{n\pi x}{L}},
\qquad n=1,2,3,\ldots,
$$

$$
\boxed{\varepsilon_n=\frac{n^2\pi^2\hbar^2}{2m_eL^2}}.
$$

这里 $n=0$ 只给出零函数，不能作为量子态；而 $n<0$ 仅将正弦波整体反号（$\sin(-n\pi x/L)=-\sin(n\pi x/L)$），不构成独立量子态。波函数是驻波，不是单一动量本征态。

与周期盒比较：边界条件改变了允许 $k$ 网格（硬壁势阱给 $\Delta k=\pi/L$ 且只取 $k_n>0$，周期盒给 $\Delta k=2\pi/L$ 且允许 $\pm k$），**但在宏观热力学极限 $L\to\infty$ 下，能量低于同一上限（$|k|\le k_{\max}$）的总态数与态密度严格相同**：

$$
\frac{k_{\max}}{\pi/L}=\frac{2k_{\max}}{2\pi/L}=\frac{Lk_{\max}}{\pi}.
$$

课件思考题中的等间隔能级 $(n+1/2)\hbar\omega$ 对应谐振子势 $V(x)=m_e\omega^2x^2/2$，它与盒中粒子的 $n^2$ 能级规律不同。

## 4.4 有限深势阱

来源：S9，第 25–29 页。

取对称势阱，阱内 $V=0$（$|x|<L/2$），阱外 $V=V_0>0$。对于束缚态 $0<\varepsilon<V_0$，定义

$$
k=\frac{\sqrt{2m_e\varepsilon}}\hbar,\qquad
\alpha=\frac{\sqrt{2m_e(V_0-\varepsilon)}}\hbar.
$$

由于对称势 $V(-x)=V(x)$ 与宇称算符对易，束缚态可分为偶宇称与奇宇称两类：

$$
\varphi_{\mathrm{even}}(x)=\begin{cases}A\cos(kx),&|x|<L/2,\\Ce^{-\alpha|x|},&|x|>L/2,\end{cases}
\qquad
\varphi_{\mathrm{odd}}(x)=\begin{cases}B\sin(kx),&|x|<L/2,\\ \operatorname{sgn}(x)\,De^{-\alpha|x|},&|x|>L/2.\end{cases}
$$

对于相同质量、有限跳变的势能，波函数及一阶导数在边界连续，等价于对数导数 $\varphi'(x)/\varphi(x)$ 在 $x=L/2$ 处连续，从而消去待定系数得偶宇称与奇宇称匹配条件：

$$
k\tan\frac{kL}{2}=\alpha,\qquad
-k\cot\frac{kL}{2}=\alpha.
$$

令 $z=kL/2$、$z_0=(L/2)\sqrt{2m_eV_0}/\hbar$，则

$$
z\tan z=\sqrt{z_0^2-z^2}\quad\text{（偶态）},
$$

$$
-z\cot z=\sqrt{z_0^2-z^2}\quad\text{（奇态）},\qquad0<z<z_0.
$$

交点决定允许能量 $\varepsilon=2\hbar^2z^2/(m_eL^2)$。从几何上看，对任意浅的对称阱（$z_0>0$），$z\tan z$ 在 $(0,\pi/2)$ 内从 $0$ 单调增至 $+\infty$，必然与第一象限四分之一圆弧 $\sqrt{z_0^2-z^2}$ 至少相交一次，故**至少存在一个偶宇称束缚态**；而 $-z\cot z$ 在 $(0,\pi/2)$ 内恒为负，必须等到 $z_0>\pi/2$ 时才在 $(\pi/2,\pi)$ 区间与圆弧出现第一个奇宇称交点。有限阱外部波函数非零，存在指数尾部；阱越深、越宽，束缚态通常越多。

一维有限宽吸引方势阱至少有一个束缚态，即使阱很浅。这一结论依赖一维模型，不能直接推广到任意三维势阱。$\varepsilon\ge V_0$ 时还存在散射态的连续谱。

![一维无限深势阱与有限深势阱的能级与波函数对比](../../assets/solid-state/quantum-wells.png)

## 4.5 从势阱走向周期晶体

| 模型 | 波函数 | 能谱 | 主要学习点 |
| --- | --- | --- | --- |
| 无限空间自由电子 | 平面波／波包 | 连续 | $\varepsilon\propto k^2$，广义归一化 |
| 无限深势阱 | 归一化驻波 | 离散，$\varepsilon_n\propto n^2$ | 硬壁边界限制允许态 |
| 有限深势阱 | 阱内振荡、阱外指数衰减 | 离散束缚态和连续散射态 | 边界匹配、穿透、宇称 |

孤立势阱展示束缚态；许多等价势阱周期排列时，局域轨道之间的耦合使能级展宽为能带。下一步先用对称性确定波函数形式，再选择合适的基底求能量。

<!-- /course:body -->

## 本章小结

先声明模型和边界，再求允许能级。有限体系的能级离散不能直接推出宏观电导结论。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q11,q12 -->

[对应练习与检查方向](review.md#q12) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第三章　晶格振动](phonons.md) · [下一单元：第四章（二）　周期势与带隙](bloch.md)

---
title: 第四章（二）　周期势与带隙
description: Bloch 定理与晶体准动量，三种能带图示方案，平面波展开中心方程，以及近自由电子模型在布里渊区边界的简并微扰开隙。
status: 已整理
tags:
  - 倒格子
  - 布里渊区
  - 色散关系
  - 能带结构
  - 微扰论
---

# 第四章（二）　周期势与带隙

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分 Bloch 相位、周期部分和全样品周期边界条件；由中心方程寻找耦合，在简并处用正确维数的矩阵求开隙。

    **前置知识**：第一章倒格子、傅里叶级数、厄米矩阵和微扰论。

    **原始 PPTX**：[S10 · 29 页 · 6.3 MiB](../../assets/solid-state/slides/s10.pptx){ download="固体物理（2班）4.能带理论（2）.pptx" }；[S11 · 26 页 · 7.1 MiB](../../assets/solid-state/slides/s11.pptx){ download="固体物理（2班）4.能带理论（3）.pptx" }。

    **对照阅读**：Bloch 定理与弱周期势：Tong 第 2 章；进一步推导与练习见 Sigrist。

    **期末考查重点**：布洛赫定理与布洛赫函数性质、近自由电子近似（概念、中心方程非对角元与简并微扰带隙求解）、带隙的物理起源；属**能带计算题核心单元**。

    [期末考点地图](review.md#exam-map) · [能带计算套路](review.md#calc-patterns) · [Tong 全文与分章 PDF](references.md#tong) · [Sigrist 全文 PDF 与练习](references.md#sigrist) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 4.6 Bloch 定理：周期势中的电子态

来源：S10，第 5–17 页 · <span class="notes-badge notes-badge--exam">期末重点</span>

**问题**：晶格势破坏了连续平移对称性，为什么仍可以用波矢标记电子态？因为理想周期势 $V(\mathbf r+\mathbf R)=V(\mathbf r)$ 仍保持离散晶格平移不变性。约定平移算符作用为 $T_{\mathbf R}\psi(\mathbf r)=\psi(\mathbf r+\mathbf R)$，则 $[H,T_{\mathbf R}]=0$，且所有 $T_{\mathbf R}$ 相互对易，它们可与 $H$ 同时对角化。平移的乘法关系 $T_{\mathbf R}T_{\mathbf R'}=T_{\mathbf R+\mathbf R'}$ 要求本征值满足 $\lambda(\mathbf R+\mathbf R')=\lambda(\mathbf R)\lambda(\mathbf R')$；沿原胞基矢递推有 $\lambda(m\mathbf a_j)=\lambda(\mathbf a_j)^m$。若 $|\lambda(\mathbf a_j)|\ne 1$，波函数将在 $m\to+\infty$ 或 $m\to-\infty$ 时指数发散，且无法满足宏观晶体的 Born–von Kármán 周期边界条件 $\lambda(\mathbf a_j)^{N_j}=1$。因此必有 $|\lambda(\mathbf R)|=1$，即

$$
\lambda(\mathbf R)=e^{i\mathbf k\cdot\mathbf R}\quad(\mathbf k\in\mathbb R^3).
$$

定义 $u_{n\mathbf k}(\mathbf r)\equiv e^{-i\mathbf k\cdot\mathbf r}\psi_{n\mathbf k}(\mathbf r)$，直接验证 $u_{n\mathbf k}(\mathbf r+\mathbf R)=e^{-i\mathbf k\cdot(\mathbf r+\mathbf R)}e^{i\mathbf k\cdot\mathbf R}\psi_{n\mathbf k}(\mathbf r)=u_{n\mathbf k}(\mathbf r)$，于是可以选取如下形式的一组能量本征态：

$$
\boxed{\psi_{n\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{n\mathbf k}(\mathbf r)},
\qquad u_{n\mathbf k}(\mathbf r+\mathbf R)=u_{n\mathbf k}(\mathbf r).
$$

物理图像十分直观：Bloch 波函数由长波长的平面波包络 $e^{i\mathbf k\cdot\mathbf r}$ 乘以==晶格周期调制函数 $u_{n\mathbf k}(\mathbf r+\mathbf R)=u_{n\mathbf k}(\mathbf r)$== 构成；平移 $\mathbf R$ 时==波函数仅拾取纯相位因子 $\psi_{n\mathbf k}(\mathbf r+\mathbf R)=e^{i\mathbf k\cdot\mathbf R}\psi_{n\mathbf k}(\mathbf r)$==，而==概率密度 $|\psi_{n\mathbf k}(\mathbf r)|^2=|u_{n\mathbf k}(\mathbf r)|^2$ 具有晶格周期性==。**周期的是 $u$ 和概率密度，波函数一般只相差相位。** 简并空间内任意线性组合未必已对角化平移算符，定理保证可以选出 Bloch 基底。

一维 Born–von Kármán（BvK）周期边界条件为 $\psi(x+N_ca)=\psi(x)$，结合 Bloch 相位 $e^{ikN_ca}=1$ 得

$$
k=\frac{2\pi j}{N_ca},\qquad
\Delta k=\frac{2\pi}{N_ca},\qquad
-\frac\pi a\le k<\frac\pi a.
$$

第一布里渊区宽度 $2\pi/a$ 内每条能带有 $(2\pi/a)/\Delta k=N_c$ 个独立 $k$ 态；三维推广到 $N_c=N_1N_2N_3$ 个原胞（总体积 $\mathcal V=N_c\Omega$）时，倒空间态密度为 $\mathcal V/(2\pi)^3$，==第一布里渊区体积 $(2\pi)^3/\Omega$ 内同样恰含 $N_c$ 个独立 $\mathbf k$ 态，计及自旋简并每条带可容纳 $2N_c$ 个电子==。有限样品的能级分立是边界量子化的结果，不能据此判断电导为零；是否有费米能附近的可用态、散射和测量尺度都很重要。

对任意倒格矢 $\mathbf G$ 有 $e^{i\mathbf G\cdot\mathbf R}=1$，故 $\mathbf k$ 与 $\mathbf k+\mathbf G$ 给出完全相同的平移本征值 $e^{i(\mathbf k+\mathbf G)\cdot\mathbf R}=e^{i\mathbf k\cdot\mathbf R}$，可以只选第一布里渊区中的代表；规范可选为 $u_{n,\mathbf k+\mathbf G}=e^{-i\mathbf G\cdot\mathbf r}u_{n\mathbf k}$ 以表示同一物理态。==$\hbar\mathbf k$ 称为晶体动量／准动量，它一般不等于真实动量的本征值==：

$$
\hat{\mathbf p}\psi_{n\mathbf k}=-i\hbar\nabla\big(e^{i\mathbf k\cdot\mathbf r}u_{n\mathbf k}\big)
=\hbar\mathbf k\,\psi_{n\mathbf k}+e^{i\mathbf k\cdot\mathbf r}(-i\hbar\nabla u_{n\mathbf k}),
$$

除非 $u_{n\mathbf k}$ 为常数（自由电子极限），否则 Bloch 态由多个 $\hbar(\mathbf k+\mathbf G)$ 平面波分量叠加而成，并非 $\hat{\mathbf p}$ 的本征态。

## 4.7 将全晶体问题化为原胞问题

来源：S10，第 12–14 页 · <span class="notes-badge notes-badge--exam">期末重点</span>

将 Bloch 形式代入单电子方程，利用动量算符的乘法法则

$$
-i\hbar\nabla\big(e^{i\mathbf k\cdot\mathbf r}u\big)
=e^{i\mathbf k\cdot\mathbf r}(-i\hbar\nabla+\hbar\mathbf k)u,
$$

消去公因子 $e^{i\mathbf k\cdot\mathbf r}$ 后，得到作用在晶格周期函数 $u_{n\mathbf k}$ 上的有效哈密顿量

$$
\boxed{H(\mathbf k)=\frac{(-i\hbar\nabla+\hbar\mathbf k)^2}{2m_e}+V(\mathbf r)},
\qquad H(\mathbf k)u_{n\mathbf k}=\varepsilon_n(\mathbf k)u_{n\mathbf k}.
$$

由于 $u_{n\mathbf k}$ 在**有限体积的原胞 $\Omega$** 内满足周期边界条件，==固定 $\mathbf k$ 时该本征问题如同“有限盒中粒子”一样只产生一族分立本征值 $n=1,2,\dots$==；当参数 $\mathbf k$ 在第一布里渊区内连续变化时，这些分立能级便连续扫出各条能带 $\varepsilon_n(\mathbf k)$。不同 $\mathbf k$ 对应不同算符 $H(\mathbf k)$，不能把不同 $k$ 的周期部分直接当成同一算符的正交本征函数。

本文采用全晶体体积 $\mathcal V=N_c\Omega$，并约定 $\int_{\mathcal V}|\psi|^2d\mathbf r=1$，则 $\int_\Omega|u|^2d\mathbf r=1/N_c$。若改用原胞归一化 $\int_\Omega|\tilde u|^2=1$，Bloch 波应写成 $e^{i\mathbf k\cdot\mathbf r}\tilde u/\sqrt{N_c}$。两种约定等价，不能混用其前因子。

## 4.8 平面波展开与中心方程

来源：S10，第 18–21、28 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

周期函数可以按倒格矢作傅里叶展开：

$$
V(\mathbf r)=\sum_{\mathbf Q}V_{\mathbf Q}e^{i\mathbf Q\cdot\mathbf r},
\qquad
V_{\mathbf Q}=\frac1\Omega\int_\Omega V(\mathbf r)e^{-i\mathbf Q\cdot\mathbf r}d\mathbf r.
$$

这里 $V_{\mathbf Q}$ 的单位是能量（课件 S10–S11 亦常将其记作 $U_{\mathbf G}$ 或 $U_{mn}$），$\bar V=V_{\mathbf0}$ 是平均势；实势满足 $V_{-\mathbf Q}=V_{\mathbf Q}^*$。取全晶体归一化平面波基底：

$$
\psi_{n\mathbf k}=\frac1{\sqrt{\mathcal V}}
\sum_{\mathbf G'}C_{n\mathbf k}(\mathbf G')e^{i(\mathbf k+\mathbf G')\cdot\mathbf r},
\qquad \sum_{\mathbf G'}|C_{n\mathbf k}(\mathbf G')|^2=1.
$$

将展开式代入单电子薛定谔方程，势能项中的乘积通过重新指标化 $\mathbf G=\mathbf G'+\mathbf Q$ 整理为同相位求和：

$$
\begin{aligned}
V(\mathbf r)\psi_{n\mathbf k}(\mathbf r)
&=\frac1{\sqrt{\mathcal V}}\sum_{\mathbf Q,\mathbf G'}V_{\mathbf Q}C_{n\mathbf k}(\mathbf G')e^{i(\mathbf k+\mathbf G'+\mathbf Q)\cdot\mathbf r}\\
&=\frac1{\sqrt{\mathcal V}}\sum_{\mathbf G}\left[\sum_{\mathbf G'}V_{\mathbf G-\mathbf G'}C_{n\mathbf k}(\mathbf G')\right]e^{i(\mathbf k+\mathbf G)\cdot\mathbf r}.
\end{aligned}
$$

逐个比较 $e^{i(\mathbf k+\mathbf G)\cdot\mathbf r}$ 的傅里叶分量，即得中心方程：

$$
\boxed{\sum_{\mathbf G'}\left[
\frac{\hbar^2|\mathbf k+\mathbf G|^2}{2m_e}\delta_{\mathbf G\mathbf G'}
+V_{\mathbf G-\mathbf G'}\right]C_{n\mathbf k}(\mathbf G')
=\varepsilon_n(\mathbf k)C_{n\mathbf k}(\mathbf G)}.
$$

**读矩阵的方法**：行列分别代表平面波，而不是最终能带；==非对角元 $V_{\mathbf G-\mathbf G'}$ 只由两平面波相差的倒格矢决定==。保留有限个 $\mathbf G$ 后，逐个 $\mathbf k$ 对角化，才得到按能量排序的 $\varepsilon_n(\mathbf k)$。势能矩阵具有平移索引结构，完整哈密顿矩阵因动能对角项而一般不是 Toeplitz 矩阵。

例如课件的 $V(x)=U_0[\cos(gx)-1]$、$g=2\pi/a$，有

$$
\bar V=-U_0,\qquad V_{\pm g}=U_0/2,
\qquad V_Q=0\ \text{（其余 }Q\text{）}.
$$

在 $G_m=mg$ 基底下，只有相邻索引耦合，矩阵呈三对角形式。例如仅截断保留 $m=-1,0,1$ 三个平面波分支时，中心方程矩阵块显式写作（记 $\varepsilon_m^{(0)}(k)=\frac{\hbar^2(k+mg)^2}{2m_e}-U_0$）：

$$
\begin{pmatrix}
\varepsilon_{-1}^{(0)}(k) & U_0/2 & 0\\
U_0/2 & \varepsilon_0^{(0)}(k) & U_0/2\\
0 & U_0/2 & \varepsilon_{+1}^{(0)}(k)
\end{pmatrix}
\begin{pmatrix}C(-g)\\C(0)\\C(+g)\end{pmatrix}
=\varepsilon(k)\begin{pmatrix}C(-g)\\C(0)\\C(+g)\end{pmatrix}.
$$

可以将所有能量整体加 $U_0$ 而去掉平均势，但必须声明能量零点改变，不能把 $\bar V$ 当作不存在。

**单位对照（S10–S11 与 A1）**：S10 第 20 页与正文 4.1–4.21 节显式保留 $\frac{\hbar^2}{2m_e}$；而课件 S10 第 21–28 页、S11 第 3–20 页及官方作业答案 A1 第 21–23 页采用 **Rydberg 型原子单位**（令 $\frac{\hbar^2}{2m_e}=1$），此时中心方程简记为 $\sum_{\mathbf G'}\big[|\mathbf k+\mathbf G|^2\delta_{\mathbf G\mathbf G'}+U_{\mathbf G-\mathbf G'}\big]C_{n\mathbf k}(\mathbf G')=\varepsilon_n(\mathbf k)C_{n\mathbf k}(\mathbf G)$，二阶简并行列式对角元直接写 $|\mathbf k+\mathbf G_n|^2-\varepsilon$。注意与 4.22 节 Hartree 原子单位（$\hbar=m_e=e=4\pi\varepsilon_0=1$，动能 $-\frac12\nabla^2$）严格区分，不可混用。

## 4.9 空晶格：先学会折叠，再谈开隙

来源：S10，第 22–27 页 · <span class="notes-badge notes-badge--exam">期末重点</span>

令势的非零波矢分量全部为零，得到空晶格能谱

$$
\varepsilon_{\mathbf G}^{(0)}(\mathbf k)=
\frac{\hbar^2|\mathbf k+\mathbf G|^2}{2m_e}+\bar V.
$$

一维是不同 $G_m=2\pi m/a$ 对应的抛物线。$m$ 是平面波分支标签，不能始终等同于按能量从低到高排序的能带编号 $n$。它们交叉时排序会交换。具体地，自由电子抛物线在第一布里渊区 $[-\pi/a,\pi/a]$ 内的部分即为 $m=0$ 分支；原本位于高阶区 $[\pi/a,2\pi/a]$ 的自由电子段向左平移 $-g=-2\pi/a$ 后折回 $[-\pi/a,0]$，形成 $m=+1$ 分支 $\varepsilon_{+1}^{(0)}(k)=\frac{\hbar^2(k+g)^2}{2m_e}$；对称地，位于 $[-2\pi/a,-\pi/a]$ 的左翼向右平移 $+g$ 折回 $[0,\pi/a]$，形成 $m=-1$ 分支 $\varepsilon_{-1}^{(0)}(k)=\frac{\hbar^2(k-g)^2}{2m_e}$，更高分支依此类推。这三种表示方式物理上完全等价：

| 表示方式 | 横轴如何选取 | 应如何理解 |
| --- | --- | --- |
| 扩展区 | 把分支安排到连续的多个布里渊区 | 便于联系自由电子抛物线 |
| 简约区 | 全部折回第一布里渊区，用多个带号区分 | 便于逐 $k$ 对角化和计数 |
| 重复区 | 将简约区的能带周期重复 | 显示 $\varepsilon_n(\mathbf k+\mathbf G)=\varepsilon_n(\mathbf k)$ |

![Bloch 波函数调制图像与能带三种布里渊区图示](../../assets/solid-state/bloch-zone-folding.png)

左图展示 Bloch 波函数 $\psi_{n\mathbf k}(x)=e^{ikx}u_{n\mathbf k}(x)$ 的平面波包络与晶格周期调制结构；右图对比空晶格抛物线折叠并引入弱周期势开隙后的扩展区、简约区与重复区三种等价表示。

==**折叠本身不会开带隙。**== 只有引入能够耦合交叉态的周期势分量后，才可能出现反交叉。三维高对称路径上的一条曲线只取样整个布里渊区的很小部分，不能仅凭路径上看见间隔就断言存在全局禁带。

**解中心方程的三问**：平均势是否已经移入零点？所选行列标签是哪些平面波？截断扩大后目标能带是否稳定？先回答这三问，再使用微扰或数值对角化。

## 4.10 近自由电子：远离简并点的微扰

来源：S11，第 5–11 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

近自由电子近似把势的周期起伏看作较弱微扰，先计算平面波基底间的散射矩阵元

$$
\langle\mathbf k+\mathbf G'|V|\mathbf k+\mathbf G\rangle
=\frac1{\mathcal V}\int_{\mathcal V}e^{-i(\mathbf k+\mathbf G')\cdot\mathbf r}V(\mathbf r)e^{i(\mathbf k+\mathbf G)\cdot\mathbf r}\,d\mathbf r
=V_{\mathbf G'-\mathbf G}.
$$

由于对角元 $V_{\mathbf 0}=\bar V$ 已并入零级能量 $\varepsilon_{\mathbf G}^{(0)}(\mathbf k)$，==非简并分支的一阶修正为零，主要能量修正从二阶微扰开始==：

$$
\varepsilon_{\mathbf G}(\mathbf k)\approx\varepsilon_{\mathbf G}^{(0)}(\mathbf k)
+\sum_{\mathbf G'\ne\mathbf G}
\frac{|V_{\mathbf G-\mathbf G'}|^2}
{\varepsilon_{\mathbf G}^{(0)}-\varepsilon_{\mathbf G'}^{(0)}}.
$$

相应波函数的一阶修正含有

$$
\frac{V_{\mathbf G'-\mathbf G}}
{\varepsilon_{\mathbf G}^{(0)}-\varepsilon_{\mathbf G'}^{(0)}}
\frac{e^{i(\mathbf k+\mathbf G')\cdot\mathbf r}}{\sqrt{\mathcal V}}.
$$

适用条件是所保留耦合满足 ==$|V_{\mathbf G-\mathbf G'}|\ll|\varepsilon_{\mathbf G}^{(0)}-\varepsilon_{\mathbf G'}^{(0)}|$==。分母接近零时，微扰公式的发散表示**方法失效**，不表示电子能量真的发散。远离 Bragg 条件时散射和能量修正一般较小，也并非严格等于零。

## 4.11 简并微扰、驻波与带隙

来源：S11，第 12–18、20–23 页 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

保留两条接近简并的分支，中心方程化为

$$
H_2=\begin{pmatrix}\varepsilon_1^{(0)}&V_{\mathbf G_1-\mathbf G_2}\\
V_{\mathbf G_1-\mathbf G_2}^*&\varepsilon_2^{(0)}\end{pmatrix}.
$$

令 $W=V_{\mathbf G_1-\mathbf G_2}$，解二阶行列式得

$$
\boxed{\varepsilon_\pm=\frac{\varepsilon_1^{(0)}+\varepsilon_2^{(0)}}2
\pm\sqrt{\left(\frac{\varepsilon_1^{(0)}-\varepsilon_2^{(0)}}2\right)^2+|W|^2}}.
$$

在零级交叉点 $\varepsilon_1^{(0)}=\varepsilon_2^{(0)}$，==局部分裂为 $\Delta=2|W|=2|V_{\mathbf G_1-\mathbf G_2}|$==。寻找交叉点应解

$$
|\mathbf k+\mathbf G_1|^2=|\mathbf k+\mathbf G_2|^2.
$$

这正是第一章 1.10 节中的 **Bragg / Laue 衍射条件**：令入射波矢 $\mathbf k'=\mathbf k+\mathbf G_1$、散射倒格矢 $\mathbf G=\mathbf G_2-\mathbf G_1$，上式即化为 $|\mathbf k'|^2=|\mathbf k'+\mathbf G|^2\iff 2\mathbf k'\cdot\mathbf G+G^2=0$，说明==能量简并面与布里渊区边界的 Bragg 反射面完全重合==。一维给出 $k=-(G_1+G_2)/2$，再筛选第一布里渊区内的解：$G_1=0,G_2=-g$ 对应布里渊区边界 $k=g/2=\pi/a$（恰好满足一维 Bragg 条件 $\lambda=2\pi/|k|=2a$）；$G_1=g,G_2=-g$ 对应 $k=0$ 的**高能分支**交叉，并不是说最低自由电子分支在 $\Gamma$ 点必然简并。

在一维区边界 $k=g/2=\pi/a$ 处，$\varepsilon_1^{(0)}=\varepsilon_2^{(0)}=\varepsilon_0=\frac{\hbar^2(\pi/a)^2}{2m_e}$；对实势分量 $V_g$ 直接对角化 $H_2=\begin{pmatrix}\varepsilon_0&V_g\\V_g&\varepsilon_0\end{pmatrix}$，得本征矢 $\frac1{\sqrt 2}(1,\pm 1)^T$，对应在长度为 $L=N_ca$ 的一维链上归一化的两个正交驻波：

$$
\psi_+(x)=\sqrt{\frac2L}\cos\left(\frac{\pi x}{a}\right),\qquad
\psi_-(x)=\sqrt{\frac2L}\sin\left(\frac{\pi x}{a}\right).
$$

若取离子实位于 $x=na$ 处的吸引势 $V(x)=-2|V_g|\cos(gx)$（即 $V_g=-|V_g|<0$），则 ==$|\psi_+(x)|^2\propto\cos^2(\pi x/a)$ 将电子概率密度聚集在正离子核上、势能较低；$|\psi_-(x)|^2\propto\sin^2(\pi x/a)$ 把电子推向离子间隙、势能较高==，从而打开一级带隙 $\Delta_1=2|V_g|$（若 $V_g>0$ 则二者能量上下互换，分裂大小仍为 $2|V_g|$）。

在区边界附近取 $k=g/2+\delta k$，有 $\frac{\varepsilon_1^{(0)}+\varepsilon_2^{(0)}}{2}=\varepsilon_0+\frac{\hbar^2\delta k^2}{2m_e}$、$\frac{\varepsilon_1^{(0)}-\varepsilon_2^{(0)}}{2}=\frac{\hbar^2g}{2m_e}\delta k$，在 $\left|\frac{\hbar^2g}{2m_e}\delta k\right|\ll|V_g|$ 时对上式作小量展开：

$$
\varepsilon_\pm\left(\frac{g}{2}+\delta k\right)
\approx\varepsilon_0\pm|V_g|
+\frac{\hbar^2\delta k^2}{2m_e}\left(1\pm\frac{2\varepsilon_0}{|V_g|}\right).
$$

展开式中不含 $\delta k$ 一次项，表明==区边界处驻波群速度为零（$d\varepsilon_\pm/dk|_{k=g/2}=0$）==；且上下带边呈抛物线型，弱势下（$|V_g|<2\varepsilon_0$）下带顶曲率为负（负电子有效质量）、上带底曲率为正。

![近自由电子模型的空晶格折叠、简并微扰开隙与布拉格驻波物理起源](../../assets/solid-state/nfe-gap.png){ width="800" }

图按中心方程数值绘制（$V(x)=-2|V_g|\cos(2\pi x/a)$，$|V_g|=0.06E_R$，$E_R=\hbar^2g^2/(2m_e)$，保留 $m=-6,\ldots,6$）：左图（a）给出简约区前三条能带，$k=\pm\pi/a$ 处一级带隙 $\Delta_1=2|V_g|=0.12E_R$，而 $k=0$ 处 $m=\pm 1$ 简并因 $V_{2g}=0$ 仅通过经由 $m=0$ 的二阶虚跃迁打开极小带隙 $\sim 0.007E_R$；右图（b）对比区边界两条布拉格驻波 $|\psi_\pm|^2$ 相对离子吸引势的空间电荷分布与势能劈裂。

**局部分裂不等于全局绝缘带隙**：多重简并时必须对整个简并子空间对角化；其他 $\mathbf k$ 处的带可能重叠。==全局带隙需比较 $\min_{\mathbf k}\varepsilon_c(\mathbf k)-\max_{\mathbf k}\varepsilon_v(\mathbf k)$==。直接带隙的两极值在同一 $\mathbf k$，间接带隙则不在同一 $\mathbf k$。三维 Bragg 面上的法向群速度可为零，切向速度不必为零。

!!! exam "考点聚焦：近自由电子非对角元与简并开隙求解"
    **三步解题套路**：

    1. **写周期势傅里叶分量 $V_{\mathbf G}$**：把题目给定的周期势 $V(\mathbf r)$ 展开为 $\sum_{\mathbf G} V_{\mathbf G} e^{i\mathbf G\cdot\mathbf r}$（常见如 $\cos(\mathbf G\cdot\mathbf r)=\frac12(e^{i\mathbf G\cdot\mathbf r}+e^{-i\mathbf G\cdot\mathbf r})$ 给出 $V_{\pm\mathbf G}$），并立即读出中心方程非对角耦合元 $V_{\mathbf G_1-\mathbf G_2}$（常数项 $V_{\mathbf 0}=\bar V$ 只整体平移能量零点）。
    2. **找简并平面波 $\mathbf k+\mathbf G_1$ 与 $\mathbf k+\mathbf G_2$**：按本课 $|\mathbf k+\mathbf G\rangle$ 展开约定，在目标 $\mathbf k$ 点或布里渊区边界解简并条件 $|\mathbf k+\mathbf G_1|^2=|\mathbf k+\mathbf G_2|^2$（对应 Bragg 面条件），筛选出零级能量相同且被非零矩阵元 $\langle \mathbf k+\mathbf G_1|V|\mathbf k+\mathbf G_2\rangle=V_{\mathbf G_1-\mathbf G_2}$ 耦合的平面波子空间；孤立二重简并写 $2\times 2$ 矩阵（多重简并写 $M\times M$ 矩阵）。
    3. **对角化求开隙 $\Delta E=2|V_{\mathbf G}|$ 与带隙物理起源**：求解久期方程得到劈裂能量 $\varepsilon_\pm=\varepsilon_0\pm|V_{\mathbf G}|$ 与带隙 $\Delta E=2|V_{\mathbf G}|$；物理上，由于边界处行波发生 Bragg 反射，与反向波叠加形成**对称与反对称驻波**（$\cos$ 与 $\sin$），二者分别把电子电荷积聚在**离子实处**（势能较低）与**离子间隙处**（势能较高），从而产生能量差并打开带隙。

<!-- /course:body -->

## 本章小结

空晶格折叠本身不开隙。周期势把满足倒格矢差的分量耦合，简并结构和对称性决定局部分裂；全局带隙还须检查整个布里渊区。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q13,q14,q15,q16,q17,q18,q19 -->

[对应练习与检查方向](exercises.md#ex-07) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第四章（一）　单电子模型](electron-models.md) · [下一单元：第四章（三）　电子统计与运动](electron-statistics.md)

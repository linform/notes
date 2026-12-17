---
title: 第六章（一）　电子输运与玻尔兹曼方程
description: 从输运唯象框架与准经典电导出发，推导磁场电导率张量、马西森定则、电子–声子散射与 Bloch–Grüneisen 温变，最后由玻尔兹曼方程给出费米面电导率张量。
status: 已整理
tags:
  - 电子输运
  - 电导率
  - 玻尔兹曼方程
  - 声子
  - 霍尔效应
---

# 第六章（一）　电子输运与玻尔兹曼方程

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：理解严格周期势中 Bloch 电子无电阻的原因与电阻的微观根源；掌握准经典输运方程与磁场下的电导率张量、马西森定则与 RRR；推导电子–声子散射导致的电阻率高低温标度（$\propto T$ 与 $\propto T^5$）及 N/U 过程；从相空间随体导数建立玻尔兹曼方程并导出费米面电导率张量。

    **前置知识**：[第四章（三）电子统计与运动](electron-statistics.md)（群速度、有效质量与半经典动力学）、[第三章 晶格振动](phonons.md)（德拜声子态密度）、[第五章 金属电子论](free-electron-metals.md)（弛豫时间与 Drude/Sommerfeld 模型）。

    **对应课件**：S16（`固体物理2班-第6章-电子输运1.pptx`，65 页）、S17（`固体物理2班-第6章-电子输运2-玻尔兹曼方程.pptx`，42 页），本地存档于 `ref/固体物理/`。

    **对照阅读**：半经典输运与玻尔兹曼方程：Ashcroft & Mermin 第 12–13、16 章；黄昆《固体物理学》第 8 章；陆栋、蒋平《固体物理学》。

    **期末考查重点**：本单元重点集中在 **6.2 节（马西森定则与剩余电阻）** 与 **6.4 节（玻尔兹曼方程与弛豫时间概念）**；其余小节为配套物理脉络。

    [期末考点地图](review.md#exam-map) · [中文教材入口](references.md#chinese-books) · [全部课件索引](index.md#course-sources)

<!-- course:body -->

## 6.1 输运唯象框架与准经典电导

来源：S16，第 6–33 页。

### 非均匀体系的线性输运与电阻的微观根源

当体系存在宏观强度量的空间梯度（温度、粒子浓度、电势）时，产生对应的流密度：

$$
\mathbf J_u = -\kappa\nabla T,\qquad
\mathbf J_n = -D\nabla n,\qquad
\mathbf J_e = -\sigma\nabla\varphi = \sigma\mathbf E.
$$

输运的驱动力是宏观不均匀性，而使稳态流保持有限的核心机制是**微观散射（碰撞）**。在第四章严格周期势场中，单电子本征态是永不衰减的 Bloch 波，群速度 $\mathbf v_n(\mathbf k) = \frac{1}{\hbar}\nabla_{\mathbf k}\varepsilon_n(\mathbf k)$ 恒定，因此**静止的完美周期晶格不会产生电阻**。实际晶体产生电阻的根源在于**破坏周期性的非相干散射**：

- **晶格热振动（电子–声子散射）**：随温度升高而增强，构成**本征电阻**；
- **杂质、空位、晶界与表面缺陷**：温度无关，决定 $T \to 0\ \mathrm{K}$ 时的**剩余电阻**；微观上，杂质或空位势在禁带或带边引入尺度约 $\sim 20\ \text{Å}$ 的**局域束缚态**（或在能带内形成**共振态**，第一性原理计算常通过构造超胞与人工周期边界加以处理）；
- **电子–电子散射**：受泡利不相容原理限制，仅费米面附近 $\sim k_BT/E_F$ 宽层内的电子可参与，散射率 $\propto (T/T_F)^2$，普通金属中远弱于声子与杂质散射。

### 准经典输运方程与迁移率

准经典近似把量子力学的两项核心效应分别封装进**有效质量** $m^*$（反映静态周期晶格势）与**弛豫时间** $\tau$（反映声子、杂质等非周期散射），其余按牛顿动力学处理。对带电量为 $q$ 的载流子（电子 $q=-e$，空穴 $q=+e$）：

$$
m^*\frac{d\mathbf v}{dt} + \frac{m^*}{\tau}\mathbf v = q(\mathbf E + \mathbf v\times\mathbf B).
$$

**无磁场稳态（$\mathbf B=0, d\mathbf v/dt=0$）**下，定义漂移速度 $\mathbf v_d$ 与迁移率 $\mu$（注意半导体教材常取无符号迁移率 $|\mu|=e\tau/m^*$，课件 S16 第 22、26 页保留电荷符号 $\mu = q\tau/m^*$）：

$$
\mathbf v_d = \frac{q\tau}{m^*}\mathbf E \equiv \mu\mathbf E,\qquad
\mathbf J = nq\mathbf v_d = \frac{nq^2\tau}{m^*}\mathbf E \implies
\boxed{\sigma = nq\mu = \frac{nq^2\tau}{m^*},\qquad \rho = \frac{1}{\sigma} = \frac{m^*}{nq^2\tau}}.
$$

- **金属与半导体电阻率温变相反的原因**：温度升高时二者弛豫时间 $\tau(T)$ 均因声子散射增强而减小；金属中载流子浓度 $n$ 几乎不变，故 $\rho$ 随 $T$ 升高而**增大**；本征半导体中热激发使 $n(T)$ 呈指数增长，压倒 $\tau(T)$ 的下降，故 $\rho$ 随 $T$ 升高而**减小**。
- **双载流子导电**：若同时存在电子（浓度 $n$）与空穴（浓度 $p$），二者在电场中反向漂移但电流同向叠加，故

$$
\sigma = e\left(n\frac{e\tau_e}{m_e^*} + p\frac{e\tau_h}{m_h^*}\right) = e(n|\mu_e| + p|\mu_h|).
$$

更细致的量子散射理论表明弛豫时间与载流子能量相关，常近似写作幂律形式：

$$
\tau(\varepsilon) \approx \tau_0\left(\frac{\varepsilon}{k_BT}\right)^r,
$$

其中**电离杂质散射**对应 $r = +3/2$（卢瑟福库仑散射截面 $\sigma_{\mathrm{sc}} \propto v^{-4} \propto \varepsilon^{-2}$，故散射率 $1/\tau \propto v\sigma_{\mathrm{sc}} \propto \varepsilon^{-3/2}$），**声学声子散射**对应 $r = -1/2$（费米黄金定则下散射率正比于末态态密度 $1/\tau \propto \mathcal D(\varepsilon) \propto \varepsilon^{1/2}$）。

### 磁场下的电导率张量与经典霍尔效应

设匀强磁场沿 $z$ 轴 $\mathbf B = (0,0,B)$，稳态下 $\mathbf v = \frac{q\tau}{m^*}(\mathbf E + \mathbf v\times\mathbf B)$。引入带符号回旋频率 $\omega_c = -qB/m^*$（对电子 $q=-e$ 时 $\omega_c = +eB/m^* > 0$），展开 $x,y,z$ 分量：

$$
v_x = \frac{q\tau}{m^*}E_x - \omega_c\tau v_y,\qquad
v_y = \frac{q\tau}{m^*}E_y + \omega_c\tau v_x,\qquad
v_z = \frac{q\tau}{m^*}E_z.
$$

消元解得耦合分量 $v_x = \frac{q\tau/m^*}{1+(\omega_c\tau)^2}(E_x - \omega_c\tau E_y)$、$v_y = \frac{q\tau/m^*}{1+(\omega_c\tau)^2}(E_y + \omega_c\tau E_x)$，代入 $\mathbf J = nq\mathbf v$（记 $\sigma_0 = nq^2\tau/m^*$），得到**磁电导率张量**各分量：

$$
\boxed{\sigma_{xx} = \sigma_{yy} = \frac{\sigma_0}{1+(\omega_c\tau)^2},\qquad
\sigma_{xy} = -\sigma_{yx} = -\frac{\sigma_0\omega_c\tau}{1+(\omega_c\tau)^2},\qquad
\sigma_{zz} = \sigma_0},
$$

$$
\begin{aligned}
j_x &= \sigma_{xx}E_x + \sigma_{xy}E_y = \frac{\sigma_0}{1+(\omega_c\tau)^2}\,(E_x - \omega_c\tau E_y),\\
j_y &= -\sigma_{xy}E_x + \sigma_{xx}E_y = \frac{\sigma_0}{1+(\omega_c\tau)^2}\,(E_y + \omega_c\tau E_x),\\
j_z &= \sigma_0 E_z,
\end{aligned}
\qquad
\boldsymbol\sigma(B) = \begin{pmatrix}
\sigma_{xx} & \sigma_{xy} & 0 \\
-\sigma_{xy} & \sigma_{xx} & 0 \\
0 & 0 & \sigma_0
\end{pmatrix}.
$$

对 $x\text{-}y$ 平面 $2\times 2$ 子块显式求逆，即得**电阻率张量** $\boldsymbol\rho = \boldsymbol\sigma^{-1}$：

$$
\boldsymbol\rho = \boldsymbol\sigma^{-1}
= \frac{1}{\sigma_{xx}^2 + \sigma_{xy}^2}\begin{pmatrix}\sigma_{xx} & -\sigma_{xy} \\ \sigma_{xy} & \sigma_{xx}\end{pmatrix}
= \begin{pmatrix}1/\sigma_0 & -B/(nq) \\ B/(nq) & 1/\sigma_0\end{pmatrix},
$$

立见纵向电阻率 $\rho_{xx} = 1/\sigma_0$（严格无磁阻）而横向电阻率 $\rho_{yx} = B/(nq) = R_H B$。在标准霍尔条几何中，横向开路边界条件为 $j_y = 0$，亦可直接由 $j_y=0$ 验证横向**霍尔电场** $E_H = E_y$ 与**霍尔系数** $R_H$：

$$
E_y = -\omega_c\tau E_x = \frac{qB\tau}{m^*}E_x,\qquad
j_x = \frac{\sigma_0}{1+(\omega_c\tau)^2}\big[E_x - \omega_c\tau(-\omega_c\tau E_x)\big] = \sigma_0 E_x,
$$

$$
\boxed{R_H \equiv \frac{E_y}{j_x B} = \frac{1}{nq}}.
$$

霍尔系数反比于载流子浓度且符号直接区分 n 型（$q=-e, R_H<0$）与 p 型（$q=+e, R_H>0$）载流子，广泛用于磁场传感器与半导体表征。

!!! warning "辨析：$\sigma_{xx}(B)$ 衰减 $\neq$ 单带自由电子存在纵磁阻；双带为何产生正 $\mathrm{OMR}\propto B^2$"
    虽然电导率张量对角元 $\sigma_{xx}(B) = \frac{\sigma_0}{1+(\omega_c\tau)^2}$ 随磁场增大而减小，但电阻率张量是电导率张量的**矩阵逆** $\boldsymbol\rho = \boldsymbol\sigma^{-1}$。对各向同性单带、常弛豫时间模型，在 $j_y=0$ 条件下霍尔电场恰好完全抵消洛伦兹力对漂移方向的偏转，导致纵向电阻率 $\rho_{xx} = \frac{\sigma_{xx}}{\sigma_{xx}^2+\sigma_{xy}^2} = \frac{1}{\sigma_0}$ **与磁场无关**。而在电子与空穴共存的双带体系中，单一横向霍尔电场 $E_y$ 只能满足总横向电流为零（$j_{1y}+j_{2y}=0$），无法同时抵消两种不同迁移率载流子所受的洛伦兹力，于是体内残留反向横向支流 $j_{1y} = -j_{2y} \ne 0$；磁场再将这两股横向支流沿 $-x$ 方向向后偏转，从而在弱场下产生正的普通磁阻 $\mathrm{OMR} \propto B^2$（见 6.6 节与 [6.4 节附图](#64)）。

## 6.2 马西森定则与剩余电阻比

来源：S16，第 34–45 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

若杂质/缺陷散射与晶格声子散射相互独立，==总散射率近似为各通道散射率之和==：

$$
\frac{1}{\tau_{\mathrm{tot}}} = \frac{1}{\tau_{\mathrm{imp}}} + \frac{1}{\tau_{\mathrm{ph}}(T)}
\implies
\boxed{\rho(T) = \rho_0 + \rho_l(T)}.
$$

这就是经验性的==**马西森定则（Matthiessen's rule）**==。严格而言，当不同散射机制的弛豫时间 $\tau_1(\mathbf k),\,\tau_2(\mathbf k)$ 具有不同的 $\mathbf k$ 空间或能量依赖性时，由费米面平均不等式 $\langle(\tau_1^{-1}+\tau_2^{-1})^{-1}\rangle^{-1} \ge \langle\tau_1\rangle^{-1} + \langle\tau_2\rangle^{-1}$ 可知实际总电阻率往往略高于简单叠加值（马西森定则正偏离）：

- ==**剩余电阻率 $\rho_0$**：源于杂质、空位、位错等静态周期破缺，不随温度变化==，在液氦温区（$\sim 4\ \mathrm{K}$）占主导。对二元无序固溶体合金 $\mathrm{A}_{1-x}\mathrm{B}_x$，无序散射强度源于随机占位相对平均虚拟晶势的涨落方差，故散射几率正比于 $x(1-x)$，即 Nordheim 经验规律 $\rho_0 \propto x(1-x)$，在 $x=0.5$ 处达到极大。
- **本征电阻率 $\rho_l(T)$**：源于声子散射，随温度降低趋于零，在室温下对高纯金属占主导。

1911 年 Kamerlingh Onnes 试图检验极纯金属低温下 $\rho$ 是趋于有限剩余值还是零，选用多次蒸馏提纯的液态汞降温至 $4.2\ \mathrm{K}$，意外发现了电阻率突变为零的**超导现象**。

![金属电阻率温度依赖与剩余电阻比示意](../../assets/solid-state/matthiessen-resistivity.png)

工程与科研中常用==**剩余电阻比（RRR, Residual-Resistance Ratio）**定量衡量金属单晶纯度与缺陷水平==：

$$
\boxed{\mathrm{RRR} = \frac{\rho(300\ \mathrm{K})}{\rho(4.2\ \mathrm{K})} \approx \frac{\rho_0 + \rho_l(300\ \mathrm{K})}{\rho_0} > 1}.
$$

| 材料类型 | 典型 RRR 量级 | 物理意义 |
| --- | --- | --- |
| 非晶合金（金属玻璃） | $\sim 1$ | 结构无序导致的剩余电阻占绝对主导 |
| 工业高纯铜导线 | $\sim 50$ | 少量晶界与杂质 |
| 极高纯单晶金属 | $> 10^3$（甚至 $>10^4$） | 杂质极少，室温本征电阻远大于低温剩余电阻 |

!!! exam "考点聚焦：马西森定则与剩余电阻"
    - **核心公式**：$\rho(T) = \rho_0 + \rho_{\mathrm{ph}}(T)$（正文记作 $\rho_l(T)$），源于各独立散射通道的散射率可加性 $\tau_{\mathrm{tot}}^{-1} = \tau_{\mathrm{imp}}^{-1} + \tau_{\mathrm{ph}}^{-1}(T)$。
    - **剩余电阻 $\rho_0$**：来自杂质、空位、位错等破坏晶格周期性的静态缺陷；不随温度变化，$T \to 0$ 时 $\rho_{\mathrm{ph}}(T) \to 0$，电阻率趋于有限平台 $\rho_0$。
    - **纯度判据 RRR**：$\mathrm{RRR} = \rho(300\ \mathrm{K})/\rho(4.2\ \mathrm{K}) \approx 1 + \rho_{\mathrm{ph}}(300\ \mathrm{K})/\rho_0$；$\rho_0$ 越小、RRR 越大，说明金属纯度越高、晶体缺陷越少。
    - **成立条件与偏离**：要求杂质散射与声子散射彼此独立且具有相同的 $\mathbf k$/能量各向同性依赖；当 $\tau_1(\mathbf k)$ 与 $\tau_2(\mathbf k)$ 依赖不同（或存在能带多带效应、合金散射改变电子结构）时，实际电阻率高于简单相加（正偏离）。

## 6.3 电子–声子散射与电阻率的温度标度

来源：S16，第 46–65 页。

### 碰撞频率与大角度散射权重

按气体动理学图像，费米面附近电子受声子散射的速率 $1/\tau_F$ 等于**碰撞频率** $\times$ **单次碰撞对动量衰减的有效率**：

1. **碰撞频率**：由于电子费米速度 $v_F \sim 10^6\ \mathrm{m/s}$ 远大于声速 $v_s \sim 10^3\ \mathrm{m/s}$，相对速率近似为常数 $v_F$，因此单电子单位时间遭遇声子的几率正比于单位体积内的总声子数密度 $\bar n_p$。在三维德拜模型（1 纵 + 2 横支，有效声速满足 $3/v_s^3 = 1/v_L^3 + 2/v_T^3$）中，

    $$
    \bar n_p = \frac{3}{2\pi^2 v_s^3}\int_0^{\omega_D} \frac{\omega^2\,d\omega}{e^{\hbar\omega/(k_BT)}-1}
    = \frac{3}{2\pi^2 v_s^3}\left(\frac{k_BT}{\hbar}\right)^3 \int_0^{\Theta_D/T} \frac{x^2\,dx}{e^x-1}.
    $$

2. **动量衰减效率**：声子能量 $\hbar\omega \lesssim k_B\Theta_D \sim 0.03\ \mathrm{eV} \ll E_F$，故散射几乎是**弹性的**（$|\mathbf k'| \approx |\mathbf k| = k_F$），主要作用是改变电子运动方向而非大幅改变能量。设散射角为 $\theta$，动量转移 $q = |\mathbf k' - \mathbf k| = 2k_F\sin(\theta/2)$，沿原运动方向的动量相对损失因子为

    $$
    1 - \cos\theta = 2\sin^2\frac{\theta}{2} = \frac{q^2}{2k_F^2}.
    $$

小角度散射（$q \ll k_F$）对破坏电流效率极低，大角度回散射权重最大。声子的热平均波矢 $\bar q$ 由

$$
\bar q = \frac{1}{\bar n_p}\frac{3}{2\pi^2 v_s^3}\int_0^{\omega_D} \frac{\omega^2 (\omega/v_s)\,d\omega}{e^{\hbar\omega/(k_BT)}-1}
= \frac{k_BT}{\hbar v_s} \frac{\int_0^{\Theta_D/T} \frac{x^3\,dx}{e^x-1}}{\int_0^{\Theta_D/T} \frac{x^2\,dx}{e^x-1}}
$$

估算，对两个渐近温区作直接检验：高温区（$T \gg \Theta_D$，$x \le \Theta_D/T \ll 1$）展开 $e^x-1 \approx x$，积分给出 $\bar n_p \propto T^3 (\Theta_D/T)^2 \propto T$ 且 $\bar q \propto T\cdot(\Theta_D/T) \sim q_D$；低温区（$T \ll \Theta_D$，上限 $\Theta_D/T \to \infty$）各无量纲积分均收敛为常数，故 $\bar n_p \propto T^3$、$\bar q \propto T$。代回 $\rho_l \propto \frac{1}{\tau_F} \propto \bar n_p (\hbar\bar q)^2$，即可直接看出两个经典温度标度区：

| 温度区间 | 声子密度 $\bar n_p$ | 有效散射权重 $(1-\cos\bar\theta)\propto \bar q^2$ | 本征电阻率标度 |
| --- | --- | --- | --- |
| 高温区（$T \gg \Theta_D$） | 所有模式热激发，$\bar n_p \propto T$ | 热声子布满全布里渊区，$\bar q \sim q_D$（常数） | $\boxed{\rho_l(T) \propto T}$ |
| 低温区（$T \ll \Theta_D$） | 仅长波声子激发，$\bar n_p \propto T^3$ | 仅能激发小波矢声子，$\bar q \propto T \implies (1-\cos\bar\theta)\propto T^2$ | $\boxed{\rho_l(T) \propto T^5}$ |

更严格的量子玻尔兹曼理论给出 **Bloch–Grüneisen 公式**：

$$
\rho_l(T) = C\left(\frac{T}{\Theta_D}\right)^5 \int_0^{\Theta_D/T} \frac{x^5\,dx}{(e^x-1)(1-e^{-x})},
$$

在高温极限（$e^x-1 \approx x$）被积函数退化为 $x^3$，积分 $\propto (\Theta_D/T)^4$ 从而给出 $\rho_l \propto T$；在低温极限上限延拓至 $\infty$ 后积分收敛为常数 $\int_0^\infty \frac{x^5 dx}{(e^x-1)(1-e^{-x})} \approx 124.4$，严格给出 **Bloch $T^5$ 律**（课件 S16 第 59 页用 $\bar n_p \bar q^2$ 形式的半定量公式同样复现了高温 $\propto T$ 与低温 $\propto T^5$ 的渐近规律）。需要补充一个精微物理细节：严格电声散射矩阵元 $|M_q|^2 \propto q$（源于晶格位移微扰梯度 $\propto q$ 与声子零点振幅 $q^{-1/2}$ 的平方），而电子在球形费米面上的能量守恒 $\delta(\varepsilon_{\mathbf k+\mathbf q}-\varepsilon_{\mathbf k})$ 将三维声子相空间积分 $q^2\,dq$ 压低为 $q\,dq$，二者相乘恰仍为 $q^2\,dq$，与 $(1-\cos\theta)\propto q^2$ 及热玻色因子结合后依旧给出 $\int_0^{q_T}(q\,dq)\cdot q\cdot q^2 \propto T^5$。

### 量子微扰描述与 N 过程 / U 过程

在绝热近似的基础上，原子相对平衡位置 $\mathbf R$ 的小位移 $\mathbf u(\mathbf R)$ 给出电子–声子微扰哈密顿量：

$$
\hat H = \hat H_0 + \hat H',\qquad
\hat H' = \sum_{\mathbf R}\big[V(\mathbf r-\mathbf R-\mathbf u(\mathbf R)) - V(\mathbf r-\mathbf R)\big]
\approx -\sum_{\mathbf R} \nabla V(\mathbf r-\mathbf R)\cdot\mathbf u(\mathbf R).
$$

将晶格位移按平面波声子模展开 $\mathbf u(\mathbf R) \propto \hat{\mathbf n}_{\mathbf q} (e^{i\mathbf q\cdot\mathbf R} + e^{-i\mathbf q\cdot\mathbf R})$，并在第 $\mathbf R$ 个原胞的积分中作变量平移 $\mathbf r' = \mathbf r - \mathbf R$，利用 Bloch 定理 $\psi_{\mathbf k}(\mathbf r'+\mathbf R) = e^{i\mathbf k\cdot\mathbf R}\psi_{\mathbf k}(\mathbf r')$ 将对晶格格点 $\mathbf R$ 的求和分离出来：

$$
\langle \psi_{\mathbf k'} | \hat H'_{\pm\mathbf q} | \psi_{\mathbf k} \rangle
\propto \left(\sum_{\mathbf R} e^{i(\mathbf k - \mathbf k' \pm \mathbf q)\cdot\mathbf R}\right)
\int \psi_{\mathbf k'}^*(\mathbf r')\big[\hat{\mathbf n}_{\mathbf q}\cdot\nabla V(\mathbf r')\big]\psi_{\mathbf k}(\mathbf r')\,d^3r'.
$$

由晶格求和恒等式 $\sum_{\mathbf R} e^{i\Delta\mathbf k\cdot\mathbf R} = N_c \sum_{\mathbf G}\delta_{\Delta\mathbf k,\mathbf G}$，得到电子–声子散射的**准动量守恒**与**能量守恒**选择定则（正负号分别对应吸收或发射一个声子）：

$$
\boxed{\mathbf k' - \mathbf k = \pm\mathbf q + \mathbf G, \qquad \varepsilon(\mathbf k') - \varepsilon(\mathbf k) = \pm\hbar\omega(\mathbf q)}.
$$

- **正常过程（N 过程，Normal process）**：$\mathbf G = \mathbf 0$，电子与声子系统的总准动量守恒。若假定声子始终锚定在热平衡态（即声子动量通过声子–声子或边界散射迅速耗散），N 过程也可弛豫电子电流；但在孤立的电子–声子耦合体系（出现显著声子拖曳效应）中，N 过程无法减少电子与声子系统的总准动量，不能单独产生稳态电阻。
- **倒逆过程（U 过程，Umklapp process）**：$\mathbf G \ne \mathbf 0$，晶格整体吸收动量 $-\hbar\mathbf G$，可直接引起大角度背散射，是将电子–声子系统总动量传递给整个晶格、产生稳态净电阻的关键机制。
- **延伸概念——极化子（Polaron）**：在离子晶体或强电声耦合材料中，运动电子通过库仑作用极化并拖曳周围晶格畸变（“虚声子云”），二者耦合形成的准粒子称为**极化子**，其有效质量显著大于裸带电子有效质量，是强电声相互作用体系的重要图像（S16 第 51 页）。

![外电场下费米球平移与电子声子散射的 N/U 过程](../../assets/solid-state/fermi-shift-umklapp.png)

## 6.4 非平衡分布函数与玻尔兹曼输运方程

来源：S17，第 5–32 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

为了超越均匀单速度的简单 Drude 图像、处理任意能带结构与空间/温度梯度下的输运问题，引入半经典相空间分布函数 $f(\mathbf r,\mathbf k,t)$，表示 $t$ 时刻在 $(\mathbf r,\mathbf k)$ 附近相空间态被电子占据的概率，于是相空间体积元 $d^3r\,d^3k$ 内的电子数为 $2 f(\mathbf r,\mathbf k,t)\frac{d^3r\,d^3k}{(2\pi)^3}$。

在无外场、均匀热平衡时，$f = f_0[\varepsilon(\mathbf k)]$。由时间反演或空间反演对称性，能带满足 $\varepsilon(-\mathbf k) = \varepsilon(\mathbf k)$，而群速度反对称 $\mathbf v(-\mathbf k) = -\mathbf v(\mathbf k)$，故平衡态净电流严格为零：

$$
\mathbf J_0 = -\frac{2e}{(2\pi)^3}\int \mathbf v(\mathbf k)\,f_0(\mathbf k)\,d^3k \equiv \mathbf 0.
$$

外场使分布函数偏离对称分布（$f(\mathbf k) \ne f(-\mathbf k)$）从而产生电流；散射则把分布拉回热平衡。

### 玻尔兹曼方程的相空间推导

考虑 $t$ 时刻相空间点 $(\mathbf r,\mathbf k)$ 的电子群。若无碰撞，根据刘维定理（相空间流线上粒子密度守恒），它们必然是从 $t-dt$ 时刻的 $(\mathbf r-\dot{\mathbf r}\,dt,\;\mathbf k-\dot{\mathbf k}\,dt)$ 漂移而来；加入单位时间内由碰撞引起的净增率 $\left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}$，有

$$
f(\mathbf r,\mathbf k,t) = f(\mathbf r-\dot{\mathbf r}\,dt,\;\mathbf k-\dot{\mathbf k}\,dt,\;t-dt)
+ \left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}} dt.
$$

对右侧作一阶泰勒展开 $f(\mathbf r-\dot{\mathbf r}\,dt,\;\mathbf k-\dot{\mathbf k}\,dt,\;t-dt) = f(\mathbf r,\mathbf k,t) - \left(\frac{\partial f}{\partial t} + \dot{\mathbf r}\cdot\nabla_{\mathbf r} f + \dot{\mathbf k}\cdot\nabla_{\mathbf k} f\right)dt + O(dt^2)$ 并消去 $f(\mathbf r,\mathbf k,t)$，即得==**玻尔兹曼输运方程（Boltzmann Transport Equation）**==：

$$
\boxed{\frac{\partial f}{\partial t} + \dot{\mathbf r}\cdot\nabla_{\mathbf r} f + \dot{\mathbf k}\cdot\nabla_{\mathbf k} f = \left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}},
$$

其中半经典运动方程给出 $\dot{\mathbf r} = \mathbf v(\mathbf k) = \frac{1}{\hbar}\nabla_{\mathbf k}\varepsilon(\mathbf k)$，$\hbar\dot{\mathbf k} = -e(\mathbf E + \mathbf v\times\mathbf B)$。方程==左侧描述两次碰撞之间可逆的相空间**漂移**，右侧描述不可逆的**散射弛豫**==。在稳态下（$\partial f/\partial t = 0$）：

$$
\mathbf v\cdot\nabla_{\mathbf r} f - \frac{e}{\hbar}(\mathbf E + \mathbf v\times\mathbf B)\cdot\nabla_{\mathbf k} f = \left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}.
$$

### 碰撞积分、细致平衡与弛豫时间近似

设单位时间电子由态 $\mathbf k$ 散射至 $\mathbf k'$ 的跃迁几率为 $\Theta_{\mathbf k,\mathbf k'}$，考虑费米子泡利排斥（末态需空着，几率为 $1-f$），一般碰撞项写为：

$$
\left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}
= \sum_{\mathbf k'}\Big\{\Theta_{\mathbf k',\mathbf k}\,f(\mathbf k')[1-f(\mathbf k)] - \Theta_{\mathbf k,\mathbf k'}\,f(\mathbf k)[1-f(\mathbf k')]\Big\}.
$$

热平衡细致平衡条件要求碰撞项为零，即 $\Theta_{\mathbf k',\mathbf k}\,f_0(\mathbf k')[1-f_0(\mathbf k)] = \Theta_{\mathbf k,\mathbf k'}\,f_0(\mathbf k)[1-f_0(\mathbf k')]$；对**弹性散射**（$\varepsilon(\mathbf k') = \varepsilon(\mathbf k) \implies f_0(\mathbf k') = f_0(\mathbf k)$），立即得到跃迁几率对称性 $\Theta_{\mathbf k',\mathbf k} = \Theta_{\mathbf k,\mathbf k'}$，二次交叉项 $f(\mathbf k)f(\mathbf k')$ 恰好消去！令线性偏离 $f(\mathbf k) = f_0(\mathbf k) + f_1(\mathbf k)$，由于 $f_0(\mathbf k') = f_0(\mathbf k)$：

$$
\left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}
= \sum_{\mathbf k'} \Theta_{\mathbf k',\mathbf k}\big[f_1(\mathbf k') - f_1(\mathbf k)\big]
= -f_1(\mathbf k)\sum_{\mathbf k'} \Theta_{\mathbf k',\mathbf k}\left[1 - \frac{f_1(\mathbf k')}{f_1(\mathbf k)}\right].
$$

对照==**弛豫时间近似（RTA）** $\left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}} = -\frac{f - f_0}{\tau(\mathbf k)} = -\frac{f_1(\mathbf k)}{\tau(\mathbf k)}$==（撤去外场后偏离以 $f_1(t)=f_1(0)e^{-t/\tau}$ 指数衰减恢复平衡），考察球形费米面上的各向同性弹性散射（$\Theta_{\mathbf k',\mathbf k}$ 仅依赖于散射角 $\theta$），并取电场沿 $z$ 轴使 $f_1(\mathbf k) = \varphi(\varepsilon)k_z = \varphi(\varepsilon)k\cos\alpha$。设 $\mathbf k'$ 与 $z$ 轴夹角为 $\alpha'$、绕 $\mathbf k$ 轴的方位角为 $\phi$，由球面三角余弦公式

$$
\cos\alpha' = \cos\alpha\cos\theta + \sin\alpha\sin\theta\cos\phi,
$$

对各向同性方位角 $\phi\in[0,2\pi)$ 平均后 $\cos\phi$ 项严格消去，即得 $\left\langle\frac{f_1(\mathbf k')}{f_1(\mathbf k)}\right\rangle_\phi = \left\langle\frac{\cos\alpha'}{\cos\alpha}\right\rangle_\phi = \cos\theta$，从而导出著名的**输运弛豫时间公式**：

$$
\boxed{\frac{1}{\tau(\mathbf k)} = \sum_{\mathbf k'} \Theta_{\mathbf k',\mathbf k}(1 - \cos\theta)
= \frac{\mathcal V}{(2\pi)^3}\int \Theta_{\mathbf k',\mathbf k}(1 - \cos\theta)\,d^3k'}.
$$

这一公式从微观散射矩阵严格证明了 [6.3 节](#63) 引入的几何权重因子 $(1-\cos\theta)$，说明==大角度散射对电阻起主导作用==。

![单带零磁阻 vs 双带正磁阻物理图像与费米球散射几何](../../assets/solid-state/transport-scattering-geometry.png)

*图：单带与双带体系在霍尔开路下的横向电流抵消/残留与正磁阻机制（左），以及球形费米面弹性散射的球面三角投影几何与 $(1-\cos\theta)$ 动量弛豫权重来源（右）。*

!!! exam "考点聚焦：玻尔兹曼方程中的弛豫时间概念"
    - **物理意义**：弛豫时间近似 $\left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}} = -\frac{f - f_0}{\tau}$ 表明，$\tau$ 是撤去外场后非平衡偏离 $f - f_0$ 按 $e^{-t/\tau}$ 指数衰减恢复至局域热平衡态的**特征时间**，在输运中也是两次有效动量散射之间的**平均自由时间**（电子在 $dt$ 内发生有效散射的概率为 $dt/\tau$）。
    - **适用前提**：严格等价于碰撞积分需满足**弱场线性偏离**（$|f_1|\ll 1$，外场在一个平均自由程上做的功远小于热能或费米能）、**弹性散射**（$\varepsilon(\mathbf k') = \varepsilon(\mathbf k)$，使 $\Theta_{\mathbf k',\mathbf k}=\Theta_{\mathbf k,\mathbf k'}$ 且 $f_0$ 项消去）以及**球形等能面与中心势弹性散射**（跃迁几率 $\Theta_{\mathbf k',\mathbf k}$ 仅依赖能量与散射角 $\theta$）；输运弛豫率 $\tau^{-1}(\mathbf k) = \sum_{\mathbf k'}\Theta_{\mathbf k',\mathbf k}(1-\cos\theta)$ 中的权重 $(1-\cos\theta)$ 表明前向小角度散射几乎不弛豫电流、大角度背散射主导电阻。

## 6.5 由玻尔兹曼方程导出电导率张量

来源：S17，第 33–41 页。

考虑空间均匀（$\nabla_{\mathbf r} f = 0$）、恒温、仅有恒定弱外电场 $\mathbf E$ 的稳态金属。在弱场线性响应区，忽略 $O(E^2)$ 高阶项而作近似 $\nabla_{\mathbf k} f \approx \nabla_{\mathbf k} f_0 = \frac{\partial f_0}{\partial\varepsilon}\nabla_{\mathbf k}\varepsilon = \hbar\mathbf v(\mathbf k)\frac{\partial f_0}{\partial\varepsilon}$（顺便指出，即使存在静磁场 $\mathbf B$，因 $\nabla_{\mathbf k}f_0 \parallel \mathbf v$ 导致洛伦兹力项 $(\mathbf v\times\mathbf B)\cdot\nabla_{\mathbf k} f_0 \equiv 0$，磁场仅通过偏离项 $f_1$ 进入霍尔与磁阻响应），代入弛豫时间近似下的稳态玻尔兹曼方程：

$$
-\frac{e}{\hbar}\mathbf E\cdot\nabla_{\mathbf k} f_0 = -\frac{f - f_0}{\tau(\mathbf k)}
\implies
\boxed{f_1(\mathbf k) = \frac{e\tau}{\hbar}\mathbf E\cdot\nabla_{\mathbf k} f_0 = e\tau(\mathbf k)\big[\mathbf E\cdot\mathbf v(\mathbf k)\big]\frac{\partial f_0}{\partial\varepsilon}}.
$$

其几何图像极其直观：若将 $f_0(\mathbf k) + \frac{e\tau}{\hbar}\mathbf E\cdot\nabla_{\mathbf k} f_0 \approx f_0\!\left(\mathbf k + \frac{e\tau}{\hbar}\mathbf E\right)$ 视为泰勒一阶展开，恒定外电场的作用就是把整个平衡费米球沿电场反方向**刚性平移** $\delta\mathbf k = -\frac{e\tau}{\hbar}\mathbf E$！

将 $f = f_0 + f_1$ 代入电流密度公式（$f_0$ 贡献为零，自旋简并因子 $2/(2\pi)^3 = 1/(4\pi^3)$）：

$$
\mathbf J = -\frac{e}{4\pi^3}\int \mathbf v(\mathbf k)\,f_1(\mathbf k)\,d^3k
= \frac{e^2}{4\pi^3}\int \tau(\mathbf k)\,\mathbf v(\mathbf k)\big[\mathbf v(\mathbf k)\cdot\mathbf E\big]\left(-\frac{\partial f_0}{\partial\varepsilon}\right)d^3k.
$$

将体积元拆分为等能面面积元与能量微元：$d^3k = \frac{dS_\varepsilon\,d\varepsilon}{|\nabla_{\mathbf k}\varepsilon|} = \frac{dS_\varepsilon\,d\varepsilon}{\hbar v(\mathbf k)}$。对于低温简并金属（$T \ll T_F$），$-\frac{\partial f_0}{\partial\varepsilon} \approx \delta(\varepsilon - E_F)$，能量积分塌缩到费米面 $S_F$ 上，得到任意能带结构的**普遍电导率张量**：

$$
\boxed{\sigma_{\alpha\beta} = \frac{e^2}{4\pi^3\hbar}\int_{S_F} \tau(\mathbf k)\frac{v_\alpha(\mathbf k) v_\beta(\mathbf k)}{v(\mathbf k)}\,dS_F}.
$$

这一结果说明：**直流电导完全是费米面性质**，深埋在费米海内部被填满的态不直接贡献线性电导。

### 退化到立方晶体与自由电子球面

1. **立方对称晶体**：由对称性 $\sigma_{xy}=0$ 且 $\langle v_x^2\rangle = \langle v_y^2\rangle = \langle v_z^2\rangle = \frac{1}{3}v^2$，电导率简化为标量：

    $$
    \sigma = \frac{e^2}{12\pi^3\hbar}\int_{S_F} \tau(\mathbf k)\,v(\mathbf k)\,dS_F.
    $$

2. **各向同性抛物线能带**：费米面为半径 $k_F$ 的球面（面积 $4\pi k_F^2$），$v_F = \hbar k_F/m^*$，且 $n = k_F^3/(3\pi^2)$：

    $$
    \sigma = \frac{e^2}{12\pi^3\hbar}\tau(E_F)\frac{\hbar k_F}{m^*}\cdot 4\pi k_F^2
    = \frac{k_F^3}{3\pi^2}\frac{e^2\tau(E_F)}{m^*}
    = \boxed{\frac{ne^2\tau(E_F)}{m^*}}.
    $$

形式上回到 Drude 公式，但核心内涵已完成彻底的量子升级：质量为能带有效质量 $m^*$，弛豫时间为**费米面处的输运弛豫时间 $\tau(E_F)$**，因而高温给出 $\sigma\propto 1/T$、低温给出 $\sigma\propto 1/T^5$。

!!! tip "拓展视野：半经典玻尔兹曼输运的适用边界"
    玻尔兹曼方程要求载流子可描述为波包，即平均自由程远大于费米波长（$k_F l \gg 1$）、外场在原子尺度缓变且器件尺寸远大于电子相位相干长度 $L_\phi$。当微电子器件缩小至纳米/分子尺度（器件尺寸 $< l$ 或 $< L_\phi$）时，弹道输运、量子干涉、弱局域化与量子电导平台显现，需转向 Landauer–Büttiker 公式与非平衡格林函数（NEGF）等**量子输运理论**。

<!-- /course:body -->

## 本章小结

完美周期势中的 Bloch 电子无散射；金属电阻源于声子热振动与杂质缺陷对周期性的破坏，分别对应马西森定则中的本征电阻 $\rho_l(T)$ 与剩余电阻 $\rho_0$。半经典玻尔兹曼方程把外场漂移与不可逆散射统一于相空间分布函数演化中，在弛豫时间近似下不仅严格导出费米面电导率张量，也揭示了 $(1-\cos\theta)$ 大角度散射权重与低温 Bloch $T^5$ 律的微观机制。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q39,q40,q41,q42,q63 -->

[本章课件习题（弛豫时间统计与相空间平衡分布）](exercises.md#ex-13) · [全部闭卷自测](review.md#self-test)

## 下一步

[上一单元：第五章　金属电子论](free-electron-metals.md) · [下一单元：第六章（二）　磁阻效应与自旋输运](spintronics-transport.md)

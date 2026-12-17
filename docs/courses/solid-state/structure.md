---
title: 第一章　晶体结构
description: 布拉维格子、基元与原胞，点群与空间群对称性，倒格子、第一布里渊区及晶体衍射消光条件。
status: 已整理
tags:
  - 晶体对称性
  - 倒格子
  - 布里渊区
  - 晶体衍射
---

# 第一章　晶体结构

[课程概览](index.md) · [符号约定](index.md#symbols) · [来源与订正](references.md)

!!! abstract "学习导读与配套资料"
    **学习目标**：区分晶格、基元、原胞和惯用胞；建立倒格子与第一布里渊区，区分衍射条件和结构因子。

    **期末考查重点**：晶格／基元与布拉维格子、复式晶格原胞基矢与原子分数坐标、原胞／Wigner–Seitz 原胞／惯用单胞、三种立方格子基矢与致密度、晶向／晶面密勒指数记法、七大晶系与 14 种布拉维格子、Bragg 条件与 Laue 方程等价性、倒格子基矢求法、第一布里渊区、Ewald 球与 Laue／Weissenberg 法原理、结构因子与 SC／BCC／FCC／金刚石消光条件。

    **前置知识**：向量点乘与叉乘、复指数；先读本页的晶格和基元。

    **原始 PPTX**：[S1 · 45 页 · 9.0 MiB](../../assets/solid-state/slides/s01.pptx){ download="固体物理（2班）1.晶体结构（1） (1).pptx" }；[S2 · 58 页 · 15.3 MiB](../../assets/solid-state/slides/s02.pptx){ download="固体物理（2班）1.晶体结构（2） (1).pptx" }；[S3 · 38 页 · 10.2 MiB](../../assets/solid-state/slides/s03.pptx){ download="固体物理（2班）1.晶体结构（3） (1).pptx" }；[S4 · 58 页 · 10.7 MiB](../../assets/solid-state/slides/s04.pptx){ download="固体物理（2班）1.晶体结构（4） (1).pptx" }。

    **对照阅读**：晶格、倒格子与衍射：Tong 第 2 章；对称操作：IUCr 教学册。

    [期末考点地图](review.md#exam-map) · [Tong 全文与分章 PDF](references.md#tong) · [IUCr 对称性教学册](references.md#iucr) · [全部课件](index.md#course-sources)

<!-- course:body -->

## 1.1 晶格与基元

来源：S1，第 7–17、38–39 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

周期晶体具有长程周期性。非晶体可以保留近邻配位等短程有序，但缺乏长程平移周期；准晶具有长程有序，却没有普通三维周期晶格的平移周期。

布拉维格子是所有整数线性组合的端点集合：

$$
\mathbf R=n_1\mathbf a_1+n_2\mathbf a_2+n_3\mathbf a_3,
\qquad n_i\in\mathbb Z.
$$

各格点在平移意义下等价。给每个格点放置相同的原子组合，才能得到具体晶体：

$$
\text{晶体结构}=\text{布拉维格子}+\text{基元},\qquad
\mathbf r_{\mathbf R\kappa}=\mathbf R+\vec{\tau}_\kappa.
$$

$\vec{\tau}_\kappa$ 给出基元内第 $\kappa$ 个原子的位置，原子种类也必须注明。==「一个格点」与「一个原子」只有在单原子基元时才可等同==。

**石墨烯**：蜂窝排列不能视为单原子布拉维格子——每个碳原子有三条互成 $120^\circ$ 的共价键，但沿键长 $d$ 从 $A$ 原子纯平移到最近邻 $B$ 原子后，三条键的朝向恰好反向 $180^\circ$，周围环境无法通过纯平移重合。因此必须==把平移等价的 $A$ 原子抽出来构成二维三角布拉维格子，再在每个格点放置含 $(A,B)$ 两个碳原子的基元==。

**石墨烯原胞基矢与分数坐标的几何取法**：以某 $A$ 原子为原点 $(0,0)$、水平键方向为 $+\hat{\mathbf x}$（最近邻 C—C 键长记作 $d$；课件 S1 第 16–17 页记作 $a$，本文为与晶格常数 $a=\sqrt3d$ 区分而记为 $d$）：

1. 先沿水平键走 $d$ 到达相邻 $B$ 原子 $(d,0)$；
2. 再分别沿 $\mp 60^\circ$ 方向的两条键走 $d$，偏移量为 $(\frac d2,\mp\frac{\sqrt3}{2}d)$，即抵达距离原点最近的两个**平移等价 $A$ 格点**，于是得到原始基矢：

$$
\mathbf a_1=\frac{3d}{2}\hat{\mathbf x}-\frac{\sqrt3d}{2}\hat{\mathbf y},
\quad
\mathbf a_2=\frac{3d}{2}\hat{\mathbf x}+\frac{\sqrt3d}{2}\hat{\mathbf y},
\qquad |\mathbf a_1|=|\mathbf a_2|=\sqrt3d,\quad \angle(\mathbf a_1,\mathbf a_2)=60^\circ.
$$

3. 由 $\mathbf a_1+\mathbf a_2=(3d,0)$ 立即看出 $B$ 原子位矢 $(d,0)$ 恰在菱形原胞长对角线的 $1/3$ 处，由此写出双原子基元的分数坐标：

$$
\vec{\tau}_A=\mathbf 0\to(0,0),\qquad
\vec{\tau}_B=d\hat{\mathbf x}=\frac{\mathbf a_1+\mathbf a_2}{3}\to\left(\frac13,\frac13\right).
$$

按共享关系核验原胞原子数：菱形四个顶角均为 $A$ 原子，各被 4 个相邻菱形共享，共贡献 $4\times\frac14=1$ 个 $A$ 原子；胞内完整包含 $1$ 个 $B$ 原子，合计每原胞含 $2$ 个碳原子。

![石墨烯蜂窝结构中的 A/B 双子格、原胞基矢与分数坐标](../../assets/solid-state/graphene.png)

依据 S1 第 16 页重绘：红蓝两色区分平移不等价的 $A/B$ 子格（均为碳原子），黄色虚线菱形原胞四个顶角严格落在 $A$ 格点（$O,\mathbf a_1,\mathbf a_2,\mathbf a_1+\mathbf a_2$）上，胞内含 $1$ 个 $B$ 原子（$\vec{\tau}_B=\frac13(\mathbf a_1+\mathbf a_2)$）。

## 1.2 原胞、惯用单胞与超胞

来源：S1，第 18–20、33–40 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

==原胞含一个布拉维格点==，体积

$$
\Omega=\left|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)\right|.
$$

同一晶格可以选取不同原始基矢；若新基矢由旧基矢经整数矩阵变换 $\mathbf a'_i=\sum_j M_{ij}\mathbf a_j$ 得到，且要覆盖全部同一套布拉维格点（逆变换也是整数矩阵），则必满足幺模条件 $\det M=\pm1$，因此原胞形状随之改变，但体积 $\Omega'=|\det M|\Omega=\Omega$ 严格不变。若每个基元含 $s$ 个原子，则每个原胞必含 $s$ 个原子。

**任意晶体取原胞基矢的通用三步法**：

1. **先分格子与基元**：识别所有经纯平移后**原子种类与周边键向都完全一致**的等价位点，它们构成底层布拉维格子；其余不等价原子归入基元。
2. **选不共面的最短格矢**：从任一格点 $O$ 出发，连向邻近格点取三个不共面（二维取两个不共线）的格矢 $\mathbf a_1,\mathbf a_2,\mathbf a_3$，保证所张平行六面体内部及面、棱上**不再包含其他布拉维格点**（存在多种选法时，优先选能体现晶格旋转对称性的对称基矢）。
3. **体积与整数坐标双重验算**：核算原胞体积 $|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)|=V_{\mathrm{conv}}/Z_{\mathrm{conv}}$（$Z_{\mathrm{conv}}$ 为惯用胞内格点数），确认惯用胞中所有格点都能写成 $\mathbf a_i$ 的**整数**线性组合，最后写出基元内各原子的分数坐标 $\vec{\tau}_\kappa$。

Wigner–Seitz（WS）原胞的构造：选一个格点，连接周围格点，作连线的垂直平分面，取最靠近中心格点的封闭区域。等价地，它就是==空间中离中心格点比离其他任何格点都更近的点的集合（Voronoi 胞）==，天然满足无缝铺满全空间、只含 1 个格点且体积为 $\Omega$，并完整保留晶格点群对称性。必要时须计入次近邻格点才能把边界截完整——例如三维 FCC 仅靠 12 个最近邻就围成完整的菱形十二面体，而 BCC 的 8 个最近邻只围成八面体，必须再引入 6 个次近邻 $(\pm a,0,0),(0,\pm a,0),(0,0,\pm a)$ 截去六个尖角，才得到截角八面体。

惯用单胞突出晶格对称性，可能含多个格点。超胞由原胞或惯用单胞作整数倍扩展，便于描述缺陷、掺杂和计算模型。

![二维布拉维格子的多种原胞选取与 Wigner–Seitz 原胞](../../assets/solid-state/ws-cell.png)

依据 S1 第 18–19 页重绘：在严格 1:1 等比例坐标下，不同形状的平行四边形原胞 ①、② 经幺模变换保持同面积，而 Wigner–Seitz 原胞各边均为近邻连线的严格垂直平分线（已标直角符号），完整保留晶格点群对称性。

## 1.3 三种立方布拉维格子

来源：S1，第 21–32 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

下表的 $a$ 均为惯用立方单胞的边长，且讨论单原子基元。

| 格子 | 惯用胞格点数 $Z$ | 原胞体积 $\Omega$ | 最近邻距离 $d_{\mathrm{NN}}$ | 配位数 | 硬球致密度 $\eta$ | 实空间 WS 原胞 |
| --- | ---: | --- | --- | ---: | --- | --- |
| SC | 1 | $a^3$ | $a$（棱长） | 6 | $\pi/6\approx52.4\%$ | 立方体 |
| BCC | 2 | $a^3/2$ | $\sqrt3a/2$（半体对角线） | 8 | $\sqrt3\pi/8\approx68.0\%$ | 截角八面体 |
| FCC | 4 | $a^3/4$ | $a/\sqrt2$（半面对角线） | 12 | $\pi/(3\sqrt2)\approx74.0\%$ | 菱形十二面体 |

其中硬球致密度按最近邻相切（球半径 $R=d_{\mathrm{NN}}/2$）计算：==$\eta=Z\cdot\frac43\pi(d_{\mathrm{NN}}/2)^3/a^3$==。配位数可直接从几何读出：SC 沿 $\pm x,\pm y,\pm z$ 共 6 个；BCC 体心连向立方体 8 个顶角；FCC 顶角在 $xy,yz,zx$ 三个坐标面内各有 4 个最近邻面心，共 $3\times4=12$ 个。

**三种立方布拉维格子的原胞基矢到底怎么取？**（对照 S1 第 23、25、30 页）

$$
\begin{aligned}
\mathrm{SC}:\quad&\mathbf a_1=a(1,0,0),\quad
\mathbf a_2=a(0,1,0),\quad\mathbf a_3=a(0,0,1),\\
\mathrm{BCC}:\quad&\mathbf a_1=\frac a2(-1,1,1),\quad
\mathbf a_2=\frac a2(1,-1,1),\quad\mathbf a_3=\frac a2(1,1,-1),\\
\mathrm{FCC}:\quad&\mathbf a_1=\frac a2(0,1,1),\quad
\mathbf a_2=\frac a2(1,0,1),\quad\mathbf a_3=\frac a2(1,1,0).
\end{aligned}
$$

- **SC（简立方）**：惯用胞仅含 $Z=1$ 个格点，本身就是原胞，直接沿立方体三条正交棱边取 $\mathbf a_1,\mathbf a_2,\mathbf a_3$，夹角 $90^\circ$，体积 $\Omega=a^3$。
- **BCC（体心立方）**：惯用胞含 $Z=2$ 个格点（顶角 $8\times\frac18$ + 体心 $1$），故==原胞体积必须为 $a^3/2$==。
    - **对称取法（最常用）**：把原点 $O$ 放在某立方体的**体心** $(\frac a2,\frac a2,\frac a2)$，向该立方体的三个顶点 $(0,a,a),(a,0,a),(a,a,0)$ 引矢量（完全等价地，把 $O$ 放在顶角 $(0,0,0)$，指向三个相邻立方体的体心 $(-\frac a2,\frac a2,\frac a2),(\frac a2,-\frac a2,\frac a2),(\frac a2,\frac a2,-\frac a2)$）。三基矢等长 $|\mathbf a_i|=\frac{\sqrt3}{2}a$（恰好等于最近邻距），两两夹角 $\arccos(-1/3)\approx109.47^\circ$，围成一个沿 $[111]$ 保持三重旋转对称的菱面体。
    - **体积与整数覆盖验算**：$\Omega=|\det[\mathbf a_1,\mathbf a_2,\mathbf a_3]|=\left(\frac a2\right)^3\cdot 4=\frac{a^3}{2}$；且三条惯用棱边恰为整数和 $\mathbf a_2+\mathbf a_3=a\hat{\mathbf x},\;\mathbf a_3+\mathbf a_1=a\hat{\mathbf y},\;\mathbf a_1+\mathbf a_2=a\hat{\mathbf z}$，原胞对顶角 $\mathbf a_1+\mathbf a_2+\mathbf a_3=\frac a2(1,1,1)$（对应 $O$ 取在 $(0,0,0)$ 时惯用胞的体心格点；若 $O$ 取在体心，则加上该矢量恰达立方体对顶角 $(a,a,a)$），表明所有 BCC 格点均可写成整系数线性组合。
    - **等价的非对称取法**：也可以取两条棱边加一条体心矢量 $\mathbf a'_1=a(1,0,0),\;\mathbf a'_2=a(0,1,0),\;\mathbf a'_3=\frac a2(1,1,1)$，其体积同样为 $a^3/2$，但破坏了三基矢的等价对称性；教材与课件采用对称取法，后续求 BCC 倒格子时只需一次循环置换即可立得 FCC。
- **FCC（面心立方）**：惯用胞含 $Z=4$ 个格点（顶角 $8\times\frac18$ + 面心 $6\times\frac12$），故==原胞体积必须为 $a^3/4$==。
    - **几何取法**：把原点 $O$ 放在惯用立方体的顶角 $(0,0,0)$，直接连向与该顶角共面的**三个最近邻面心**——$yz$ 面心 $(0,\frac a2,\frac a2)$、$xz$ 面心 $(\frac a2,0,\frac a2)$、$xy$ 面心 $(\frac a2,\frac a2,0)$。三基矢等长 $|\mathbf a_i|=a/\sqrt2$（最近邻距），两两夹角 $\arccos(1/2)=60^\circ$。
    - **体积与顶点验算**：$\Omega=\left(\frac a2\right)^3\cdot 2=\frac{a^3}{4}$；该菱面体原胞的 8 个顶点**全部落在单个惯用立方体上**——除 $O$ 与上述 3 个面心外，$\mathbf a_1+\mathbf a_2=(\frac a2,\frac a2,a)$、$\mathbf a_2+\mathbf a_3=(a,\frac a2,\frac a2)$、$\mathbf a_3+\mathbf a_1=(\frac a2,a,\frac a2)$ 恰好是其余 3 个面心，$\mathbf a_1+\mathbf a_2+\mathbf a_3=(a,a,a)$ 恰好是对顶角，胞内与棱面上不再含任何多余格点。

![常见晶体原胞基矢几何构造详解：SC / BCC / FCC / HCP](../../assets/solid-state/primitive-basis-vectors.png)

依据 S1 第 23、25、30 页重绘并扩展：展示 SC、BCC、FCC 菱面体原胞如何嵌入惯用立方胞，以及 HCP 六方原胞与任意晶体选取原胞基矢的「通用三步法」。

**计数方法**：惯用立方胞的顶角贡献 $1/8$，棱上贡献 $1/4$，面上贡献 $1/2$，胞内贡献 1。这些分数来自相邻单胞的共享关系。

## 1.4 晶向、晶面和密勒指数

来源：S2，第 3–12 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

晶向 $[uvw]$ 表示与 $u\mathbf a+v\mathbf b+w\mathbf c$ 平行的方向，通常采用惯用单胞基矢并约成最小整数比。负指数用上横线，如 $[\bar110]$。

晶面指数 $(hkl)$ 的截距法：

1. 用所选晶胞的轴长为单位写出三个截距。
2. ==取倒数，平行于某轴时该项为 0==。
3. ==化为最小整数比；通过原点的面先平移到同族另一平面==。

截距 $(1,2,3)$ 取倒数得 $(1,\frac12,\frac13)$，通分去分母给出 $(632)$；截距 $(3,\infty,1)$ 取倒数得 $(\frac13,0,1)$，化简给出 $(103)$。若晶面过原点（如经过 $(0,0,0),(1,1,0),(0,0,1)$），可将其沿 $+\hat{\mathbf y}$ 平移一个单位，新截距为 $(-1,1,\infty)$，得 $(\bar110)$。

| 写法 | 表示对象 |
| --- | --- |
| $[uvw]$ | 一个晶向 |
| $\langle uvw\rangle$ | 对称性等价的晶向族 |
| $(hkl)$ | 指定取向的晶面或晶面族 |
| $\{hkl\}$ | 对称性等价的晶面族 |

立方晶体惯用轴彼此正交且等长，因此倒格矢 $\mathbf G_{hkl}\propto h\hat{\mathbf x}+k\hat{\mathbf y}+l\hat{\mathbf z}$ 恰好与 $[hkl]$ 同向，故 $(hkl)$ 的法线平行于 $[hkl]$；一般非正交或不等轴晶系中必须用倒格矢 $\mathbf G_{hkl}$ 求法线（见 1.8 节证明）。反向晶向具有相同的直线取向，但作为有向矢量并不相同；是否对称等价还要检查晶体点群。

**六方晶格的四指数（Miller–Bravais）记号**：在六方底面内取三条互成 $120^\circ$ 的等价轴 $\mathbf a_1,\mathbf a_2,\mathbf a_3$（满足 $\mathbf a_1+\mathbf a_2+\mathbf a_3=\mathbf 0$），再配垂直底面的 $\mathbf c$ 轴。设某晶面在三底轴截距为 $p,q,r$（对应倒数 $h:k:i=1/p:1/q:1/r$），因三截点共线，由平面向量共线条件可得 $1/p+1/q+1/r=0$，即恒有

$$
i=-(h+k).
$$

（课件 S2 第 11 页将第三指数记作 $m$，写作 $(hkml)$。）引入多余第三轴的好处是让对称等价的晶面形式完全统一：例如六方柱面的六个侧面在三指数下写作 $(100),(010),(\bar110)$ 等看似不同，在四指数下则统一属于 $\{10\bar10\}$ 族（见 1.8 节配图右栏）。**晶向**的四指数 $[uvtw]$（同样满足 $t=-(u+v)$）不能用截距法，而要由三指数矢量 $U\mathbf a_1+V\mathbf a_2+W\mathbf c=u\mathbf a_1+v\mathbf a_2+t\mathbf a_3+w\mathbf c$ 并利用 $\mathbf a_3=-(\mathbf a_1+\mathbf a_2)$ 解出：

$$
u=\frac{2U-V}{3},\qquad v=\frac{2V-U}{3},\qquad t=-\frac{U+V}{3},\qquad w=W,
$$

再约成最小整数比（例如 $[100]\to[2\bar1\bar10]$，$[110]\to[11\bar20]$）。

![三种立方布拉维格子惯用单胞与低指数密勒晶面（100）（110）（111）示意](../../assets/solid-state/cubic-lattices-planes.png)

## 1.5 对称操作、点群和空间群

来源：S2，第 13–34、42–44 页。

对称性是系统在变换下的不变性。点对称操作包括恒等、旋转、镜面反射、中心反演及其复合。对称元素是轴、面、中心等几何对象，操作是对空间点执行的变换。

| 操作 | Schoenflies 记号 | 国际记号 |
| --- | --- | --- |
| 恒等 | $E$ | $1$ |
| $n$ 重旋转 | $C_n$ | $n$ |
| 镜面反射 | $\sigma$ | $m$ |
| 中心反演 | $i$ | $\bar1$ |
| 旋转后反射／反演 | $S_n$ 表示旋转后水平镜面反射 | $\bar n$ 表示旋转后反演 |

$S_n$ 与 $\bar n$ 的定义不同，不能按相同下标直接替换。常见对应关系为：$\bar1=i=S_2$、$\bar2=m=\sigma$、$\bar3$ 生成的群与 $C_{3i}=S_6$ 相同、$\bar4$ 与 $S_4$ 生成相同的群、$\bar6$ 生成的群与 $C_{3h}$（由 $S_3$ 生成）相同（因 $C_6$ 后反演等价于 $C_3^{-1}$ 后经垂直于旋转轴的水平镜面 $\sigma_h$ 反射，即 $\bar6=S_3^{-1}$）。

对称操作构成群，满足封闭性、结合律、存在单位元和每个元素存在逆元。结合律不等于交换律，连续施加两次旋转通常与操作顺序有关。

三维周期晶体的点群有 32 类，空间群有 230 类。空间群还包括平移、螺旋轴、滑移面等操作。点群可理解为去掉空间群操作的平移部分后得到的旋转／反射类型群。

下面按晶系列出 32 类点群。国际记号中的上横线表示旋转反演；数字及镜面的位置编码相应的对称方向。

| 晶系 | 国际记号 | Schoenflies 记号 | 类数 |
| --- | --- | --- | ---: |
| 三斜 | $1,\bar1$ | $C_1,C_i$ | 2 |
| 单斜 | $2,m,2/m$ | $C_2,C_s,C_{2h}$ | 3 |
| 正交 | $222,mm2,mmm$ | $D_2,C_{2v},D_{2h}$ | 3 |
| 四方 | $4,\bar4,4/m,422,4mm,\bar42m,4/mmm$ | $C_4,S_4,C_{4h},D_4,C_{4v},D_{2d},D_{4h}$ | 7 |
| 三方 | $3,\bar3,32,3m,\bar3m$ | $C_3,C_{3i},D_3,C_{3v},D_{3d}$ | 5 |
| 六方 | $6,\bar6,6/m,622,6mm,\bar6m2,6/mmm$ | $C_6,C_{3h},C_{6h},D_6,C_{6v},D_{3h},D_{6h}$ | 7 |
| 立方 | $23,m\bar3,432,\bar43m,m\bar3m$ | $T,T_h,O,T_d,O_h$ | 5 |

$C_{3i}$ 也常写作 $S_6$。记号对照可核查 [IUCr 的国际表入门文章](https://journals.iucr.org/j/issues/2010/05/02/kk5061/index.html)。先掌握各类操作及典型结构的对称性，再用表查名称，比孤立背诵符号更容易理解。

**晶体学限制**：周期晶格的旋转阶数只允许 $1,2,3,4,6$。原因在于：一方面，在以旋转轴为 $z$ 轴的直角坐标系下，绕轴转角 $\theta$ 的矩阵为 $\mathrm{diag}(R_{2\mathrm D}(\theta),1)$，其迹为 $1+2\cos\theta$；另一方面，若改用晶格原始基矢作基底，旋转操作把任意整系数格矢映为整系数格矢，故表示矩阵的每个元素都是整数、迹必为整数。因为相似变换不改变矩阵的迹，所以必须满足

$$
1+2\cos\theta\in\mathbb Z \implies 2\cos\theta\in\{-2,-1,0,1,2\}.
$$

对应 $\theta=\pi,2\pi/3,\pi/2,\pi/3,0$（即 $2,3,4,6,1$ 重轴）。准晶缺乏这里要求的周期平移格子，因此可以具有五重或十重旋转对称。

**Neumann 原理**：晶体宏观物理性质的对称性至少包含晶体点群的对称性。例如立方晶体的对称二阶电导张量简化为 $\sigma_{ij}=\sigma\delta_{ij}$；更高阶性质仍可能表现出各向异性。

## 1.6 七个晶系与十四种布拉维格子

来源：S2，第 35–41 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

晶系按晶体点群分类；晶格系统按布拉维格子的对称性分类。「三方晶系」和「菱方格子」处在不同分类层次。

| 晶系 | 识别对称性 | 常用晶胞描述 | 相关格子类型 |
| --- | --- | --- | --- |
| 三斜 | 无非平凡旋转，可能有反演 | 一般 $a,b,c,\alpha,\beta,\gamma$ | P |
| 单斜 | 一条二重轴或一个镜面 | 常取唯一轴 $b$（$\alpha=\gamma=90^\circ$） | P、C |
| 正交 | 三条正交二重轴或相关镜面 | 三轴互相垂直 | P、C、I、F |
| 四方 | 一条四重轴或四重反演轴 | $a=b$，三轴互相垂直 | P、I |
| 三方 | 一条三重轴或三重反演轴 | 可用六方轴；菱方原胞也常用 | 可兼容六方 P 或菱方 R |
| 六方 | 一条六重轴或六重反演轴 | $a=b$，$\alpha=\beta=90^\circ,\gamma=120^\circ$ | 六方 P |
| 立方 | 四条三重轴 | $a=b=c$，三轴互相垂直 | P、I、F |

十四类的计数应按**晶格系统**进行：==三斜 1、单斜 2、正交 4、四方 2、菱方 1、六方 1、立方 3，总数 14==。**为何不是 $7\times4=28$ 种？** 因为许多中心化操作要么与已有格子等价、要么破坏晶系对称性：例如四方底心（C）把底面旋转 $45^\circ$ 取新轴后仍是更小的四方简单（P）格子，四方面心（F）旋转 $45^\circ$ 后等价于四方体心（I）；而立方仅在一对面上加底心（C）会破坏立方晶系必需的四条三重轴，直接退化为四方格子。晶胞参数的数值相等可能是偶然的，晶系最终由对称性决定。

**课件例子订正**：S2 第 38 页将两个例子的格子类型对调了。α 石英属于三方晶系，具有六方 P 格子（常见空间群 $P3_121$ 或其手性伙伴 $P3_221$）；刚玉属于三方晶系，具有菱方 R 格子，空间群 $R\bar3c$。刚玉可以用六方轴描述惯用胞，这不把它的 R 格子变成 P 格子。核对来源：[AFLOW α 石英](https://aflow.org/prototype-encyclopedia/A2B_hP9_152_c_a-001/)与[AFLOW 刚玉](https://aflow.org/prototype-encyclopedia/A2B3_hR10_167_c_e-001/)；分类层次参考 [IUCr 命名说明](https://www.iucr.org/who-we-are/commissions/commission-on-crystallographic-nomenclature/published-reports/bravais)。

## 1.7 典型晶体结构

来源：S1，第 36–39 页；S2，第 45–55 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

下表的分数坐标以对应惯用胞为基准。「基元代表」表示在每个布拉维格点放置的原子组合。

| 结构 | 布拉维格子与基元代表 | 每原胞原子数 | 近邻配位 | 空间群 |
| --- | --- | ---: | --- | --- |
| 金刚石 | FCC；同种原子 $(0,0,0),(1/4,1/4,1/4)$ | 2 | 4 | $Fd\bar3m$，227 |
| 闪锌矿 | FCC；两种原子 $(0,0,0),(1/4,1/4,1/4)$ | 2 | 各 4 | $F\bar43m$，216 |
| 岩盐 NaCl | FCC；两种原子 $(0,0,0),(1/2,0,0)$ | 2 | 各 6 | $Fm\bar3m$，225 |
| CsCl | SC；两种原子 $(0,0,0),(1/2,1/2,1/2)$ | 2 | 各 8 | $Pm\bar3m$，221 |
| 萤石 CaF$_2$ | FCC；Ca $(0,0,0)$，F $(1/4,1/4,1/4),(3/4,3/4,3/4)$ | 3 | Ca 为 8，F 为 4 | $Fm\bar3m$，225 |
| 纤锌矿 | 六方 P；基元含 2 个阳离子和 2 个阴离子 | 4 | 各 4 | $P6_3mc$，186 |
| 理想立方钙钛矿 $AB\mathrm O_3$ | SC；A 在角、B 在体心、O 在三个面心 | 5 | B—O 为 6，A—O 为 12 | $Pm\bar3m$，221 |
| 2H 相层状 TMD | 六方 P；两层 $MX_2$ 构成基元 | 6 | 金属对硫族原子为 6 | $P6_3/mmc$，194 |

CsCl 的体心位置与顶角位置原子不同，沿 $\frac a2(1,1,1)$ 平移会把 $\mathrm{Cs}^+$ 移到 $\mathrm{Cl}^-$ 上、无法使晶体重合，因此它的布拉维格子是 **SC**（附双原子基元）；同样的几何框架只有当体心与顶角全为同种原子时才是 BCC。金刚石与闪锌矿可视为两套 FCC 沿体对角线偏移 $(\frac14,\frac14,\frac14)$ 嵌套而成，惯用胞内 4 个偏移原子占据 8 个小卦限中的 4 个，最近邻键长为 $\frac{\sqrt3}{4}a$、呈正四面体配位；二者区别在于金刚石两套子格为同种原子（具有反演中心，$Fd\bar3m$），而闪锌矿为两种不同原子（破缺中心反演对称，$F\bar43m$，因而可呈现压电与非线性光学效应）。

![四种典型复式晶体结构对比：金刚石、岩盐、氯化铯与钙钛矿](../../assets/solid-state/typical-crystal-structures.png)

**补充：密堆积与 HCP 原胞基矢**。等径硬球三维最密堆积有两种典型序列：FCC 沿 $[111]$ 为 ABCABC，六方密排（HCP）沿 $[0001]$ 为 ABAB，二者配位数都是 12，理想致密度均为 $\pi/(3\sqrt2)\approx74.05\%$。HCP 是==**六方 P 布拉维格子加双原子基元**==（不是第十五种布拉维格子，因为从 A 层平移到 B 层后近邻三角形取向相差 $60^\circ$，不能仅靠纯平移重合）：

- **原胞基矢**：取夹角 $120^\circ$ 的底面基矢与垂直 $c$ 轴，

    $$
    \mathbf a_1=a(1,0,0),\qquad \mathbf a_2=a\left(-\frac12,\frac{\sqrt3}{2},0\right),\qquad \mathbf a_3=c(0,0,1),
    $$

    原胞体积 $\Omega=\frac{\sqrt3}{2}a^2c$（含 2 个原子）。

- **双原子基元坐标**：A 层原子在 $(0,0,0)$，B 层原子位于下方正三角形重心的正上方半层高处，在上述 $120^\circ$ 基矢下分数坐标为 $(\frac23,\frac13,\frac12)$（若改取夹角 $60^\circ$ 的底面基矢 $\mathbf a_2'=a(\frac12,\frac{\sqrt3}{2},0)$，则记作 $(\frac13,\frac13,\frac12)$）。
- **理想轴比 $c/a$ 推导**：B 原子与其下方三个 A 原子构成棱长为 $a$ 的正四面体；底面正三角形外接圆半径为 $a/\sqrt3$，故半层高 $\frac c2=\sqrt{a^2-(a/\sqrt3)^2}=\sqrt{\frac23}a$，立得理想密排轴比 $c/a=\sqrt{8/3}\approx1.633$。

## 1.8 倒格子

来源：S3，第 15–25、34–35 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

**物理动机与定义**：晶体中的电子密度、静电势等周期物理量满足 $\rho(\mathbf r+\mathbf R)=\rho(\mathbf r)$。将其作三维平面波傅里叶展开 $\rho(\mathbf r)=\sum_{\mathbf G}\rho_{\mathbf G}e^{i\mathbf G\cdot\mathbf r}$，平移不变性要求每个允许波矢 $\mathbf G$ 满足

$$
e^{i\mathbf G\cdot\mathbf R}=1\quad\text{对所有 }\mathbf R,
\qquad\mathbf G=h\mathbf b_1+k\mathbf b_2+l\mathbf b_3\quad(h,k,l\in\mathbb Z).
$$

所有这些波矢的端点在波矢空间（倒易空间）也构成一个布拉维格子，称为**倒格子**。令 $\mathbf R=n_1\mathbf a_1+n_2\mathbf a_2+n_3\mathbf a_3$，上式对任意整数 $n_j$ 成立等价于==倒易基矢满足对偶正交关系 $\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$==：

$$
\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}.
$$

**求倒格子基矢的两种方法**（对照 S3 第 24 页）：

1. **矢量叉乘法**：由 $\mathbf b_1\perp\mathbf a_2,\mathbf a_3$ 知 $\mathbf b_1=C(\mathbf a_2\times\mathbf a_3)$，再代入 $\mathbf b_1\cdot\mathbf a_1=2\pi$ 解出 $C=2\pi/[\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)]$，得

    $$
    \mathbf b_1=2\pi\frac{\mathbf a_2\times\mathbf a_3}{\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)},
    \quad\mathbf b_2,\mathbf b_3\text{ 由循环置换得到}.
    $$

2. **几何法**：以求 $\mathbf b_1$ 为例，先找到 $\mathbf a_2,\mathbf a_3$ 所张平面的法线方向（取满足 $\mathbf a_1\cdot\mathbf b_1>0$ 的一侧）作为 $\mathbf b_1$ 方向；再量出 $\mathbf a_1$ 与 $\mathbf b_1$ 的夹角 $\varphi$，由 $|\mathbf a_1||\mathbf b_1|\cos\varphi=2\pi$ 直接得长度 $|\mathbf b_1|=2\pi/(|\mathbf a_1|\cos\varphi)$（在二维斜格子中即为 $\mathbf b_1\perp\mathbf a_2$、$\mathbf b_2\perp\mathbf a_1$）。

将正、倒基矢分别排成列矩阵 $A=[\mathbf a_1,\mathbf a_2,\mathbf a_3]$、$B=[\mathbf b_1,\mathbf b_2,\mathbf b_3]$，由 $B^TA=2\pi I$ 两边取行列式立得正、倒原胞体积互为倒数：$\Omega\Omega^*=(2\pi)^3$。倒格矢量纲为长度的倒数。

**倒格矢与晶面族的严格关系**（S3 第 34–35 页）：设晶面 $(hkl)$ 在所选晶胞轴上的截距为 $\mathbf a_1/h,\mathbf a_2/k,\mathbf a_3/l$（这里使用与该组晶胞轴互为对偶的倒易基矢），则面内两条不共线矢量 $\mathbf v_1=\mathbf a_1/h-\mathbf a_2/k$、$\mathbf v_2=\mathbf a_2/k-\mathbf a_3/l$ 均满足

$$
\mathbf G_{hkl}\cdot\mathbf v_1=(h\mathbf b_1+k\mathbf b_2+l\mathbf b_3)\cdot\left(\frac{\mathbf a_1}{h}-\frac{\mathbf a_2}{k}\right)=2\pi-2\pi=0,\qquad \mathbf G_{hkl}\cdot\mathbf v_2=0,
$$

从而严格证明 ==$\mathbf G_{hkl}\perp(hkl)$==。进一步，原点到该晶面的垂直距离即为任一截距矢量在单位法矢 $\hat{\mathbf n}=\mathbf G_{hkl}/|\mathbf G_{hkl}|$ 上的投影：

$$
d_{hkl}=\frac{\mathbf a_1}{h}\cdot\frac{\mathbf G_{hkl}}{|\mathbf G_{hkl}|}=\frac{2\pi}{|\mathbf G_{hkl}|}.
$$

> 注意：上式给出的是相邻物理晶面间距，要求 $(hkl)$ 是该法向上的**最短倒格矢**（互质整数；若采用 FCC/BCC 惯用胞指数，形式上的倒格矢 $\mathbf G_{hkl}^{\mathrm{conv}}$ 不一定落在真正倒格子的格点上，需结合 1.11 节中心化消光条件判断）。立方惯用胞下直接化简为

$$
d_{hkl}=\frac a{\sqrt{h^2+k^2+l^2}}.
$$

![倒格子基矢几何构造、晶面正交性与六方四指数规则](../../assets/solid-state/reciprocal-lattice-geometry.png)

依据 S3 第 23–24、34 页与 S2 第 11–12 页重绘：左栏以二维斜晶格直观呈现几何法求 $\mathbf b_1,\mathbf b_2$ 及 $\mathbf G_{11}\perp(11)$；右栏展示六方三等价底轴与 $\{10\bar10\}$ 柱面。

**傅里叶与衍射含义**：周期密度展开系数 $\rho_{\mathbf G}$ 由基元及电子云分布决定。衍射测得的是散射振幅模平方 $|\sum\cdots|^2$；倒格子决定哪些方向**允许**出现衍射斑，而基元结构因子调节各峰强并可导致特定倒格点消光。

## 1.9 立方格子的倒格子与第一布里渊区

来源：S3，第 26–33、36–37 页。 · <span class="notes-badge notes-badge--exam">期末重点</span>

将 1.3 节的原始基矢代入叉乘公式。以 BCC 的 $\mathbf b_1$ 为例：$\mathbf a_2\times\mathbf a_3=\frac{a^2}{4}(1,-1,1)\times(1,1,-1)=\frac{a^2}{4}(0,2,2)=\frac{a^2}{2}(0,1,1)$，除以原胞体积 $\Omega=a^3/2$ 并乘 $2\pi$，立得

$$
\mathbf b_1=\frac{2\pi}{a}(0,1,1)=\frac{4\pi/a}{2}(0,1,1).
$$

对比 1.3 节 FCC 原始基矢 $\frac{a_{\mathrm{conv}}}{2}(0,1,1)$，一眼即可识别 BCC 的倒格子是**惯用立方边长为 $b_{\mathrm{conv}}=4\pi/a$ 的 FCC 格子**（因子 4 而非 2 正源于 $\frac{2\pi}{a}=\frac{4\pi/a}{2}$）。同理循环置换并计算 FCC 的倒易基矢，可得：

$$
\begin{aligned}
\mathrm{BCC}:\quad&\mathbf b_1=\frac{2\pi}{a}(0,1,1),\quad
\mathbf b_2=\frac{2\pi}{a}(1,0,1),\quad\mathbf b_3=\frac{2\pi}{a}(1,1,0),\\
\mathrm{FCC}:\quad&\mathbf b_1=\frac{2\pi}{a}(-1,1,1),\quad
\mathbf b_2=\frac{2\pi}{a}(1,-1,1),\quad\mathbf b_3=\frac{2\pi}{a}(1,1,-1).
\end{aligned}
$$

| 正格子 | 倒格子 | 倒格子惯用立方边长 | 第一布里渊区形状 | 代表高对称点（单位：$2\pi/a$） |
| --- | --- | --- | --- | --- |
| SC | SC | $2\pi/a$ | 立方体 | $\Gamma(0,0,0),\;X(0,\frac12,0),\;M(\frac12,\frac12,0),\;R(\frac12,\frac12,\frac12)$ |
| BCC | FCC | $4\pi/a$ | 菱形十二面体 | $\Gamma(0,0,0),\;H(0,1,0),\;N(\frac12,\frac12,0),\;P(\frac12,\frac12,\frac12)$ |
| FCC | BCC | $4\pi/a$ | 截角八面体 | $\Gamma(0,0,0),\;X(0,1,0),\;L(\frac12,\frac12,\frac12),\;W(\frac12,1,0),\;K(\frac34,\frac34,0),\;U(\frac14,1,\frac14)$ |

==第一布里渊区是倒格子中以原点 $\Gamma$ 为中心的 WS 原胞==（各边界面即垂直平分倒格矢的布拉格平面 $2\mathbf k\cdot\mathbf G+G^2=0$），体积为 $(2\pi)^3/\Omega$。例如 FCC 的倒格子是边长 $4\pi/a$ 的 BCC：8 个最近邻倒格矢 $\frac{2\pi}{a}(\pm1,\pm1,\pm1)$ 的垂直平分面围成正八面体（对应 8 个六边形面，面心为 $L$），再被 6 个次近邻倒格矢 $\frac{2\pi}{a}(\pm2,0,0)$ 等截去 6 个尖角（对应 6 个正方形面，面心为 $X$），即得截角八面体。正格子 WS 原胞和第一布里渊区位于不同空间，BCC/FCC 两行的形状恰好互换，极易混淆。

![立方晶系第一布里渊区三维构型与高对称点对比](../../assets/solid-state/fcc-bz.png)

依据 S3 第 27–31 页重绘升级：对比 SC（立方体）、BCC（菱形十二面体）与 FCC（截角八面体）第一布里渊区的三维构型、体积及高对称点坐标，并附实空间 WS 原胞与第一布里渊区防混淆口诀。

## 1.10 Bragg 条件、Laue 条件与 Ewald 球

来源：S3，第 3–14 页；S4，第 4–19 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

晶面的相邻散射波光程差为 $2d\sin\theta$，相长干涉要求

$$
2d\sin\theta=n\lambda.
$$

$\theta$ 是入射波与晶面的夹角，实验横轴通常是 $2\theta$。现代指标常将级次 $n$ 吸收进 $(nh,nk,nl)$，写成 $2d_{hkl}\sin\theta=\lambda$。

令入射、出射波矢为 $\mathbf k,\mathbf k'$，散射矢量为 $\mathbf Q=\mathbf k'-\mathbf k$。来自原点与格点 $\mathbf R$ 的散射波相位差为 $\Delta\phi=(\mathbf k'-\mathbf k)\cdot\mathbf R=\mathbf Q\cdot\mathbf R$；全晶体格点相长干涉要求对所有 $\mathbf R$ 均有 $e^{-i\mathbf Q\cdot\mathbf R}=1$（即 $\mathbf Q\cdot\mathbf R=2\pi m$），结合弹性散射立得 **Laue 条件**：

$$
|\mathbf k|=|\mathbf k'|=\frac{2\pi}{\lambda},\qquad
\mathbf Q=\mathbf G\quad(\text{等价于 }\mathbf Q\cdot\mathbf a_i=2\pi m_i).
$$

矢量符号反向不影响最终条件，因为倒格子含 $\pm\mathbf G$。

**Laue 条件与 Bragg 定律的等价性**：由 $|\mathbf k+\mathbf G|=|\mathbf k|$ 平方化简得

$$
2\mathbf k\cdot\mathbf G+G^2=0\iff \mathbf k\cdot\left(-\frac{\mathbf G}{2}\right)=\left(\frac G2\right)^2.
$$

这表明若以原点 $O$ 为起点作波矢 $\mathbf k$，其终点必落在 $-\mathbf G$ 的垂直平分面（Bragg 面）上；等价地，在以 $C=-\mathbf k$ 为起点、$O$ 为终点的 Ewald 球构造中，球心 $C$ 必落在倒格矢 $+\mathbf G$ 的垂直平分面上。在等腰三角形 $\Delta COP$（两腰 $|\mathbf k|=|\mathbf k'|=2\pi/\lambda$、顶角为偏转角 $2\theta$）中，==底边 $|\mathbf G|=2|\mathbf k|\sin\theta$ 与 $|\mathbf G|=2\pi n/d_{hkl}$ 联立即严格恢复 $2d_{hkl}\sin\theta=n\lambda$==。

在倒易空间，==Ewald 球中心位于 $C=-\mathbf k$、半径 $2\pi/\lambda$，且经过倒格子原点 $O$==。固定入射方向时，落在球面上的倒格点满足衍射几何条件；还需结构因子非零。

允许改变晶体取向时，可达倒格矢满足 $G\le4\pi/\lambda$，形成限域球。波长变短时，两种球的半径变大，但某一固定取向下实际亮斑数还取决于几何、探测范围和峰强。

![倒易空间 Ewald 球构造与劳厄布拉格衍射几何](../../assets/solid-state/ewald-sphere.png)

| 方法 | 波长 | 晶体取向 | 主要思路 |
| --- | --- | --- | --- |
| Laue 法 | 连续谱 | 固定 | 改变 Ewald 球半径以获得多个反射 |
| 转晶法／Weissenberg 法 | 单色 | 转动 | 让不同倒格点依次经过球面 |
| 粉末法（补充） | 通常单色 | 大量随机取向晶粒 | 同一面间距的反射形成圆锥或环 |

!!! exam "考点聚焦：Laue 法 vs Weissenberg 法的原理与对比"
    - **Laue 法（劳厄法）**：使用**连续波长白光 X 射线**（$\lambda_{\min}\sim\lambda_{\max}$）照射**固定单晶**；在倒空间对应在原点 $O$ 处**内切**的两个极限 Ewald 球（半径分别为 $2\pi/\lambda_{\max}$ 与 $2\pi/\lambda_{\min}$）所夹区域，凡落入该区域内的倒格点均满足衍射条件；无需转动晶体，最适合快速测定**单晶取向与晶体对称性**（透射／背反射劳厄斑点），但因各斑点对应波长未知，难以直接精测晶格常数。
    - **Weissenberg 法（魏森堡法，转晶法改进）**：使用**单色 X 射线**（固定单半径 Ewald 球）照射**匀速绕某晶轴转动的单晶**，使不同倒格点依次穿过 Ewald 球面；为避免普通转晶法中同一层线斑点重叠，采用金属狭缝屏蔽其它层线，并使圆柱底片与晶体转动**同步平移**，从而把二维倒易层点一一展开记录，可精确标定指标并测定**未知单晶结构与晶格参数**。

## 1.11 结构因子与消光

来源：S4，第 20–27 页。 · <span class="notes-badge notes-badge--exam">期末重点</span> <span class="notes-badge notes-badge--calc">计算重点</span>

将晶体电子密度写成各原子密度之和 $\rho(\mathbf r)=\sum_{\mathbf R,j}\rho_j(\mathbf r-\mathbf R-\vec{\tau}_j)$，作平移换元 $\mathbf r'=\mathbf r-\mathbf R-\vec{\tau}_j$ 后，总散射振幅严格分解为晶格求和与胞内原子求和的乘积：

$$
A(\mathbf Q)=\int\rho(\mathbf r)e^{-i\mathbf Q\cdot\mathbf r}d^3r
=\sum_{\mathbf R}e^{-i\mathbf Q\cdot\mathbf R}
\underbrace{\sum_j f_j(\mathbf Q)e^{-i\mathbf Q\cdot\vec{\tau}_j}}_{S(\mathbf Q)},
\qquad f_j(\mathbf Q)\equiv\int\rho_j(\mathbf r')e^{-i\mathbf Q\cdot\mathbf r'}d^3r'.
$$

$f_j(\mathbf Q)$ 称为**原子散射因子**（对 X 射线即原子电子云的傅里叶变换，在 $\mathbf Q=\mathbf 0$ 处等于原子电子数 $Z_j$），$S(\mathbf Q)$ 是**结构因子**。采用惯用胞指标 $\mathbf G_{hkl}=h\mathbf b_1^{\mathrm{conv}}+k\mathbf b_2^{\mathrm{conv}}+l\mathbf b_3^{\mathrm{conv}}$ 与分数坐标 $\vec{\tau}_j=x_j\mathbf a_1^{\mathrm{conv}}+y_j\mathbf a_2^{\mathrm{conv}}+z_j\mathbf a_3^{\mathrm{conv}}$ 时，由 $\mathbf b_i^{\mathrm{conv}}\cdot\mathbf a_m^{\mathrm{conv}}=2\pi\delta_{im}$ 得 $\mathbf G_{hkl}\cdot\vec{\tau}_j=2\pi(hx_j+ky_j+lz_j)$，列出惯用胞内全部原子即有：

$$
S_{hkl}=\sum_{j\in\mathrm{cell}}f_j
e^{-2\pi i(hx_j+ky_j+lz_j)},\qquad
I_{hkl}\propto|S_{hkl}|^2.
$$

**为何单原子 BCC / FCC 会出现「消光」？** 如果用**原胞**基矢指标化，单原子 BCC/FCC 原胞内只有 1 个原子（$S=f$ 恒不为零）。但实验上习惯按**惯用立方胞**指标化，这相当于把 BCC/FCC 看成「SC 格子 + 2 原子/4 原子基元」；其惯用倒格子网格点比真正的 FCC/BCC 倒格子多出 2 倍或 4 倍，而==**中心化消光正是精确消掉那些不属于真正倒格子的多余网格点**==！将惯用胞内原子坐标分别代入：

- SC：$(0,0,0)$；
- BCC：$(0,0,0),(\frac12,\frac12,\frac12)$；
- FCC：$(0,0,0),(0,\frac12,\frac12),(\frac12,0,\frac12),(\frac12,\frac12,0)$，

可得：

$$
\begin{aligned}
S_{\mathrm{SC}}&=f,\\
S_{\mathrm{BCC}}&=f\left[1+e^{-i\pi(h+k+l)}\right],\\
S_{\mathrm{FCC}}&=f\left[1+e^{-i\pi(k+l)}+e^{-i\pi(h+l)}+e^{-i\pi(h+k)}\right].
\end{aligned}
$$

| 结构 | 允许反射 | 消光条件 |
| --- | --- | --- |
| 单原子 SC | 全部非零 $(hkl)$ | 无中心化消光 |
| 单原子 BCC | $h+k+l$ 为偶数 | $h+k+l$ 为奇数 |
| 单原子 FCC | $h,k,l$ 全奇或全偶 | 奇偶混合 |
| 金刚石 | 全奇；或全偶且 $h+k+l=4n$ | 混合；或全偶且 $h+k+l=4n+2$ |

金刚石是在 FCC 的每个格点上再附加一个偏移 $(\frac14,\frac14,\frac14)$ 的相同原子（8 原子惯用胞），因子分解得：

$$
S_{\mathrm{diamond}}=S_{\mathrm{FCC}}
\left[1+e^{-i\pi(h+k+l)/2}\right].
$$

逐项检验相位：对 FCC 允许的反射（$S_{\mathrm{FCC}}=4f$），若 $h,k,l$ 全奇，则 $h+k+l$ 为奇数，$e^{-i\pi(h+k+l)/2}=\pm i$，故 $|1\pm i|^2=2\implies|S|^2=16f^2\cdot 2=32f^2$；若全偶且 $h+k+l=4n$，则相位因子为 $+1$，$|S|^2=16f^2\cdot 4=64f^2$；若全偶且 $h+k+l=4n+2$，则相位因子为 $-1$，严格相消（如 $(200)$ 峰消光！）。这些是忽略原子散射因子角度衰减与其他实验因子时的结构因子强度。

NaCl 可取两种原子的相对位移为 $(1/2,1/2,1/2)$，它与前述 $(1/2,0,0)$ 相差一个 FCC 格矢。对于 FCC 允许反射，

$$
S_{hkl}=4\left[f_{\mathrm{Na}}+f_{\mathrm{Cl}}e^{-i\pi(h+k+l)}\right].
$$

全偶强度正比于 $16|f_{\mathrm{Na}}+f_{\mathrm{Cl}}|^2$，全奇正比于 $16|f_{\mathrm{Na}}-f_{\mathrm{Cl}}|^2$。不同原子的散射因子通常不同，因此全奇峰并不普遍消失；但对于等电子离子晶体 **KCl**（$\mathrm K^+$ 与 $\mathrm{Cl}^-$ 均含 18 个电子，$f_{\mathrm K^+}\approx f_{\mathrm{Cl}^-}$），全奇峰（如 $(111)$）在 XRD 中几乎完全消失，图谱外观酷似简单立方（晶格常数减半为 $a/2$）。

!!! exam "考点聚焦：常见结构消光判据速记（按惯用立方胞指标）"
    - **单原子 SC**：无中心化消光，==全部非零 $(hkl)$ 均允许==（$S=f$）。
    - **单原子 BCC**：==$h+k+l$ 为偶数允许，奇数消光==（$S=2f$ 或 $0$）。
    - **单原子 FCC**：==$h,k,l$ 全奇或全偶允许，奇偶混合消光==（$S=4f$ 或 $0$）。
    - **金刚石（FCC + $(1/4,1/4,1/4)$ 双原子基元）**：先满足 FCC 全奇／全偶，再乘 $[1+e^{-i\pi(h+k+l)/2}]$——全奇允许（$|S|^2=32f^2$）；全偶且 $h+k+l=4n$ 允许（$|S|^2=64f^2$）；全偶且 $h+k+l=4n+2$ 消光（如 $(200)$ 消光）。
    - **NaCl 型（FCC + $(1/2,0,0)$ 异种双原子基元）**：先满足 FCC 全奇／全偶，全偶峰 $I\propto 16|f_++f_-|^2$，全奇峰 $I\propto 16|f_+-f_-|^2$（等电子晶体如 KCl 因 $f_{\mathrm K^+}\approx f_{\mathrm{Cl}^-}$ 致全奇峰近乎消失）。

## 1.12 晶体结构的实验研究方法

来源：S4，第 28–56 页。

| 方法 | 与什么相互作用 | 主要信息 | 理解边界 |
| --- | --- | --- | --- |
| XRD | 电子云 | 体相周期结构、晶格参数 | 峰强受基元与实验因素影响 |
| 低能电子衍射 LEED | 带电电子与样品强相互作用 | 表面周期结构 | 低能电子穿透较浅 |
| 中子衍射 | 原子核及磁矩 | 核位置、磁结构 | 散射能力并不简单随原子序数递增 |
| STM | 针尖与样品间的隧穿 | 表面形貌与局域电子态 | 对电子态敏感，图像不是原子核位置的直接照片 |
| AFM | 针尖与样品间作用力 | 表面形貌、局域相互作用 | 分辨率和对比取决于针尖、模式和环境 |

要分辨晶格尺度（$\lambda\sim 0.1\ \mathrm{nm}=1\ \text{Å}$），各类探测粒子的波长—能量关系分别为：X 射线光子 $\lambda(\mathrm{nm})=hc/E\approx1240/E(\mathrm{eV})$（约 $10\ \mathrm{keV}$ 量级）；非相对论粒子按德布罗意关系 $\lambda=h/\sqrt{2mE}$，电子约为 $\lambda(\mathrm{nm})\approx1.226/\sqrt{E(\mathrm{eV})}$（约 $150\ \mathrm{eV}$，高能电子需相对论修正），中子约为 $0.0286/\sqrt{E(\mathrm{eV})}$（约 $0.08\ \mathrm{eV}$，恰为室温热中子能量，因此中子同时适合测晶格结构与声子/磁振子激发谱）。

STM 的距离敏感性可写为 $I\propto e^{-2\kappa z}$，其中 $z$ 为针尖到样品表面的间距，$\kappa\approx\sqrt{2m_e\Phi}/\hbar$，$\Phi$ 是有效势垒高度（约数 $\mathrm{eV}$）。针尖高度变化仅 $0.1\ \mathrm{nm}$，隧穿电流即可变化约一个数量级。

<!-- /course:body -->

## 本章小结

晶体结构由平移格子和基元共同确定。倒格子描述平移周期性，衍射强度还取决于基元。

## 自测与练习

先独立作答，再展开答案核对。

<!-- quiz:q01,q02,q03,q04,q05,q59 -->

[对应练习与检查方向](exercises.md#ex-01) · [全部闭卷自测](review.md#self-test)

## 下一步

[下一单元：第二章　晶体结合](bonding.md)

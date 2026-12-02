---
title: 固体物理 · 复习速查与自测
description: 概念联系、解题流程、易错点与可展开答案的闭卷自测。
status: 已整理
tags:
  - 习题与自测
---

# 复习速查与自测

[课程概览](index.md) · [习题解析](exercises.md) · <a href="../../../downloads/solid-state-anki.csv" download="固体物理-Anki自测卡.csv">下载 Anki 记忆卡（CSV）</a>

<div class="notes-section-jump" markdown="1">

**本页速跳**：[核心联系](#_2) · [能带解题流程](#_3) · [易错点检查](#_4) · [闭卷自测](#self-test)（[第一章 Q1–Q5](#q01) · [第二章 Q33–Q34](#q33) · [第三章 Q6–Q11](#q06) · [单电子/Bloch Q12–Q19](#q12) · [统计/运动 Q20–Q26](#q20) · [紧束缚 Q27–Q29](#q27) · [DFT Q30–Q32](#q30) · [第五章 Q35–Q38](#q35) · [第六章 Q39–Q46](#q39) · [第七章 Q47–Q58](#q47)）

</div>

<!-- course:body -->

## 需要能独立解释的联系

| 联系 | 核心解释 |
| --- | --- |
| 晶格与衍射 | 周期平移允许特定倒格矢，基元决定相应振幅 |
| 结合与振动 | 平衡点的一阶导数为零，二阶曲率决定简谐力常数 |
| 振动与热容 | 色散决定态密度，量子统计决定每种模式的平均能量 |
| 原胞与模式数 | 每原胞 $s$ 个原子，三维每波矢就有 $3s$ 个振动模式 |
| 声子与电子 | 共用倒格子和布里渊区，但能量、统计及自由度不同 |
| 势阱与能带 | 局域能级经轨道耦合展宽；周期性决定 Bloch 形式，边界决定允许 $k$ |
| 倒格矢与开隙 | 平面波动量相差倒格矢才有周期势耦合；简并处需对角化 |
| DOS 与热容 | DOS 数“有多少态”，费米分布数“占多少态”，只有费米能附近参与低温激发 |
| 色散与动力学 | 一阶导数给群速度，二阶导数给逆有效质量 |
| 轨道与 Dirac 点 | 两子格形成两条 π 带；结构相位和在 $K$ 点抵消，使两带接触 |
| 模型与 DFT | NFE／TB 用给定势或跃迁理解能带；DFT 自洽近似基态有效势和总能量 |
| Drude 与 Sommerfeld | 二者都用独立自由电子，但量子统计把热激发、导电与热导都压缩到费米面附近 |
| 周期势与电阻 | 理想周期晶格中 Bloch 波无散射；电阻源于声子热振动与杂质缺陷破坏周期性 |
| 散射与玻尔兹曼方程 | 外场使费米球平移、散射拉回平衡；大角度权重 $(1-\cos\theta)$ 导致低温 $\rho\propto T^5$ |
| 自旋通道与磁阻 | 铁磁体两自旋 $3d$ 态密度不等，并联双通道和自旋守恒隧穿分别产生 GMR 与 TMR |
| SOC 与霍尔家族 | 自旋轨道耦合把纵向电荷流转化为横向纯自旋流（SHE）与反常霍尔电压（AHE） |
| 原子磁矩与晶体场 | 孤立离子服从洪德法则与朗德 $g$ 因子；晶体中 $3d$ 轨道淬灭而 $4f$ 受外层屏蔽 |
| 交换作用与分子场 | Weiss 分子场本质是泡利原理叠加库仑静电的量子交换积分，并非真实强磁场 |
| 各向异性与磁畴 | 交换能与退磁能竞争催生磁畴，与各向异性能平衡决定畴壁宽度 $\delta\propto\sqrt{A/K}$ |

## 能带题的最短解题流程

1. 写出晶格、基底、边界、单位和电子数；先确定求的是能量、态密度还是响应。
2. 弱周期势先作傅里叶分解；局域轨道模型先列在位能与跃迁，保持厄米性。
3. 画零级分支并定位简并；非简并处微扰，多重简并处扩大矩阵。
4. 需要物性时再填充：$D\to N_e,\mu,C_V$，$\varepsilon(\mathbf k)\to\mathbf v,m^*$。
5. 检查自由电子／孤立原子极限、量纲、自旋计数及是否误把局部结论推广为全局。

## 易错点检查

- [ ] 写结构时同时给出布拉维格子、基元种类和坐标。
- [ ] 写坐标与指数时注明采用原胞还是惯用胞基矢。
- [ ] 计算 XRD 时先把 $2\theta$ 除以 2，再检查允许反射。
- [ ] 计算强度用振幅模平方，区分几何条件和结构因子消光。
- [ ] 计算结合能时写清正负约定及每原子／每离子对单位。
- [ ] 双原子链的原胞长度取 $2a$，区边界取 $\pi/(2a)$。
- [ ] 区分经典分立波矢、模式频率和量子化的能量占据。
- [ ] 数模式时使用 $N_c$、$s$ 和 $N_{\mathrm{at}}$，另算声子占据数。
- [ ] 德拜模型先将 $g(\omega)$ 积分归一化，再求热容。
- [ ] 热导公式使用单位体积热容，势阱波函数检查归一化。
- [ ] Bloch 波只要求晶格平移相差相位；全样品周期边界另行施加。
- [ ] 中心方程先列 $V_{\mathbf Q}$，非对角耦合查 $\mathbf G-\mathbf G'$，平均势单独处理。
- [ ] 区分平面波索引与最终带号；多重简并不套单个二阶矩阵。
- [ ] 区分局部反交叉与全局带隙，判断导电性还要给电子填充。
- [ ] DOS 声明总量／每体积和自旋因子；热容在固定电子数下展开。
- [ ] 区分 $E_F$ 与 $\mu(T)$，经典极限比较 $\varepsilon-\mu$ 和 $k_BT$。
- [ ] 有效质量先求能量 Hessian；张量求逆与逐元素倒数不同。
- [ ] 跃迁能量与时间采用不同符号，检查 $T_B$ 的 $2\pi$ 及散射条件。
- [ ] TB 说明轨道相位、跃迁符号、边界条件；非正交轨道保留重叠矩阵。
- [ ] 石墨烯区分 C—C 距离与晶格常数，区分 $sp^2$ 的 σ 键与 $p_z$ 的 π 带。
- [ ] DFT 统一原子单位和外势符号；$E_{xc}$、$v_{xc}$ 与 KS 本征值各不相同。
- [ ] 区分 SCF 自洽、基组／$k$ 网格收敛，以及泛函近似误差。
- [ ] 金属电子论中区分功函数 $W=\chi-E_F$ 与势阱总深度 $\chi$；检查 Richardson–Dushman 的 $T^2$ 因子。
- [ ] 磁场输运区分电导率分量 $\sigma_{xx}(B)$ 衰减与电阻率矩阵求逆 $\rho_{xx}=\sigma_{xx}/(\sigma_{xx}^2+\sigma_{xy}^2)$。
- [ ] 写相空间速度分布时用 $h^3=(2\pi\hbar)^3$，勿与 $\hbar^3$ 混淆。
- [ ] 区分 Jullière 公式中的电导比 $(G_P-G_{AP})/G_{AP}$ 与电阻比 $(R_{AP}-R_P)/R_P$。
- [ ] 磁学计算先锁定 SI 与 CGS（emu）单位制：$\chi_{\mathrm{SI}}=4\pi\chi_{\mathrm{CGS}}$，区分 $\mu_B\,(\mathrm{J/T})$ 与 $\mu_0\mu_B\,(\mathrm{Wb\cdot m})$。
- [ ] 计算 $3d$ 离子磁矩时记住晶体场轨道淬灭（近纯自旋值），而 $4f$ 离子用总角动量 $J$。
- [ ] 区分分子场近似的低温指数规律与真实三维磁振子激发的 Bloch $T^{3/2}$ 律。
- [ ] 区分体材料 Bloch 畴壁（平行于畴壁平面旋转，在薄膜中会转出膜面）与超薄膜 Néel 畴壁（垂直于畴壁平面、始终保持在膜面内旋转）。

<span id="self-test"></span>

## 闭卷自测

先作答，再展开答案。每章末的自测来自这里，同一道题只维护一份答案。

<!-- question:q01 -->
<span id="q01"></span>

??? question "为什么蜂窝格子需要双原子基元？"
    沿连接两个子格的最近邻位移平移，不能使整套原子位置与原排列重合；平移格子是三角格子

<!-- /question -->

<!-- question:q02 -->
<span id="q02"></span>

??? question "BCC 的 WS 原胞和第一布里渊区各是什么形状？"
    实空间 WS 原胞为截角八面体；倒空间第一布里渊区为菱形十二面体

<!-- /question -->

<!-- question:q03 -->
<span id="q03"></span>

??? question "为什么 CsCl 的布拉维格子是 SC？"
    角点与体心原子种类不同，体心位移不是晶格平移

<!-- /question -->

<!-- question:q04 -->
<span id="q04"></span>

??? question "FCC 的 $(100),(110),(111),(200)$ 哪些允许？"
    单原子 FCC 允许 $(111),(200)$

<!-- /question -->

<!-- question:q05 -->
<span id="q05"></span>

??? question "金刚石的 $(200),(220),(222)$ 哪些允许？"
    $(220)$ 允许；$(200),(222)$ 由双原子基元消光

<!-- /question -->

<!-- question:q06 -->
<span id="q06"></span>

??? question "原胞含 4 个原子时有多少声学和光学支？"
    三维共有 12 支，其中 3 支声学、9 支光学

<!-- /question -->

<!-- question:q07 -->
<span id="q07"></span>

??? question "单原子链区边界 $v_g=0$，原子是否静止？"
    仍振动，零群速度表示该模式没有通常波包意义下的传播速度

<!-- /question -->

<!-- question:q08 -->
<span id="q08"></span>

??? question "光学模是否一定红外活性？"
    需要相应偶极变化与选择定则，不能由分支名称直接判断

<!-- /question -->

<!-- question:q09 -->
<span id="q09"></span>

??? question "零点振动存在，为什么简谐零点能不贡献热容？"
    固定频率下零点能不随温度变化，温度导数为零

<!-- /question -->

<!-- question:q10 -->
<span id="q10"></span>

??? question "一维和三维线性色散德拜模型低温热容为何不同？"
    态密度分别为常数与 $\omega^2$，产生 $T$ 与 $T^3$

<!-- /question -->

<!-- question:q11 -->
<span id="q11"></span>

??? question "BO 近似是否允许声子量子化？"
    允许；核经典化是额外近似

<!-- /question -->

<!-- question:q12 -->
<span id="q12"></span>

??? question "无限深势阱为什么没有 $n=0$ 态？"
    它对应处处为零的波函数，不能归一化

<!-- /question -->

<!-- question:q13 -->
<span id="q13"></span>

??? question "Bloch 波函数是否具有原胞周期？"
    一般只有周期部分 $u$ 与密度有原胞周期，$\psi$ 平移后多出相位

<!-- /question -->

<!-- question:q14 -->
<span id="q14"></span>

??? question "每条带可以容纳多少电子？"
    每带 $N_c$ 个 $k$ 态，自旋简并时容纳 $2N_c$ 个电子

<!-- /question -->

<!-- question:q15 -->
<span id="q15"></span>

??? question "准动量是否等于真实动量？"
    一般不等；Bloch 波可含多个 $\hbar(\mathbf k+\mathbf G)$ 分量

<!-- /question -->

<!-- question:q16 -->
<span id="q16"></span>

??? question "把自由电子抛物线折回第一 BZ，会开带隙吗？"
    不会；开隙需要具体耦合，且受简并结构和对称性限制

<!-- /question -->

<!-- question:q17 -->
<span id="q17"></span>

??? question "$V(x)=2v\cos(gx)$ 的第一处区边界分裂是多少？"
    弱势两态近似为 $2\lvert v\rvert$，不是 $4\lvert v\rvert$

<!-- /question -->

<!-- question:q18 -->
<span id="q18"></span>

??? question "$\Gamma$ 点出现简并是否表示最低带简并？"
    未必；空晶格的 $+G$ 与 $-G$ 高能分支可在此简并

<!-- /question -->

<!-- question:q19 -->
<span id="q19"></span>

??? question "高对称路径上有间隔能证明全局禁带吗？"
    不能，需检查整个 BZ 的导带最低点与价带最高点

<!-- /question -->

<!-- question:q20 -->
<span id="q20"></span>

??? question "三维自由电子 DOS 的自旋 2 应计几次？"
    只计一次；若 $D$ 已包含它，粒子数积分外不再乘 2

<!-- /question -->

<!-- question:q21 -->
<span id="q21"></span>

??? question "$f(\mu)=1/2$ 是否说明禁带中有半占据态？"
    不说明；占据函数可以在不存在态的能量处取值

<!-- /question -->

<!-- question:q22 -->
<span id="q22"></span>

??? question "化学势是否总随温度降低？"
    不是；固定电子数时低温趋势取决于 $D'(E_F)$，一维抛物线带先升高

<!-- /question -->

<!-- question:q23 -->
<span id="q23"></span>

??? question "为什么金属电子低温热容是 $T$ 而非经典常数？"
    热激发窗口宽约 $k_BT$，可参与的态数也正比于 $T$

<!-- /question -->

<!-- question:q24 -->
<span id="q24"></span>

??? question "$C_V/T$ 对 $T^2$ 的截距和斜率是什么？"
    在 $C_V=\gamma T+AT^3$ 区间，分别为电子系数 $\gamma$ 与晶格系数 $A$

<!-- /question -->

<!-- question:q25 -->
<span id="q25"></span>

??? question "恒电场为何可能产生振荡而非持续加速？"
    $k$ 线性变化，但群速度由周期能带的一阶导数决定

<!-- /question -->

<!-- question:q26 -->
<span id="q26"></span>

??? question "把 Hessian 的各元素取倒数是否得到质量张量？"
    不是；先除以 $\hbar^2$ 得逆质量张量，再作矩阵求逆

<!-- /question -->

<!-- question:q27 -->
<span id="q27"></span>

??? question "一维最近邻链带宽是多少？"
    $4\lvert t_1\rvert$；简单立方单 $s$ 轨道是 $12\lvert t_1\rvert$

<!-- /question -->

<!-- question:q28 -->
<span id="q28"></span>

??? question "有两个轨道就必然绝缘吗？"
    不必；两带可相交或重叠，石墨烯最近邻 π 模型就是反例

<!-- /question -->

<!-- question:q29 -->
<span id="q29"></span>

??? question "石墨烯中性点 DOS 为零是否意味着整条带没有态？"
    不是；仅 Dirac 点附近线性趋零，其他能量存在大量态和鞍点奇性

<!-- /question -->

<!-- question:q30 -->
<span id="q30"></span>

??? question "KS 本征值求和为什么不等于总能量？"
    Hartree 项重复计数，且 $\int n v_{xc}$ 需换回 $E_{xc}$，还要计核—核能

<!-- /question -->

<!-- question:q31 -->
<span id="q31"></span>

??? question "SCF 收敛是否保证计算结果已可信？"
    还需基组、$k$ 网格等数值收敛，并检查泛函和赝势的适用性

<!-- /question -->

<!-- question:q32 -->
<span id="q32"></span>

??? question "静态基态 DFT 能否直接描述激光实时动力学？"
    不能直接；须使用适当的时间依赖理论及动力学处理

<!-- /question -->

<!-- question:q33 -->
<span id="q33"></span>

??? question "结合能取负值与取正值的约定能否混用？"
    不能。先声明参考态和每原子／每离子对的计量单位，再统一符号后比较。

<!-- /question -->

<!-- question:q34 -->
<span id="q34"></span>

??? question "怎样从势能曲线判断平衡位置与稳定性？"
    平衡位置满足一阶导数为零；沿所考察形变方向的局部稳定还要求二阶导数为正。

<!-- /question -->

<!-- question:q35 -->
<span id="q35"></span>

??? question "经典 Drude 模型为何恰好给出接近实验的洛伦兹数？"
    经典模型高估电子热容约两个量级，同时用热速率平方低估费米速率平方约两个量级，二者在乘积 $c_V v^2$ 中发生双重误差抵消。

<!-- /question -->

<!-- question:q36 -->
<span id="q36"></span>

??? question "热电子发射中，量子理论与经典理论对功函数的解释有何不同？"
    经典理论将功函数等同于整个金属势阱深度 $\chi$ 且前置因子 $\propto T^{1/2}$；量子理论因电子已填满至 $E_F$，功函数为 $W=\chi-E_F$，发射电流服从 $j=A_0 T^2 e^{-W/(k_BT)}$。

<!-- /question -->

<!-- question:q37 -->
<span id="q37"></span>

??? question "两块功函数不同的金属接触平衡后，哪一块电势更高？"
    功函数较小的金属初始费米能级更高，电子流向功函数较大的金属直至费米能级拉齐，因此功函数较小的金属带正电、电势更高：$V_A - V_B = (W_B - W_A)/e$。

<!-- /question -->

<!-- question:q38 -->
<span id="q38"></span>

??? question "为什么中低温区金属的 Wiedemann–Franz 定律会偏离？"
    在中低温区，小角度非弹性声子散射会显著降低热流（缩短 $\tau_\kappa$），但对改变电子动量方向效率低（$\tau_\sigma$ 仍大），导致 $\tau_\kappa < \tau_\sigma$，实验洛伦兹数低于 $\frac{\pi^2}{3}(k_B/e)^2$；在更低的极低温区（弹性杂质散射主导），定律重新恢复成立。

<!-- /question -->

<!-- question:q39 -->
<span id="q39"></span>

??? question "为什么严格周期势场中的电子不产生电阻？实际电阻源于什么？"
    严格周期势的本征态是永不衰减的 Bloch 波，群速度恒定；实际电阻来自晶格热振动（声子，本征电阻）和杂质、缺陷（剩余电阻）对周期性的破坏。

<!-- /question -->

<!-- question:q40 -->
<span id="q40"></span>

??? question "各向同性单带常弛豫时间模型中，$\sigma_{xx}(B)$ 随磁场减小，纵向电阻率 $\rho_{xx}$ 为何不变？"
    横向开路条件 $j_y=0$ 建立的霍尔电场恰好抵消洛伦兹力，电阻率张量须对电导率张量作矩阵求逆，结果 $\rho_{xx}=\sigma_{xx}/(\sigma_{xx}^2+\sigma_{xy}^2)=1/\sigma_0$ 与 $B$ 无关。

<!-- /question -->

<!-- question:q41 -->
<span id="q41"></span>

??? question "纯金属低温声子电阻率为何服从 Bloch $T^5$ 律而非 $T^3$ 律？"
    低温下总声子数密度 $\bar n_p \propto T^3$，同时仅长波小波矢声子被激发（$\bar q\propto T$），导致单次碰撞的动量衰减权重 $(1-\cos\bar\theta)\propto \bar q^2 \propto T^2$，二者相乘给出 $\rho_l\propto T^5$。

<!-- /question -->

<!-- question:q42 -->
<span id="q42"></span>

??? question "由玻尔兹曼方程导出的直流电导率张量为何只是费米面上的面积分？"
    因为非平衡偏离 $f_1 \propto -\partial f_0/\partial\varepsilon$，在 $T\ll T_F$ 时近似为 $\delta(\varepsilon - E_F)$，仅费米面附近电子可被外场重新占据并贡献净电流。

<!-- /question -->

<!-- question:q43 -->
<span id="q43"></span>

??? question "GMR 的双电流通道模型中，为何反平行态（AP）电阻高于平行态（P）？"
    平行态下多数自旋在两层均受弱散射形成低阻短路通道（$R_P=\frac{2R_\uparrow R_\downarrow}{R_\uparrow+R_\downarrow}$），反平行态下两个自旋通道都在其中一层遭遇强散射（$R_{AP}=\frac{1}{2}(R_\uparrow+R_\downarrow)\ge R_P$）。

<!-- /question -->

<!-- question:q44 -->
<span id="q44"></span>

??? question "在 Jullière 模型中，如何由电极自旋极化率写出 TMR，且 MgO 势垒为何大幅提升 TMR？"
    $\mathrm{TMR}=(R_{AP}-R_P)/R_P=(G_P-G_{AP})/G_{AP}=2P_1P_2/(1-P_1P_2)$；单晶 $\mathrm{MgO}(001)$ 势垒对 $\Delta_1$ 对称性布洛赫波具有极强相干自旋过滤效应，使有效极化率远高于非晶 $\mathrm{Al_2O_3}$。

<!-- /question -->

<!-- question:q45 -->
<span id="q45"></span>

??? question "纯自旋流与普通电流、自旋极化电流有何区别？"
    纯自旋流中自旋向上与向下电子沿相反方向等量运动，净电荷流 $I_e=I_\uparrow+I_\downarrow=0$ 而自旋角动量流 $I_s=I_\uparrow-I_\downarrow\ne 0$，因此不伴随焦耳热耗散。

<!-- /question -->

<!-- question:q46 -->
<span id="q46"></span>

??? question "如何在实验中区分常霍尔效应、反常霍尔效应与自旋霍尔效应？"
    常霍尔电压随外场线性无磁滞；反常霍尔电压在低场呈与磁化同步的磁滞回线与饱和平台；自旋霍尔效应无横向电荷电压（$V_H=0$），须通过 Kerr 光学成像、Spin-LED 或非局域/自旋泵浦 ISHE 电压间接测出。

<!-- /question -->

<!-- question:q47 -->
<span id="q47"></span>

??? question "磁学中 SI 制与高斯 CGS 制的体积磁化率及磁场强度如何换算？"
    $\chi_{\mathrm{SI}}=4\pi\chi_{\mathrm{CGS}}$；$1\ \mathrm{Oe}=\frac{10^3}{4\pi}\ \mathrm{A\cdot m^{-1}}$；$1\ \mathrm{Gs}=10^{-4}\ \mathrm{T}$；$1\ \mathrm{emu/cm^3}=10^3\ \mathrm{A\cdot m^{-1}}$。

<!-- /question -->

<!-- question:q48 -->
<span id="q48"></span>

??? question "为什么 $3d$ 过渡金属离子实验磁矩接近纯自旋值，而 $4f$ 稀土离子符合总角动量 $J$ 公式？"
    $3d$ 电子位于最外层，受周围强非球对称晶体场锁定发生轨道角动量淬灭；$4f$ 电子深埋在满壳层 $5s^2 5p^6$ 之内受到屏蔽，晶体场远弱于自旋轨道耦合，轨道矩得以保留。

<!-- /question -->

<!-- question:q49 -->
<span id="q49"></span>

??? question "朗之万轨道抗磁性为何与温度无关且所有物质都具备？"
    外磁场使所有轨道电子以相同方向发生拉莫尔进动，产生反向附加磁矩，该机制不依赖热占据统计且对满壳层电子同样成立，只是在顺磁/铁磁体中常被更强正磁化率掩盖。

<!-- /question -->

<!-- question:q50 -->
<span id="q50"></span>

??? question "自由电子气的泡利顺磁与朗道抗磁磁化率有何关系？为何几乎与温度无关？"
    SI 制下 $\chi_P=\mu_0\mu_B^2\mathcal D(E_F)$（高斯 CGS 制去 $\mu_0$，即 $\mu_B^2\mathcal D(E_F)$），$\chi_L=-\frac{1}{3}\chi_P$，净贡献为 $+\frac{2}{3}\chi_P$；因简并费米气体仅费米面附近电子能翻转自旋响应磁场，响应比例固定由 $\mathcal D(E_F)$ 决定而不随 $1/T$ 变化。

<!-- /question -->

<!-- question:q51 -->
<span id="q51"></span>

??? question "Weiss 分子场是真实磁场吗？实验与理论如何证实其本质？"
    不是。BCC Fe 分子场等效值达 $\sim 10^3\ \mathrm{T}$，但 1922 年 Dorfman 的 $\beta$ 射线穿透镍箔实验未见强磁偏转；微观上它是泡利不相容原理叠加静电库仑作用的量子交换积分的平均场表现。

<!-- /question -->

<!-- question:q52 -->
<span id="q52"></span>

??? question "反铁磁体在 $T > T_N$ 和 $T < T_N$ 时的磁化率各有何特征？"
    高于 $T_N$ 服从负截距居里–外斯定律 $\chi=C/(T+\theta)$；低于 $T_N$ 时，平行自旋轴的 $\chi_\parallel$ 随 $T\to 0$ 趋于零，垂直自旋轴的 $\chi_\perp=1/\lvert w_2\rvert$（即 $-1/w_2$，因反铁磁子格间分子场系数 $w_2<0$）基本为常数。

<!-- /question -->

<!-- question:q53 -->
<span id="q53"></span>

??? question "超交换、双交换与 RKKY 作用分别发生在哪类材料中、倾向何种磁序？"
    超交换多见于同价绝缘氧化物（如 NiO），$180^\circ$ 键常致反铁磁；双交换见于混合价锰氧化物（如 LSMO），巡游电子跃迁驱动铁磁金属态；RKKY 见于稀土与金属多层膜，借传导电子呈周期性铁磁/反铁磁振荡。

<!-- /question -->

<!-- question:q54 -->
<span id="q54"></span>

??? question "写出 Stoner 铁磁判据，并说明为何二维真实薄膜不受 Mermin–Wagner 定理禁止而具铁磁性？"
    Stoner 判据为 $U\mathcal D(E_F)\ge 1$（高斯 CGS 制 $U=\mu_B^2 w$，SI 制 $U=\mu_0\mu_B^2 w$；按单自旋态密度写作 $I\tilde{\mathcal D}(E_F)\ge 1$，要求高交换能且窄带高费米面态密度，如 Fe、Co、Ni）；Mermin–Wagner 定理仅禁止各向同性短程二维海森堡模型，真实薄膜总存在磁各向异性打开磁振子能隙，使 $T_C\sim J/\ln(J/K)>0$。

<!-- /question -->

<!-- question:q55 -->
<span id="q55"></span>

??? question "形状各向异性与表面各向异性如何竞争决定超薄膜磁矩的面内或垂直取向？"
    薄膜退磁能（SI 制 $\frac{1}{2}\mu_0 M_s^2\cos^2\theta$，高斯 CGS 制 $2\pi M_s^2\cos^2\theta$）倾向将磁矩压在面内，而界面/表面各向异性按 $2K_s/d$ 随膜厚减小迅速增强；当膜厚 $d$ 低于临界厚度时垂直表面项胜出，形成垂直磁各向异性（PMA）。

<!-- /question -->

<!-- question:q56 -->
<span id="q56"></span>

??? question "Bloch 畴壁的宽度和单位面积壁能如何依赖交换劲度 $A$ 与各向异性常数 $K_u$？薄膜减薄为何转为 Néel 壁？"
    严格变分给出 $\delta_B=\pi\sqrt{A/K_u}$、$\gamma_B=4\sqrt{AK_u}$；减薄至几十纳米以下时，Bloch 壁在上下膜面产生大量面磁荷使退磁能激增，改为面内旋转的 Néel 壁反而总能更低。

<!-- /question -->

<!-- question:q57 -->
<span id="q57"></span>

??? question "想以原子级分辨率成像磁畴、或区分多层膜中不同元素的磁畴，应分别选用哪种显微技术？"
    原子级分辨率选用自旋极化扫描隧道显微镜（SP-STM）；元素分辨磁畴成像选用同步辐射磁圆二色光电子显微镜（XMCD-PEEM）。

<!-- /question -->

<!-- question:q58 -->
<span id="q58"></span>

??? question "实际铁磁体的矫顽力为何通常远小于 Stoner–Wohlfarth 一致转动理论极限 $H_K$？"
    宏观磁体并非整体一致旋转，而是优先在晶界或缺陷处低场形核产生反磁畴，再由畴壁移动和克服钉扎势垒（巴克豪森跳跃）完成翻转，所需磁场远低于 $H_K$。

<!-- /question -->

对于蜂窝格子，判断平移是否成立要比较整套原子排列，不能只比较一根最近邻连线；对于声子问题，先数自由度、再判断极限，最后检验公式，通常能快速发现漏因子或错误符号；对于输运与磁学问题，务必先核对 SI/CGS 单位制、张量求逆与自旋/轨道贡献，再检查高低温极限与对称性。

<!-- /course:body -->

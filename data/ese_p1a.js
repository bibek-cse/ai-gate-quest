/* ESE Electronics & Telecom, Paper I syllabus: Basic Electronics, Basic Electrical, Materials.
   Format is explained in js/ese.js. All questions are original, written in the ESE style. */
(window.ESE_TXT = window.ESE_TXT || []).push(String.raw`
@@ be
## be1 | Semiconductors & p-n junction | Carriers, doping, Fermi level, drift, diffusion, depletion region | semicon,pn,charge | pn | Slide the bias. Reverse bias widens the depletion region; past about 0.6 V forward, carriers flood across. | massact,vbi
# Carriers and doping
In pure (intrinsic) silicon every broken bond gives one electron and one hole, so $n=p=n_i$. Doping changes the balance but the product stays fixed:
$$ np=n_i^2,\qquad n_i\approx1.5\times10^{10}\ \text{cm}^{-3}\ (\text{Si, }300\,K) $$
- **n-type**: donors (P, As, Sb; group V). $n\approx N_D$, $p\approx n_i^2/N_D$. Fermi level moves up towards $E_C$.
- **p-type**: acceptors (B, Al, Ga; group III). $p\approx N_A$. Fermi level moves down towards $E_V$.
- Band gap at 300 K: Ge 0.66 eV, Si 1.12 eV, GaAs 1.42 eV (direct gap, so it emits light).
# Drift, diffusion and conductivity
$$ \sigma=q(n\mu_n+p\mu_p),\qquad J=qn\mu_nE+qD_n\frac{dn}{dx},\qquad \frac{D}{\mu}=V_T=\frac{kT}{q}\approx26\ \text{mV} $$
- Drift needs an electric field. Diffusion needs a concentration difference.
- **Hall effect** gives carrier type (sign), concentration and mobility.
# The junction
$$ V_{bi}=V_T\ln\frac{N_AN_D}{n_i^2},\qquad W\propto\sqrt{V_{bi}+V_R},\qquad I=I_0\left(e^{V/\eta V_T}-1\right) $$
- The depletion region extends **more into the lightly doped side** ($N_Ax_p=N_Dx_n$).
- $I_0$ doubles for every 10 °C rise. Diode voltage falls about 2 mV per °C.
- Reverse bias: transition (depletion) capacitance dominates. Forward bias: diffusion capacitance dominates.
? 1 || The majority carriers in a p-type semiconductor are || holes || electrons || positive ions || negative ions || Group III atoms leave one bond incomplete, which is a hole. || The acceptor ions are fixed in place; they are not carriers.
? 1 || Which dopant makes silicon n-type? || Phosphorus || Boron || Gallium || Indium || Phosphorus has 5 valence electrons; 4 make bonds and 1 is free. || Boron, gallium and indium are all group III.
? 1 || At room temperature the thermal voltage kT/q is about || 26 mV || 0.7 V || 2.6 V || 260 mV || k·300/q = 0.0259 V. || 0.7 V is the diode knee, not V_T.
? 2 || Silicon has n_i = 1.5 × 10¹⁰ /cm³ and is doped with 10¹⁵ donors/cm³. The hole concentration is || 2.25 × 10⁵ /cm³ || 1.5 × 10⁵ /cm³ || 2.25 × 10¹⁰ /cm³ || 1 × 10¹⁵ /cm³ || p = n_i²/N_D = 2.25×10²⁰/10¹⁵. || Square n_i before dividing.
? 2 || The reverse saturation current of a diode is 10 nA at 27 °C. At 67 °C it is about || 160 nA || 40 nA || 80 nA || 400 nA || 40 °C rise = 4 doublings, so 10 × 2⁴ = 160 nA. || Doubling every 10 °C, not multiplying by 4.
? 3 || The Hall voltage of an n-type sample is compared with that of a p-type sample in the same set-up. It has || opposite sign || the same sign and twice the size || zero value || the same sign and size || The magnetic force pushes both carriers to the same side, but their charge differs. || This is how the carrier type is found.
? 3 || In an abrupt junction N_A = 10¹⁸ and N_D = 10¹⁵ /cm³. The depletion region lies || almost completely in the n-side || almost completely in the p-side || equally on both sides || outside the junction || N_A x_p = N_D x_n, so x_n = 1000 x_p. || It spreads into the lightly doped side.
+ The product of electron and hole concentrations is constant at a fixed temperature, whatever the doping.
+ Diffusion current exists only when carrier concentration varies with position.
+ The width of the depletion region grows as reverse bias increases.
+ Electron mobility in silicon is higher than hole mobility.
+ The Fermi level of an intrinsic semiconductor lies near the middle of the band gap.
x Doping a semiconductor makes it electrically charged. => It stays neutral: every free carrier leaves behind an equal and opposite ion.
x The conductivity of an intrinsic semiconductor falls as temperature rises. => It rises, because n_i grows almost exponentially.
x Drift current flows even without an electric field. => Drift needs a field. Diffusion is the one that does not.
x The built-in potential can be measured with a voltmeter across the diode. => Contact potentials cancel it, so the meter reads zero.
a At very high temperature a doped semiconductor behaves like an intrinsic one. || Thermally generated carriers become far more than the carriers supplied by dopants. || A || When n_i exceeds the doping level, n ≈ p ≈ n_i.
a GaAs is preferred to silicon for LEDs. || GaAs has an indirect band gap. || C || GaAs has a direct band gap; that is exactly why it emits light well.
m Quantity / Related formula : Mass action => np = nᵢ² ; Einstein relation => D/μ = kT/q ; Conductivity => q(nμₙ + pμₚ) ; Built-in potential => V_T ln(N_A N_D/nᵢ²)

## be2 | Diode circuits & special diodes | Rectifiers, clippers, clampers, Zener, varactor, tunnel, Schottky | diode,pn,capacitor | rect | Compare half and full wave, then add the capacitor. Watch the ripple shrink. | rectavg,ripple,zener
# Rectifiers
|Type|V_dc|η max|Ripple r|PIV|f_ripple|
|Half wave|V_m/π|40.6 %|1.21|V_m|f|
|Centre-tap full|2V_m/π|81.2 %|0.48|2V_m|2f|
|Bridge|2V_m/π|81.2 %|0.48|V_m|2f|
With a capacitor filter, for light load:
$$ V_{r(pp)}\approx\frac{I_{dc}}{f_rC},\qquad V_{dc}\approx V_m-\tfrac12V_{r(pp)} $$
# Wave shaping
- **Clipper**: diode + resistor + reference cuts off part of a wave.
- **Clamper**: diode + capacitor shifts the DC level; the shape and peak-to-peak value do not change.
- **Voltage doubler**: a clamper followed by a peak detector.
# Special diodes
- **Zener**: works in reverse breakdown as a voltage regulator. Below about 5 V the mechanism is Zener (tunnelling, negative temperature coefficient); above about 6 V it is avalanche (positive).
- **Varactor**: junction capacitance controlled by reverse voltage; used for tuning.
- **Tunnel**: very heavy doping, negative resistance region; microwave oscillators.
- **Schottky**: metal–semiconductor, majority carriers only, drop ≈ 0.3 V, very fast.
? 1 || The ripple frequency of a full-wave rectifier fed from 50 Hz is || 100 Hz || 50 Hz || 25 Hz || 200 Hz || Both half cycles appear at the output, so two pulses per cycle. || Half wave would give 50 Hz.
? 1 || A Zener diode used as a voltage regulator operates in || reverse breakdown || forward bias || cut-off || saturation || In breakdown its voltage hardly changes with current. || In forward bias it is an ordinary diode.
? 1 || Which diode shows a negative resistance region? || Tunnel diode || Zener diode || Schottky diode || Varactor diode || Tunnelling current falls as voltage rises past the peak. || Used in microwave oscillators.
? 2 || A half-wave rectifier has a peak input of 31.4 V and an ideal diode. The DC output is about || 10 V || 20 V || 15.7 V || 22.2 V || V_m/π = 31.4/3.14 = 10 V. || 2V_m/π is for full wave.
? 2 || In a Zener regulator: V_in = 20 V, V_Z = 10 V, R_S = 500 Ω, R_L = 1 kΩ. The Zener current is || 10 mA || 20 mA || 30 mA || 5 mA || I_S = 10/500 = 20 mA, I_L = 10/1000 = 10 mA, I_Z = 20 − 10. || Subtract the load current.
? 3 || The PIV of each diode in a centre-tapped full-wave rectifier, with V_m the peak of each half winding, is || 2V_m || V_m || V_m/2 || √2 V_m || The non-conducting diode sees both halves of the winding. || In a bridge it is only V_m.
? 3 || A 20 V peak-to-peak sine passes through an ideal clamper that fixes its negative peak at 0 V. The output swings between || 0 V and +20 V || −10 V and +10 V || −20 V and 0 V || 0 V and +10 V || The clamper adds +10 V DC without changing the 20 V swing. || A clipper would cut, a clamper only shifts.
+ A clamper changes the DC level of a waveform but not its peak-to-peak value.
+ A Schottky diode has a smaller forward drop than a p-n junction silicon diode.
+ The PIV rating needed in a bridge rectifier is half that in a centre-tapped rectifier for the same output.
+ The capacitance of a varactor diode decreases as reverse bias increases.
+ A larger filter capacitor reduces ripple but increases the peak diode current.
x A bridge rectifier needs a centre-tapped transformer. => The bridge works with an ordinary secondary; that is its main advantage.
x Avalanche breakdown has a negative temperature coefficient. => Avalanche is positive; Zener (tunnelling) breakdown is negative.
x The maximum efficiency of a half-wave rectifier is 81.2 %. => It is 40.6 %; 81.2 % belongs to full wave.
x Storage time is large in a Schottky diode because of minority carriers. => It works with majority carriers, so storage time is almost zero.
a A bridge rectifier is preferred to a centre-tapped one for high output voltages. || The PIV across each diode of a bridge is only V_m. || A || Half the PIV means cheaper diodes at high voltage.
a A Zener diode of about 5.6 V has almost zero temperature coefficient. || Near this voltage the Zener and avalanche mechanisms act together with opposite temperature coefficients. || A || The negative and positive coefficients cancel.
m Diode / Main use : Varactor => Electronic tuning ; Zener => Voltage regulation ; Tunnel => Microwave oscillator ; Schottky => High-speed switching ; Photodiode => Light detection

## be3 | Bipolar junction transistor | Regions, α and β, configurations, biasing, switch | bjt,bias,pn | loadline | Raise the base current. The Q-point climbs the load line from cut-off, through active, into saturation. | alphabeta,fixedbias
# How it works
Emitter: heavily doped. Base: thin and lightly doped. Collector: moderately doped and largest in area.
$$ I_E=I_B+I_C,\quad \alpha=\frac{I_C}{I_E},\quad \beta=\frac{I_C}{I_B}=\frac{\alpha}{1-\alpha},\quad I_{CEO}=(1+\beta)I_{CBO} $$
|Region|E-B junction|C-B junction|Use|
|Active|forward|reverse|amplifier|
|Saturation|forward|forward|switch ON|
|Cut-off|reverse|reverse|switch OFF|
|Inverse active|reverse|forward|rare (TTL input)|
# Three configurations
|Property|CE|CB|CC (emitter follower)|
|Input resistance|medium|low|high|
|Output resistance|medium|high|low|
|Voltage gain|high, inverted|high|about 1|
|Current gain|β|α (<1)|1+β|
# Biasing
Check saturation: find $I_C=\beta I_B$ and compare with $I_{C(sat)}=(V_{CC}-V_{CE,sat})/R_C$. If larger, the transistor is saturated.
- **Early effect**: rising $V_{CB}$ narrows the base, so $I_C$ rises slightly and the output curves tilt.
- **Stability factor** $S=\partial I_C/\partial I_{CO}$. Fixed bias: $S=1+\beta$ (worst). Voltage-divider bias: close to 1 (best).
? 1 || For amplification a BJT must operate in the || active region || saturation region || cut-off region || breakdown region || E-B forward and C-B reverse biased. || Saturation and cut-off are used for switching.
? 1 || Which region of a BJT is most heavily doped? || Emitter || Base || Collector || All are equal || It must inject many carriers into the base. || The collector is the largest in size, not in doping.
? 1 || Which configuration is used as a buffer for impedance matching? || Common collector || Common emitter || Common base || None of these || High input resistance, low output resistance, gain near 1. || It is also called the emitter follower.
? 2 || If α = 0.98, β is || 49 || 98 || 50 || 0.98 || β = 0.98/0.02 = 49. || β + 1 = 50 is 1/(1 − α).
? 2 || For V_CC = 10 V, R_C = 1 kΩ, β = 100 and I_B = 50 µA, V_CE is || 5 V || 10 V || 9.95 V || 0.2 V || I_C = 5 mA, V_CE = 10 − 5 = 5 V. || Check that the result is above 0.2 V, otherwise it is saturated.
? 3 || For V_CC = 10 V, R_C = 2 kΩ, β = 100 and I_B = 80 µA, the transistor is || in saturation || in the active region with V_CE = 6 V || in cut-off || in the active region with V_CE = 2 V || βI_B = 8 mA but the circuit allows only about 10/2k = 5 mA. || βI_B is a wish; the load line sets the limit.
? 3 || I_CBO is 2 µA and β = 99. I_CEO is || 200 µA || 198 µA || 2 µA || 20 nA || (1 + β) I_CBO = 100 × 2 µA. || Multiply by 1 + β, not β.
+ The base is thin and lightly doped to reduce recombination.
+ In saturation both junctions are forward biased.
+ The common-collector stage has a voltage gain slightly less than one.
+ The current gain β increases with temperature.
+ Thermal runaway can destroy a BJT because collector current rises with temperature.
x The collector is smaller than the emitter. => The collector is larger, so that it can collect carriers and give out heat.
x In the active region both junctions are reverse biased. => That is cut-off. In active, E-B is forward and C-B is reverse biased.
x Fixed bias gives the best stability against temperature. => It is the worst, with S = 1 + β.
x The common-base amplifier has a high input resistance. => It has the lowest input resistance of the three.
a The emitter follower is widely used to drive low-resistance loads. || It has high input resistance and low output resistance. || A || That combination avoids loading the previous stage.
a Emitter and collector of a BJT can be exchanged without changing the gain. || Both are made of the same type of semiconductor. || D || Doping and area differ, so the reverse gain is very small.
m Configuration / Feature : Common emitter => Highest power gain ; Common base => Lowest input resistance ; Common collector => Voltage gain near unity ; Darlington pair => Current gain β²

## be4 | JFET & MOSFET | Pinch-off, threshold, triode and saturation, CMOS basics | mosfet,semicon | mosch | Raise V_GS above 1 V to form a channel, then raise V_DS to see pinch-off. | mosid,jfetid
# JFET
$$ I_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2,\qquad g_m=\frac{2I_{DSS}}{|V_P|}\left(1-\frac{V_{GS}}{V_P}\right) $$
The gate junction is always **reverse** biased. It is a depletion device: maximum current at $V_{GS}=0$.
# MOSFET (n-channel enhancement)
|Region|Condition|Current|
|Cut-off|V_GS < V_T|0|
|Triode|V_DS < V_GS − V_T|k[(V_GS − V_T)V_DS − V_DS²/2]|
|Saturation|V_DS ≥ V_GS − V_T|(k/2)(V_GS − V_T)²|
$$ k=\mu_nC_{ox}\frac WL,\qquad g_m=k(V_{GS}-V_T)=\sqrt{2kI_D} $$
# Why MOS won
- Gate is insulated: input resistance above 10¹² Ω, almost no input current.
- Small area, simple process, positive temperature coefficient of resistance (no thermal runaway).
- **CMOS**: nMOS and pMOS in series. One is always off, so static power is nearly zero.
- Body effect: source-to-body reverse bias **raises** $V_T$.
? 1 || A MOSFET is a || voltage-controlled device || current-controlled device || light-controlled device || temperature-controlled device || Gate voltage makes the channel; gate current is almost zero. || A BJT is current controlled.
? 1 || The gate-source junction of a JFET is normally || reverse biased || forward biased || unbiased || in breakdown || Reverse bias widens the depletion region and narrows the channel. || Forward bias would draw gate current.
? 1 || The input resistance is highest in a || MOSFET || BJT in CE mode || JFET || BJT in CB mode || The oxide insulates the gate. || JFET is high too, but its gate is a junction.
? 2 || An n-MOSFET has V_T = 1 V, k = 2 mA/V² and V_GS = 3 V in saturation. I_D is || 4 mA || 2 mA || 8 mA || 6 mA || (k/2)(V_GS − V_T)² = 1 × 4 = 4 mA. || Do not forget the ½.
? 2 || A JFET has I_DSS = 8 mA, V_P = −4 V. At V_GS = −2 V, I_D is || 2 mA || 4 mA || 6 mA || 8 mA || 8(1 − 0.5)² = 2 mA. || Square the bracket.
? 3 || An n-MOSFET has V_T = 1 V, V_GS = 3 V and V_DS = 1 V. It works in the || triode region || saturation region || cut-off region || breakdown region || V_DS = 1 is less than the overdrive 2 V. || Compare V_DS with V_GS − V_T, not with V_GS.
? 3 || If the drain current of a MOSFET in saturation becomes 4 times larger at constant W/L, g_m becomes || 2 times || 4 times || 16 times || half || g_m = √(2kI_D). || For a BJT g_m = I_C/V_T would become 4 times.
+ An enhancement MOSFET has no channel at zero gate voltage.
+ In saturation the drain current is almost independent of drain-source voltage.
+ A FET is a unipolar device because only majority carriers carry the current.
+ Reverse bias between source and body raises the threshold voltage.
+ FETs are less noisy than BJTs.
x A JFET can work in enhancement mode with large forward gate bias. => The gate junction would conduct. A JFET is only a depletion device.
x The MOSFET suffers from thermal runaway more than the BJT. => Its current falls with temperature because mobility falls, so it protects itself.
x In the triode region a MOSFET behaves as a constant current source. => There it behaves like a voltage-controlled resistor.
x CMOS has large static power dissipation. => One transistor is always off, so static power is almost zero.
a MOS chips need protection against static electricity. || The gate oxide is very thin and breaks down easily. || A || A finger can carry kilovolts.
a A MOSFET has a lower transconductance than a BJT at the same current. || A MOSFET has a much higher input resistance than a BJT. || B || Both are true, but one does not cause the other.
m Region / Behaviour : Cut-off => Open switch ; Triode => Voltage-controlled resistor ; Saturation => Constant current source ; Breakdown => Uncontrolled current

## be5 | Op-amps & linear ICs | Ideal op-amp, linear and non-linear circuits, 555, regulators | opamp,feedback,capacitor | opamp | Raise the gain until the output hits the supply. That flat top is clipping. | opampinv,opampnon,opampsum
# Ideal op-amp: two rules
With **negative** feedback: (1) no current enters the inputs, (2) both inputs sit at the same voltage (virtual short).
|Circuit|Output|
|Inverting|−(R_f/R₁)V_in|
|Non-inverting|(1 + R_f/R₁)V_in|
|Follower|V_in|
|Summer|−R_f(V₁/R₁ + V₂/R₂)|
|Integrator|−(1/RC)∫V_in dt|
|Differentiator|−RC dV_in/dt|
# Real op-amp
$$ \text{CMRR}=20\log\frac{A_d}{A_c},\qquad \text{SR}=2\pi fV_m\ (\text{limit for an undistorted sine}),\qquad A\cdot BW=\text{constant} $$
Ideal: $A=\infty$, $R_i=\infty$, $R_o=0$, BW $=\infty$, CMRR $=\infty$, slew rate $=\infty$. 741: SR 0.5 V/µs, gain-bandwidth 1 MHz.
# Non-linear uses
- **Comparator**: no feedback, output at ±V_sat.
- **Schmitt trigger**: positive feedback gives hysteresis, so noise does not cause false switching.
- **Log amplifier**: diode or BJT in the feedback path.
- **555 timer**: astable $f=1.44/((R_A+2R_B)C)$, monostable $T=1.1RC$.
? 1 || The voltage gain of an op-amp voltage follower is || 1 || 0 || infinite || −1 || All the output is fed back to the inverting input. || Useful as a buffer.
? 1 || An ideal op-amp has || infinite input resistance and zero output resistance || zero input resistance and infinite output resistance || infinite input and output resistance || zero input and output resistance || It takes no current and can drive any load. ||
? 1 || A Schmitt trigger uses || positive feedback || negative feedback || no feedback || both kinds equally || Positive feedback creates two thresholds (hysteresis). || A linear amplifier uses negative feedback.
? 2 || An inverting amplifier has R₁ = 10 kΩ, R_f = 100 kΩ and V_in = 0.5 V. The output is || −5 V || +5 V || −0.05 V || +5.5 V || −(100/10) × 0.5. || +5.5 V would be the non-inverting circuit.
? 2 || A differential gain of 10⁵ and a common-mode gain of 1 give a CMRR of || 100 dB || 50 dB || 10⁵ dB || 60 dB || 20 log 10⁵ = 100 dB. || Voltage ratio, so use 20 log.
? 2 || In a 555 monostable circuit R = 10 kΩ, C = 10 µF. The pulse width is about || 110 ms || 100 ms || 69 ms || 11 ms || 1.1 RC = 1.1 × 0.1 s. || 0.69 RC belongs to the astable discharge.
? 3 || An op-amp has a slew rate of 0.5 V/µs. The highest frequency for an undistorted 8 V peak sine is about || 10 kHz || 62.5 kHz || 100 kHz || 5 kHz || f = SR/(2πV_m) = 0.5×10⁶/(50.3) ≈ 9.95 kHz. || Use the peak value, not peak-to-peak.
? 3 || A square wave applied to an op-amp integrator gives a || triangular wave || sine wave || train of spikes || square wave || Integral of a constant is a ramp. || Spikes come from a differentiator.
+ The two inputs of an ideal op-amp with negative feedback are at the same voltage.
+ The product of gain and bandwidth of a compensated op-amp is constant.
+ An op-amp comparator works without negative feedback.
+ The input stage of an op-amp is a differential amplifier.
+ The slew rate limits large, fast output signals.
x The virtual short concept holds for a comparator. => It needs negative feedback; a comparator has none.
x A high CMRR means that common-mode noise is amplified strongly. => High CMRR means common-mode signals are rejected.
x The non-inverting amplifier can have a gain less than one. => Its gain is 1 + R_f/R₁, never below one.
x A practical differentiator is preferred to an integrator in noisy surroundings. => A differentiator amplifies high-frequency noise; integrators are preferred.
a Integrators are preferred to differentiators in analog computers. || The gain of a differentiator increases with frequency and so it amplifies noise. || A || Noise is mostly high frequency.
a A Schmitt trigger converts a slow noisy signal into a clean square wave. || It has two different threshold levels. || A || Noise smaller than the hysteresis cannot switch it back.
m Circuit / Output : Integrator => Triangular wave from square ; Differentiator => Spikes from square ; Comparator => ±V_sat ; Follower => Same as input ; Log amplifier => Logarithm of input

## be6 | Optoelectronics & IC basics | LED, laser, photodiode, solar cell, optocoupler, IC types | optic,semicon,vlsi | solar | Change the sunlight. Current follows light directly; voltage barely moves. | photon
# Light out
A photon carries the band-gap energy: 
$$ \lambda(\mu m)=\frac{1.24}{E_g(eV)} $$
- **LED**: forward biased, **spontaneous** emission, wide spectrum (30–50 nm), incoherent.
- **Laser diode**: needs population inversion + optical cavity, **stimulated** emission, narrow, coherent, has a threshold current.
# Light in
- **Photodiode**: reverse biased. Responsivity $R=\eta\lambda/1.24$ A/W.
- **PIN**: wide intrinsic layer → fast and efficient. **APD**: avalanche gives internal gain, more noise.
- **Solar cell**: large junction, **no bias**, works in the fourth quadrant. Fill factor $=V_mI_m/(V_{oc}I_{sc})$.
- **LDR** (CdS): resistance falls with light. **Optocoupler**: LED + phototransistor, gives electrical isolation.
# IC basics
- Monolithic (one chip), thin/thick film, hybrid. SSI < 12 gates, MSI 12–99, LSI 100–9999, VLSI above 10 000.
- In ICs resistors take a lot of area, so transistors replace them as **active loads**. Large L and C are avoided.
? 1 || Light emission in an LED is due to || spontaneous recombination of electrons and holes || stimulated emission || heating of the junction || avalanche breakdown || Electron falls into a hole and gives out a photon. || Stimulated emission is the laser.
? 1 || A photodiode is normally operated with || reverse bias || forward bias || no bias at all || AC bias || Reverse bias widens the collecting region and makes it fast. || The solar cell is the one without bias.
? 1 || An optocoupler is mainly used for || electrical isolation || voltage amplification || frequency multiplication || energy storage || Only light connects input and output. ||
? 2 || A semiconductor has E_g = 1.55 eV. The emitted wavelength is about || 0.8 µm || 1.55 µm || 1.24 µm || 0.5 µm || 1.24/1.55 = 0.8 µm. || Larger gap gives shorter wavelength.
? 2 || A solar cell has V_oc = 0.6 V, I_sc = 3 A and maximum power 1.35 W. The fill factor is || 0.75 || 0.45 || 0.60 || 0.90 || 1.35/(0.6 × 3) = 0.75. ||
? 3 || A photodiode has quantum efficiency 0.62 at 1.24 µm. Its responsivity is || 0.62 A/W || 1.24 A/W || 0.5 A/W || 0.77 A/W || R = ηλ/1.24 = 0.62. || Use λ in µm.
+ A laser diode needs a minimum threshold current before lasing.
+ An APD has internal current gain.
+ Indirect-gap semiconductors such as silicon are poor light emitters.
+ The short-circuit current of a solar cell is proportional to light intensity.
+ A PIN photodiode is faster than an ordinary p-n photodiode.
x LED light is coherent. => LED light is incoherent; laser light is coherent.
x A solar cell needs an external reverse bias. => It produces power by itself, without bias.
x The spectral width of a laser is wider than that of an LED. => It is much narrower (about 1 nm against 30–50 nm).
x An optocoupler transfers signal through a common ground. => The two sides are isolated; only light crosses.
a Silicon is not used to make LEDs. || Silicon has an indirect band gap, so recombination gives mostly heat. || A || Momentum must also be conserved, which needs a phonon.
a An APD is noisier than a PIN diode. || An APD needs a high reverse voltage. || B || The noise comes from the random multiplication, not from the voltage itself.
m Device / Principle : LED => Spontaneous emission ; Laser => Stimulated emission ; Solar cell => Photovoltaic effect ; LDR => Photoconductivity ; APD => Impact ionisation

@@ ee
## ee1 | DC circuits & electromagnetism | Ohm, Kirchhoff, Faraday, Lenz, magnetic circuits | charge,resistor,inductor,network | bridge | Slide R₄ until the detector reads zero: the bridge is balanced at 200 Ω. | parallelR,faraday
# DC essentials
- **KCL**: currents into a node add to zero (charge is conserved). **KVL**: voltages round a loop add to zero (energy is conserved).
$$ P=VI=I^2R=\frac{V^2}{R},\qquad R=\rho\frac{l}{A} $$
- Stretching a wire to $n$ times its length (same volume) makes the resistance $n^2$ times.
- Bulbs in series: the **lower**-watt bulb glows brighter. In parallel: the higher-watt one.
# Faraday and Lenz
$$ e=-N\frac{d\phi}{dt},\qquad e=Blv,\qquad L=\frac{N^2\mu A}{l},\qquad W=\tfrac12LI^2 $$
Lenz's law (the minus sign) says the induced current opposes the change that made it. It is energy conservation.
- Force on a conductor: $F=BIl$. Fleming's **left** hand for motors, **right** hand for generators.
# Magnetic circuit
|Electric|Magnetic|
|EMF|MMF = NI|
|Current|Flux φ|
|Resistance|Reluctance S = l/μA|
? 1 || Lenz's law is a consequence of the conservation of || energy || charge || mass || momentum || If the induced current helped the change, energy would appear from nothing. || Charge conservation gives KCL.
? 1 || KCL is based on the conservation of || charge || energy || momentum || flux || No charge piles up at a node. || KVL is energy.
? 1 || The unit of reluctance is || ampere-turn per weber || weber || tesla || henry per metre || S = MMF/flux. || H/m is permeability.
? 2 || A wire of 4 Ω is stretched to double its length. The new resistance is || 16 Ω || 8 Ω || 4 Ω || 2 Ω || Length ×2 and area ÷2, so R × 4. || Volume stays constant.
? 2 || A coil of 200 turns has its flux changed by 0.02 Wb in 0.1 s. The induced EMF is || 40 V || 4 V || 400 V || 0.4 V || 200 × 0.02/0.1. ||
? 3 || A 60 W and a 100 W bulb, both rated 230 V, are joined in series across 230 V. Then || the 60 W bulb glows brighter || the 100 W bulb glows brighter || both glow equally || neither glows || Same current, and the 60 W bulb has the larger R, so more I²R. || In parallel the 100 W bulb would win.
? 3 || An iron core is put into a coil that has a steady DC voltage across it. The final steady current || stays the same || increases || decreases || becomes zero || In steady DC only the resistance matters; L affects only the transient. || With AC the current would fall.
+ The induced EMF depends on the rate of change of flux, not on the flux itself.
+ The inductance of a coil is proportional to the square of its turns.
+ Two equal resistors in parallel have half the resistance of one.
+ Energy stored in an inductor is ½LI².
x Fleming's left-hand rule gives the direction of EMF in a generator. => Left hand is for motors; right hand is for generators.
x An ideal voltage source has infinite internal resistance. => It has zero. The ideal current source has infinite resistance.
x Reluctance increases with permeability. => S = l/μA, so it decreases.
x KVL is valid only for linear circuits. => KVL and KCL hold for linear and non-linear lumped circuits.
a Fuse wire has a low melting point. || A fuse must melt quickly when current is too large. || A || That breaks the circuit before the wiring heats up.
a A steady magnet inside a coil induces no EMF. || EMF needs a changing flux linkage. || A ||
m Electric quantity / Magnetic analogue : EMF => MMF ; Current => Flux ; Resistance => Reluctance ; Conductance => Permeance

## ee2 | Single-phase & three-phase AC | RMS, phasors, power factor, resonance, star-delta | acpow,capacitor,inductor,reson | phasor | Change φ. The dashed power curve dips below zero: energy going back to the source. | pf,imped
# Sine wave numbers
$$ V_{rms}=\frac{V_m}{\sqrt2}=0.707V_m,\quad V_{avg}=\frac{2V_m}{\pi}=0.637V_m,\quad \text{form factor}=1.11,\quad \text{peak factor}=1.414 $$
# Impedance and power
$$ Z=R+j\left(\omega L-\frac1{\omega C}\right),\qquad P=VI\cos\phi,\quad Q=VI\sin\phi,\quad S=VI,\quad S^2=P^2+Q^2 $$
- **CIVIL**: in C, I leads V; V leads I in L.
- Power-factor correction: $Q_C=P(\tan\phi_1-\tan\phi_2)$ using parallel capacitors.
# Three phase
|Connection|Line voltage|Line current|
|Star|√3 V_ph (leads by 30°)|I_ph|
|Delta|V_ph|√3 I_ph (lags by 30°)|
$$ P=\sqrt3V_LI_L\cos\phi $$
Two-wattmeter method: $\tan\phi=\sqrt3\,\dfrac{W_1-W_2}{W_1+W_2}$. One meter reads zero at p.f. 0.5.
? 1 || The form factor of a sine wave is || 1.11 || 1.414 || 0.707 || 0.637 || RMS/average = 0.707/0.637. || 1.414 is the peak factor.
? 1 || In a pure capacitor the current || leads the voltage by 90° || lags the voltage by 90° || is in phase || leads by 45° || i = C dv/dt. || CIVIL.
? 1 || At unity power factor the reactive power is || zero || maximum || equal to real power || equal to apparent power || sin 0 = 0. ||
? 2 || A circuit has R = 3 Ω and X_L = 4 Ω. Its power factor is || 0.6 lagging || 0.8 lagging || 0.6 leading || 0.75 lagging || Z = 5, cos φ = 3/5, inductive so lagging. ||
? 2 || A balanced load takes 10 A at 400 V line, p.f. 0.8. The power is about || 5.54 kW || 3.2 kW || 6.93 kW || 9.6 kW || √3 × 400 × 10 × 0.8 = 5543 W. || 6.93 kVA is the apparent power.
? 3 || In the two-wattmeter method one wattmeter reads zero. The load power factor is || 0.5 || 0 || 0.866 || 1 || tan φ = √3 → φ = 60°. || At unity both meters read the same.
? 3 || Three equal resistors in delta take 30 kW. Reconnected in star across the same supply they take || 10 kW || 30 kW || 90 kW || 17.3 kW || Phase voltage falls by √3, so power falls by 3. || This is the idea of the star-delta starter.
+ The average of a sine wave over a full cycle is zero.
+ In a star connection the line current equals the phase current.
+ Adding a parallel capacitor to an inductive load reduces the line current.
+ Total power in a balanced three-phase system is constant in time.
x Reactive power does useful work. => It only moves back and forth between source and load; its average is zero.
x In delta the line voltage is √3 times the phase voltage. => In delta they are equal; the current has the factor √3.
x Power-factor correction reduces the real power taken by the load. => Real power stays the same; line current and losses fall.
x An inductive load has a leading power factor. => Lagging. Capacitive loads lead.
a A low power factor is undesirable in a power system. || For the same real power, low power factor means a larger current and larger I²R loss. || A ||
a Starting an induction motor in star reduces the line current to one third. || In star each winding receives V_L/√3. || A || Phase current falls by √3 and the line-to-phase ratio by another √3.
m Quantity / Unit : Real power => watt ; Reactive power => VAR ; Apparent power => VA ; Energy => kWh ; Admittance => siemens

## ee3 | Transformers | EMF equation, losses, efficiency, regulation, tests, autotransformer | xfmr,inductor,magnet | xfmr | Change the turns ratio. Voltage goes up exactly as current comes down. | xfmremf,xfmreff
# Key equations
$$ E=4.44fN\phi_m,\qquad \frac{V_1}{V_2}=\frac{N_1}{N_2}=\frac{I_2}{I_1},\qquad Z'_2=\left(\frac{N_1}{N_2}\right)^2Z_2 $$
# Losses
- **Core (iron) loss**: hysteresis $\propto fB_m^{1.6}$ + eddy $\propto f^2B_m^2t^2$. Constant at all loads.
- **Copper loss**: $I^2R\propto x^2$, where $x$ is the fraction of full load.
$$ \eta=\frac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}},\qquad \eta_{max}\text{ when }P_i=x^2P_{cu}\Rightarrow x=\sqrt{P_i/P_{cu}} $$
# Tests
|Test|Done on|Gives|
|Open circuit|LV side, rated voltage|core loss, R₀, X₀|
|Short circuit|HV side, rated current|full-load copper loss, R_eq, X_eq|
- Regulation can be negative for a **leading** load.
- Autotransformer saves copper: fraction saved $=V_L/V_H$. No isolation.
? 1 || A transformer transfers power from one circuit to another without change in || frequency || voltage || current || impedance level || The same flux links both windings. || Voltage, current and impedance all change.
? 1 || The core of a transformer is laminated to reduce || eddy current loss || hysteresis loss || copper loss || magnetising current || Thin sheets break the eddy paths. || Hysteresis is reduced by silicon steel.
? 1 || The open-circuit test on a transformer gives || core loss || copper loss || total loss at full load || leakage reactance || Rated voltage gives rated flux; current is tiny. || The short-circuit test gives copper loss.
? 2 || Iron loss is 400 W and full-load copper loss is 1600 W. Maximum efficiency occurs at || 50 % of full load || 25 % of full load || full load || 200 % of full load || x = √(400/1600) = 0.5. || Take the square root.
? 2 || A 2200/220 V transformer has an 8 Ω load on the LV side. Seen from the HV side it is || 800 Ω || 80 Ω || 0.08 Ω || 8 Ω || Ratio 10, squared 100. || Impedance goes with the square of the ratio.
? 3 || A 200/250 V autotransformer saves, compared with a two-winding transformer, copper equal to || 80 % || 20 % || 50 % || 25 % || V_L/V_H = 200/250. || Savings are big when the ratio is near 1.
? 3 || A transformer designed for 50 Hz is run at the same voltage at 25 Hz. The core flux || doubles, and the core saturates || halves || stays the same || becomes zero || φ_m = E/(4.44 fN), so half the frequency needs twice the flux. ||
+ The efficiency is maximum when copper loss equals iron loss.
+ The short-circuit test is done at a reduced voltage.
+ Core loss is almost the same from no load to full load.
+ Voltage regulation of a transformer can be negative with a leading power-factor load.
x A transformer can step up a steady DC voltage. => Steady DC gives no changing flux, so no secondary EMF.
x An autotransformer gives electrical isolation. => Its windings share a common part.
x The no-load current of a transformer is mainly in phase with voltage. => It is mostly magnetising current, lagging nearly 90°.
x Transformers are rated in kW. => In kVA, because losses depend on V and I and not on power factor.
a Transformers are rated in kVA and not kW. || Core loss depends on voltage and copper loss on current, not on load power factor. || A ||
a Distribution transformers are designed for maximum efficiency at about half load. || They run lightly loaded for most of the day. || A || This gives a good all-day efficiency.
m Test or part / Purpose : Open-circuit test => Core loss ; Short-circuit test => Copper loss ; Buchholz relay => Fault protection ; Silica gel breather => Moisture removal

## ee4 | DC machines | EMF, torque, characteristics, speed control, starters | motor,charge | dcmotor | At the start there is no back EMF, so current is huge. As speed rises, back EMF grows and current drops. | dcemf
# Generator and motor
$$ E=\frac{P\phi NZ}{60A},\qquad \text{lap: }A=P,\ \text{wave: }A=2,\qquad T=\frac{P\phi ZI_a}{2\pi A}\propto\phi I_a $$
- Generator: $V=E-I_aR_a$. Motor: $V=E_b+I_aR_a$, speed $N\propto (V-I_aR_a)/\phi$.
- Commutator: a mechanical rectifier. Interpoles and compensating windings fight armature reaction.
# Which motor for which job
|Motor|Behaviour|Use|
|Shunt|nearly constant speed|lathes, fans|
|Series|very high starting torque, T ∝ I²|traction, cranes|
|Cumulative compound|high torque, safe at no load|lifts, presses|
- Never start a **series** motor without load: flux is tiny, speed runs away.
# Speed control
- Below rated speed: armature voltage control (constant torque).
- Above rated speed: field weakening (constant power).
? 1 || The commutator of a DC generator || converts AC in the armature to DC at the terminals || increases the flux || reduces friction || supplies field current || It is a rotating mechanical rectifier. ||
? 1 || Which DC motor must never be started without load? || Series motor || Shunt motor || Cumulative compound motor || Separately excited motor || With little current the flux is tiny, so speed becomes dangerous. ||
? 1 || A starter is needed for a DC motor because at starting || back EMF is zero || flux is zero || supply voltage is zero || armature resistance is high || I = V/R_a is then 10 to 20 times normal. ||
? 2 || A 220 V DC shunt motor takes an armature current of 20 A with R_a = 0.5 Ω. The back EMF is || 210 V || 230 V || 220 V || 200 V || 220 − 20×0.5. || For a generator you would add.
? 2 || A 4-pole lap-wound generator has 400 conductors, flux 0.05 Wb per pole and speed 600 rpm. The EMF is || 200 V || 400 V || 100 V || 800 V || PφNZ/60A = 4×0.05×600×400/(60×4) = 200. || Wave winding (A = 2) would give 400 V.
? 3 || The armature current of a DC series motor doubles (no saturation). The torque becomes || 4 times || 2 times || 8 times || the same || T ∝ φI and φ ∝ I. || For a shunt motor it would be 2 times.
? 3 || To run a DC shunt motor above its rated speed one should || reduce the field current || reduce the armature voltage || increase the field current || add armature resistance || N ∝ E_b/φ. ||
+ Back EMF makes a DC motor self-regulating.
+ Wave winding always has two parallel paths.
+ The torque of a DC motor is proportional to the product of flux and armature current.
+ Interpoles are connected in series with the armature.
x Lap winding is used for high voltage and low current. => Wave winding suits high voltage; lap suits high current.
x The speed of a shunt motor varies widely with load. => It falls only slightly.
x Increasing the field current raises the speed of a DC motor. => More flux means more back EMF per rpm, so speed falls.
x Copper loss is constant in a DC machine. => It varies with the square of the current.
a DC series motors are used in electric trains. || Their starting torque is proportional to the square of the current. || A ||
a The efficiency of a DC motor is maximum when back EMF equals the supply voltage. || Mechanical power is maximum when back EMF is half the supply voltage. || D || Efficiency at E_b = V would mean no current and no output. The maximum-power statement is correct.
m Part / Function : Commutator => Rectification ; Interpole => Better commutation ; Compensating winding => Cancel armature reaction ; Yoke => Mechanical support and flux path

## ee5 | Induction & synchronous machines | Slip, torque, starting, synchronous speed, V-curves | motor,acpow | rmf | Three pulsating fields add up to one field of constant size that rotates. | slip,syncspeed
# Rotating field and slip
$$ N_s=\frac{120f}{P},\qquad s=\frac{N_s-N}{N_s},\qquad f_r=sf,\qquad P_{ag}:P_{cu}:P_m=1:s:(1-s) $$
# Induction motor
- Maximum torque at $s_m=R_2/X_2$. Its **value** does not depend on $R_2$; only its position does.
- Adding rotor resistance (slip-ring motor) raises starting torque and lowers starting current.
- Starters: DOL, star-delta (current and torque one third), autotransformer.
- Tests: no-load → core and friction loss; blocked rotor → copper loss.
# Synchronous machine
- Runs only at $N_s$. **Not self-starting**; needs damper windings or a pony motor.
- Alternator EMF: $E=4.44fN\phi k_pk_d$.
- V-curve: over-excited motor takes **leading** current (synchronous condenser), under-excited lagging.
- Synchronising needs the same voltage, frequency, phase sequence and phase angle.
# Single-phase motors
A single winding gives a pulsating field, so there is no starting torque. A capacitor or shaded pole creates the second phase.
? 1 || The synchronous speed of a 4-pole, 50 Hz machine is || 1500 rpm || 3000 rpm || 1000 rpm || 750 rpm || 120 × 50/4. ||
? 1 || At standstill the slip of an induction motor is || 1 || 0 || 0.5 || infinite || N = 0, so s = N_s/N_s. || Slip is 0 at synchronous speed.
? 1 || An over-excited synchronous motor runs at || leading power factor || lagging power factor || unity power factor || zero speed || It then supplies reactive power like a capacitor. ||
? 2 || A 6-pole 50 Hz induction motor runs at 960 rpm. The slip is || 4 % || 6 % || 2 % || 40 % || N_s = 1000, s = 40/1000. ||
? 2 || The rotor current frequency of a 50 Hz motor with 4 % slip is || 2 Hz || 50 Hz || 48 Hz || 4 Hz || f_r = sf. ||
? 3 || The air-gap power of an induction motor is 10 kW at a slip of 5 %. The rotor copper loss is || 500 W || 9.5 kW || 50 W || 5 kW || s × P_ag. || 9.5 kW is the mechanical power.
? 3 || Doubling the rotor resistance of a slip-ring induction motor makes the maximum torque || the same, at double the slip || double, at the same slip || half, at the same slip || double, at double the slip || T_max ∝ 1/(2X₂) has no R₂. ||
+ An induction motor cannot run at synchronous speed by itself.
+ A synchronous motor runs at constant speed from no load to full load.
+ The direction of a three-phase induction motor is reversed by exchanging any two supply lines.
+ A single-phase induction motor is not self-starting.
x The rotor of a squirrel-cage motor has slip rings. => Its bars are shorted by end rings. Wound rotors have slip rings.
x Maximum torque of an induction motor increases with rotor resistance. => Only the slip at which it occurs increases.
x A synchronous motor is self-starting. => It is not: the average starting torque is zero.
x The rotor frequency of an induction motor increases with speed. => It falls, because slip falls.
a A synchronous motor is used for power-factor correction. || Its power factor can be changed by changing its field excitation. || A ||
a An induction motor is also called a rotating transformer. || Energy reaches its rotor by induction with no electrical connection. || A ||
m Machine / Typical use : Universal motor => Mixer grinder ; Shaded-pole motor => Small fan ; Synchronous condenser => Power-factor correction ; Alternator => Power station ; Stepper motor => Printer head

## ee6 | Power sources & batteries | Hydro, thermal, nuclear, wind, solar, cells and their use | battery,charge | solar | A solar panel has one best point on its curve. MPPT electronics keep it there. | hydro,batt
# Power plants
|Source|Energy change|Remember|
|Hydro|potential → electrical|P = ηρgQH; Pelton high head, Francis medium, Kaplan low|
|Thermal|heat → steam → electrical|Rankine cycle, η about 35–40 %|
|Nuclear|fission → steam|moderator slows neutrons, control rods absorb them|
|Wind|kinetic → electrical|P = ½ρAv³Cp, Betz limit 59.3 %|
|Solar PV|light → electrical|15–22 % typical module efficiency|
- Load factor = average ÷ maximum demand. Diversity factor ≥ 1.
- Base load: nuclear, coal, run-of-river. Peak load: gas, pumped storage.
# Batteries
- **Primary** (not rechargeable): dry cell 1.5 V. **Secondary**: lead-acid 2 V, Ni-Cd 1.2 V, Li-ion 3.6–3.7 V.
- Lead-acid: PbO₂ (+), Pb (−), dilute H₂SO₄. Specific gravity tells the state of charge: about 1.28 full, 1.12 empty.
- Capacity in Ah falls with fast discharge (Peukert). Ah efficiency (≈ 90 %) is higher than Wh efficiency (≈ 75 %).
? 1 || The turbine used for very high head is the || Pelton wheel || Kaplan turbine || Francis turbine || propeller turbine || High head, small flow: an impulse turbine. || Kaplan is for low head.
? 1 || The voltage of one lead-acid cell is about || 2 V || 1.2 V || 1.5 V || 3.7 V || Six cells make a 12 V battery. ||
? 1 || The material that slows down neutrons in a reactor is the || moderator || coolant || control rod || shield || Slow neutrons cause fission in U-235 more easily. || Control rods absorb neutrons.
? 2 || The wind speed doubles. The available wind power becomes || 8 times || 4 times || 2 times || 16 times || P ∝ v³. ||
? 2 || A plant with a maximum demand of 100 MW supplies an average of 60 MW. The load factor is || 0.6 || 1.67 || 0.4 || 6 || Average ÷ maximum. ||
? 3 || Water flows at 10 m³/s through a head of 100 m with 80 % efficiency (g = 10 m/s²). The output is || 8 MW || 10 MW || 80 MW || 0.8 MW || 0.8 × 1000 × 10 × 10 × 100 = 8 × 10⁶ W. ||
+ The highest possible efficiency of a wind turbine is 59.3 %.
+ The specific gravity of the electrolyte shows the charge of a lead-acid battery.
+ Pumped storage plants are used to meet peak load.
+ Li-ion cells have a higher energy density than lead-acid cells.
x Control rods increase the number of neutrons. => They absorb neutrons and slow or stop the reaction.
x A dry cell is a secondary cell. => It is a primary cell; it cannot be recharged safely.
x Watt-hour efficiency of a battery is higher than its ampere-hour efficiency. => It is lower, because charging voltage is higher than discharge voltage.
x Solar PV cells produce AC directly. => They give DC; an inverter makes AC.
a Nuclear plants are used for base load. || Their fuel cost is low but capital cost is high and output cannot be varied quickly. || A ||
a Cells are connected in series to increase capacity in Ah. || Series connection adds voltages. || D || Series raises voltage; parallel raises Ah.
m Turbine or cell / Property : Pelton => High head ; Kaplan => Low head ; Ni-Cd cell => 1.2 V ; Li-ion cell => 3.7 V ; Lead-acid cell => 2 V

@@ ms
## ms1 | Crystal structure & defects | Unit cells, packing, Miller indices, defects, Bragg | crystal | lattice | Move the slider: simple cubic, then a body atom (BCC), then face atoms (FCC). | packing,miller,bragg
# Unit cells
|Structure|Atoms/cell|CN|Packing|a and r|Examples|
|SC|1|6|52 %|a = 2r|Po|
|BCC|2|8|68 %|√3a = 4r|Fe(α), Cr, W, Na|
|FCC|4|12|74 %|√2a = 4r|Cu, Al, Ag, Au, Ni|
|HCP|6|12|74 %|c/a = 1.633|Zn, Mg, Co|
|Diamond|8|4|34 %|√3a = 8r|Si, Ge, C|
$$ \rho=\frac{nM}{a^3N_A},\qquad d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}},\qquad n\lambda=2d\sin\theta $$
# Miller indices
Take the intercepts, invert them, clear fractions. A plane parallel to an axis has intercept ∞, so index 0.
# Defects
- **Point**: vacancy, interstitial, substitutional; **Schottky** (pair of missing ions, density falls), **Frenkel** (ion moved to an interstitial place, density same).
- **Line**: edge dislocation (Burgers vector ⟂ line), screw dislocation (Burgers vector ∥ line).
- **Surface**: grain boundary, twin, stacking fault.
? 1 || The coordination number of an FCC crystal is || 12 || 8 || 6 || 4 || Each atom touches 12 neighbours. || BCC 8, SC 6, diamond 4.
? 1 || The number of atoms in a BCC unit cell is || 2 || 1 || 4 || 9 || 8 × 1/8 + 1. ||
? 1 || Silicon crystallises in the || diamond cubic structure || BCC structure || HCP structure || simple cubic structure || Two interlocking FCC lattices. ||
? 2 || A plane cuts the axes at a, 2a and ∞. Its Miller indices are || (2 1 0) || (1 2 0) || (1 2 ∞) || (2 1 1) || Reciprocals 1, ½, 0; multiply by 2. || Invert first.
? 2 || A cubic crystal has a = 4 Å. The spacing of its (2 0 0) planes is || 2 Å || 4 Å || 1 Å || 2.83 Å || a/√4. ||
? 3 || The atomic radius of an FCC metal is 1.414 Å. Its lattice constant is || 4 Å || 2.83 Å || 3.27 Å || 2 Å || a = 4r/√2 = 2√2 r = 4.0. || 3.27 comes from the BCC formula.
? 3 || A Frenkel defect in an ionic crystal || does not change the density || lowers the density || raises the density || makes the crystal charged || The ion only moves to another place inside. || Schottky defects lower density.
+ FCC and HCP have the same packing fraction of 74 %.
+ In an edge dislocation the Burgers vector is perpendicular to the dislocation line.
+ The number of vacancies increases with temperature.
+ Amorphous materials have no long-range order.
x The packing fraction of the diamond structure is higher than that of BCC. => Diamond is only 34 %; BCC is 68 %.
x A grain boundary is a line defect. => It is a surface defect.
x Schottky defects leave the density unchanged. => They remove ions, so density falls.
x BCC metals are generally more ductile than FCC metals. => FCC metals have more close-packed slip systems and are more ductile.
a Copper is more ductile than tungsten. || Copper has an FCC structure with many close-packed slip planes. || A ||
a X-rays are used to study crystals. || X-ray wavelength is close to the spacing between atoms. || A || Diffraction needs λ comparable with d.
m Structure / Packing fraction : Simple cubic => 52 % ; BCC => 68 % ; FCC => 74 % ; Diamond => 34 %

## ms2 | Dielectrics, ceramics & insulators | Polarisation, dielectric loss, piezo, ferro, composites | capacitor,crystal | polar | Move the frequency. Slow mechanisms give up one after another; only electrons follow light. | capk
# Polarisation
$$ D=\varepsilon_0E+P,\qquad P=\varepsilon_0(\varepsilon_r-1)E=N\alpha E,\qquad \frac{\varepsilon_r-1}{\varepsilon_r+2}=\frac{N\alpha}{3\varepsilon_0} $$
|Mechanism|Up to about|Depends on T?|
|Electronic|10¹⁵ Hz|no|
|Ionic|10¹³ Hz|no|
|Orientational (dipolar)|10⁹–10¹⁰ Hz|yes, ∝ 1/T|
|Space charge|10²–10⁴ Hz|yes|
# Loss
Power lost per unit volume $=\omega\varepsilon_0\varepsilon_r\tan\delta\,E^2$. A good insulator has small $\tan\delta$ and high dielectric strength.
# Special dielectrics
- **Piezoelectric**: stress ↔ voltage (quartz, PZT). **Pyroelectric**: heat → voltage (tourmaline).
- **Ferroelectric**: permanent polarisation with hysteresis, up to the Curie temperature (BaTiO₃ about 120 °C, Rochelle salt).
- All ferroelectrics are pyroelectric, and all pyroelectrics are piezoelectric, but not the other way round.
# Ceramics and insulators
- Ceramics: ionic + covalent bonds, hard, brittle, high melting point, strong in compression.
- Processing: powder → compaction → **sintering** (heating below the melting point).
- Insulation class (max °C): Y 90, A 105, E 120, B 130, F 155, H 180.
- Mica, porcelain, SF₆, transformer oil. Laminates: glass-epoxy FR-4 for circuit boards.
? 1 || Which polarisation depends strongly on temperature? || Orientational || Electronic || Ionic || None of these || Heat shakes dipoles out of line, P ∝ 1/T. ||
? 1 || Quartz is used in oscillators because it is || piezoelectric || ferromagnetic || superconducting || paramagnetic || Voltage makes it vibrate at one sharp frequency. ||
? 1 || Sintering is done || below the melting point || above the melting point || at the boiling point || at room temperature only || Particles join by diffusion without melting. ||
? 2 || A material has ε_r = 5. Its electric susceptibility is || 4 || 5 || 6 || 0.2 || χ = ε_r − 1. ||
? 2 || The capacitance of an air capacitor is 10 pF. Filled with mica of ε_r = 6 it is || 60 pF || 1.67 pF || 16 pF || 10 pF || C ∝ ε_r. ||
? 3 || At optical frequencies the refractive index n and the dielectric constant are related by || ε_r = n² || ε_r = n || ε_r = √n || ε_r = 1/n || c/v = √(μ_r ε_r) with μ_r = 1. || Only electronic polarisation is left.
? 3 || BaTiO₃ is heated above its Curie temperature. It becomes || paraelectric || ferromagnetic || superconducting || a metal || Spontaneous polarisation disappears. ||
+ Every ferroelectric material is also piezoelectric.
+ Dielectric loss increases with frequency and with tan δ.
+ Electronic polarisation is present in all dielectrics.
+ Ceramics are stronger in compression than in tension.
x Ionic polarisation responds at visible-light frequencies. => It stops near 10¹³ Hz; only electronic polarisation is left at 10¹⁵ Hz.
x Every piezoelectric material is ferroelectric. => Quartz is piezoelectric but not ferroelectric.
x An ideal dielectric has tan δ equal to one. => It has tan δ = 0: no loss.
x Class H insulation is limited to 105 °C. => Class H allows 180 °C; class A is 105 °C.
a The permittivity of water falls at very high frequency. || Permanent dipoles cannot turn fast enough to follow the field. || A ||
a Porcelain is used for line insulators. || Porcelain has high dielectric strength and mechanical strength. || A ||
m Material / Use : Quartz => Crystal oscillator ; BaTiO₃ => High-value capacitor ; PZT => Ultrasonic transducer ; Mica => High-frequency capacitor ; SF₆ => Circuit breaker

## ms3 | Magnetic materials | Dia, para, ferro, antiferro, ferri, hysteresis, soft and hard | magnet,inductor | bh | Slide the coercivity: thin loop = soft (transformers), fat loop = hard (permanent magnets). | hystloss
# Five families
|Type|χ|Example|Note|
|Diamagnetic|small, negative|Cu, Bi, water|no permanent dipoles, not temperature dependent|
|Paramagnetic|small, positive|Al, Pt, O₂|χ = C/T (Curie)|
|Ferromagnetic|very large|Fe, Co, Ni, Gd|parallel spins, domains; above T_c paramagnetic|
|Antiferromagnetic|small, positive|MnO, Cr|equal opposite spins; Néel temperature|
|Ferrimagnetic|large|ferrites, Fe₃O₄|unequal opposite spins|
$$ B=\mu_0(H+M),\qquad \mu_r=1+\chi_m,\qquad P_h=\eta fB_m^{1.6},\qquad P_e=k f^2B_m^2t^2 $$
# Soft against hard
- **Soft**: small coercivity, thin loop. Si-steel (50 Hz), permalloy, ferrites (high frequency).
- **Hard**: large coercivity and retentivity. Alnico, SmCo, NdFeB (strongest), barium ferrite.
- **Ferrites** MFe₂O₄: magnetic but electrically insulating, so tiny eddy loss. Used at RF and microwave (isolator, circulator).
- **Magnetostriction**: length changes with magnetisation; the cause of transformer hum.
? 1 || The susceptibility of a diamagnetic material is || small and negative || small and positive || large and positive || zero || The induced moment opposes the field. ||
? 1 || Ferrites are used at high frequency because of their || high resistivity || high density || low melting point || high conductivity || Little eddy current. ||
? 1 || Above the Curie temperature a ferromagnetic material becomes || paramagnetic || diamagnetic || superconducting || antiferromagnetic || Heat destroys the spin order. ||
? 2 || A material has relative permeability 1001. Its susceptibility is || 1000 || 1001 || 1002 || 0.001 || χ = μ_r − 1. ||
? 2 || The hysteresis loss is 100 W at 50 Hz. At 60 Hz and the same B_m it is || 120 W || 144 W || 100 W || 83 W || P_h ∝ f. || Eddy loss would become 144 W.
? 3 || Thickness of core laminations is halved. The eddy current loss becomes || one fourth || half || double || unchanged || P_e ∝ t². ||
? 3 || For a permanent magnet the best material has || high coercivity and high retentivity || low coercivity and high retentivity || low coercivity and low retentivity || high permeability and thin loop || It must stay magnetised and resist demagnetising. ||
+ The area of the B-H loop is the energy lost per unit volume per cycle.
+ Diamagnetism is present in all materials.
+ In a ferrimagnetic material opposite spins are unequal, so a net magnetisation remains.
+ Silicon is added to steel to raise its resistivity and cut eddy loss.
x Transformer cores need high coercivity. => They need low coercivity, for small hysteresis loss.
x Diamagnetic susceptibility varies strongly with temperature. => It is almost independent of temperature.
x Paramagnetic materials keep their magnetism when the field is removed. => It vanishes; only ferro- and ferrimagnets keep it.
x Ferrites are good electrical conductors. => They are ceramics with very high resistivity.
a Soft iron is used for electromagnets. || Soft iron has low coercivity and high permeability. || A || It magnetises strongly and loses it quickly.
a Copper is attracted strongly by a magnet. || Copper is diamagnetic. || D || It is weakly repelled.
m Material / Class : Bismuth => Diamagnetic ; Aluminium => Paramagnetic ; Cobalt => Ferromagnetic ; MnO => Antiferromagnetic ; Magnetite => Ferrimagnetic

## ms4 | Conductors, superconductors & nanomaterials | Resistivity rules, Type I and II, quantum dots, sintering, CNT | superc,nano,semicon | superc | Below T_c the resistance is exactly zero. A normal metal only gets smaller and smaller. | rtemp,hc
# Conductors
$$ \rho=\rho_{thermal}(T)+\rho_{impurity}\ (\text{Matthiessen}),\qquad R_T=R_0(1+\alpha\Delta T),\qquad \frac{\kappa}{\sigma T}=L=2.44\times10^{-8}\ (\text{Wiedemann-Franz}) $$
- Order of conductivity: Ag > Cu > Au > Al. Nichrome for heaters; manganin and constantan (α ≈ 0) for standard resistors.
- Skin effect: high-frequency current stays near the surface.
# Superconductors
$$ H_c(T)=H_0\left[1-\left(\frac{T}{T_c}\right)^2\right] $$
|Type I|Type II|
|pure metals: Pb, Hg, Al|alloys: NbTi, Nb₃Sn, YBCO|
|one critical field, sharp|H_c1 and H_c2, mixed (vortex) state between|
|low field, little use|high field: MRI, maglev|
- Meissner effect: B = 0 inside, χ = −1. BCS theory: electrons in Cooper pairs.
- Hg 4.2 K, Pb 7.2 K, Nb₃Sn 18 K, YBCO 92 K (above liquid nitrogen, 77 K).
# Nanomaterials
- At least one dimension of 1–100 nm. Quantum well (1 confined dimension), wire (2), **dot** (3, "0-D").
- **Top-down**: ball milling, lithography. **Bottom-up**: sol-gel, CVD, self-assembly.
- Carbon nanotube: metallic or semiconducting depending on chirality. Graphene: one atomic layer, very high mobility.
- Hall-Petch: smaller grains → stronger metal (down to about 10 nm).
? 1 || The best electrical conductor at room temperature is || silver || copper || gold || aluminium || Copper is used more because it is cheaper. ||
? 1 || A superconductor in a weak magnetic field behaves as a || perfect diamagnet || paramagnet || ferromagnet || semiconductor || Meissner effect: χ = −1. ||
? 1 || A quantum dot is confined in || three dimensions || two dimensions || one dimension || no dimension || So it is called zero-dimensional. ||
? 2 || A superconductor has T_c = 10 K and H₀ = 0.2 T. At 5 K the critical field is || 0.15 T || 0.10 T || 0.05 T || 0.20 T || 0.2(1 − 0.25). ||
? 2 || A copper coil is 100 Ω at 20 °C with α = 0.004 /°C. At 70 °C it is || 120 Ω || 128 Ω || 104 Ω || 102 Ω || 100(1 + 0.004 × 50). ||
? 3 || As particle size becomes smaller in the nanometre range, the band gap of a semiconductor || increases || decreases || does not change || becomes zero || Quantum confinement; emission shifts to blue. ||
? 3 || Magnets of an MRI machine use Type II superconductors because they have a || high upper critical field || low critical temperature || single critical field || high resistivity || They stay superconducting in strong fields. ||
+ Ball milling is a top-down method of making nanoparticles.
+ The resistivity of a pure metal increases with temperature.
+ Surface-to-volume ratio increases as particle size falls.
+ Current in a superconductor is carried by Cooper pairs.
x Type I superconductors have two critical fields. => Type II have H_c1 and H_c2; Type I have only one.
x Adding impurities lowers the resistivity of copper. => Impurities scatter electrons and raise it.
x Superconductors show zero resistance for AC of any frequency. => AC at high frequency gives losses; only DC resistance is exactly zero.
x All carbon nanotubes are metallic. => About one third are metallic, the rest semiconducting.
a Good electrical conductors among metals are also good heat conductors. || Free electrons carry both charge and heat in metals. || A || This is the Wiedemann-Franz law.
a YBCO can be cooled with liquid nitrogen. || Its critical temperature is about 92 K, above 77 K. || A ||
m Material / Use : Nichrome => Heating element ; Manganin => Standard resistor ; NbTi => MRI magnet ; Carbon nanotube => High-strength fibre ; Tungsten => Lamp filament
`);

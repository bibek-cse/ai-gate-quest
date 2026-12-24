/* ESE Electronics & Telecom, Paper I syllabus: Measurements, Network Theory, Analog & Digital Circuits. */
(window.ESE_TXT = window.ESE_TXT || []).push(String.raw`
@@ mi
## mi1 | Errors, standards & characteristics | Accuracy, precision, error combination, statistics, dynamic response | measure | darts | Bias moves the whole group; spread scatters it. Can you make it precise but wrong? | errcomb,limerr
# Words that exams love
- **Accuracy**: closeness to the true value. **Precision**: repeatability. **Resolution**: smallest change shown. **Sensitivity**: output change ÷ input change.
- **Gross** errors (human mistakes), **systematic** (instrument, environment: correctable), **random** (statistics only).
# Combining errors
|Operation|Limiting error|
|Sum or difference|absolute errors add|
|Product or quotient|percentage errors add|
|Power xⁿ|n × percentage error|
Accuracy given as % of **full scale** gets worse at low readings:
$$ \%\text{error at reading}=\%FS\times\frac{\text{full scale}}{\text{reading}} $$
# Statistics
$$ \sigma=\sqrt{\frac{\sum d^2}{n-1}}\ (n<20),\qquad \text{probable error}=0.6745\,\sigma,\qquad \sigma_{mean}=\frac{\sigma}{\sqrt n} $$
±1σ contains 68.3 %, ±2σ 95.4 %, ±3σ 99.7 % of readings.
# Dynamic response
- First order: time constant τ, reaches 63.2 % at τ. Second order: best damping for instruments ζ ≈ 0.6–0.7.
- Standards: international → primary → secondary → working.
? 1 || Repeatability of a measurement is described by || precision || accuracy || sensitivity || linearity || Close readings each time, right or wrong. || Accuracy is closeness to truth.
? 1 || A zero error in an instrument is a || systematic error || random error || gross error || statistical error || Same shift in each reading. ||
? 2 || A 0–300 V voltmeter has an accuracy of 1 % of full scale. The limiting error at a reading of 75 V is || 4 % || 1 % || 0.25 % || 3 % || Error = 3 V always; 3/75 = 4 %. || Choose a range so that readings lie near full scale.
? 2 || R = V/I, with V known to ±2 % and I to ±1 %. The limiting error of R is || ±3 % || ±1 % || ±2 % || ±2.24 % || For a quotient percentage errors add. || 2.24 % is the root-sum-square (probable) error.
? 2 || Power is found from P = I²R. Errors are 1 % in I and 0.5 % in R. The limiting error in P is || 2.5 % || 1.5 % || 2 % || 0.5 % || 2 × 1 + 0.5. ||
? 3 || The standard deviation of one reading is 0.4 V. The standard deviation of the mean of 16 readings is || 0.1 V || 0.025 V || 0.4 V || 1.6 V || 0.4/√16. ||
? 3 || The probable error of a set of readings with σ = 2 mA is about || 1.35 mA || 2 mA || 3 mA || 0.67 mA || 0.6745 × 2. ||
+ Random errors can be reduced by taking the average of many readings.
+ An instrument can be precise without being accurate.
+ About 95.4 % of readings of a normal distribution lie within ±2σ.
+ In a deflection instrument, readings near full scale have a smaller percentage error.
x Systematic errors can be removed by averaging many readings. => Averaging leaves them unchanged; calibration removes them.
x High resolution guarantees high accuracy. => A meter can show many digits and still be wrong.
x For a sum of two quantities percentage errors are added. => Absolute errors are added for a sum.
x Dead zone is the largest input that gives no overload. => It is the largest input change that gives no output change.
a An instrument with high precision may still have low accuracy. || Precision depends on random errors, accuracy also on systematic errors. || A ||
m Term / Meaning : Accuracy => Closeness to true value ; Precision => Repeatability ; Resolution => Smallest detectable change ; Sensitivity => Output change per input change

## mi2 | Meters & bridges | PMMC, MI, shunts, multipliers, wattmeter, Q-meter, bridges | resistor,network,inductor,magnet | bridge | Balance the bridge: the needle reaches zero when R₁R₄ = R₂R₃. | shunt,multiplier,wheat
# Meters
|Type|Reads|Scale|Notes|
|PMMC|average (DC only)|uniform|most accurate and sensitive, T ∝ I|
|Moving iron|RMS, AC and DC|crowded at start|cheap, T ∝ I²|
|Electrodynamometer|RMS, AC and DC|non-uniform|transfer instrument, wattmeters|
|Thermocouple|true RMS|square law|up to very high frequency|
|Electrostatic|RMS|square law|high voltage|
$$ R_{sh}=\frac{R_m}{m-1},\ m=\frac{I}{I_m};\qquad R_{se}=R_m(m-1),\ m=\frac{V}{V_m};\qquad \text{sensitivity}=\frac1{I_{fs}}\ \Omega/V $$
# Bridges: balance Z₁Z₄ = Z₂Z₃
|Bridge|Measures|
|Wheatstone|medium resistance|
|Kelvin double|low resistance (< 1 Ω)|
|Megger, loss of charge|high resistance|
|Maxwell|L of medium Q (1–10)|
|Hay|L of high Q (> 10)|
|Anderson|L of low Q, accurate|
|Schering|capacitance and tan δ|
|Wien|frequency|
- **Q-meter** works on series resonance: $Q=V_C/V$.
? 1 || A PMMC instrument connected to a 50 Hz sine reads || zero || RMS value || peak value || average of half cycle || Average torque over a cycle is zero. ||
? 1 || The bridge used to measure an unknown frequency is the || Wien bridge || Schering bridge || Hay bridge || Kelvin bridge || Its balance depends on ω = 1/RC. ||
? 1 || Low resistances of the order of milliohms are measured with a || Kelvin double bridge || Wheatstone bridge || megger || Maxwell bridge || It cancels lead and contact resistance. ||
? 2 || A 1 mA meter with R_m = 99 Ω is to read 100 mA. The shunt is || 1 Ω || 0.99 Ω || 9900 Ω || 100 Ω || 99/(100 − 1). ||
? 2 || A 50 µA movement is used as a voltmeter. Its sensitivity is || 20 kΩ/V || 50 kΩ/V || 5 kΩ/V || 2 kΩ/V || 1/50 µA. || Higher Ω/V means less loading.
? 3 || A voltmeter of 1 kΩ/V on its 100 V range is connected across a 100 kΩ resistor. The parallel combination is || 50 kΩ || 100 kΩ || 1 kΩ || 200 kΩ || Meter = 100 kΩ, in parallel with 100 kΩ. || This is the loading effect.
? 3 || Which bridge is best for a coil with Q = 50? || Hay bridge || Maxwell bridge || Schering bridge || Wien bridge || Maxwell would need an impractically large resistor. ||
+ A moving-iron instrument can measure both AC and DC.
+ The scale of a PMMC instrument is uniform.
+ An ideal voltmeter has infinite resistance and an ideal ammeter has zero resistance.
+ A Schering bridge gives the dissipation factor of a capacitor.
x A PMMC meter can be used directly for AC measurements. => It reads the average, which is zero for a sine; a rectifier is needed.
x A shunt is connected in series with an ammeter. => It is in parallel. A multiplier is in series with a voltmeter.
x The sensitivity of a bridge does not depend on the detector. => A better null detector gives better sensitivity.
x An electrodynamometer cannot be used on DC. => It reads both and is used as a transfer instrument.
a A wattmeter has a low-resistance current coil and a high-resistance pressure coil. || The current coil is in series and the pressure coil in parallel with the load. || A ||
m Bridge / Measures : Kelvin => Low resistance ; Hay => High-Q coil ; Schering => Capacitance ; Wien => Frequency ; Maxwell => Medium-Q coil

## mi3 | CRO & digital instruments | Time base, Lissajous, DVM, counters, spectrum analyser | measure,adc,clock | lissa | Set phase to 0, 45, 90 and 180 degrees, then raise the frequency ratio. | lissaf,dvm
# Cathode ray oscilloscope
$$ D=\frac{L\,l_d\,V_d}{2dV_a},\qquad t_r\times BW=0.35 $$
- **Aquadag** coating collects secondary electrons. Sweep is a **sawtooth** on the X plates. The delay line lets you see the leading edge.
- CRT uses **electrostatic** deflection in a CRO.
# Lissajous figures
$$ \frac{f_y}{f_x}=\frac{\text{horizontal tangencies}}{\text{vertical tangencies}},\qquad \sin\phi=\frac{\text{y-intercept}}{\text{y-maximum}} $$
Line = 0° or 180°, circle = 90° (equal amplitudes), ellipse = in between.
# Digital voltmeters
|Type|Strong point|
|Dual slope|accurate, rejects hum, slow|
|Successive approximation|medium speed, fixed time|
|Flash|fastest, 2ⁿ − 1 comparators|
|Ramp|simple, depends on ramp linearity|
- A 3½-digit meter counts up to 1999. Resolution on 1 V range $=1/10^3=1$ mV.
- **Spectrum analyser**: amplitude against frequency. **Logic analyser**: many digital lines. **Wave analyser**: one frequency at a time.
? 1 || The signal applied to the horizontal plates of a CRO for normal use is a || sawtooth wave || square wave || sine wave || constant voltage || It moves the spot at a uniform speed. ||
? 1 || A circle on the screen in X-Y mode means equal frequencies with a phase difference of || 90° || 0° || 180° || 45° || x = sin, y = cos. ||
? 1 || The largest reading of a 3½-digit display is || 1999 || 3999 || 999 || 9999 || The half digit is 0 or 1. ||
? 2 || An oscilloscope has a bandwidth of 35 MHz. Its rise time is || 10 ns || 35 ns || 100 ns || 1 ns || 0.35/35 MHz. ||
? 2 || A sine wave occupies 4 divisions per cycle at 0.5 ms/div. Its frequency is || 500 Hz || 2 kHz || 200 Hz || 50 Hz || T = 2 ms. ||
? 3 || A Lissajous ellipse crosses the y-axis at 5 divisions and has a maximum of 10 divisions. The phase is || 30° || 45° || 60° || 90° || sin φ = 0.5. ||
? 3 || To reject 50 Hz hum, the integration time of a dual-slope DVM should be || 20 ms || 5 ms || 1 ms || 7 ms || One full cycle of hum averages to zero. ||
+ The dual-slope converter gives good rejection of power-line noise.
+ The delay line in a CRO allows the leading edge of a pulse to be displayed.
+ A spectrum analyser displays amplitude against frequency.
+ A 10:1 probe reduces the capacitive loading of the circuit.
x Dual slope is the fastest type of ADC. => It is one of the slowest; flash is the fastest.
x A wide bandwidth scope has a long rise time. => t_r = 0.35/BW, so it is short.
x The intensity of the spot is controlled by the deflection plates. => It is controlled by the grid voltage.
x A straight-line Lissajous figure means a phase difference of 90°. => A line means 0° or 180°.
a A dual-slope DVM does not need a precise R and C. || The same integrator is used for both slopes, so errors in RC cancel. || A ||
m Instrument / Display : Oscilloscope => Voltage against time ; Spectrum analyser => Amplitude against frequency ; Logic analyser => Many digital channels ; Q-meter => Quality factor

## mi4 | Transducers, telemetry & data acquisition | Strain gauge, LVDT, RTD, thermocouple, piezo, DAS | transducer,measure,adc | lvdt | Move the core. Output size gives distance, its phase gives direction. | strain,rtd
# Transducer list
|Transducer|Principle|Type|
|Strain gauge|ΔR/R = GF × strain|passive|
|RTD (Pt100)|resistance rises with T, linear|passive|
|Thermistor (NTC)|resistance falls with T, very sensitive, non-linear|passive|
|Thermocouple|Seebeck effect|**active**|
|LVDT|differential transformer|passive|
|Piezoelectric|charge from force, dynamic only|**active**|
|Tachogenerator|speed to voltage|**active**|
$$ GF=\frac{\Delta R/R}{\Delta l/l}=1+2\nu+\frac{\Delta\rho/\rho}{\epsilon}\quad(\text{metal}\approx2,\ \text{semiconductor}\approx100\text{–}200) $$
- LVDT: frictionless, infinite resolution, residual voltage at null, output in phase or 180° out.
- Flow: orifice, venturi (Bernoulli), electromagnetic flowmeter (conducting liquids), ultrasonic.
- Pressure: Bourdon tube, diaphragm; vacuum: Pirani, McLeod, ionisation gauge.
# Data acquisition
Sensor → signal conditioning → multiplexer → **sample and hold** → ADC → computer.
- Aperture time and acquisition time belong to sample-and-hold.
- Telemetry: sending measurements to a distance; 4–20 mA loop (the live zero, 4 mA, shows a broken wire).
? 1 || Which of these is an active transducer? || Thermocouple || Strain gauge || Thermistor || LVDT || It makes its own voltage without a supply. ||
? 1 || An LVDT measures || displacement || temperature || light || magnetic flux || Linear Variable Differential Transformer. ||
? 1 || A thermistor with a negative temperature coefficient has a resistance that || falls as temperature rises || rises as temperature rises || is constant || is zero || More carriers in the semiconductor oxide. ||
? 2 || A strain gauge has GF = 2, R = 120 Ω and strain 1000 µε. ΔR is || 0.24 Ω || 0.12 Ω || 2.4 Ω || 240 Ω || 2 × 10⁻³ × 120. ||
? 2 || A Pt100 has α = 0.00385 /°C. At 100 °C its resistance is about || 138.5 Ω || 100 Ω || 103.85 Ω || 385 Ω || 100(1 + 0.385). ||
? 3 || A piezoelectric transducer cannot measure a steady force because || its charge leaks away || it has no output for any force || it is too slow || it has a large size || Charge drains through the finite resistance. ||
? 3 || In a 4–20 mA loop for 0–100 °C the current is 12 mA. The temperature is || 50 °C || 60 °C || 75 °C || 37.5 °C || (12 − 4)/16 = 0.5. || Subtract the live zero.
+ The output of an LVDT changes phase by 180° when the core passes through null.
+ Semiconductor strain gauges are far more sensitive than metal ones.
+ A sample-and-hold circuit keeps the input constant during A/D conversion.
+ A thermocouple works on the Seebeck effect.
x An RTD is more sensitive than a thermistor. => A thermistor is much more sensitive, but non-linear.
x A piezoelectric crystal is best for static pressure. => It suits dynamic changes only.
x An electromagnetic flowmeter works with any liquid. => The liquid must be electrically conducting.
x The LVDT output is exactly zero at the null position. => A small residual voltage remains because of harmonics and stray coupling.
a A dummy gauge is used in strain measurement. || It compensates for the effect of temperature. || A || Both gauges change equally with temperature and the bridge cancels it.
m Transducer / Effect : Thermocouple => Seebeck effect ; Quartz crystal => Piezoelectric effect ; Strain gauge => Resistance change ; Hall probe => Magnetic field sensing ; Venturi => Bernoulli principle

@@ nt
## nt1 | Theorems & network graphs | Thevenin, superposition, max power, star-delta, tree and links | network,resistor,charge | bridge | Two voltage dividers side by side: the bridge detector compares them. | thev,maxp,stardelta,graphn
# Theorems
- **Superposition**: linear circuits only; valid for V and I, **not** for power.
- **Thevenin / Norton**: $V_{th}=V_{oc}$, $I_N=I_{sc}$, $R_{th}=V_{oc}/I_{sc}$. With only dependent sources, apply a test source.
$$ P_{max}=\frac{V_{th}^2}{4R_{th}}\ \text{at }R_L=R_{th},\qquad \text{AC: }Z_L=Z_{th}^* $$
- **Reciprocity**: single source, linear, bilateral network without dependent sources.
- **Tellegen**: Σvi = 0 for any lumped network, even non-linear and time varying.
# Star and delta
$$ R_A=\frac{R_{AB}R_{CA}}{R_{AB}+R_{BC}+R_{CA}},\qquad \text{equal: }R_\Delta=3R_Y $$
# Graphs
For $n$ nodes and $b$ branches:
- Tree branches (twigs) = $n-1$. Links = $b-n+1$.
- Number of node equations = $n-1$; mesh equations = $b-n+1$.
- Fundamental loops = links; fundamental cut-sets = twigs. $A\,B^T=0$.
- Number of trees of a complete graph = $n^{n-2}$; in general $\det(AA^T)$.
? 1 || Superposition cannot be applied directly to find || power || voltage || current || node potential || Power is a square, so it is not linear. ||
? 1 || At maximum power transfer in a DC circuit the efficiency is || 50 % || 100 % || 75 % || 25 % || Half the power is lost in R_th. ||
? 1 || A graph has 6 nodes and 10 branches. The number of links is || 5 || 4 || 6 || 9 || b − n + 1. || Twigs = 5 as well here (n − 1).
? 2 || A source has V_th = 20 V and R_th = 5 Ω. The maximum load power is || 20 W || 80 W || 40 W || 4 W || 400/(4 × 5). ||
? 2 || Three 9 Ω resistors in delta are equivalent to a star of || 3 Ω each || 27 Ω each || 9 Ω each || 4.5 Ω each || R_Y = R_Δ/3. ||
? 3 || A network has only dependent sources and resistors. Its Thevenin voltage is || zero || infinite || equal to the source value || negative || Nothing starts a current without an independent source. || Its R_th can still be found with a test source.
? 3 || The number of possible trees of a complete graph with 4 nodes is || 16 || 4 || 12 || 6 || 4^(4−2). ||
+ Tellegen's theorem is valid for non-linear networks.
+ The number of independent node equations is one less than the number of nodes.
+ The reciprocity theorem does not hold for networks with dependent sources in general.
+ For maximum power in AC the load must be the complex conjugate of the source impedance.
x A tree of a graph contains at least one closed loop. => A tree has no loops; it connects all nodes.
x Superposition applies to circuits with diodes. => A diode is non-linear.
x Norton resistance is different from Thevenin resistance. => They are equal.
x An ideal current source in series with a resistor changes the current of the branch. => The current stays that of the source; the resistor only changes the voltage.
a Maximum power transfer is not used in power systems. || Efficiency at maximum power transfer is only 50 %. || A ||
m Theorem / Condition : Superposition => Linear network ; Reciprocity => Bilateral, single source ; Tellegen => Any lumped network ; Maximum power => R_L = R_th

## nt2 | Transients & Laplace | RC, RL, RLC response, initial and final values | transient,capacitor,inductor,laplace | rc | Change R and C. The curve always reaches 63 % after one time constant. | tau,rcv,rlcdamp
# First order
$$ x(t)=x(\infty)+[x(0^+)-x(\infty)]e^{-t/\tau},\qquad \tau=RC\ \text{or}\ \frac LR $$
|Element|t = 0⁺ (no initial energy)|t = ∞ (DC)|
|C|short circuit|open circuit|
|L|open circuit|short circuit|
- $v_C$ and $i_L$ cannot jump (unless there is an impulse).
# Series RLC
$$ s^2+\frac RLs+\frac1{LC}=0,\qquad \zeta=\frac R2\sqrt{\frac CL},\qquad R_{critical}=2\sqrt{\frac LC} $$
Parallel RLC: $\zeta=\dfrac{1}{2R}\sqrt{\dfrac LC}$.
# Laplace models
L → $sL$ with source $Li(0^-)$; C → $1/sC$ with source $v(0^-)/s$.
- Initial value: $\lim_{s\to\infty}sF(s)$. Final value: $\lim_{s\to0}sF(s)$, only if all poles of $sF(s)$ are in the left half plane.
? 1 || The time constant of a series RL circuit is || L/R || R/L || RL || 1/RL || Units: henry/ohm = second. ||
? 1 || At t = 0⁺ an uncharged capacitor behaves as || a short circuit || an open circuit || a current source || a resistor || Voltage stays zero while current can be anything. ||
? 1 || After one time constant a charging capacitor reaches || 63.2 % || 36.8 % || 50 % || 100 % || 1 − e⁻¹. ||
? 2 || R = 10 kΩ and C = 5 µF. The time constant is || 50 ms || 5 ms || 0.5 s || 2 ms || 10⁴ × 5×10⁻⁶. ||
? 2 || A series RLC circuit has L = 1 H and C = 1 µF. The critical resistance is || 2000 Ω || 1000 Ω || 500 Ω || 4000 Ω || 2√(1/10⁻⁶). ||
? 3 || F(s) = 10/(s(s + 5)). The final value of f(t) is || 2 || 10 || 0 || 5 || lim s→0 of 10/(s + 5). ||
? 3 || A 10 V DC source feeds R = 5 Ω in series with L = 2 H, switched on at t = 0. The initial rate of rise of current is || 5 A/s || 2 A/s || 10 A/s || 0.5 A/s || V/L, since i(0) = 0. ||
+ Current through an inductor cannot change instantly without an impulse of voltage.
+ In DC steady state an inductor acts as a short circuit.
+ A first-order circuit is practically settled after five time constants.
+ A series RLC circuit is underdamped when R is less than 2√(L/C).
x The final value theorem can be used for F(s) = ω/(s² + ω²). => A sine never settles; the poles are on the imaginary axis.
x A larger resistance makes an RL circuit slower. => τ = L/R becomes smaller, so it is faster.
x The voltage across a capacitor can change suddenly with finite current. => It needs infinite current.
x A source-free RC circuit gains energy with time. => The energy is lost as heat in R.
a An inductor behaves as an open circuit at the instant of switching. || The current through an inductor cannot change suddenly. || A ||
m Response / Damping ratio : Oscillation for ever => ζ = 0 ; Decaying oscillation => 0 < ζ < 1 ; Fastest without overshoot => ζ = 1 ; Slow without overshoot => ζ > 1

## nt3 | Sinusoidal steady state & resonance | Phasors, series and parallel resonance, Q, bandwidth | reson,acpow,capacitor,inductor | rlcres | Raise Q and watch the peak become sharper. | resf,qbw
# Series resonance
$$ f_0=\frac1{2\pi\sqrt{LC}},\quad Q=\frac{\omega_0L}{R}=\frac1R\sqrt{\frac LC},\quad BW=\frac{f_0}{Q}=\frac R{2\pi L},\quad f_0=\sqrt{f_1f_2} $$
|Property at f₀|Series|Parallel|
|Impedance|minimum = R|maximum = L/(CR)|
|Current from source|maximum|minimum|
|Power factor|1|1|
|Magnifies|voltage (Q × V)|current (Q × I)|
|Name|acceptor circuit|rejector circuit|
- Below $f_0$ a series circuit is capacitive; above it is inductive.
- At the half-power points the current is 0.707 of maximum and the phase is ±45°.
# Coupled coils
$$ M=k\sqrt{L_1L_2},\qquad L_{series}=L_1+L_2\pm2M $$
? 1 || At resonance a series RLC circuit has a power factor of || 1 || 0 || 0.707 || 0.5 || X_L = X_C, so Z = R. ||
? 1 || A parallel resonant circuit has at resonance || maximum impedance || minimum impedance || zero impedance || negative impedance || Branch currents cancel, so little source current. ||
? 1 || At the half-power frequencies the current is || 0.707 of maximum || 0.5 of maximum || equal to maximum || zero || Power ∝ I², so I = I_max/√2. ||
? 2 || A series circuit has f₀ = 1 MHz and Q = 50. The bandwidth is || 20 kHz || 50 kHz || 200 kHz || 2 kHz || 10⁶/50. ||
? 2 || R = 10 Ω, L = 0.1 H and C = 10 µF in series. Q is || 10 || 1 || 100 || 5 || (1/10)√(0.1/10⁻⁵) = 100/10. ||
? 3 || A series circuit of Q = 20 is fed with 5 V at resonance. The voltage across the capacitor is || 100 V || 5 V || 0.25 V || 20 V || Q × V. || It can be far above the supply.
? 3 || Two coils of 4 H and 9 H have k = 0.5. The mutual inductance is || 3 H || 6 H || 18 H || 6.5 H || 0.5√36. ||
+ Bandwidth is inversely proportional to Q.
+ The resonant frequency of a series RLC circuit does not depend on R.
+ A series resonant circuit is capacitive below its resonant frequency.
+ The coefficient of coupling cannot be greater than one.
x At series resonance the voltage across L is zero. => It is Q times the supply; it only cancels with V_C.
x A high-Q circuit is less selective. => High Q means narrow bandwidth and more selectivity.
x The resonant frequency is the arithmetic mean of the half-power frequencies. => It is the geometric mean √(f₁f₂).
x Increasing R in a series circuit increases Q. => Q = ω₀L/R, so it decreases.
a A series resonant circuit is called an acceptor circuit. || Its impedance is minimum at resonance and it accepts maximum current. || A ||
m Quantity / Expression : Q (series) => ω₀L/R ; Bandwidth => R/2πL ; Dynamic impedance => L/CR ; Resonant frequency => 1/2π√LC

## nt4 | Two-port networks, network functions & state equations | Z, Y, h, ABCD, driving-point, state variables | network,laplace | rc | Every capacitor voltage and inductor current is one state variable. | zpar
# Parameters
|Set|Equations|Use|
|Z|V = ZI|series connection adds Z|
|Y|I = YV|parallel connection adds Y|
|h|V₁, I₂ in terms of I₁, V₂|transistors|
|ABCD|V₁, I₁ in terms of V₂, −I₂|cascade: multiply|
|S|waves|microwaves|
|Property|Z|Y|h|ABCD|
|Reciprocal|z₁₂ = z₂₁|y₁₂ = y₂₁|h₁₂ = −h₂₁|AD − BC = 1|
|Symmetrical|z₁₁ = z₂₂|y₁₁ = y₂₂|Δh = 1|A = D|
- **T network**: $z_{11}=Z_a+Z_c$, $z_{12}=Z_c$, $z_{22}=Z_b+Z_c$.
# Network functions
- Driving-point functions: poles and zeros in the left half plane, those on the jω axis must be simple; degree of numerator and denominator differ by at most 1.
- LC functions: poles and zeros alternate on the jω axis (Foster).
# State equations
$$ \dot x=Ax+Bu,\quad y=Cx+Du,\qquad H(s)=C(sI-A)^{-1}B+D $$
Number of states = independent energy-storing elements (inductor currents and capacitor voltages).
? 1 || For two-ports in cascade, the matrices that multiply are || ABCD || Z || Y || h || The output of the first is the input of the next. ||
? 1 || A two-port is reciprocal if || AD − BC = 1 || A = D || AD = BC || B = C || Same as z₁₂ = z₂₁. || A = D is symmetry.
? 1 || The parameters most convenient for a low-frequency BJT are || h-parameters || Z-parameters || ABCD parameters || S-parameters || They are easy to measure on a transistor. ||
? 2 || A T network has series arms of 2 Ω and 3 Ω and a shunt arm of 5 Ω. z₁₁ is || 7 Ω || 5 Ω || 8 Ω || 10 Ω || 2 + 5. || z₂₂ = 8 Ω, z₁₂ = 5 Ω.
? 2 || For a single series impedance Z between ports the ABCD matrix is || [1 Z; 0 1] || [1 0; Z 1] || [Z 1; 1 0] || [1 0; 1/Z 1] || V₁ = V₂ + Z I₂, I₁ = I₂. || Its Z-parameters do not exist.
? 3 || A circuit has 3 independent capacitors and 2 independent inductors. The order of its state model is || 5 || 3 || 2 || 6 || One state per independent storage element. ||
? 3 || A 2-port has z₁₁ = 6, z₂₂ = 4, z₁₂ = z₂₁ = 2 Ω. y₁₁ is || 0.2 S || 0.3 S || 0.167 S || 0.25 S || z₂₂/Δz = 4/20. ||
+ Y-parameters add when two-ports are connected in parallel.
+ A symmetrical network has A equal to D.
+ The eigenvalues of matrix A are the natural frequencies of the network.
+ The choice of state variables for a system is not unique.
x Z-parameters are found by short-circuiting the ports. => They are open-circuit parameters; Y are short-circuit parameters.
x h₁₂ is an admittance. => h₁₂ is a voltage ratio with no unit; h₂₂ is an admittance.
x Every two-port has all sets of parameters. => A single series impedance has no Z set, a single shunt has no Y set.
x The transfer function changes when different state variables are chosen. => It stays the same.
a A network with only R, L, C elements is reciprocal. || Passive linear elements are bilateral. || A ||
m Parameter / Unit or meaning : h₁₁ => Input impedance ; h₂₁ => Forward current gain ; h₁₂ => Reverse voltage gain ; h₂₂ => Output admittance

@@ ad
## ad1 | Small-signal amplifiers | r_π, g_m, CE, CS, frequency response, multistage, power amplifiers | bjt,mosfet,bias | loadline | The amplifier lives around the Q-point. Put Q in the middle for maximum swing. | gmbjt,cegain
# Small-signal model
$$ g_m=\frac{I_C}{V_T},\quad r_\pi=\frac\beta{g_m},\quad r_e=\frac{V_T}{I_E},\quad r_o=\frac{V_A}{I_C} $$
|Stage|Voltage gain|
|CE (bypassed)|−g_m R_C|
|CE with R_E|≈ −R_C/(r_e + R_E)|
|CC|≈ 1|
|CB|+g_m R_C|
|CS|−g_m R_D|
# Frequency response
- Low cut-off: coupling and bypass capacitors. High cut-off: device capacitances.
- **Miller effect**: $C_{in}=C(1+|A|)$ is why CE loses bandwidth. Cascode (CE + CB) avoids it.
- $n$ identical stages: $f_H^*=f_H\sqrt{2^{1/n}-1}$.
# Power amplifiers
|Class|Conduction|Max η|
|A (direct / transformer)|360°|25 % / 50 %|
|B push-pull|180°|78.5 %|
|AB|180–360°|between, no crossover distortion|
|C|< 180°|near 100 %, tuned load|
? 1 || Crossover distortion occurs in a || class B amplifier || class A amplifier || class C amplifier || class D amplifier || Both transistors are off within ±0.7 V. || Class AB removes it with a small bias.
? 1 || The maximum efficiency of a class B push-pull amplifier is || 78.5 % || 50 % || 25 % || 100 % || π/4. ||
? 1 || The high-frequency response of an amplifier is limited by || internal device capacitances || coupling capacitors || the emitter bypass capacitor || the supply voltage || Coupling capacitors limit the low end. ||
? 2 || A BJT is biased at I_C = 2.6 mA (V_T = 26 mV). Its g_m is || 0.1 S || 0.01 S || 1 S || 10 S || 2.6/26. ||
? 2 || A CE stage has g_m = 40 mS and R_C = 5 kΩ. The gain is || −200 || +200 || −8 || −125 || −0.04 × 5000. ||
? 3 || An amplifier has C_µ = 2 pF and gain −99. The Miller input capacitance is || 200 pF || 198 pF || 2 pF || 0.02 pF || 2(1 + 99). ||
? 3 || The overall gain of two stages is 40 dB and 20 dB in cascade. As a ratio it is || 1000 || 60 || 800 || 100 || 60 dB = 10³. || Add dB; do not add ratios.
+ Removing the emitter bypass capacitor reduces the voltage gain of a CE stage.
+ A cascode amplifier has a wide bandwidth because the Miller effect is small.
+ Class C amplifiers are used with tuned circuits.
+ Overall bandwidth falls when identical stages are cascaded.
x Class A has the highest efficiency. => It has the lowest; its strong point is low distortion.
x The CE amplifier output is in phase with its input. => It is inverted by 180°.
x Direct-coupled amplifiers cannot amplify DC. => They can; RC-coupled amplifiers cannot.
x An emitter resistor without bypass decreases input resistance. => It increases it by (1 + β)R_E.
a The gain of a CE stage falls at high frequency. || Miller effect increases the effective input capacitance. || A ||
m Class / Conduction angle : Class A => 360° ; Class B => 180° ; Class AB => Slightly more than 180° ; Class C => Less than 180°

## ad2 | Feedback, oscillators, filters & timers | Four topologies, Barkhausen, Wien, LC, active filters | feedback,osc,filter,opamp | osc | Set the loop gain below, at and above 1. | fbgain,wien,oscf
# Negative feedback
$$ A_f=\frac{A}{1+A\beta},\qquad BW_f=BW(1+A\beta),\qquad \frac{dA_f}{A_f}=\frac{1}{1+A\beta}\frac{dA}{A} $$
|Topology|R_in|R_out|Stabilises|
|Voltage-series|↑|↓|voltage gain|
|Current-series|↑|↑|transconductance|
|Voltage-shunt|↓|↓|transresistance|
|Current-shunt|↓|↑|current gain|
Memory aid: **series** mixing raises R_in, **voltage** sampling lowers R_out.
# Oscillators: |Aβ| = 1, phase = 0°
|Oscillator|Frequency|Needs|
|RC phase shift|1/(2πRC√6)|gain ≥ 29|
|Wien bridge|1/(2πRC)|gain ≥ 3|
|Hartley|1/(2π√((L₁+L₂)C))|two L|
|Colpitts|1/(2π√(L·C₁C₂/(C₁+C₂)))|two C|
|Crystal|between f_s and f_p|very stable|
# Active filters
First order −20 dB/decade, order $n$: −20$n$ dB/decade. **Butterworth**: flattest passband. **Chebyshev**: ripple but steeper. **Bessel**: linear phase.
? 1 || Negative feedback in an amplifier || reduces gain and increases bandwidth || increases gain and bandwidth || reduces both || increases gain and distortion || Gain-bandwidth product stays the same. ||
? 1 || An RC phase-shift oscillator using a transistor or op-amp needs a minimum gain of || 29 || 3 || 1 || 10 || Three RC sections attenuate by 29. || 3 is for the Wien bridge.
? 1 || The filter with maximally flat passband is the || Butterworth || Chebyshev || Bessel || elliptic || No ripple in the passband. ||
? 2 || An amplifier has A = 1000 and β = 0.009. The closed-loop gain is || 100 || 111 || 9 || 1000 || 1000/(1 + 9). ||
? 2 || A Wien bridge has R = 10 kΩ and C = 1.59 nF. It oscillates at about || 10 kHz || 1 kHz || 100 kHz || 4.1 kHz || 1/(2π × 10⁴ × 1.59×10⁻⁹). ||
? 3 || Voltage-series feedback || raises input and lowers output resistance || lowers input and raises output resistance || raises both || lowers both || Series mixing raises R_in, voltage sampling lowers R_out. ||
? 3 || A 4th-order low-pass filter falls beyond cut-off at || 80 dB/decade || 20 dB/decade || 40 dB/decade || 12 dB/octave || 4 × 20 dB/decade = 24 dB/octave. ||
+ Negative feedback reduces distortion and noise generated inside the amplifier.
+ The Barkhausen condition requires unity loop gain and zero net phase shift.
+ A crystal oscillator is more stable than an LC oscillator because its Q is very high.
+ A Colpitts oscillator uses a capacitive divider for feedback.
x Negative feedback increases the gain of an amplifier. => It lowers gain by the factor 1 + Aβ.
x A Hartley oscillator uses two capacitors in the feedback path. => It uses two inductors; Colpitts uses two capacitors.
x Positive feedback makes the gain more stable. => It makes it less stable and can cause oscillation.
x A Butterworth filter has ripple in the passband. => That is Chebyshev.
a The emitter follower has voltage-series feedback. || Its whole output voltage is fed back in series with the input. || A ||
m Oscillator / Feature : Wien bridge => Gain 3, audio ; RC phase shift => Gain 29 ; Colpitts => Split capacitor ; Hartley => Tapped inductor ; Crystal => Best stability

## ad3 | Boolean algebra & combinational circuits | Number systems, K-map, universal gates, MUX, decoder, adders | logic,combi,binary | fulladd | Eight input combinations: the sum is 1 for an odd count, the carry for two or more. | muxsel,baseconv,twoscomp
# Boolean rules
$$ A+BC=(A+B)(A+C),\qquad A+\bar AB=A+B,\qquad \overline{AB}=\bar A+\bar B,\qquad AB+\bar AC+BC=AB+\bar AC $$
- **NAND** and **NOR** are universal. NAND count: NOT 1, AND 2, OR 3, XOR 4. NOR count: XOR 5.
- $n$ variables: $2^n$ minterms, $2^{2^n}$ functions.
- K-map group of $2^k$ cells removes $k$ variables.
# Codes
BCD 8421 (weighted), Excess-3 (self-complementing), Gray (one bit changes). Binary → Gray: $g_i=b_{i+1}\oplus b_i$.
# Building blocks
- Half adder: S = A⊕B, C = AB. Full adder = 2 half adders + OR.
- $n$-bit ripple adder delay grows with $n$. Carry look-ahead: $C_{i+1}=G_i+P_iC_i$.
- A $2^n\times1$ MUX makes any function of $n$ variables directly, and of $n+1$ variables with one inverter.
- A decoder with OR gates makes any set of functions.
? 1 || The minimum number of 2-input NAND gates needed for an XOR is || 4 || 5 || 3 || 2 || Standard result. || With NOR gates, 5 for XOR and 4 for XNOR.
? 1 || A + A'B simplifies to || A + B || AB || A || B || Distribute: (A + A')(A + B). ||
? 1 || In Gray code, successive numbers differ in || one bit || two bits || all bits || no bit || So it is used in shaft encoders and K-maps. ||
? 2 || The Gray code of binary 1011 is || 1110 || 1101 || 1011 || 0110 || Keep the first bit; then 1⊕0 = 1, 0⊕1 = 1, 1⊕1 = 0. ||
? 2 || The number of 4×1 multiplexers needed to make a 16×1 multiplexer is || 5 || 4 || 6 || 3 || 4 in the first stage and 1 in the second. ||
? 3 || F(A,B,C) = Σm(1,3,5,7) simplifies to || C || A || B || A⊕B⊕C || All odd numbers have C = 1. ||
? 3 || The number of different Boolean functions of 3 variables is || 256 || 8 || 64 || 16 || 2^(2³). ||
+ Any Boolean function can be made with NAND gates only.
+ A demultiplexer can be used as a decoder by using its data input as enable.
+ Excess-3 is a self-complementing code.
+ A carry look-ahead adder is faster than a ripple-carry adder.
x A full adder can be made with one half adder. => It needs two half adders and an OR gate.
x BCD uses all 16 combinations of four bits. => It uses only 10; six are invalid.
x The output of a combinational circuit depends on past inputs. => Only on present inputs; past inputs matter in sequential circuits.
x Gray code is a weighted code. => It is unweighted.
a K-map cells are numbered 00, 01, 11, 10. || Adjacent cells must differ in only one variable. || A ||
m Gate / Minimum 2-input NANDs : NOT => 1 ; AND => 2 ; OR => 3 ; XOR => 4

## ad4 | Sequential circuits | Latches, flip-flops, counters, shift registers, timing | ff,counter,clock | counter | Each stage divides the frequency by two. | counterff,ripplef,modn
# Flip-flops
|FF|Next state|
|SR|Q⁺ = S + R'Q (SR = 0)|
|JK|Q⁺ = JQ' + K'Q|
|D|Q⁺ = D|
|T|Q⁺ = T ⊕ Q|
- **Race-around**: JK with J = K = 1 while a level clock is high. Cure: edge triggering or master-slave.
- Set-up time: data stable **before** the edge. Hold time: **after** the edge.
$$ T_{clk}\ge t_{cq}+t_{comb}+t_{setup},\qquad f_{max,ripple}=\frac1{n\,t_{pd}} $$
# Counters
- Mod-N needs $n$ flip-flops with $2^n\ge N$. Unused states: $2^n-N$.
- Ring counter: N flip-flops, N states. **Johnson** (twisted ring): 2N states.
- Ripple: simple, slow, glitches. Synchronous: all together, faster.
# Shift registers
SISO, SIPO, PISO, PIPO. Used for delay, serial-parallel conversion, multiply or divide by 2.
? 1 || A flip-flop stores || 1 bit || 1 byte || 2 bits || 4 bits || Two stable states. ||
? 1 || Race-around occurs in a JK flip-flop when || J = K = 1 with a wide level clock || J = K = 0 || J = 1, K = 0 || the clock is edge triggered || The output keeps toggling while the clock is high. ||
? 1 || A D flip-flop is used mainly for || delay and storage || toggling || comparison || addition || Output = input at the clock edge. ||
? 2 || The number of flip-flops needed for a mod-60 counter is || 6 || 5 || 7 || 60 || 2⁶ = 64 ≥ 60. ||
? 2 || A 4-bit ripple counter uses flip-flops with a delay of 25 ns. The maximum clock is || 10 MHz || 40 MHz || 100 MHz || 25 MHz || 1/(4 × 25 ns). ||
? 3 || A 5-bit Johnson counter has || 10 states || 5 states || 32 states || 25 states || 2N. || The simple ring counter has N.
? 3 || A 4-bit ripple counter gets a 16 MHz clock. The output of the last flip-flop is || 1 MHz || 4 MHz || 2 MHz || 8 MHz || 16/2⁴. ||
+ A T flip-flop with T = 1 divides the clock frequency by two.
+ In a synchronous counter all flip-flops get the same clock.
+ A D flip-flop can be made from a JK flip-flop by adding an inverter between J and K.
+ Set-up time must be satisfied before the active clock edge.
x A ripple counter is faster than a synchronous counter. => Delays add up in a ripple counter, so it is slower.
x A ring counter with 4 flip-flops has 16 states. => It has 4; Johnson has 8.
x A latch is edge triggered. => A latch is level sensitive; a flip-flop is edge triggered.
x S = R = 1 is the normal set condition of a NOR latch. => It is the forbidden condition.
a A master-slave JK flip-flop has no race-around. || The slave changes only when the master is disabled. || A ||
m Register / Full form or use : SISO => Serial delay line ; SIPO => Serial to parallel ; PISO => Parallel to serial ; PIPO => Temporary storage

## ad5 | Logic families, converters & memories | TTL, CMOS, ECL, noise margin, ADC, DAC, ROM, RAM | adc,mosfet,logic,ff | sar | Four bits, four steps: binary search for the input voltage. | dacres,flashn,memaddr
# Logic families
|Family|Delay|Power|Note|
|ECL|fastest, about 1 ns|highest|transistors never saturate|
|TTL|10 ns|10 mW|totem-pole output, 5 V|
|CMOS|modern: very fast|lowest static|widest noise margin, high fan-out|
|I²L|medium|low|bipolar LSI|
$$ NM_H=V_{OH}-V_{IH},\quad NM_L=V_{IL}-V_{OL},\quad \text{figure of merit}=t_{pd}\times P $$
- Unused TTL input acts as **1**. Open-collector outputs allow wired-AND. CMOS power $=CV^2f$.
# Converters
$$ \text{resolution}=\frac{V_{FS}}{2^n-1}\ (\text{or }V_{ref}/2^n),\qquad \text{quantisation error}=\pm\tfrac12\text{LSB} $$
|ADC|Time|
|Flash|1 clock, 2ⁿ − 1 comparators|
|Successive approximation|n clocks|
|Counter type|up to 2ⁿ − 1 clocks|
|Dual slope|up to 2ⁿ⁺¹ clocks|
DAC: weighted resistor needs a wide range of values; **R-2R ladder** uses only two.
# Memories
- SRAM: 6 transistors, fast, no refresh. DRAM: 1 transistor + 1 capacitor, dense, needs refresh.
- ROM, PROM, EPROM (UV), EEPROM, Flash (block erase). A $2^n\times m$ memory has $n$ address and $m$ data lines.
? 1 || The fastest ADC is the || flash type || dual-slope type || successive approximation type || counter type || All comparators work at once. ||
? 1 || DRAM needs refreshing because || its storage capacitor leaks || its transistors heat up || it uses flip-flops || it is non-volatile || Charge is lost in milliseconds. ||
? 1 || The logic family with the lowest static power is || CMOS || TTL || ECL || RTL || One transistor of each pair is off. ||
? 2 || An 8-bit flash ADC needs || 255 comparators || 256 comparators || 8 comparators || 128 comparators || 2⁸ − 1. ||
? 2 || A 10-bit successive approximation ADC with a 1 MHz clock converts in || 10 µs || 1 µs || 1024 µs || 100 µs || n clock periods. ||
? 2 || A memory of 4K × 8 has || 12 address and 8 data lines || 8 address and 12 data lines || 10 address and 8 data lines || 4 address and 8 data lines || 4K = 2¹². ||
? 3 || V_OH = 2.4 V, V_IH = 2.0 V, V_IL = 0.8 V, V_OL = 0.4 V. The noise margin is || 0.4 V || 1.6 V || 0.8 V || 1.2 V || Both margins are 0.4 V for TTL. ||
? 3 || The number of 1K × 4 chips needed for a 4K × 8 memory is || 8 || 4 || 16 || 32 || 4 rows × 2 columns. ||
+ ECL is fast because its transistors do not enter saturation.
+ The conversion time of a successive approximation ADC does not depend on the input voltage.
+ An R-2R ladder DAC needs only two values of resistors.
+ SRAM is faster than DRAM.
x An open TTL input behaves as logic 0. => It behaves as logic 1.
x The dual-slope ADC is the fastest converter. => It is slow but accurate.
x EPROM is erased electrically byte by byte. => EPROM is erased by ultraviolet light; EEPROM electrically.
x CMOS power dissipation does not depend on frequency. => Dynamic power CV²f grows with frequency.
a DRAM has a higher packing density than SRAM. || A DRAM cell has only one transistor and one capacitor. || A ||
m Memory / Feature : SRAM => Flip-flop cell ; DRAM => Needs refresh ; EPROM => UV erase ; Flash => Block erase ; PROM => Written once
`);

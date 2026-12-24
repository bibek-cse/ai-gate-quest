/* ESE Electronics & Telecom, Paper II syllabus: Communication, Control, EM, Advanced Electronics, Advanced Communication. */
(window.ESE_TXT = window.ESE_TXT || []).push(String.raw`
@@ cm
## cm1 | Random signals, noise & information | Probability, PSD, noise figure, entropy, Shannon capacity | noise,info,laplace | noise | Slide the probability: uncertainty is highest at one half. | entropy,capacity,noisefig
# Random signals
- Mean, variance $\sigma^2=E[X^2]-(E[X])^2$. Gaussian, uniform ($\sigma^2=(b-a)^2/12$), Rayleigh (fading envelope), Poisson (arrivals).
- **WSS**: constant mean, autocorrelation depends only on time gap. $R(0)$ = total power, $R(\tau)=R(-\tau)$.
- Wiener-Khinchin: autocorrelation and PSD are a Fourier pair. Through an LTI system: $S_y=|H|^2S_x$.
# Noise
$$ N=kTB,\quad F=\frac{(S/N)_i}{(S/N)_o}=1+\frac{T_e}{T_0},\quad F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\dots $$
The **first stage** decides the noise of a receiver. Thermal noise is white: PSD $kT/2$ (two-sided) at every frequency.
# Information
$$ I=\log_2\frac1p,\quad H=\sum p\log_2\frac1p\le\log_2M,\quad C=B\log_2\left(1+\frac SN\right),\quad C_\infty=1.44\frac{S}{N_0} $$
- Shannon limit: $E_b/N_0\ge-1.59$ dB. Huffman code: $H\le L<H+1$.
? 1 || The entropy of a source with 8 equally likely symbols is || 3 bits || 8 bits || 1 bit || 2 bits || log₂ 8. ||
? 1 || Thermal noise power is proportional to || bandwidth and temperature || resistance only || frequency || square of temperature || kTB; available power has no R in it. ||
? 1 || The autocorrelation function of a real process has its maximum at || τ = 0 || τ = 1 || τ = ∞ || τ = −1 || R(0) is the total power. ||
? 2 || A channel has a bandwidth of 3 kHz and S/N = 1023. Its capacity is || 30 kbps || 3 kbps || 10 kbps || 3 Mbps || 3000 × log₂ 1024. ||
? 2 || Two amplifiers have F₁ = 2, G₁ = 10 and F₂ = 6. The overall noise figure is || 2.5 || 8 || 2.6 || 12 || 2 + 5/10. || Use ratios, not dB.
? 3 || A random variable is uniform between −3 and 3. Its variance is || 3 || 9 || 0 || 1.5 || 6²/12. ||
? 3 || As bandwidth goes to infinity with fixed signal power in white noise, channel capacity || approaches a finite limit || goes to infinity || becomes zero || oscillates || Noise grows with bandwidth as well: 1.44 S/N₀. ||
+ The entropy of a source is maximum when all symbols are equally likely.
+ A low-noise amplifier is placed as the first stage of a receiver.
+ The PSD and the autocorrelation function are a Fourier transform pair.
+ The average length of a Huffman code is never less than the entropy.
x Shannon capacity can be exceeded with a good enough code. => It is the highest rate possible with a very small error.
x A certain event carries maximum information. => A certain event (p = 1) carries zero information.
x White noise has power concentrated at low frequency. => Its PSD is flat over all frequencies.
x The noise figure of an ideal amplifier is 0 (ratio). => It is 1 as a ratio, which is 0 dB.
a The first stage of a receiver should have high gain and low noise. || The noise of later stages is divided by the gain of the earlier stages. || A ||
m Distribution / Where it appears : Gaussian => Thermal noise ; Rayleigh => Fading envelope ; Uniform => Quantisation error ; Poisson => Call arrivals

## cm2 | AM systems & receivers | DSB, SSB, VSB, power, efficiency, superheterodyne | modul,filter,noise | am | Push m above 1 and see the envelope fold over. | ampower,ameff,image
# AM equations
$$ s(t)=A_c[1+m\cos\omega_mt]\cos\omega_ct,\quad P_t=P_c\left(1+\frac{m^2}{2}\right),\quad \eta=\frac{m^2}{2+m^2},\quad m=\frac{V_{max}-V_{min}}{V_{max}+V_{min}} $$
- $I_t=I_c\sqrt{1+m^2/2}$. Several tones: $m_t=\sqrt{m_1^2+m_2^2+\dots}$. At $m=1$: η = 33.3 %.
|System|Bandwidth|Power|Use|
|AM (DSB-FC)|2f_m|large carrier|broadcast, cheap receivers|
|DSB-SC|2f_m|sidebands only|needs coherent detection|
|SSB-SC|f_m|smallest|point-to-point voice|
|VSB|f_m + vestige|medium|TV video|
# Superheterodyne receiver
$$ f_{IF}=f_{LO}-f_s,\qquad f_{image}=f_s+2f_{IF} $$
- The image is rejected in the **RF stage**, before the mixer. Adjacent channels are rejected in the **IF stage**.
- AM IF = 455 kHz, FM IF = 10.7 MHz. Envelope detector needs $1/f_c\ll RC\ll1/f_m$.
? 1 || The bandwidth of an AM signal with a 5 kHz message is || 10 kHz || 5 kHz || 20 kHz || 2.5 kHz || 2f_m. ||
? 1 || Maximum power efficiency of AM with a sine message at m = 1 is || 33.3 % || 50 % || 66.7 % || 100 % || 1/(2 + 1). ||
? 1 || Television video is transmitted (analog TV) by || VSB || SSB || DSB-SC || FM || Video has very low frequencies that SSB filters cannot separate. || Sound is sent by FM.
? 2 || A 10 kW carrier is modulated with m = 0.6. The total power is || 11.8 kW || 13.6 kW || 16 kW || 10.6 kW || 10(1 + 0.18). ||
? 2 || A superhet receiver with IF 455 kHz is tuned to 1000 kHz. The image frequency is || 1910 kHz || 1455 kHz || 545 kHz || 90 kHz || 1000 + 2 × 455. ||
? 3 || An AM wave has V_max = 12 V and V_min = 4 V. The modulation index is || 0.5 || 0.33 || 0.67 || 3 || 8/16. ||
? 3 || When a carrier with m = 1 is changed to SSB-SC, the power saved is about || 83.3 % || 66.7 % || 50 % || 33.3 % || SSB uses P_c/4 out of 1.5P_c, i.e. 16.7 %. ||
+ In AM the carrier power does not carry any information.
+ SSB needs half the bandwidth of DSB.
+ The image frequency must be rejected before the mixer.
+ An envelope detector cannot demodulate DSB-SC correctly.
x Over-modulation in AM improves reception. => It distorts the envelope.
x The IF stage removes the image frequency. => The image also falls in the IF; only RF tuning can remove it.
x In DSB-SC most of the power is in the carrier. => The carrier is suppressed.
x In a superheterodyne receiver the IF changes with the tuned station. => The IF is fixed; the local oscillator changes.
a Commercial broadcasting uses AM with a full carrier. || It allows simple and cheap envelope detectors in receivers. || A ||
m System / Bandwidth : DSB-FC => 2f_m with carrier ; SSB => f_m ; VSB => Slightly more than f_m ; Narrow-band FM => 2f_m, angle modulated

## cm3 | Angle modulation | FM, PM, Carson's rule, Bessel, PLL, pre-emphasis | modul,noise | fm | Raise β: the wave gets squeezed and stretched more, amplitude never changes. | carson,fmbeta
# FM and PM
$$ \beta=\frac{\Delta f}{f_m},\quad \Delta f=k_fA_m,\quad BW=2(\Delta f+f_m)=2(\beta+1)f_m,\quad P=\frac{A_c^2}{2}\ (\text{constant}) $$
- **FM**: deviation ∝ message amplitude, does not depend on $f_m$. **PM**: phase ∝ message, so deviation ∝ $A_mf_m$.
- Narrowband (β < 0.3 or so): BW ≈ 2f_m. Wideband: many sidebands with Bessel weights $J_n(β)$. Carrier vanishes at β = 2.4, 5.5, 8.65.
- FM broadcast: Δf = 75 kHz, f_m = 15 kHz, BW = 180 kHz (channel 200 kHz), β = 5.
# Generation and detection
- Direct: VCO/varactor. Indirect: **Armstrong** (NBFM then multiplier). A frequency multiplier ×n multiplies Δf, β and f_c by n.
- Detectors: slope, Foster-Seeley, ratio detector (no limiter needed), **PLL**.
# Noise
- FM output noise PSD rises as f², so high frequencies are boosted before sending (**pre-emphasis**) and cut after reception (**de-emphasis**, 75 µs or 50 µs).
- **Capture effect**: the stronger station wins. **Threshold** near C/N ≈ 10 dB.
- SNR improvement over AM (same power, m = 1): $3\beta^2$ relative to baseband.
? 1 || In FM the total transmitted power || stays constant with modulation || increases with β || decreases with β || is zero without a message || The amplitude is constant. ||
? 1 || The IF used in FM broadcast receivers is || 10.7 MHz || 455 kHz || 38.9 MHz || 70 MHz || ||
? 1 || Pre-emphasis is used in FM to || boost high message frequencies before transmission || reduce carrier power || increase the deviation of low tones || remove the image || Noise after detection is stronger at high frequency. ||
? 2 || Δf = 75 kHz and f_m = 15 kHz. By Carson's rule the bandwidth is || 180 kHz || 150 kHz || 90 kHz || 200 kHz || 2(75 + 15). ||
? 2 || An FM signal with Δf = 5 kHz passes through a ×12 frequency multiplier. The new deviation is || 60 kHz || 5 kHz || 17 kHz || 0.42 kHz || Deviation multiplies too. || Mixing (heterodyning) would leave it unchanged.
? 3 || The message frequency of an FM system doubles with the same amplitude. β becomes || half || double || the same || four times || Δf depends on amplitude only. || In PM β stays the same.
? 3 || s(t) = 10 cos(2π10⁶t + 8 sin 2π10³t). The peak frequency deviation is || 8 kHz || 8 Hz || 1 kHz || 80 kHz || Δf = βf_m = 8 × 1 kHz. ||
+ The bandwidth of narrowband FM is about the same as that of AM.
+ An amplitude limiter is used before a Foster-Seeley discriminator.
+ A PLL can demodulate FM.
+ FM can trade bandwidth for better SNR.
x In FM the frequency deviation depends on the message frequency. => It depends on message amplitude; the rate of change depends on message frequency.
x A frequency mixer multiplies the FM deviation. => A mixer only shifts the carrier; a frequency multiplier changes deviation.
x The carrier component of an FM signal has constant amplitude for all β. => It varies as J₀(β) and becomes zero at β = 2.4.
x FM needs less bandwidth than AM for the same message. => Wideband FM needs much more.
a FM is less affected by noise than AM. || Noise mainly changes amplitude, and a limiter removes amplitude changes in FM. || A ||
m Term / Meaning : Capture effect => Strong station suppresses weak ; Threshold effect => Sudden loss below C/N limit ; Pre-emphasis => Boost of high tones ; Carson's rule => FM bandwidth estimate

## cm4 | Sampling, PCM & multiplexing | Nyquist, aliasing, quantisation SNR, DPCM, delta modulation, TDM | signals,adc,noise | pcm | Add bits one at a time: the staircase hugs the curve, +6 dB for each bit. | nyq2,pcmrate,pcmsnr
# Sampling
$$ f_s\ge2f_m,\qquad \text{alias at }|f-kf_s| $$
- Band-pass sampling: $f_s=2f_H/k$ with $k=\lfloor f_H/B\rfloor$.
- Flat-top sampling causes the **aperture effect** (sinc droop); an equaliser corrects it.
# PCM
$$ L=2^n,\quad \Delta=\frac{V_{pp}}{L},\quad N_q=\frac{\Delta^2}{12},\quad SNR=1.76+6.02n\ dB\ (\text{full sine}),\quad R_b=nf_s,\quad BW_{min}=\frac{R_b}{2} $$
- **Companding**: weak signals get finer steps. A-law (A = 87.6; India, Europe), µ-law (µ = 255; USA, Japan).
- **DPCM**: sends the difference from a prediction, fewer bits. **Delta modulation**: 1 bit per sample.
$$ \text{no slope overload if }\ \frac{\Delta}{T_s}\ge\left|\frac{dm}{dt}\right|_{max}=2\pi f_mA_m $$
# Multiplexing
FDM (guard bands), TDM (time slots), CDM (codes), WDM (light colours). T1: 24 channels, 1.544 Mbps. **E1: 32 slots (30 voice), 2.048 Mbps.**
? 1 || The Nyquist rate for a signal limited to 4 kHz is || 8 kHz || 4 kHz || 2 kHz || 16 kHz || 2f_m. ||
? 1 || Companding is used in PCM to || improve the SNR of weak signals || reduce the sampling rate || remove aliasing || increase the carrier power || Fine steps for small amplitude. ||
? 1 || Delta modulation transmits per sample || 1 bit || 8 bits || 2 bits || 4 bits || Only up or down. ||
? 2 || A 4 kHz voice signal is sampled at the Nyquist rate and coded with 8 bits. The bit rate is || 64 kbps || 32 kbps || 8 kbps || 128 kbps || 8000 × 8. ||
? 2 || The SNR of PCM with n bits increases when n goes from 8 to 10 by || 12 dB || 6 dB || 2 dB || 20 dB || 6 dB per bit. ||
? 3 || A 7 kHz tone is sampled at 10 kHz. After a 5 kHz low-pass filter the output is at || 3 kHz || 7 kHz || 5 kHz || 2 kHz || |7 − 10|. ||
? 3 || 24 voice channels, each sampled at 8 kHz with 8 bits plus 1 framing bit per frame, give || 1.544 Mbps || 1.536 Mbps || 2.048 Mbps || 64 kbps || (24×8 + 1) × 8000. ||
+ Quantisation error in PCM is at most half a step.
+ Slope overload in delta modulation is reduced by a larger step size.
+ Granular noise in delta modulation is reduced by a smaller step size.
+ Guard bands are used in FDM.
x Aliasing can be removed after sampling by a filter. => Once mixed it cannot be separated; an anti-aliasing filter must come before the sampler.
x Increasing the number of PCM levels lowers the bandwidth needed. => More bits need more bandwidth.
x Quantisation noise can be removed completely at the receiver. => It is permanent; it can only be made smaller.
x TDM needs guard bands between channels. => TDM uses guard times; FDM uses guard bands.
a An anti-aliasing filter is placed before the sampler. || Frequencies above half the sampling rate would fold into the message band. || A ||
m System / Property : PCM => Many bits per sample ; DPCM => Codes the difference ; Delta modulation => One bit per sample ; Adaptive DM => Variable step size

## cm5 | Digital modulation & multiple access | ASK, FSK, PSK, QAM, error rate, matched filter, CDMA, OFDM | modul,cellular,noise | shiftkey | Switch between ASK, FSK and PSK for the same bits. | mary,spread
# Shift keying
|Scheme|BW (null-to-null)|P_e (coherent)|
|ASK (OOK)|2R_b|Q(√(E_b/N₀))|
|FSK|2R_b + (f₁ − f₂)|Q(√(E_b/N₀))|
|BPSK|2R_b|Q(√(2E_b/N₀)) best|
|QPSK|R_b|same as BPSK per bit|
|M-ary PSK/QAM|2R_b/log₂M|worse as M grows|
$$ \text{symbol rate}=\frac{R_b}{\log_2M},\qquad \text{Hartley: }R=2B\log_2M $$
- BPSK is 3 dB better than FSK/ASK. **DPSK** needs no carrier recovery, slightly worse. **MSK/GMSK**: constant envelope, used in GSM. 16-QAM: more bits at the same bandwidth, needs linear amplifiers.
- **Matched filter**: $h(t)=s(T-t)$, output SNR max $=2E/N_0$. Raised cosine pulses remove ISI: $BW=(1+\alpha)R_s/2$ at baseband.
# Multiple access
- FDMA, TDMA, **CDMA** (processing gain = chip rate ÷ bit rate; near-far problem → power control; rake receiver), **OFDMA** (many slow orthogonal sub-carriers, resists multipath).
? 1 || The scheme with the lowest probability of error for a given E_b/N₀ is || BPSK || ASK || FSK || non-coherent FSK || Its two points are the farthest apart. ||
? 1 || QPSK sends per symbol || 2 bits || 1 bit || 4 bits || 3 bits || log₂ 4. ||
? 1 || The near-far problem is most serious in || CDMA || FDMA || TDMA || SDMA || A strong nearby user drowns others in the same band. || Power control solves it.
? 2 || A 16-QAM system runs at 64 kbps. The symbol rate is || 16 kbaud || 64 kbaud || 4 kbaud || 256 kbaud || 64/4. ||
? 2 || A CDMA system has a chip rate of 1.2288 Mcps and data at 9.6 kbps. The processing gain is || 128 (21 dB) || 12.8 || 1024 || 64 (18 dB) || 1228.8/9.6. ||
? 3 || To keep the same bandwidth when going from BPSK to QPSK, the bit rate || doubles || halves || stays the same || becomes 4 times || 2 bits in each symbol. ||
? 3 || The impulse response of a filter matched to s(t), 0 ≤ t ≤ T, is || s(T − t) || s(t) || s(−t − T) || ds/dt || Time-reversed and delayed. ||
+ BPSK and QPSK have the same bit error probability for the same E_b/N₀.
+ A matched filter maximises the output SNR at the sampling instant.
+ OFDM divides a fast data stream into many slow parallel streams.
+ DPSK does not need a carrier recovery circuit.
x FSK needs less bandwidth than PSK. => It needs more because of two carriers.
x Increasing M in M-ary PSK reduces the error rate at the same power. => Points come closer, so errors increase.
x A matched filter preserves the shape of the input pulse. => It maximises SNR; the shape changes.
x TDMA users can transmit without time synchronisation. => TDMA needs accurate timing.
a GMSK is used in GSM. || It has a constant envelope, so efficient non-linear power amplifiers can be used. || A ||
m Scheme / Bits per symbol : BPSK => 1 ; QPSK => 2 ; 8-PSK => 3 ; 16-QAM => 4 ; 64-QAM => 6

@@ ct
## ct1 | Transfer function & signal flow graphs | Open and closed loop, block diagrams, Mason, LTI properties | control,feedback,laplace | feedbk | The open-loop gain A changes a lot; the closed-loop gain hardly moves. | clgain,mason,sens
# Basics
$$ T(s)=\frac{G}{1+GH},\qquad \text{sensitivity to }G:\ S=\frac1{1+GH},\qquad \text{sensitivity to }H\approx-1 $$
- Transfer function: Laplace of output ÷ Laplace of input with **zero initial conditions**, LTI systems only.
- Impulse response ↔ transfer function. Step response = ∫ impulse response.
# Mason's rule
$$ T=\frac{\sum P_k\Delta_k}{\Delta},\quad \Delta=1-\sum L_i+\sum L_iL_j(\text{non-touching})-\dots $$
$\Delta_k$ is Δ without the loops that touch path $k$.
# LTI facts
- Linear: superposition. Time invariant: delay in → same delay out. Causal: $h(t)=0$ for $t<0$. BIBO stable: $\int|h|dt<\infty$.
- **Minimum phase**: no poles or zeros in the right half plane.
- Analogy (force-voltage): mass ↔ L, damper ↔ R, spring ↔ 1/C.
? 1 || The transfer function of an LTI system is defined with || zero initial conditions || non-zero initial conditions || a sine input only || steady state only || Otherwise the ratio would depend on history. ||
? 1 || The Laplace transform of the impulse response is the || transfer function || step response || output for a ramp || error || Since the transform of δ(t) is 1. ||
? 1 || Closed-loop control compared with open-loop control is || less sensitive to parameter changes || always more stable || cheaper || without sensors || Feedback divides sensitivity by 1 + GH. || It can become unstable.
? 2 || G = 20 and H = 0.2. The closed-loop gain is || 4 || 20 || 100 || 5 || 20/(1 + 4). ||
? 2 || The step response of a system is 1 − e^(−2t). Its transfer function is || 2/(s + 2) || 1/(s + 2) || 2/(s(s + 2)) || s/(s + 2) || Impulse response = derivative = 2e^(−2t). ||
? 3 || A signal flow graph has one forward path of gain 10 and two non-touching loops of gains −1 and −2, both touching the path. T is || 10/6 || 10/4 || 10/3 || 10/2 || Δ = 1 + 3 + 2 = 6. ||
? 3 || In the force-voltage analogy, mass corresponds to || inductance || capacitance || resistance || charge || F = m dv/dt ↔ v = L di/dt. ||
+ Feedback reduces the effect of parameter variations in the forward path.
+ Mason's gain formula applies to signal flow graphs of linear systems.
+ The poles of a closed-loop system are the roots of 1 + GH = 0.
+ A minimum-phase system has no zeros in the right half plane.
x The transfer function depends on the input signal. => It is a property of the system only.
x The transfer function can be written for non-linear systems. => Only for linear time-invariant systems.
x Negative feedback always increases the gain. => It reduces the gain by 1 + GH.
x Two loops are non-touching if they share only one node. => Sharing even one node makes them touching.
a Sensors in the feedback path must be of high quality. || The closed-loop system is highly sensitive to changes in H. || A ||
m Mechanical / Electrical (force-voltage) : Mass => Inductance ; Damper => Resistance ; Spring compliance => Capacitance ; Velocity => Current

## ct2 | Time response & steady-state error | Damping, overshoot, settling time, type number, error constants | control,transient | step2 | Slide ζ from 0 to 2 and see ringing turn into slowness. | overshoot,settle,sserr
# Second-order system
$$ \frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2},\quad \omega_d=\omega_n\sqrt{1-\zeta^2},\quad M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}},\quad t_p=\frac{\pi}{\omega_d},\quad t_s=\frac{4}{\zeta\omega_n}\,(2\%) $$
|ζ|0.2|0.4|0.5|0.6|0.707|
|M_p|53 %|25 %|16 %|9.5 %|4.3 %|
- ζ = 0 undamped, 0 < ζ < 1 underdamped, ζ = 1 critical, ζ > 1 overdamped. ζ = cos θ, where θ is the pole angle from the negative real axis.
# Steady-state error
|Type|Step|Ramp|Parabola|
|0|1/(1 + K_p)|∞|∞|
|1|0|1/K_v|∞|
|2|0|0|1/K_a|
$$ K_p=\lim_{s\to0}G,\quad K_v=\lim_{s\to0}sG,\quad K_a=\lim_{s\to0}s^2G $$
Type = number of poles of $GH$ at the origin.
? 1 || A second-order system with ζ = 1 is || critically damped || underdamped || undamped || unstable || Two equal real poles. ||
? 1 || The type of a system is the number of open-loop poles || at the origin || in the left half plane || in the right half plane || in total || ||
? 1 || The steady-state error of a type-1 system for a unit step is || zero || infinite || 1/K_v || 1/(1 + K_p) || One integrator removes the step error. ||
? 2 || The characteristic equation is s² + 4s + 16 = 0. The damping ratio is || 0.5 || 1 || 0.25 || 2 || ω_n = 4, 2ζ × 4 = 4. ||
? 2 || G(s) = 20/(s(s + 4)) with unity feedback. The steady-state error for a unit ramp is || 0.2 || 5 || 0 || 0.05 || K_v = 5. ||
? 3 || ζ = 0.5 and ω_n = 4 rad/s. The 2 % settling time is || 2 s || 1 s || 4 s || 0.5 s || 4/(0.5 × 4). ||
? 3 || Poles are moved along a vertical line in the s-plane. The quantity that stays constant is || settling time || overshoot || damping ratio || peak time || Real part ζω_n is fixed. || On a radial line ζ is constant; on a horizontal line peak time is constant.
+ Peak overshoot depends only on the damping ratio.
+ Increasing the type of a system improves steady-state accuracy.
+ An underdamped system has complex conjugate poles.
+ The settling time is inversely proportional to ζω_n.
x An overdamped system has the largest overshoot. => It has no overshoot at all.
x Steady-state error depends only on the input. => It depends on the input and on the type and gain of the system.
x A type-0 system can follow a ramp with a finite error. => Its error for a ramp is infinite.
x Rise time increases when ω_n increases. => It decreases.
a A higher-type system is harder to stabilise. || Each integrator adds 90° of phase lag. || A ||
m Type and input / Steady-state error : Type 0, step => 1/(1 + K_p) ; Type 1, step => Zero ; Type 1, ramp => 1/K_v ; Type 1, parabola => Infinite

## ct3 | Routh-Hurwitz & root locus | Stability in the s-plane, marginal gain, locus rules | stab,control | rlocus | Raise K slowly. At K = 48 the two poles cross into the red side. | routhk,centroid
# Stability
Stable: all closed-loop poles in the left half plane. Simple poles on the jω axis: marginal. Repeated on the jω axis or any in the right half: unstable.
# Routh
- Number of sign changes in the first column = number of poles in the right half plane.
- Necessary: all coefficients present and of the same sign.
- Cubic $s^3+as^2+bs+c$: stable if $ab>c$; marginal if $ab=c$ with $\omega=\sqrt b$.
- Row of zeros → auxiliary equation (symmetric roots). First-column zero → put ε.
# Root locus rules for 1 + KG = 0
- Starts (K = 0) at open-loop **poles**, ends (K = ∞) at **zeros** or infinity. Symmetrical about the real axis.
- Real axis: on the locus if the number of poles and zeros to the **right** is odd.
$$ \text{centroid}=\frac{\sum p-\sum z}{P-Z},\quad \text{asymptotes}=\frac{(2q+1)180°}{P-Z},\quad \text{breakaway: }\frac{dK}{ds}=0 $$
- Adding a pole pushes the locus right (less stable); adding a zero pulls it left (more stable).
? 1 || A system is stable if all closed-loop poles lie in the || left half of the s-plane || right half of the s-plane || on the imaginary axis || at the origin || Then every natural response decays. ||
? 1 || The number of sign changes in the first column of the Routh array equals the number of roots || in the right half plane || in the left half plane || on the jω axis || at the origin || ||
? 1 || A root locus starts at the open-loop || poles || zeros || centroid || origin always || At K = 0. ||
? 2 || s³ + 6s² + 8s + K = 0 is stable for || 0 < K < 48 || K > 48 || 0 < K < 14 || all K || ab = 48. ||
? 2 || G = K/(s(s + 2)(s + 4)). The centroid of the asymptotes is at || −2 || −3 || −6 || 0 || (0 − 2 − 4)/3. ||
? 3 || For the system s³ + 6s² + 8s + 48 = 0 the frequency of sustained oscillation is || 2.83 rad/s || 8 rad/s || 6 rad/s || 48 rad/s || ω = √8. ||
? 3 || s⁴ + 2s³ + 3s² + 4s + 5 = 0 has in the right half plane || 2 roots || 0 roots || 1 root || 4 roots || First column 1, 2, 1, −6, 5: two sign changes. ||
+ A missing coefficient in the characteristic equation means the system is not asymptotically stable.
+ The root locus is symmetrical about the real axis.
+ Adding a left-half-plane zero generally improves relative stability.
+ The number of branches of a root locus equals the number of open-loop poles, when poles are at least as many as zeros.
x The Routh criterion gives the exact location of the roots. => It gives only how many lie in the right half plane.
x A system with all positive coefficients is always stable. => It is necessary but not sufficient above second order.
x A root locus branch ends at an open-loop pole. => It ends at a zero or at infinity.
x Repeated poles on the jω axis give a marginally stable system. => They give an unstable system.
a A second-order system with positive coefficients is always stable. || Its root locus as K rises stays in the left half plane. || A || Both roots have a negative real part whatever the gain.
m Pole location / Response : Left half, real => Decaying exponential ; Left half, complex => Decaying oscillation ; On jω axis, simple => Sustained oscillation ; Right half => Growing response

## ct4 | Frequency response: Bode & Nyquist | Margins, crossover, slopes, encirclement, resonance peak | stab,laplace | bode | Raise the gain: the gold phase margin shrinks to zero at K = 30 (29.5 dB). | gmargin,bodeslope
# Bode
- Pole at origin: −20 dB/dec, −90°. Simple pole: −20 dB/dec after its corner, −45° at the corner (3 dB error). Zero: opposite signs.
- Initial slope −20N dB/dec gives the **type** N.
# Margins
$$ GM=\frac1{|G(j\omega_{pc})|}\ (\angle=-180°),\qquad PM=180°+\angle G(j\omega_{gc})\ (|G|=1) $$
- Stable minimum-phase system: GM > 0 dB and PM > 0. Good design: GM ≥ 6 dB, PM 30°–60°. Rule: $\zeta\approx PM/100$.
# Nyquist
$$ N=P-Z\quad(\text{counter-clockwise encirclements of }-1),\qquad \text{stable if }Z=0 $$
$P$ = open-loop poles in the right half plane, $Z$ = closed-loop ones.
- Transport delay $e^{-sT}$: gain 1, phase $-\omega T$; it always reduces phase margin.
# Closed-loop frequency domain
$$ M_r=\frac1{2\zeta\sqrt{1-\zeta^2}},\qquad \omega_r=\omega_n\sqrt{1-2\zeta^2}\ (\zeta<0.707) $$
? 1 || The slope of the Bode magnitude of 1/s² is || −40 dB/decade || −20 dB/decade || −60 dB/decade || +40 dB/decade || −20 per pole. ||
? 1 || The gain margin is measured at the || phase crossover frequency || gain crossover frequency || corner frequency || resonant frequency || Where the phase is −180°. ||
? 1 || The phase margin of a stable minimum-phase system is || positive || negative || zero || infinite always || ||
? 2 || At the gain crossover the phase of GH is −135°. The phase margin is || 45° || 135° || −45° || 225° || 180 − 135. ||
? 2 || At phase crossover |GH| = 0.25. The gain margin is || 12 dB || 4 dB || −12 dB || 6 dB || 20 log 4. ||
? 3 || G = K/(s(s + 1)(s + 5)). The gain margin is 0 dB when K is || 30 || 5 || 6 || 25 || s³ + 6s² + 5s + K: K = 6 × 5. ||
? 3 || The open loop has one pole in the right half plane. For closed-loop stability the Nyquist plot must encircle −1 || once counter-clockwise || once clockwise || never || twice clockwise || N = P = 1. ||
+ A pure time delay changes phase but not magnitude.
+ The initial slope of the Bode plot shows the type of the system.
+ A larger phase margin generally means less overshoot.
+ The Nyquist criterion uses the open-loop response to find closed-loop stability.
x Increasing the gain shifts the Bode phase curve. => Gain moves only the magnitude curve; the phase stays the same.
x At a simple pole's corner frequency the phase is −90°. => It is −45°.
x A negative gain margin means a stable minimum-phase system. => It means unstable.
x A second-order system always has a resonant peak. => Only when ζ < 0.707.
a A time delay in the loop makes a system less stable. || A time delay adds phase lag that grows with frequency. || A ||
m Factor / Bode slope : 1/s => −20 dB/decade ; s => +20 dB/decade ; 1/s² => −40 dB/decade ; Constant K => 0 dB/decade

## ct5 | Compensators, PID & state space | Lead, lag, tuning, controllability, observability | pid,control,stab | pid | First P only (error stays), then add I (error goes), then D (ringing goes). | leadphase
# Compensators
$$ G_c=\frac{1+aTs}{1+Ts}:\ a>1\ \text{lead},\ a<1\ \text{lag};\qquad \sin\phi_m=\frac{a-1}{a+1}\ \text{at}\ \omega_m=\frac1{T\sqrt a} $$
|Lead|Lag|
|high-pass, like PD|low-pass, like PI|
|raises bandwidth, faster|lowers bandwidth, slower|
|improves transient response and PM|improves steady-state accuracy|
|zero nearer to the origin|pole nearer to the origin|
# PID
$$ u=K_pe+K_i\int e\,dt+K_d\frac{de}{dt} $$
- P: faster, less error, more overshoot. I: removes steady error, may destabilise. D: damps, amplifies noise, never used alone.
- Ziegler-Nichols (ultimate gain): $K_p=0.6K_u$, $T_i=T_u/2$, $T_d=T_u/8$.
# State space
$$ \dot x=Ax+Bu,\ y=Cx;\quad \text{controllable if }|B\ AB\ \dots|\ne0;\quad \text{observable if }|C;CA;\dots|\ne0 $$
- Poles = eigenvalues of A. State transition matrix $e^{At}=\mathcal L^{-1}[(sI-A)^{-1}]$, $\phi(0)=I$.
? 1 || The controller that removes steady-state error to a step is || integral || proportional || derivative || on-off || It keeps acting while any error remains. ||
? 1 || A phase-lead compensator is similar to a || PD controller || PI controller || pure integral controller || on-off controller || It adds positive phase. ||
? 1 || Derivative control || improves damping || removes steady-state error || reduces bandwidth to zero || is used alone || It reacts to the rate of change of error. ||
? 2 || G_c = (1 + 0.3s)/(1 + 0.1s). The maximum phase lead is || 30° || 60° || 45° || 19.5° || a = 3, sin φ = 2/4. ||
? 2 || A = [0 1; −6 −5]. The poles of the system are || −2 and −3 || 2 and 3 || −1 and −6 || −5 and −6 || s² + 5s + 6 = 0. ||
? 3 || A = [1 0; 0 2], B = [1; 0]. The system is || not controllable || controllable || stable || controllable only at zero input || |B AB| = |1 1; 0 0| = 0: the input never reaches x₂. ||
? 3 || A lag compensator improves steady-state accuracy mainly because it || allows a higher low-frequency gain || adds phase lead || raises the bandwidth || removes a pole || High-frequency gain is cut, so total gain can be raised. ||
+ A lead compensator increases the bandwidth of the system.
+ A PI controller increases the type of the system by one.
+ The eigenvalues of A do not change under a similarity transformation.
+ Derivative action amplifies high-frequency noise.
x A lag compensator speeds up the transient response. => It lowers bandwidth and slows the response.
x Integral control always improves stability. => It adds phase lag and can reduce stability.
x In a lead compensator the pole is nearer to the origin than the zero. => The zero is nearer.
x A system can be uncontrollable only if it is unstable. => Controllability and stability are separate properties.
a Derivative control is never used alone. || It gives no output for a constant error. || A ||
m Controller / Effect : Proportional => Reduces rise time ; Integral => Removes offset ; Derivative => Adds damping ; Lag network => Raises low-frequency gain

@@ em
## em1 | Vector calculus & Maxwell's equations | Gradient, divergence, curl, Gauss, Ampere, Faraday | vector,emw | emwave | Changing E makes H and changing H makes E, so the wave feeds itself. | coulomb,dispj
# Operators
- Gradient of scalar → vector (steepest rise). Divergence of vector → scalar (source strength). Curl of vector → vector (rotation).
- Identities: ∇×(∇V) = 0 and ∇·(∇×A) = 0.
$$ \oint D\cdot dS=\int(\nabla\cdot D)dv\ (\text{Gauss}),\qquad \oint H\cdot dl=\int(\nabla\times H)\cdot dS\ (\text{Stokes}) $$
# Maxwell's equations
|Law|Point form|Meaning|
|Gauss (electric)|∇·D = ρ|charge makes E lines|
|Gauss (magnetic)|∇·B = 0|no single poles|
|Faraday|∇×E = −∂B/∂t|changing B makes E|
|Ampere-Maxwell|∇×H = J + ∂D/∂t|current and changing E make H|
- **Displacement current** ∂D/∂t was Maxwell's addition; it keeps continuity ∇·J = −∂ρ/∂t.
# Fields to remember
Point charge $E\propto1/r^2$, line charge $1/r$, infinite sheet constant $\rho_s/2\varepsilon$. Long wire $H=I/2\pi r$. Solenoid $H=nI$.
# Boundary conditions
Tangential E and normal B are continuous. Normal D jumps by ρ_s, tangential H jumps by surface current. At a perfect conductor: E_tan = 0, B_normal = 0.
? 1 || ∇·B = 0 means that || isolated magnetic poles do not exist || magnetic field is zero || there is no current || B is uniform || Flux lines always close. ||
? 1 || The curl of the gradient of any scalar field is || zero || one || the scalar itself || infinite || A gradient field has no rotation. ||
? 1 || Displacement current flows || through a dielectric between capacitor plates || only in metals || only in superconductors || only in DC circuits || It is ∂D/∂t, no charge moves across. ||
? 2 || The field of an infinite line charge is 100 V/m at 1 m. At 4 m it is || 25 V/m || 6.25 V/m || 50 V/m || 100 V/m || E ∝ 1/r. || 1/r² is for a point charge.
? 2 || A long straight wire carries 6.28 A. H at 0.5 m is || 2 A/m || 1 A/m || 12.56 A/m || 4 A/m || I/2πr = 6.28/3.14. ||
? 3 || F = x a_x + 2y a_y + 3z a_z. The flux leaving a volume of 2 m³ is || 12 || 6 || 3 || 24 || ∇·F = 6, times 2. ||
? 3 || At the surface of a perfect conductor the electric field is || normal to the surface || tangential to the surface || zero always || at 45° || E_tan must be zero. ||
+ The tangential component of E is continuous across a boundary.
+ A time-varying magnetic field produces an electric field.
+ The divergence theorem relates a closed surface integral to a volume integral.
+ The electrostatic field is conservative.
x The divergence of a vector is a vector. => It is a scalar.
x Ampere's law without displacement current agrees with the continuity equation for time-varying fields. => It does not; that is why Maxwell added ∂D/∂t.
x The electric field inside a charged hollow conductor is maximum at the centre. => It is zero inside.
x The field of an infinite charged sheet falls as 1/r². => It is constant with distance.
a Electrostatic field lines never form closed loops. || The curl of an electrostatic field is zero. || A ||
m Equation / Law : ∇·D = ρ => Gauss's law ; ∇×E = −∂B/∂t => Faraday's law ; ∇×H = J + ∂D/∂t => Ampere-Maxwell law ; ∇·J = −∂ρ/∂t => Continuity equation

## em2 | Plane waves | Propagation, skin depth, polarisation, reflection, Poynting | emw | emwave | Increase α. In a lossy medium the wave dies within a few skin depths. | skin,wavel,etaeps
# Wave in a medium
$$ v=\frac{c}{\sqrt{\mu_r\varepsilon_r}},\quad \eta=\sqrt{\frac\mu\varepsilon}=377\sqrt{\frac{\mu_r}{\varepsilon_r}},\quad \beta=\frac{2\pi}\lambda,\quad P_{avg}=\frac{E_0^2}{2\eta} $$
Loss tangent $=\sigma/\omega\varepsilon$: ≫ 1 good conductor, ≪ 1 good dielectric.
# Good conductor
$$ \delta=\frac1{\sqrt{\pi f\mu\sigma}},\qquad \alpha=\beta=\frac1\delta,\qquad \eta=\frac{1+j}{\sigma\delta}\ (\text{E leads H by }45°) $$
# Polarisation
- Linear: components in phase or 180°. **Circular**: equal amplitude, 90° apart. Elliptical: anything else.
# Reflection at normal incidence
$$ \Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1},\quad \tau=1+\Gamma,\quad \text{Brewster: }\tan\theta_B=\sqrt{\frac{\varepsilon_2}{\varepsilon_1}},\quad \sin\theta_c=\sqrt{\frac{\varepsilon_2}{\varepsilon_1}}\,(\varepsilon_1>\varepsilon_2) $$
At the Brewster angle parallel polarisation has no reflection. Poynting vector $\vec P=\vec E\times\vec H$ (W/m²).
? 1 || The intrinsic impedance of free space is about || 377 Ω || 50 Ω || 75 Ω || 277 Ω || √(μ₀/ε₀) = 120π. ||
? 1 || In a good conductor E leads H by || 45° || 0° || 90° || 180° || η = (1 + j)/σδ. ||
? 1 || Circular polarisation needs two equal components with a phase difference of || 90° || 0° || 180° || 45° || ||
? 2 || A wave travels in a non-magnetic medium with ε_r = 9. Its speed is || 10⁸ m/s || 3 × 10⁸ m/s || 3.3 × 10⁷ m/s || 9 × 10⁸ m/s || c/3. ||
? 2 || The skin depth of a metal is 2 mm at 1 kHz. At 100 kHz it is || 0.2 mm || 0.02 mm || 20 mm || 2 mm || δ ∝ 1/√f, so ÷10. ||
? 3 || A wave goes from air to a dielectric with ε_r = 9 at normal incidence. Γ is || −0.5 || 0.5 || −0.8 || 0.25 || η₂ = η₁/3: (1 − 3)/(1 + 3). ||
? 3 || E₀ = 37.7 V/m (peak) in free space. The average power density is about || 1.88 W/m² || 3.77 W/m² || 0.1 W/m² || 37.7 W/m² || 1421/754. ||
+ In a lossless medium E and H of a plane wave are in phase.
+ Skin depth decreases as frequency increases.
+ At the Brewster angle a parallel-polarised wave has no reflection.
+ The Poynting vector gives power flow per unit area.
x In a uniform plane wave E and H are parallel. => They are perpendicular to each other and to the direction of travel.
x Total internal reflection can occur from a rarer to a denser medium. => It needs denser to rarer.
x Seawater behaves as a good dielectric at 10 kHz. => It is a good conductor there: σ/ωε ≫ 1.
x The velocity of a wave increases with ε_r. => It falls as 1/√ε_r.
a Submarines use very low frequencies for communication. || Skin depth in seawater is larger at low frequency. || A ||
m Quantity / Unit : Poynting vector => W/m² ; Intrinsic impedance => Ω ; Attenuation constant => Np/m ; Phase constant => rad/m

## em3 | Transmission lines | Z₀, reflection, VSWR, λ/4, stubs, Smith chart, S-parameters | tline | swr | Set Z_L to 50 Ω for no reflection, then try 0 and 200. | vswr,qwave,zin
# Line equations
$$ Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}\to\sqrt{\frac LC},\quad \gamma=\sqrt{(R+j\omega L)(G+j\omega C)},\quad \text{distortionless: }\frac RL=\frac GC $$
$$ \Gamma=\frac{Z_L-Z_0}{Z_L+Z_0},\quad VSWR=\frac{1+|\Gamma|}{1-|\Gamma|},\quad Z_{in}=Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l} $$
|Length|Behaviour|
|λ/4|Z_in = Z₀²/Z_L (inverts)|
|λ/2|Z_in = Z_L (repeats)|
|λ/8|\|Z_in\| = Z₀ for resistive Z_L|
|shorted < λ/4|inductive|
|open < λ/4|capacitive|
- $Z_0=\sqrt{Z_{oc}Z_{sc}}$. Voltage maxima are λ/2 apart; maximum to minimum λ/4.
- Return loss $=-20\log|\Gamma|$.
# Smith chart and S-parameters
- Centre = matched. One full turn = λ/2. Right end = open, left end = short. Top half inductive.
- $S_{11}$ input reflection, $S_{21}$ forward gain. Lossless: [S] is unitary. Reciprocal: $S_{12}=S_{21}$.
? 1 || A line terminated in its characteristic impedance has a VSWR of || 1 || 0 || infinity || 0.5 || No reflection. ||
? 1 || The distance between two successive voltage maxima on a line is || λ/2 || λ/4 || λ || 2λ || Standing wave pattern repeats every half wave. ||
? 1 || A lossless line shorted at the end and shorter than λ/4 looks like || an inductor || a capacitor || a resistor || an open circuit || Z = jZ₀ tan βl. ||
? 2 || Z₀ = 50 Ω and Z_L = 100 Ω. The VSWR is || 2 || 0.5 || 3 || 1.33 || For resistive loads it is the ratio Z_L/Z₀. ||
? 2 || A quarter-wave line matches 50 Ω to 200 Ω. Its impedance is || 100 Ω || 125 Ω || 250 Ω || 75 Ω || √(50 × 200). ||
? 2 || Z_oc = 100 Ω and Z_sc = 25 Ω in magnitude. Z₀ is || 50 Ω || 62.5 Ω || 2500 Ω || 75 Ω || √(100 × 25). ||
? 3 || The VSWR on a line is 3. The fraction of incident power reflected is || 25 % || 50 % || 75 % || 33 % || |Γ| = 0.5, squared. ||
? 3 || For a lossless reciprocal two-port with S₁₁ = 0.6, |S₂₁| is || 0.8 || 0.4 || 0.6 || 1 || |S₁₁|² + |S₂₁|² = 1. ||
+ A distortionless line satisfies R/L = G/C.
+ The impedance on a lossless line repeats every half wavelength.
+ The centre of the Smith chart stands for a matched load.
+ VSWR can never be less than one.
x A short-circuited line has a reflection coefficient of +1. => It is −1; an open circuit gives +1.
x A quarter-wave transformer matches at all frequencies. => It is exact at one frequency only.
x The characteristic impedance depends on the length of the line. => It depends on L and C per metre, not on length.
x One full rotation on the Smith chart is one wavelength. => It is half a wavelength.
a Short-circuited stubs are preferred to open stubs. || An open end radiates some energy at high frequency. || A ||
m Load / Reflection coefficient : Matched => 0 ; Short circuit => −1 ; Open circuit => +1 ; Z_L = 3Z₀ => +0.5

## em4 | Waveguides | TE and TM modes, cut-off, guide wavelength, group velocity | wguide,emw | wguide | Go below f/f_c = 1: the wave cannot travel and fades away. | cutoff,guidewl
# Rectangular guide (a > b)
$$ f_c=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2},\quad TE_{10}:\ f_c=\frac{c}{2a},\ \lambda_c=2a $$
$$ \lambda_g=\frac{\lambda}{\sqrt{1-(f_c/f)^2}},\quad v_p=\frac{c}{\sqrt{1-(f_c/f)^2}},\quad v_g=c\sqrt{1-(f_c/f)^2},\quad v_pv_g=c^2 $$
$$ \eta_{TE}=\frac{\eta}{\sqrt{1-(f_c/f)^2}}>\eta,\qquad \eta_{TM}=\eta\sqrt{1-(f_c/f)^2}<\eta $$
# Facts
- Hollow single-conductor guides carry **no TEM** mode. Lowest TM mode is TM₁₁.
- It behaves as a **high-pass filter**. Dominant: TE₁₀ (rectangular), TE₁₁ (circular).
- Circular TE₀₁: loss falls with frequency.
- Cavity resonator: closed guide with length $d=p\lambda_g/2$, very high Q.
- Dielectric guide: works by total internal reflection (optical fibre).
? 1 || The dominant mode of a rectangular waveguide with a > b is || TE₁₀ || TM₁₁ || TE₀₁ || TEM || Lowest cut-off frequency. ||
? 1 || A hollow waveguide behaves as a || high-pass filter || low-pass filter || band-stop filter || all-pass filter || Only f > f_c gets through. ||
? 1 || The mode that cannot exist in a hollow rectangular guide is || TEM || TE₁₀ || TM₁₁ || TE₂₀ || It needs a second conductor. ||
? 2 || A guide has a = 3 cm. The TE₁₀ cut-off frequency is || 5 GHz || 10 GHz || 2.5 GHz || 1 GHz || 3×10¹⁰/(2 × 3). ||
? 2 || A guide with f_c = 6 GHz works at 10 GHz. The group velocity is || 0.8c || 1.25c || 0.6c || c || √(1 − 0.36). ||
? 3 || At what ratio f/f_c is λ_g equal to 2λ? || 1.155 || 2 || 1.414 || 1.732 || 1 − (f_c/f)² = 1/4 → f/f_c = 2/√3. ||
? 3 || For the same guide and frequency the wave impedance of a TE mode is || greater than η || less than η || equal to η || zero || η divided by a number below 1. ||
+ The product of phase and group velocity in an air-filled guide is c².
+ The guide wavelength is longer than the free-space wavelength.
+ In TE modes the electric field has no component along the direction of travel.
+ The lowest TM mode in a rectangular guide is TM₁₁.
x TM₁₀ is a possible mode in a rectangular guide. => If m or n is zero, all TM fields vanish.
x Energy in a waveguide travels at the phase velocity. => It travels at the group velocity.
x The cut-off frequency falls when the wider side is made smaller. => f_c = c/2a, so it rises.
x Coaxial cable cannot carry TEM waves. => TEM is its normal mode.
a Waveguides are not used at low frequency. || The width of the guide must be more than half a wavelength. || A || At 50 MHz it would have to be 3 m wide.
m Structure / Dominant mode : Rectangular guide => TE₁₀ ; Circular guide => TE₁₁ ; Coaxial line => TEM ; Microstrip => Quasi-TEM

## em5 | Antennas | Gain, aperture, dipole, arrays, Friis, beamwidth | antenna,satellite | ant | Add elements to sharpen the beam, then steer it with phase alone. | friis,antgain,aperture
# Definitions
$$ G=\eta D,\quad A_e=\frac{G\lambda^2}{4\pi},\quad D\approx\frac{41253}{\theta_E\theta_H},\quad P_r=P_tG_tG_r\left(\frac{\lambda}{4\pi R}\right)^2 $$
- Far field starts at $2D^2/\lambda$. Reciprocity: same pattern for sending and receiving.
# Antennas to know
|Antenna|Radiation resistance|Directivity|
|Hertzian dipole|80π²(dl/λ)²|1.5 (1.76 dB)|
|Half-wave dipole|73 Ω|1.64 (2.15 dB)|
|Quarter-wave monopole|36.5 Ω|3.28 (5.16 dB)|
|Folded dipole|292 Ω|1.64|
|Parabolic dish|–|η(πD/λ)²|
- Yagi-Uda: driven element + reflector (longer) + directors (shorter). Log-periodic, helical (circular polarisation): wideband.
# Arrays
$$ \psi=\beta d\cos\theta+\alpha,\qquad \text{broadside: }\alpha=0,\qquad \text{end-fire: }\alpha=\pm\beta d $$
Pattern multiplication: total = element pattern × array factor.
? 1 || The radiation resistance of a half-wave dipole is about || 73 Ω || 36.5 Ω || 292 Ω || 50 Ω || || The quarter-wave monopole has half of it.
? 1 || In a Yagi-Uda antenna the reflector is || slightly longer than the driven element || shorter than the driven element || equal to the directors || fed by the transmitter || Longer → inductive → reflects. ||
? 1 || The directivity of an isotropic antenna is || 1 || 1.5 || 0 || 1.64 || 0 dB by definition. ||
? 2 || An antenna has a gain of 4π at λ = 0.1 m. Its effective aperture is || 0.01 m² || 0.1 m² || 1 m² || 0.001 m² || Gλ²/4π = λ². ||
? 2 || The distance between two antennas is doubled. The received power falls by || 6 dB || 3 dB || 12 dB || 2 dB || 1/R² law. ||
? 3 || The diameter of a parabolic dish is doubled at the same frequency. The gain rises by || 6 dB || 3 dB || 4 dB || 12 dB || G ∝ (D/λ)². ||
? 3 || An antenna has a radiation resistance of 72 Ω and a loss resistance of 8 Ω. Its efficiency is || 90 % || 80 % || 88.9 % || 72 % || 72/80. ||
+ The transmitting and receiving patterns of an antenna are the same.
+ A narrower beam means a higher directivity.
+ In a broadside array all elements are fed in phase.
+ A helical antenna in axial mode gives circular polarisation.
x An antenna with gain amplifies the power given to it. => It only concentrates it in some directions.
x The directors of a Yagi antenna are longer than the driven element. => They are shorter; the reflector is longer.
x A quarter-wave monopole over ground has the same directivity as a half-wave dipole. => It is doubled, since it radiates only in the upper half space.
x The gain of an antenna is always greater than its directivity. => G = ηD, so it is never greater.
a A folded dipole is used with a 300 Ω line. || Its impedance is about four times that of a simple half-wave dipole. || A ||
m Antenna / Use : Parabolic dish => Satellite link ; Yagi-Uda => TV reception ; Horn => Feed and gain standard ; Loop => Direction finding ; Helical => Circular polarisation

@@ ae
## ae1 | VLSI technology | Wafer, oxidation, lithography, diffusion, etching, packaging | vlsi,semicon | litho | Eight steps from bare wafer to a doped window. | yieldc
# From sand to chip
- **Czochralski** (cheap, large, some oxygen) and **float-zone** (purest) crystal growth.
- **Oxidation**: dry (slow, dense, for gates), wet (fast, for thick field oxide). 0.44 of the oxide thickness of silicon is consumed. Deal-Grove: thin ∝ t, thick ∝ √t.
- **Lithography**: positive resist: exposed part dissolves; negative: exposed part stays. Resolution $R=k_1\lambda/NA$; EUV 13.5 nm.
- **Diffusion** against **ion implantation**: implantation is low temperature, accurate dose, controlled depth, but needs annealing.
- **Etching**: wet = isotropic (undercut), dry/RIE = anisotropic (vertical walls).
- **Deposition**: CVD (polysilicon, nitride), PVD/sputtering (metals), epitaxy (single-crystal layer).
# Interconnect and packing
- Al → **Cu** (lower resistance, less electromigration, damascene process + CMP). Low-k dielectric cuts RC delay.
- Packages: DIP, QFP, BGA, flip-chip. Clean-room class = particles (≥ 0.5 µm) per cubic foot.
- Moore's law: transistors double about every two years.
$$ \text{yield}\approx e^{-AD} $$
? 1 || The process that transfers the pattern of a mask to the wafer is || photolithography || epitaxy || oxidation || sputtering || ||
? 1 || Copper has replaced aluminium in interconnects mainly because of its || lower resistivity || lower cost || lower density || higher melting point only || Less RC delay and better against electromigration. ||
? 1 || Gate oxide is usually grown by || dry oxidation || wet oxidation || electroplating || spin coating || Slow but dense and clean. ||
? 2 || A 100 nm oxide layer is grown on silicon. The silicon consumed is about || 44 nm || 100 nm || 56 nm || 22 nm || 0.44 × 100. ||
? 2 || The resolution of a lithography system improves when || wavelength falls and numerical aperture rises || wavelength rises || numerical aperture falls || k₁ rises || R = k₁λ/NA. ||
? 3 || After ion implantation the wafer is annealed to || repair crystal damage and activate dopants || grow oxide || remove photoresist || deposit metal || ||
+ Ion implantation gives better control of dose than diffusion.
+ Dry etching can give vertical side walls.
+ Chemical-mechanical polishing makes the wafer surface flat.
+ In positive photoresist the exposed area is removed by the developer.
x Wet etching is anisotropic. => Wet etching is mostly isotropic and causes undercut.
x Wet oxidation is slower than dry oxidation. => Wet is much faster.
x Float-zone silicon has more oxygen than Czochralski silicon. => It has much less, as there is no quartz crucible.
x Scaling down the feature size increases interconnect delay less than gate delay. => Gate delay falls while wire RC delay becomes dominant.
a Polysilicon gates are used in self-aligned MOS processes. || Polysilicon withstands the high temperature of the later steps. || A || The gate itself then masks the channel.
m Process / Purpose : CVD => Deposit thin films ; Ion implantation => Doping ; CMP => Planarisation ; RIE => Anisotropic etching ; Epitaxy => Grow crystal layer

## ae2 | VLSI design, FSM & testing | CMOS gates, power, MUX, ROM, PLA, Moore, Mealy, DFT | vlsi,mosfet,logic,pipe,ff | cmos | Sweep V_in: the current flows only while both transistors conduct. | cmospower,fsmff,elmore
# CMOS design
- n-input NAND or NOR needs **2n** transistors. NAND: nMOS in series, pMOS in parallel. NAND is preferred (series pMOS in NOR is slow, $\mu_n\approx2.5\mu_p$).
$$ P=\alpha CV_{DD}^2f+I_{sc}V_{DD}+I_{leak}V_{DD} $$
- **Pass transistor**: nMOS passes a weak 1, pMOS a weak 0. A transmission gate passes both well.
- Dynamic (domino) logic: fewer transistors, needs clock, monotonic inputs only.
# Programmable logic
|Device|AND array|OR array|
|PROM|fixed|programmable|
|PLA|programmable|programmable|
|PAL|programmable|fixed|
**FPGA**: look-up tables + flip-flops + routing. A $k$-input LUT makes any function of $k$ variables.
# State machines
- **Moore**: output depends on state only. **Mealy**: on state and input; fewer states, output one clock earlier. Detector of an $n$-bit pattern: Mealy $n$ states, Moore $n+1$.
# Testing
Stuck-at faults (s-a-0, s-a-1). **Controllability** and **observability**. DFT: scan path, **BIST** (LFSR generates patterns, MISR compresses), boundary scan (JTAG). $n$ lines have $2n$ single stuck-at faults.
? 1 || In a Moore machine the output depends on || present state only || input only || present state and input || next state only || || The Mealy output depends on both.
? 1 || The number of transistors in a 3-input static CMOS NAND gate is || 6 || 3 || 4 || 8 || 2 per input. ||
? 1 || A PLA has || both AND and OR arrays programmable || only AND programmable || only OR programmable || both fixed || || PAL: only AND. PROM: only OR.
? 2 || V_DD is reduced from 2 V to 1 V at the same C and f. The dynamic power becomes || one fourth || half || the same || double || P ∝ V². ||
? 2 || A sequence detector for a 4-bit pattern in Mealy form needs at least || 4 states || 5 states || 16 states || 2 states || Moore would need 5. ||
? 3 || An nMOS pass transistor with gate at V_DD passes a high level as || V_DD − V_T || V_DD || V_T || 0 || It switches off when V_GS falls to V_T. ||
? 3 || A circuit with 10 lines has how many single stuck-at faults? || 20 || 10 || 1024 || 100 || Each line stuck at 0 or 1. ||
+ A Mealy machine usually needs fewer states than the equivalent Moore machine.
+ Scan design makes the flip-flops of a circuit controllable and observable.
+ Dynamic power of CMOS is proportional to the square of the supply voltage.
+ An LFSR is used to generate test patterns in BIST.
x In a CMOS NAND gate the nMOS transistors are in parallel. => They are in series; the pMOS are in parallel.
x A PAL has a programmable OR array. => Its OR array is fixed.
x A transmission gate uses only one transistor. => It uses an nMOS and a pMOS in parallel.
x Mealy outputs are always synchronised with the clock. => They can change with the input at any time.
a NAND gates are preferred to NOR gates in CMOS. || NOR gates have slow pMOS transistors in series. || A ||
m Device / Array : PROM => Fixed AND, programmable OR ; PAL => Programmable AND, fixed OR ; PLA => Both programmable ; FPGA => Look-up tables

## ae3 | Digital signal processing | Discrete signals, z-transform, DFT, FFT, FIR, IIR | dsp,laplace,filter,signals | fir | More taps, smoother output and a longer delay. | fftmul,convlen,firdelay
# Discrete signals and systems
- Linear convolution length $=L+M-1$. Periodic only if $\omega_0/2\pi$ is rational: $N=2\pi k/\omega_0$.
- z-transform of $a^nu(n)$ is $\frac{z}{z-a}$, ROC $|z|>|a|$. **Stable** if the ROC contains the unit circle; **causal** if the ROC is outside the outermost pole.
# DFT and FFT
$$ X(k)=\sum_{n=0}^{N-1}x(n)e^{-j2\pi kn/N},\qquad \text{DFT: }N^2,\quad \text{FFT: }\frac N2\log_2N\ \text{complex multiplications} $$
- Frequency resolution $f_s/N$. Product of DFTs ↔ **circular** convolution. $X(0)=\sum x(n)$.
# Filters
|FIR|IIR|
|always stable, poles at the origin|may be unstable|
|exact linear phase possible|non-linear phase|
|higher order needed|lower order|
|window, frequency sampling|bilinear, impulse invariance|
- Linear phase: symmetrical $h(n)$, delay $(M-1)/2$.
- Windows: rectangular (narrow main lobe, side lobe −13 dB), Hann −31, Hamming −41, Blackman −57.
- Bilinear transform $s=\frac2T\frac{z-1}{z+1}$: no aliasing, but frequency warping $\Omega=\frac2T\tan\frac\omega2$.
? 1 || An FIR filter is always || stable || unstable || non-causal || recursive || All poles are at z = 0. ||
? 1 || A causal discrete system is stable if all poles are || inside the unit circle || outside the unit circle || on the unit circle || in the left half plane || Left half plane is for continuous time. ||
? 1 || The bilinear transform avoids || aliasing || frequency warping || quantisation || phase distortion || It maps the whole jΩ axis once. || Its price is warping.
? 2 || Complex multiplications in a 1024-point radix-2 FFT number || 5120 || 1 048 576 || 10240 || 1024 || 512 × 10. ||
? 2 || The linear convolution of sequences of length 5 and 4 has length || 8 || 9 || 20 || 5 || 5 + 4 − 1. ||
? 3 || x(n) = {1, 2, 3, 4}. The DFT value X(0) is || 10 || 1 || −2 || 4 || Sum of samples. || X(2) = 1 − 2 + 3 − 4 = −2.
? 3 || A signal sampled at 8 kHz is analysed with a 256-point DFT. The frequency resolution is || 31.25 Hz || 256 Hz || 8 Hz || 62.5 Hz || 8000/256. ||
+ A linear-phase FIR filter has a symmetric or antisymmetric impulse response.
+ The FFT is a fast method for computing the DFT; the result is the same.
+ Zero padding does not add new information to a signal.
+ The product of two DFTs corresponds to circular convolution.
x An IIR filter can have exact linear phase and be causal and stable. => Only FIR filters can do that exactly.
x The impulse invariance method is free of aliasing. => It suffers from aliasing, so it is not used for high-pass filters.
x The rectangular window has the smallest side lobes. => It has the largest side lobes but the narrowest main lobe.
x cos(0.3n) is a periodic discrete signal. => 0.3/2π is irrational, so it is not periodic.
a FIR filters are preferred for audio and data where wave shape matters. || They can have exactly linear phase. || A ||
m Window / Peak side lobe : Rectangular => −13 dB ; Hann => −31 dB ; Hamming => −41 dB ; Blackman => −57 dB

## ae4 | Microprocessors, microcontrollers & embedded systems | 8085, addressing, interrupts, DMA, 8255, 8051, RTOS | micro,cpu,ff,clock | cpu | Fetch, decode, execute, again and again. | memrange,tstate
# 8085 in one screen
- 8-bit data, 16-bit address (64 KB), 40 pins, +5 V. AD0–AD7 multiplexed; **ALE** separates address from data.
- Registers A, B, C, D, E, H, L, SP, PC. Flags: S, Z, AC, P, CY.
- Clock = crystal ÷ 2. Machine cycles: opcode fetch 4T, memory read/write 3T, I/O 3T.
|Interrupt|Vector|Notes|
|TRAP|0024H|highest priority, non-maskable, edge + level|
|RST 7.5|003CH|edge|
|RST 6.5|0034H|level|
|RST 5.5|002CH|level|
|INTR|supplied from outside|lowest, non-vectored|
- **DMA** uses HOLD and HLDA; the CPU floats its buses.
- Addressing modes: immediate (MVI), register (MOV), direct (LDA), indirect (MOV A,M), implied (CMA).
- Stack grows **down**. PUSH: SP − 2. CALL 18T, RET 10T.
# Support chips
8255 parallel ports, 8253/54 timer, 8259 interrupt controller, 8257/8237 DMA, 8251 serial (USART), 8279 keyboard and display.
# Microcontroller and embedded
- **8051**: 4 KB ROM, 128 B RAM, 32 I/O lines, two 16-bit timers, 5 interrupts, one UART. Machine cycle = 12 clocks.
- 8086: 16-bit, 20-bit address (1 MB), segment × 16 + offset, 6-byte queue.
- Real-time OS: **hard** (missed deadline = failure) and **soft**. Watchdog timer resets a hung system.
? 1 || The interrupt with the highest priority in 8085 is || TRAP || RST 7.5 || INTR || RST 5.5 || It is also non-maskable. ||
? 1 || The 8085 can address a memory of || 64 KB || 1 MB || 256 B || 4 KB || 2¹⁶. ||
? 1 || The function of ALE is to || separate the address from the multiplexed bus || enable interrupts || reset the CPU || select I/O || It latches A0–A7. ||
? 2 || An 8085 with a 6 MHz crystal executes an instruction of 7 T-states in about || 2.33 µs || 1.17 µs || 7 µs || 3.5 µs || Clock 3 MHz, T = 0.333 µs. || The crystal is divided by 2.
? 2 || In 8086 CS = 2000H and IP = 0100H. The physical address is || 20100H || 2100H || 02100H || 30000H || 2000H × 10H + 0100H. ||
? 3 || An 8 KB memory chip starts at address 2000H. Its last address is || 3FFFH || 2FFFH || 4000H || 27FFH || 8 KB = 2000H bytes; 2000 + 1FFF. ||
? 3 || In 8085, SP = 2400H. After PUSH B it is || 23FEH || 2402H || 23FFH || 2400H || Two bytes are stored below. ||
+ The stack pointer of 8085 is decremented when data is pushed.
+ DMA transfers data without passing it through the CPU registers.
+ TRAP cannot be disabled by the DI instruction.
+ An 8051 has on-chip RAM, ROM, timers and a serial port.
x INTR is a vectored interrupt. => It is non-vectored; the device must supply the RST or CALL code.
x The zero flag is set when the result is non-zero. => It is set when the result is zero.
x Memory-mapped I/O in 8085 allows only 256 ports. => That is I/O-mapped I/O. Memory-mapped I/O shares the 64 K space.
x MVI A, 05H uses direct addressing. => It is immediate addressing.
a The lower address bus of the 8085 is multiplexed with the data bus. || This reduces the number of pins. || A ||
m Chip / Function : 8255 => Parallel I/O ; 8259 => Interrupt control ; 8253 => Timer ; 8251 => Serial communication ; 8237 => DMA control

@@ ac
## ac1 | Computer & communication networks | OSI, TCP/IP, switching, security, packet scheduling | osi,mac,ip,tcp,crypto | osi | Each layer wraps the data in its own header. | txdelay,subnethosts
# OSI layers (top to bottom)
|Layer|Job|Examples|
|7 Application|user services|HTTP, DNS, SMTP|
|6 Presentation|format, encryption|TLS, JPEG|
|5 Session|dialogue control|RPC|
|4 Transport|end-to-end, ports|TCP, UDP|
|3 Network|routing, IP address|IP, ICMP, router|
|2 Data link|framing, MAC, errors|Ethernet, switch|
|1 Physical|bits|hub, cable|
# Switching
- **Circuit** (telephone): path reserved. **Datagram**: each packet alone. **Virtual circuit** (ATM: 53-byte cells, 48 + 5).
$$ \text{delay}=\frac{L}{R}+\frac dv+\text{queue}+\text{processing} $$
# Packet multiplexing and scheduling
FIFO, priority, round robin, **weighted fair queuing**. Traffic shaping: **leaky bucket** (constant output), **token bucket** (allows bursts).
# Security
Confidentiality (encryption), integrity (hash), authentication (signature). Symmetric: DES 56-bit, AES 128/192/256. Asymmetric: RSA. Firewall, IPsec, TLS.
? 1 || Routing is done by the || network layer || data link layer || transport layer || session layer || It uses logical (IP) addresses. ||
? 1 || The size of an ATM cell is || 53 bytes || 48 bytes || 64 bytes || 1500 bytes || 48 data + 5 header. ||
? 1 || Which device works at the physical layer? || Hub || Switch || Router || Gateway || It only repeats bits. ||
? 2 || A 1000-byte packet is sent on a 1 Mbps link. The transmission time is || 8 ms || 1 ms || 0.8 ms || 80 ms || 8000 bits / 10⁶. || Convert bytes to bits.
? 2 || The number of usable hosts in a /26 network is || 62 || 64 || 26 || 30 || 2⁶ − 2. ||
? 3 || Which traffic-shaping method allows short bursts? || Token bucket || Leaky bucket || FIFO || Stop-and-wait || Saved tokens can be spent at once. ||
+ TCP is connection oriented and UDP is connectionless.
+ A switch forwards frames using MAC addresses.
+ RSA is a public-key algorithm.
+ In circuit switching the path stays reserved even when nobody speaks.
x A router works at the data link layer. => It works at the network layer.
x AES is an asymmetric algorithm. => AES is symmetric; RSA is asymmetric.
x Port numbers belong to the network layer. => They belong to the transport layer.
x Packets of a datagram network always arrive in order. => They can take different paths and arrive out of order.
a Packet switching uses links more efficiently than circuit switching for data. || Computer traffic is bursty. || A ||
m Layer / Data unit : Transport => Segment ; Network => Packet ; Data link => Frame ; Physical => Bit

## ac2 | Cellular & mobile communication | Reuse, handoff, SIR, sectoring, GSM, Erlang | cellular,modul | cell | Choose N = 3, 4 or 7 and compare capacity with interference. | reuse,sir,erl
# Reuse
$$ N=i^2+ij+j^2,\quad \frac DR=\sqrt{3N},\quad SIR=\frac{(\sqrt{3N})^n}{i_0},\quad \text{channels per cell}=\frac{S}{N} $$
- Possible N: 1, 3, 4, 7, 9, 12, 13. Smaller N → more capacity, more co-channel interference.
- Improve capacity: **cell splitting**, **sectoring** (120°: interferers 6 → 2), microcells.
# Handoff
Hard (break before make: GSM), soft (make before break: CDMA). Guard channels protect handoffs.
# Propagation
Path loss exponent 2 (free space) to 4+ (city). Fading: slow (shadowing, log-normal), fast (multipath, Rayleigh without line of sight, Rician with it). Doppler $f_d=v/\lambda$.
# Systems
- GSM: 200 kHz carriers, 8 slots, 270.833 kbps, GMSK, TDMA/FDMA. 3G: WCDMA 5 MHz. 4G LTE: OFDMA down, SC-FDMA up. 5G NR: mmWave, massive MIMO.
- Traffic: $A=\lambda H$ Erlang. Erlang B: blocked calls lost. Erlang C: blocked calls wait.
? 1 || Which cluster size is NOT possible? || 5 || 3 || 4 || 7 || i² + ij + j² never gives 5. ||
? 1 || Soft handoff is a feature of || CDMA || GSM || FDMA systems || AMPS || All cells use the same frequency. ||
? 1 || The carrier spacing of GSM is || 200 kHz || 25 kHz || 1.25 MHz || 5 MHz || ||
? 2 || For N = 7 the co-channel reuse ratio D/R is about || 4.58 || 7 || 2.65 || 21 || √21. ||
? 2 || A system has 490 channels and N = 7. The channels per cell are || 70 || 490 || 3430 || 49 || 490/7. ||
? 2 || 30 calls per hour with an average of 4 minutes give a traffic of || 2 Erlang || 120 Erlang || 7.5 Erlang || 0.5 Erlang || 30 × 4/60. ||
? 3 || With N = 7, path-loss exponent 4 and 6 interferers, the SIR is about || 18.7 dB || 12 dB || 21 dB || 6 dB || 21²/6 = 73.5. ||
? 3 || A car moves at 30 m/s and the carrier is 900 MHz. The maximum Doppler shift is || 90 Hz || 30 Hz || 900 Hz || 9 Hz || λ = 1/3 m, so 30 × 3. ||
+ Cell splitting increases the capacity of a cellular system.
+ Rayleigh fading occurs when there is no line-of-sight path.
+ In CDMA all cells can use the same carrier frequency.
+ Sectoring reduces co-channel interference.
x Increasing the cluster size increases the capacity. => It lowers capacity and improves SIR.
x GSM uses only FDMA. => It uses FDMA with TDMA (8 slots).
x Erlang B assumes that blocked calls wait in a queue. => It assumes they are lost; Erlang C has the queue.
x The uplink of LTE uses OFDMA. => It uses SC-FDMA for a lower peak-to-average ratio.
a LTE uses SC-FDMA in the uplink. || SC-FDMA has a lower peak-to-average power ratio, which saves the phone battery. || A ||
m Generation / Main technology : 1G => Analog FDMA ; 2G GSM => TDMA ; 3G => WCDMA ; 4G => OFDMA ; 5G => Massive MIMO and mmWave

## ac3 | Microwave & satellite communication | Orbits, link budget, EIRP, transponder, klystron, radar | satellite,antenna,noise | sat | The GEO satellite keeps above the same red dot while the Earth turns. | fspl,eirp,radar
# Orbits
$$ T=2\pi\sqrt{\frac{r^3}{\mu}},\qquad v=\sqrt{\frac\mu r}\ (\text{GEO }3.07\ km/s),\qquad r_{GEO}=42\,164\ km $$
|Orbit|Height|Period|Use|
|LEO|500–1500 km|90–110 min|Iridium, Starlink|
|MEO|≈ 20 000 km|≈ 12 h|GPS|
|GEO|35 786 km|23 h 56 min|TV, INSAT/GSAT|
Three GEO satellites cover the Earth except the poles. One-way delay ≈ 120 ms (up only), ground-to-ground ≈ 250 ms.
# Link budget
$$ L_{fs}(dB)=92.44+20\log d_{km}+20\log f_{GHz},\quad EIRP=P_tG_t,\quad \frac CN=EIRP+\frac GT-L-10\log k-10\log B $$
Bands (up/down): C 6/4, Ku 14/12, Ka 30/20 GHz. Rain loss is serious above 10 GHz.
# Microwave devices
- **Klystron**: velocity modulation, narrow band. **Magnetron**: crossed field oscillator (oven, radar). **TWT**: wideband amplifier for satellites.
- Gunn diode: transferred electron (GaAs), negative resistance. IMPATT: avalanche + transit time, noisy, high power.
- Terrestrial line of sight: $d_{km}=4.12(\sqrt{h_t}+\sqrt{h_r})$ (h in m). Fresnel zone must be 60 % clear.
- Radar: $R_{max}\propto P^{1/4}$; $R_{unamb}=c/2f_{r}$.
? 1 || The height of a geostationary satellite is about || 36 000 km || 20 000 km || 1000 km || 42 000 km || || 42 164 km is the radius from the Earth's centre.
? 1 || The tube used as a wideband amplifier in satellites is the || travelling wave tube || magnetron || reflex klystron || triode || ||
? 1 || In satellite links the uplink frequency is || higher than the downlink || lower than the downlink || equal to the downlink || always 1 GHz || The ground station has the power to fight the larger loss. ||
? 2 || A transmitter gives 10 W to an antenna of 40 dB gain. The EIRP is || 50 dBW || 400 dBW || 40 dBW || 30 dBW || 10 dBW + 40 dB. ||
? 2 || To double the maximum range of a radar, transmitter power must become || 16 times || 4 times || 2 times || 8 times || R ∝ P^¼. ||
? 3 || A radar has a pulse repetition frequency of 1 kHz. Its maximum unambiguous range is || 150 km || 300 km || 1500 km || 75 km || c/(2 × 1000). ||
? 3 || Antennas of heights 100 m and 25 m have a radio line of sight of about || 61.8 km || 41.2 km || 20.6 km || 82.4 km || 4.12(10 + 5). ||
+ Free-space path loss increases by 6 dB when the frequency doubles.
+ Three geostationary satellites can cover most of the Earth.
+ A magnetron is a crossed-field device.
+ LEO satellites have less delay than GEO satellites.
x A geostationary satellite can be placed above Delhi. => It must be above the equator.
x GPS satellites are in geostationary orbit. => They are in medium Earth orbit.
x Rain attenuation is higher in the C band than in the Ku band. => It is higher in the Ku band.
x The Gunn diode has a p-n junction. => It is a bulk device made of n-type GaAs only.
a Polar regions are not served by geostationary satellites. || A geostationary satellite is seen below the horizon near the poles. || A ||
m Device / Principle : Klystron => Velocity modulation ; Gunn diode => Transferred electron effect ; IMPATT => Avalanche and transit time ; Magnetron => Crossed fields ; TWT => Slow-wave structure

## ac4 | Optical fibre communication | Numerical aperture, modes, loss, dispersion, link budget | optic,semicon | fiber | Tilt the ray past the acceptance angle and it escapes. | na,fibloss,vnum
# Guiding light
$$ NA=\sqrt{n_1^2-n_2^2}=n_1\sqrt{2\Delta}=\sin\theta_a,\qquad V=\frac{2\pi a}{\lambda}NA,\qquad \text{single mode: }V<2.405 $$
- Number of modes: step index $V^2/2$, graded index $V^2/4$.
|Fibre|Core|Dispersion|
|Single mode|8–10 µm|chromatic only|
|Multimode step|50–200 µm|intermodal, largest|
|Multimode graded|50/62.5 µm|much smaller|
# Loss and dispersion
- Rayleigh scattering ∝ 1/λ⁴ (dominant at short λ), OH absorption peak at 1383 nm, infrared absorption above 1.6 µm, bending loss.
- Windows: 850 nm (≈ 2.5 dB/km), **1310 nm** (0.35, zero dispersion), **1550 nm** (0.2, lowest loss).
$$ \alpha=\frac{10}{L}\log\frac{P_{in}}{P_{out}}\ dB/km,\qquad \sigma=D\cdot L\cdot\Delta\lambda,\qquad B_T\approx\frac{0.7}{\sigma_{total}} $$
# Link design
Power budget: transmitter power − (fibre + connector + splice loss + margin) ≥ receiver sensitivity. Rise-time budget checks speed. **EDFA** amplifies at 1550 nm (pump 980/1480 nm). **WDM**: many colours in one fibre.
? 1 || The lowest loss in silica fibre is at || 1550 nm || 850 nm || 1310 nm || 1383 nm || About 0.2 dB/km. || 1310 nm has zero dispersion.
? 1 || Single-mode fibre has no || intermodal dispersion || chromatic dispersion || attenuation || Rayleigh scattering || Only one path exists. ||
? 1 || Light is guided in a fibre by || total internal reflection || refraction only || diffraction || interference only || Core index is higher than cladding index. ||
? 2 || n₁ = 1.5 and n₂ = 1.4. The numerical aperture is about || 0.54 || 0.1 || 0.29 || 0.73 || √(2.25 − 1.96). ||
? 2 || 1 mW enters a 20 km fibre and 0.1 mW comes out. The loss is || 0.5 dB/km || 10 dB/km || 0.05 dB/km || 2 dB/km || 10 dB/20 km. ||
? 3 || A link has a transmitter of 0 dBm, receiver sensitivity −30 dBm, other losses and margin 10 dB, and fibre of 0.2 dB/km. The maximum length is || 100 km || 150 km || 200 km || 50 km || 20 dB/0.2. ||
? 3 || A step-index fibre has V = 20. The number of modes is about || 200 || 400 || 100 || 20 || V²/2. ||
+ Rayleigh scattering decreases as wavelength increases.
+ An EDFA amplifies light directly without electrical conversion.
+ Graded-index fibre reduces intermodal dispersion.
+ The core of a fibre has a higher refractive index than the cladding.
x Multimode fibre is preferred for long distance. => Single-mode fibre is; multimode suffers from intermodal dispersion.
x Optical fibre is affected by electromagnetic interference. => Glass is an insulator and light is not disturbed by EMI.
x Dispersion reduces the power of the signal. => Attenuation does; dispersion spreads pulses in time.
x The numerical aperture depends on the core diameter. => It depends only on the refractive indices.
a Long-distance systems use 1550 nm. || Fibre loss is lowest near 1550 nm and EDFAs work there. || A ||
m Wavelength / Feature : 850 nm => Short links, cheap sources ; 1310 nm => Zero dispersion ; 1383 nm => Water absorption peak ; 1550 nm => Lowest loss
`);

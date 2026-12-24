/* Foundation cards: "why do we even need this?" Used in the Why? tab and as pop-ups on every question.
   ## key | title | words that trigger it (regex, case-insensitive) | group | animation (optional)
   ? the brainstorm question   : simple answer   e everyday picture   t think deeper => answer */
window.BASICS_TXT = String.raw`
## charge | Voltage, current and charge | voltage|current|ohm's law|\bemf\b|potential | ece
? If a wire is full of electrons already, why does nothing happen until we connect a battery?
: **Charge** is the stuff, **current** is charge moving per second (1 A = 1 C/s), **voltage** is the push that makes it move. No push difference, no flow. Every circuit question is about who pushes, who resists and how much flows.
e Water tank: height = voltage, flow in the pipe = current, narrow pipe = resistance.
t A bird sits on a live 11 kV wire. Why is it safe? => Both feet are at almost the same voltage. No voltage *difference* across the bird, so no current through it.
## resistor | Resistor | resist(or|ance|ivity)|\bohm|Ω|voltage divider | ece
? A resistor wastes energy as heat. Why would anyone put one in a circuit on purpose?
: To **control**. It limits current (saves an LED from burning), divides voltage (sets a transistor's bias point), and turns a current into a voltage we can measure (V = IR). Without it, current would be decided by accident.
e A tap in a water pipe. It wastes pressure, but without it you cannot choose the flow.
t An LED needs 2 V and 10 mA, the battery gives 5 V. Which resistor? => It must drop 5 − 2 = 3 V at 10 mA, so R = 3/0.01 = 300 Ω.
## capacitor | Capacitor | capacit|\bRC\b|dielectric|farad|smoothing | ece | rc
? A battery already stores energy. Why do we need a capacitor?
: A capacitor stores **charge** on two plates and gives it back very quickly. Its voltage **cannot jump**, so it smooths ripple, creates time delays (with R), and holds a bit in DRAM. It blocks DC but passes AC because AC keeps charging and discharging it.
e A small bucket under a pulsing tap: water comes in bursts, leaves as a steady stream.
t Why does a capacitor pass AC if there is an insulator between the plates? => No charge crosses the gap. Charge rushes in and out of the plates each half-cycle, so current flows in the *wires*. Faster change → more current: X_C = 1/(2πfC).
## inductor | Inductor | induct(or|ance|ive)|\bcoil|henry|\bRL\b | ece
? A coil is just a bent wire. What does bending add?
: Each turn's magnetic field links the other turns, so the coil stores energy in a **magnetic field**. Its current **cannot jump**. It opposes change: blocks high frequency, passes DC. Used in filters, tuned circuits, motors and power supplies.
e A heavy flywheel: hard to start, hard to stop.
t Why do you see a spark when you switch off a motor? => The current wants to continue. The coil raises its voltage (v = L di/dt) until the air breaks down.
## reson | Resonance | resonan|quality factor|\bQ[- ]factor|tuned circuit|bandwidth of a series | ece | rlcres
? How does a radio pick one station out of hundreds arriving at the same antenna?
: L and C trade energy back and forth at one natural rate f₀ = 1/(2π√LC). At f₀ their reactances cancel, so that frequency gets through strongly and others do not. **Q** tells how choosy it is.
e Pushing a swing: small pushes at the right moment build a big motion.
t Can the capacitor voltage be larger than the supply voltage? => Yes. In series resonance V_C = Q × V_supply. Energy is stored over many cycles; nothing is created.
## semicon | Semiconductor and doping | semiconductor|doping|silicon|intrinsic|extrinsic|\bband ?gap|fermi|holes?\b|mobility | ece
? Copper conducts better and glass insulates better. Why is all electronics made of silicon?
: Because its conduction can be **controlled**. Add one atom in ten million (doping), or apply a voltage or light, and conductivity changes a thousand times. Group V atoms give spare electrons (n-type), group III atoms give holes (p-type). It also grows its own perfect insulator, SiO₂.
e A road with a gate that you can open, versus an always-open road (metal) or a wall (insulator).
t Heating a metal raises its resistance. Why does heating a semiconductor lower it? => Heat frees new electron-hole pairs. The gain in carriers beats the extra collisions.
## pn | p-n junction | p-?n junction|depletion|built-in potential|barrier|diffusion|reverse bias|forward bias | ece | pn
? What happens the instant p-type touches n-type?
: Electrons and holes near the border diffuse across and cancel, leaving fixed ions behind. These ions build a field, the **barrier** (≈ 0.7 V in Si), that stops further flow. Forward bias lowers the barrier; reverse bias raises it. This one-way behaviour is the base of every device.
e A hill between two villages. Forward bias digs the hill down, reverse bias makes it taller.
t Can you light a bulb from the 0.7 V built-in potential? => No. The metal contacts have their own contact potentials that cancel it exactly. No net voltage at the terminals.
## diode | Diode | diode|rectif|clipper|clamper|zener|ripple | ece | diodeiv
? Mains supply is AC but your phone needs DC. What can turn a two-way flow into a one-way flow?
: A **diode**: a one-way valve for current. It conducts when p is about 0.7 V above n and blocks otherwise. Uses: rectifier (AC → DC), clipper, clamper, protection, and logic. A **Zener** is made to work in breakdown and holds a fixed voltage.
e A bicycle-tube valve: air goes in, not out.
t Why four diodes in a bridge when one already gives DC? => One diode throws away half of each cycle. Four use both halves: double the average output and ripple at 2f, which is easier to filter.
## bjt | Transistor (BJT) | transistor|\bBJT|collector|emitter|\bbase current|amplif|common[- ]emitter | ece | loadline
? Your voice makes a few millivolts in a microphone. How can that drive a loudspeaker?
: A **transistor** lets a tiny base current control a collector current 50–300 times larger (I_C = βI_B). The energy comes from the supply; the signal only steers it. Use it half-open and it is an **amplifier**; fully open or closed and it is a **switch**.
e A finger on a tap: little effort controls a big water flow. The water comes from the tank, not from your finger.
t Why is the base thin and lightly doped? => So that electrons from the emitter cross it before recombining. More reach the collector, so β is large.
## mosfet | MOSFET | MOSFET|\bMOS\b|CMOS|\bFET|JFET|gate voltage|threshold voltage|channel length|pinch | ece | mosch
? The BJT already amplifies. Why did the whole world move to MOSFETs?
: A MOSFET is controlled by gate **voltage** through an insulator, so it draws almost no input current. It is tiny, easy to pack in billions, and in CMOS pairs uses power mainly while switching. That is why processors do not melt.
e A sluice gate moved by a magnet from outside: you never touch the water.
t If a gate takes no current, why does a processor get hot? => Each switching charges and discharges tiny capacitances: P = CV²f. Billions of them at GHz add up.
## bias | Biasing and Q-point | bias|operating point|q-point|load line|thermal runaway|stability factor | ece | loadline
? Why feed DC into an amplifier when we only want to amplify AC?
: A transistor conducts one way only. DC **biasing** parks it at a middle point (Q-point) so the AC signal can swing up and down without hitting cut-off or saturation.
e Standing in the middle of a room before you start dancing, not against the wall.
t Why is a voltage divider with an emitter resistor preferred? => If β or temperature rises, I_E rises, the emitter voltage rises, V_BE falls and pulls I_C back. Self-correcting.
## opamp | Op-amp | op-?amp|operational amplifier|virtual (ground|short)|CMRR|slew rate|schmitt|comparator | ece | opamp
? Why build an amplifier with gain 100 000 and then throw most of it away with feedback?
: Because with huge gain and **negative feedback**, the result depends only on resistor ratios, not on the messy transistor inside. One chip becomes an amplifier, adder, integrator, filter or comparator just by changing a few outside parts.
e A strict teacher (feedback) with a very strong student (gain): the result is exactly what was asked.
t What is a "virtual ground"? => With feedback the op-amp moves its output until both inputs match. If + is grounded, − also sits at 0 V though it is not connected to ground.
## feedback | Feedback | feedback|closed[- ]loop|open[- ]loop|barkhausen | ece | feedbk
? How does an AC keep the room at 24 °C even when more people walk in?
: It measures the output and compares it with what you wanted. **Negative feedback** corrects errors: stable gain, wide bandwidth, less distortion, at the price of less gain. **Positive feedback** pushes further the same way: oscillators and Schmitt triggers.
e Riding a bicycle: you keep correcting without thinking.
t Can negative feedback become unstable? => Yes. If the loop delays the signal by 180° more, the correction arrives at the wrong time and adds instead of subtracting.
## osc | Oscillator | oscillat|wien|colpitts|hartley|crystal osc|555|multivibrator | ece | osc
? A clock ticks and a radio transmits with no input signal. Where does the wave come from?
: From noise plus positive feedback. An amplifier feeds a frequency-selective part of its own output back in phase. If loop gain is exactly 1 at one frequency, that frequency keeps going forever, powered by the DC supply.
e The howl when a microphone comes too close to its speaker.
t Why use a quartz crystal? => Its Q is thousands of times higher than an LC circuit, so the frequency hardly drifts.
## filter | Filter | filter|cut-?off freq|low-?pass|high-?pass|band-?pass|butterworth | ece | fir
? You record a lecture with a fan humming. How can a circuit remove the hum but keep the voice?
: They live at different **frequencies**. A filter passes a chosen range and weakens the rest, because the impedance of C and L depends on frequency. In DSP we do the same with multiply-and-add on samples.
e A sieve for frequencies.
t Why can no real filter cut off like a wall? => A perfect wall needs an infinitely long response that starts before the input arrives. That is not causal.
## logic | Logic gates and Boolean algebra | logic gate|boolean|\bNAND|\bNOR\b|\bXOR|k-?map|minterm|karnaugh|de morgan | ece cse | fulladd
? Why do computers use only 0 and 1 when ten digits would carry more?
: Two levels are easy to tell apart even with noise. A slightly damaged 1 is still a 1. Gates (AND, OR, NOT) combine these levels, and enough gates can add, compare and decide. NAND alone can build everything, so factories need only one perfect part.
e A light switch: ON or OFF is clear across the room; "37 % bright" is not.
t Why simplify with a K-map if the output is the same? => Fewer gates → less area, less power, less delay.
## combi | Multiplexer, decoder, adder | multiplex|decoder|encoder|adder|\bMUX\b|combinational | ece cse | fulladd
? Eight signals must share one wire. Who decides which one goes?
: A **multiplexer**: select bits choose one input. A **decoder** does the reverse and turns on one of many lines (that is how one memory chip is picked). An **adder** is XOR for the sum, AND for the carry. Combinational circuits have no memory: output depends only on the present input.
e Railway points: the same track, a lever chooses the route.
t Why is a ripple-carry adder slow? => The last stage must wait for the carry to pass through every earlier stage. Carry-lookahead computes carries in parallel.
## ff | Flip-flop and register | flip-?flop|latch|register|sequential|shift reg|race[- ]around|setup time | ece cse | dff
? A gate forgets the moment its input goes. How does a circuit remember?
: Feed a gate's output back to its input and it holds itself: a **latch**. Add a clock and it changes only at the tick: a **flip-flop**, one bit. Put 8, 32 or 64 side by side and you have a **register**, the fastest memory in a computer, sitting inside the CPU so the ALU never waits for slow RAM.
e Register = the pan in your hand. Cache = kitchen shelf. RAM = store room. Disk = market.
t If registers are the fastest, why not make all memory from them? => Each bit needs several transistors and every extra register makes selection slower. Large and fast do not go together.
## counter | Counter | counter|modulus|\bmod-|ring counter|johnson | ece cse | counter
? How does a digital watch turn 32 768 ticks a second into exactly one second?
: Chain flip-flops so that each toggles at half the rate of the one before. 15 of them divide 32 768 = 2¹⁵ down to 1 Hz. Counters count events, divide frequency and make addresses.
e A car's odometer: each wheel moves once for a full turn of the previous one.
t Why are synchronous counters preferred at high speed? => In a ripple counter the change travels stage by stage. In a synchronous one all flip-flops change together, so there is one delay only.
## clock | Clock | clock (freq|signal|rate|period|cycle)|\bclocked|rising edge|\bGHz\b | ece cse | dff
? Why must a processor have a heartbeat at all?
: Signals arrive at gates at slightly different times. The clock says "look now", after everything has settled. The slowest path between two registers decides the fastest clock.
e A drummer in a rowing boat keeps all oars together.
t Why can't we just keep raising the clock? => Heat (P ∝ f) and the slowest path. Hence more cores instead of more GHz.
## adc | ADC and DAC | \bADC|\bDAC|A/D|D/A|quanti[sz]|resolution|successive approx|flash (type|conv) | ece | sar
? The world is smooth, a computer knows only numbers. How do they talk?
: An **ADC** samples a voltage and rounds it to the nearest of 2ⁿ levels. A **DAC** turns the number back into a voltage. More bits → finer steps; faster sampling → faster signals can be caught.
e Measuring height with a ruler: you must round to the nearest mark.
t Why isn't the fastest type (flash) used everywhere? => n bits need 2ⁿ − 1 comparators. 10 bits would need 1023 of them.
## measure | Error, accuracy, precision | accurac|precision|systematic|limiting error|standard deviation|resolution of|calibrat | ece | darts
? Your weighing machine shows 70.0 kg five times in a row. Is it right?
: It is **precise** (repeats well) but maybe not **accurate** (close to truth). Systematic error shifts every reading the same way: fix it by calibration. Random error scatters readings: reduce it by averaging.
e Darts: tightly grouped but off the bullseye = precise, not accurate.
t Does averaging 1000 readings remove a zero error? => No. Every reading carries the same shift.
## transducer | Sensor / transducer | transducer|sensor|strain gauge|LVDT|thermocouple|thermistor|RTD|piezo | ece | lvdt
? A computer cannot feel heat or pressure. How does it know?
: A **transducer** changes a physical quantity into an electrical one: temperature → resistance (RTD) or voltage (thermocouple), stretch → resistance (strain gauge), position → AC voltage (LVDT), force → charge (piezo).
e Your skin: it turns touch into nerve signals.
t Why put a strain gauge in a Wheatstone bridge? => Its resistance changes by less than 1 %. The bridge cancels the big constant part and leaves only the change.
## crystal | Crystal structure | crystal|lattice|unit cell|\bBCC|\bFCC|packing|miller|coordination|dislocation|vacanc | ece | lattice
? Diamond and pencil lead are both pure carbon. Why is one the hardest thing and the other so soft?
: **Arrangement.** How atoms are stacked decides strength, conduction and melting point. A crystal repeats one small box (the unit cell) again and again. Defects in that order are not always bad: doping and hardening use them.
e The same bricks can make a wall or a loose pile.
t Why are FCC metals like copper and gold easy to draw into wires? => They have many close-packed planes that slide over each other without breaking.
## magnet | Magnetic materials | magnet|hystere|ferrite|ferro|\bcore loss|eddy|permeab|curie | ece | bh
? Iron sticks to a magnet, copper does not. Both have electrons that spin. Why?
: In iron, neighbouring spins line up by themselves in **domains**. An outside field turns whole domains, giving a huge effect. In copper the spins cancel. Some iron stays magnetised afterwards: this lag is **hysteresis**, and its loop area is energy lost as heat each cycle.
e A crowd that turns together when one person shouts, versus a crowd where nobody listens.
t Why are transformer cores made of thin sheets? => A solid core would let the changing flux drive large circulating (eddy) currents. Thin insulated sheets break their path; loss ∝ thickness².
## superc | Superconductor | supercond|meissner|critical temp|cooper | ece | superc
? What if a current could flow for years with no battery?
: Below a critical temperature some materials have exactly zero DC resistance and push out magnetic field (Meissner effect). Limits: critical temperature, field and current. Cross any one and it becomes normal.
e Skating on perfect ice, until the ice melts.
t Is a superconductor the same as a perfect conductor? => No. A perfect conductor would keep any flux that was already inside. A superconductor throws it out.
## nano | Nanomaterial | nano|quantum dot|sinter|graphene | ece
? Gold is yellow. Why is gold powder at 20 nm red?
: At nano size, most atoms are on the **surface** and electrons are squeezed, so colour, melting point, strength and reactivity change with size. Size becomes a design knob.
e A sugar cube dissolves slowly, the same sugar as powder dissolves at once: more surface.
t Why does a smaller quantum dot glow bluer? => Tighter confinement widens the energy gap, so the photon has more energy.
## xfmr | Transformer | transformer|turns ratio|\bcopper loss|iron loss | ece | xfmr
? Power stations send electricity at 400 000 V, your socket gives 230 V. Why the trouble?
: For the same power, higher voltage means lower current, and line loss is I²R. 100 times the voltage → 10 000 times less loss. A **transformer** changes voltage using a shared changing magnetic flux, with no moving part. It needs AC; steady DC makes no changing flux.
e Gears on a bicycle: swap speed for force, power stays the same.
t What happens if you connect 230 V DC to a transformer? => No back EMF, only the tiny winding resistance limits the current. It burns.
## motor | Motors and generators | \bmotor|generator|armature|\bslip\b|synchronous (speed|motor|gen|machine)|induction m|back emf|rotating magnetic|alternator | ece | rmf
? The rotor of an induction motor has no wire connected to it. What turns it?
: Three-phase currents make a **rotating magnetic field** in the stator. It sweeps past the rotor bars, induces current in them, and drags them along. The rotor must stay slightly slower (slip) or nothing would be induced.
e Stirring tea: the leaves follow the spoon, always a little behind.
t Why is it called "asynchronous"? => If it ever reached the field's speed, relative motion, induced current and torque would all be zero, so it slows again.
## acpow | Power factor | power factor|reactive|\bkVA|apparent power|phasor|\brms\b | ece | phasor
? Two factories use the same kW. Why does one pay a penalty?
: Coils borrow energy and return it every cycle. That extra current does no work but heats the wires. **Power factor** = cos φ = real ÷ apparent power. Adding capacitors supplies this borrowed energy locally.
e Beer glass: liquid = real power, foam = reactive power, glass size = kVA.
t Why RMS and not average? => The average of a sine is zero, yet it heats a wire. RMS is the DC value that gives the same heat.
## battery | Batteries and power sources | batter|\bcell capacity|lead[- ]acid|lithium|solar cell|photovolt|nuclear|hydro|wind turbine|thermal power | ece | solar
? Why can't we just store grid electricity in a big box?
: AC cannot be stored directly. A **battery** stores it as chemistry: two electrodes that want to exchange electrons, forced to do it through your circuit. Plants convert other energy (falling water, steam, wind, light) into electricity as it is needed.
e A dam holds water high; a battery holds electrons "high".
t A 100 Ah battery gives 10 A for 10 h. Does it give 100 A for 1 h? => Less than 1 h. Fast discharge wastes more inside the battery.
## network | Circuit theorems | thevenin|norton|superposition|maximum power|\bKCL|\bKVL|kirchhoff|mesh|nodal|two-port|network graph|\btree\b.*branch|star-?delta|wye | ece | bridge
? A circuit has 50 parts and you care about one resistor. Must you solve everything each time?
: No. **Thevenin** says all the rest behaves like one voltage source and one resistor. KCL (charge is not lost) and KVL (energy is not lost) are the only two laws; every theorem is a shortcut built from them.
e You judge a shop by price and speed, not by its supply chain.
t Why does maximum power reach the load at only 50 % efficiency? => At R_L = R_th both get equal voltage, so half the power is lost inside. Fine for antennas, bad for power lines.
## transient | Transient and time constant | transient|time constant|\bRC circuit|\bRL circuit|t = 0|steady state of|initial (cond|value|curr) | ece | rc
? Why does a fan take seconds to reach full speed, and a phone screen fade instead of snapping?
: Stored energy cannot change in zero time. Moving from one steady state to another takes a **time constant** τ (RC or L/R). After τ, 63 % is done; after 5τ, more than 99 %.
e Filling a bucket from a tap whose flow weakens as the level rises.
t Just after switching, what do C and L look like? => An uncharged C is a short circuit (voltage stays 0). An L with no current is an open circuit (current stays 0).
## laplace | Laplace and Fourier transforms | laplace|fourier|transfer function|s-?domain|z-?transform|\bpole|frequency domain|spectrum | ece | fourier
? Differential equations are hard. Is there a language where they become simple algebra?
: Yes. **Fourier** describes a signal by which frequencies it contains. **Laplace** adds growing and decaying waves, so derivative becomes "multiply by s". Solve with algebra, then translate back. Poles tell you how the system behaves on its own.
e A music sheet: notes (frequencies) instead of air pressure at each instant.
t Why do poles in the right half plane mean unstable? => A pole at s = +a gives e^(+at), which grows without limit.
## signals | Sampling | sampl|nyquist rate|alias|\bPCM|pulse code | ece | alias
? A video is only 25 photos a second. Why does it look continuous, and why do wheels sometimes turn backwards?
: If you sample faster than **twice the highest frequency**, nothing is lost and the signal can be rebuilt. Sample slower and high frequencies pretend to be low ones: **aliasing**. The backward wheel is aliasing.
e Checking a clock once every 55 minutes: the hand seems to move backwards.
t Why does a CD use 44.1 kHz? => We hear up to 20 kHz. 2 × 20 = 40, plus room for a real filter.
## modul | Modulation | modulat|\bAM\b|\bFM\b|carrier|sideband|\bASK|\bFSK|\bPSK|QAM|\bSSB|\bDSB|superhet | ece | am
? Why not connect the microphone straight to the antenna?
: An antenna must be about λ/4 long. At 3 kHz that is 25 km! Also, all speakers would overlap. So we put the voice onto a high-frequency **carrier** by changing its amplitude, frequency or phase: small antenna, separate channels, less noise.
e A letter needs a truck. The letter is the message, the truck is the carrier.
t Why is FM radio clearer than AM? => Noise mostly changes amplitude. FM carries no information in amplitude, so the receiver clips it away. The price is more bandwidth.
## noise | Noise and SNR | noise|\bSNR|\bdB\b|decibel|white noise|friis | ece | qam
? You raise the volume of a weak station and the hiss gets louder too. Why can't we amplify our way out?
: Heat shakes electrons in every resistor: noise power = kTB. An amplifier boosts signal **and** noise, and adds its own. What matters is the ratio SNR, and the first amplifier decides it (Friis).
e Reading a faint photocopy: enlarging it enlarges the dirt too.
t Why do radio telescopes cool their first amplifier? => Lower T → less thermal noise exactly where the signal is weakest.
## info | Information and entropy | entropy|information (rate|content|theory)|channel capacity|shannon|huffman|source coding | ece | noise
? "The sun rose today" and "it snowed in Mumbai today". Which message tells you more?
: The surprising one. Information = −log₂(probability) bits. **Entropy** is the average surprise and the smallest number of bits needed per symbol. **Capacity** C = B log₂(1+S/N) is the fastest error-free rate a channel allows.
e Guess-who game: the best question splits the people half and half, giving 1 bit.
t Can clever coding beat Shannon's capacity? => No. Codes can only come close. Above C, errors are certain.
## control | Control system | control system|steady[- ]state error|transient response|overshoot|damping|settling|rise time|type[- ]?[012] | ece | step2
? A lift must stop exactly at your floor, quickly, without bouncing. Who balances speed and comfort?
: The control system. **Damping** decides: too little and it overshoots and rings, too much and it is slow. Critical damping is the fastest without overshoot. Adding integration (higher type) removes the final error.
e Closing a door with a good door-closer: quick, no slam.
t Why not just use very high gain? => Error falls, but the response gets oscillatory and may go unstable.
## stab | Stability | stabil|routh|root loc|nyquist (plot|crit)|\bbode|gain margin|phase margin|encircle | ece | rlocus
? Why did the Tacoma bridge shake itself to pieces in an ordinary wind?
: Its response grew instead of dying. A system is **stable** if every bounded input gives a bounded output, which means all closed-loop poles are in the left half plane. Routh counts bad poles without solving, root locus shows them moving with gain, Bode and Nyquist show how much margin is left.
e A ball in a bowl returns; a ball on a hill runs away.
t What does phase margin protect you from? => Extra delay in the loop. It is how much more lag you can accept before the feedback turns positive.
## pid | PID and compensators | \bPID|\bPI\b|\bPD\b|compensator|lead[- ](lag|net|comp)|lag (net|comp)|integral control|derivative | ece | pid
? Driving to a stop line: what are you looking at to decide how hard to brake?
: Three things. **P**: how far off am I now. **I**: how long have I been off (removes the last bit of error). **D**: how fast am I closing in (prevents overshoot). Lead compensator ≈ PD (speed), lag ≈ PI (accuracy).
e Filling a glass: fast at first (P), slow as it nears the top (D), last drops to the line (I).
t Why is D rarely used alone? => It reacts only to change. A constant error gives zero output. It also amplifies noise.
## emw | Electromagnetic wave | maxwell|electromagnetic|plane wave|skin depth|poynting|intrinsic imped|displacement current|polari[sz]ation of (a|the) wave | ece | emwave
? Light crosses empty space with nothing to wave in. What is waving?
: A changing electric field makes a magnetic field (Maxwell's displacement current), and a changing magnetic field makes an electric field (Faraday). The two keep creating each other and run away at c = 1/√(μ₀ε₀).
e Two people leapfrogging forever.
t Why does your phone lose signal in a lift? => Metal walls. Fields die within a skin depth, a few micrometres at GHz.
## vector | Gradient, divergence, curl | gradient|divergence|\bcurl|gauss|stokes|vector (calculus|field) | ece
? How can one symbol say "there is a source here" and another "it is spinning here"?
: **Gradient**: the steepest uphill direction. **Divergence**: how much flows out of a point (charge → ∇·D = ρ). **Curl**: how much it swirls (changing B → ∇×E). Maxwell needs only these.
e River: a spring has divergence, a whirlpool has curl.
t Why is ∇·B = 0? => No single magnetic pole has ever been found. Field lines always close.
## tline | Transmission line | transmission line|characteristic imped|\bVSWR|\bSWR|reflection coeff|smith chart|\bstub|quarter[- ]wave|matching | ece | swr
? A plain wire works in your house. Why does the TV cable need "75 Ω" written on it?
: When the wire is longer than about λ/10, the voltage is different along it: it carries **waves**. If the load does not equal the line's own impedance Z₀, part of the wave reflects, making standing waves, loss and ghosts. Matching stops this.
e A wave on a rope tied to a wall comes back. Tied to a similar rope, it continues.
t Does a 50 Ω cable measure 50 Ω on a multimeter? => No, it shows open circuit. 50 Ω is the ratio V/I of a travelling wave, √(L/C).
## wguide | Waveguide | waveguide|\bTE10|TE₁₀|cut-?off (freq|wave)|dominant mode|group velocity|cavity | ece | wguide
? Above a few GHz, engineers throw away the centre conductor and use a hollow pipe. Why?
: Current crowds on the thin inner wire and wastes power, and the dielectric heats up. A **waveguide** guides the field by bouncing it between walls. It only fits waves short enough: λ < 2a for the first mode. Below **cut-off** nothing passes.
e Shouting through a pipe: high notes go through, very low ones do not fit.
t Phase velocity in a guide is more than c. Does that break relativity? => No. Energy travels at group velocity, below c, and v_p·v_g = c².
## antenna | Antenna | antenna|dipole|directivity|radiation (pattern|resist)|beam ?width|\barray|effective aperture | ece | ant
? A wire carries AC in your wall and radiates almost nothing. What turns a wire into an antenna?
: Accelerating charge radiates, but in a pair of wires the two fields cancel. Bend the wires apart to about half a wavelength and the fields add and leave. An antenna does not create power, it **focuses** it: that focus is its gain.
e A torch reflector: same bulb, brighter in one direction.
t Can a passive antenna have 20 dB gain with no battery? => Yes. Gain is concentration compared with an all-direction radiator.
## vlsi | IC fabrication and VLSI | lithograph|VLSI|fabricat|oxidation|etching|\bwafer|ion implant|\bchip\b|integrated circuit|interconnect|\bFPGA|\bPLA|\btest(ing|ability) | ece | litho
? How do you wire up ten billion transistors when nobody can hold even one?
: You **print** them. Light through a mask draws the pattern on a light-sensitive layer, chemicals remove what is not needed, and dopants go in through the openings. Repeat layer by layer. A whole wafer is made at once, so each transistor costs almost nothing.
e Screen-printing a T-shirt, colour after colour.
t Why must chips be made in a cleaner room than a hospital theatre? => One dust grain is hundreds of times larger than a transistor and kills the chip.
## dsp | Digital filter and DFT | \bFIR|\bIIR|\bDFT|\bFFT|discrete[- ]time|digital filter|convol|impulse response|window | ece | fir
? If you know how a hall echoes one clap, can you predict how it sounds with an orchestra?
: Yes. That echo is the **impulse response**. Any signal is a row of small claps, so the output is the sum of shifted echoes: **convolution**. FIR filters use only inputs (always stable). IIR filters also reuse old outputs (cheaper, can be unstable).
e Dropping pebbles in water: the ripples simply add.
t Why was the FFT a revolution? => 1024 points: DFT needs about a million multiplications, FFT about 5 000.
## micro | Microprocessor and microcontroller | microprocess|microcontrol|8085|8086|8051|interrupt|\bDMA|embedded|\bALE\b|instruction set|addressing mode | ece cse | cpu
? A washing machine and a supercomputer both have a processor. What is different?
: A **microprocessor** is only the brain; memory and I/O are outside. A **microcontroller** has brain, RAM, ROM, timers and ports on one chip: cheap, small, low power. An **interrupt** lets a device call the CPU instead of the CPU asking again and again.
e Interrupt = doorbell. Polling = opening the door every minute to check.
t Why does DMA exist if the CPU can copy data itself? => The CPU would spend several instructions on every byte. DMA copies whole blocks while the CPU does useful work.
## cellular | Cellular and mobile network | cellular|handoff|hand-?over|frequency reuse|\bGSM|\bCDMA|\bTDMA|\bFDMA|\bOFDM|\bLTE|erlang|multiple access | ece | cell
? India has a billion phones and only a few hundred MHz of spectrum. How do they all fit?
: By **reuse**. Divide the land into small cells, give neighbours different frequencies, and repeat the set far away. Smaller cells → more reuse → more users. When you move, the network hands you to the next cell.
e Many families can use the word "Dad" at the same time because their houses are apart.
t Why do cities have more towers than villages though the area is smaller? => Capacity, not range. Each cell serves only so many calls, so crowded places need more cells.
## satellite | Satellite and link budget | satellite|geostation|transponder|uplink|\bEIRP|path loss|link (budget|calc)|\bLEO|\bGEO|microwave (link|tube)|magnetron|klystron | ece | sat
? Why doesn't a TV satellite fall down, and why does your dish never need to move?
: It is falling, but sideways so fast that it misses the Earth. At 35 786 km one orbit takes 24 hours, the same as the Earth's turn, so it seems fixed. The signal spreads as 1/d², so every dB of power, gain and loss is added in a **link budget**.
e Swing a stone on a string: speed keeps it out, the string (gravity) keeps it in.
t Why is uplink frequency higher than downlink? => Loss grows with frequency. The ground station can afford more power; the satellite cannot.
## optic | Optical fibre and optoelectronics | optical fib|fib(re|er)[- ]optic|numerical aperture|\bLED|laser|photodiode|\bAPD|total internal|optoelectr|dispersion | ece | fiber
? How can glass thinner than a hair carry the whole internet of a city?
: Light is at 200 THz, so even a small slice of it is huge bandwidth. **Total internal reflection** keeps it inside: the core has a slightly higher index than the cladding. Loss is only 0.2 dB/km at 1550 nm, so repeaters can be 100 km apart.
e A water slide with high walls: you cannot leave, you just go along.
t Why does single-mode fibre go further than multimode? => Only one path, so no pulse spreading from paths of different length.
## binary | Binary and number systems | binary|hexadecimal|octal|two'?s complement|2'?s complement|\bBCD|gray code|floating[- ]point|IEEE 754|number system | cse ece | twos
? How does a machine that knows only 0 and 1 write −5, or 3.14?
: By agreement. **Two's complement** lets one adder do both + and −: −5 is "invert 5 and add 1". **Floating point** is scientific notation in binary: sign, exponent, fraction. Hex is only a short way for humans to write bits, 4 at a time.
e A car odometer turned back one step from 0000 shows 9999: that is "−1".
t Why does 0.1 + 0.2 not equal 0.3 in most languages? => 0.1 has no finite binary form, like 1/3 in decimal. It is stored rounded.
## cpu | CPU and instruction cycle | \bCPU|\bALU|program counter|control unit|instruction (cycle|format)|\bRISC|\bCISC|\bCPI\b|\bMIPS|micro-?program|hardwired | cse ece | cpu
? A CPU only adds, moves and compares. How does that become a movie?
: By doing billions of tiny steps a second. Each cycle: **fetch** the instruction the program counter points to, **decode** it, **execute** it, move on. The program is just numbers in memory; change the numbers and the same machine does another job.
e A cook who can follow only one line of a recipe at a time, but a billion lines a second.
t What made computers general-purpose? => Storing the program in memory like data (von Neumann). Before that, a new job meant rewiring.
## cache | Cache and memory hierarchy | cache|hit ratio|miss|memory hierarchy|locality|write[- ](back|through)|access time | cse ece | cachemap
? The CPU needs data in 1 ns, RAM answers in 100 ns. Must it wait 99 % of the time?
: No, because programs reuse the same things (**locality**). A small fast **cache** keeps recent blocks. With 95 % hits the average is close to cache speed at nearly RAM price.
e You keep daily spices on the counter, not in the store room.
t Why does looping over a 2-D array row by row run faster in C? => Rows are contiguous. One miss loads a whole block, the next elements are free hits.
## pipe | Pipelining | pipelin|hazard|\bstall|throughput|branch predict | cse ece | pipe
? One laundry load takes wash, dry and fold. Do you wait for folding before washing the next?
: No, you overlap. A **pipeline** splits an instruction into stages so that several are in progress. One instruction still takes the same time, but one finishes **every cycle**. Hazards (needing a result that is not ready, or a branch) cause stalls.
e Assembly line in a car factory.
t Why not 100 stages? => Register delay between stages adds up, and each wrong branch throws away a longer queue.
## process | Process and thread | process(es)?\b(?! of)|thread|context switch|\bPCB\b|scheduling|round robin|\bFCFS|\bSJF|turnaround|waiting time | cse | gantt
? Your laptop has 8 cores but 200 programs are "running". How?
: The OS gives each a tiny slice of time and switches so fast that you do not notice. A **process** is a program in action with its own memory. A **thread** is a path inside it that shares that memory. **Scheduling** chooses who runs next.
e A chess master playing 20 boards, one move each.
t Why is a thread switch cheaper than a process switch? => Same address space, so page tables and TLB stay valid. Only registers and stack change.
## sync | Synchronisation and deadlock | semaphore|mutex|critical section|race condition|deadlock|banker|mutual exclusion|monitor | cse | deadlock
? Two people withdraw ₹1000 from the same account at the same second. What can go wrong?
: Both read 1000, both approve, and the bank loses money: a **race condition**. A **lock** lets one in at a time. But locks can trap: A holds 1 and wants 2, B holds 2 and wants 1. Nobody moves: **deadlock**.
e A single-lane bridge with cars entering from both ends.
t What is the simplest way to prevent deadlock? => Number the resources and always take them in increasing order. A circle becomes impossible.
## vmem | Virtual memory and paging | virtual memory|\bpag(e|ing)|\bTLB|segmentation|thrashing|\bLRU|page fault|belady|frame | cse ece | pagerep
? A game needs 20 GB, your laptop has 8 GB of RAM. Why does it still run?
: Each program sees its own large pretend memory. The OS cuts it into **pages**, keeps the active ones in RAM and the rest on disk. The page table translates; the **TLB** remembers recent translations. A missing page causes a **page fault**.
e Desk and cupboard: only the books you are using are on the desk.
t What happens when too many programs are open? => **Thrashing**: every page needed was just thrown out, so the disk works and the CPU waits.
## file | Files and disks | file system|inode|disk|\bseek|\bFAT\b|\bRAID|directory|contiguous alloc | cse ece | disk
? A disk is only numbered blocks. Where do "folders" come from?
: From the **file system**: a set of tables that says which blocks belong to which name. Deleting a file usually only removes the entry; that is why data can be recovered. On a spinning disk, moving the arm is the slowest part, so the order of requests matters.
e Library: books are on shelves by number, the catalogue gives the meaning.
t Why does an SSD not need disk scheduling like SCAN? => It has no arm. Every block costs the same to reach.
## db | Database, keys and SQL | database|\bSQL|\bkey\b|candidate key|relational|\bER\b|\bjoin|\btuple|primary key|foreign key|\bDBMS|schema | cse ece
? You can keep everything in Excel. Why did anyone invent a DBMS?
: Because 10 000 people must read and write **at the same time**, data must survive a power cut, and rules ("no two students with the same roll number") must hold always. A **key** identifies a row; a **foreign key** connects tables.
e Excel is a personal diary. A DBMS is a bank with counters, guards and records.
t Why is a name a bad primary key? => Names repeat and change. A key must be unique, never null and stable.
## norm | Normalisation | normali[sz]|\bBCNF|\b[123]NF|functional depend|redundan|anomal|lossless|closure | cse ece
? A table stores the department phone number with every student. What is wrong with that?
: The phone is stored 500 times. Change it once and 499 copies are wrong; remove the last student and the phone is lost. **Normalisation** splits tables so that each fact is stored once: every column depends on the key, the whole key and nothing but the key.
e One family address on the fridge, not in everyone's separate notebook.
t Why do big websites sometimes de-normalise? => Joins cost time. They accept repeated data to read faster.
## txn | Transactions and ACID | transaction|\bACID|serializ|\b2PL|two-?phase|concurrency|\bcommit|rollback|dirty read | cse ece | xact
? You transfer ₹500. Money leaves your account and the power fails. Is it gone?
: Not with a **transaction**: all steps happen or none (**A**tomic). Rules still hold (**C**onsistent), others do not see half-done work (**I**solated), and finished work survives a crash (**D**urable).
e A wedding contract: both sign or nothing is valid.
t Why not simply run transactions one after another? => It would be correct but slow. Serializable schedules give the same result while overlapping.
## btree | Index and B+ tree | \bindex(ing|es)?\b|\bB\+? ?-?tree|hashing|\bhash | cse | btree
? How does a database find one row in a billion in a few milliseconds?
: With an **index**, like the one at the back of a book. A **B+ tree** has hundreds of children per node, so a billion keys need only 4 or 5 levels, that is 4 or 5 disk reads. Leaves are linked for range queries. **Hashing** jumps straight to the place but cannot do ranges.
e Phone directory: open near the middle, then nearer, never page by page.
t Why not index every column? => Every insert must update every index. Reads get faster, writes slower.
## osi | Network layers | \bOSI|\blayer|protocol|encapsul|\brouter|\bswitch\b|\bhub\b|gateway|datagram|packet | cse ece | osi
? WhatsApp works over Wi-Fi, 4G or cable without being rewritten. How?
: **Layers.** Each layer does one job and only talks to its neighbours. Change the bottom and the top never knows. Physical: bits. Data link: neighbour to neighbour. Network: across the world (IP). Transport: program to program (TCP/UDP). Application: meaning.
e Posting a parcel: you write the address, you do not choose the truck.
t Why does data need both a MAC and an IP address? => IP is the final destination and stays the same. MAC is the next hop and changes at every router.
## mac | Errors and shared media | \bCSMA|\bCRC|hamming|parity|\baloha|ethernet|token|sliding window|go-?back|selective repeat|stop[- ]and[- ]wait|error (detect|correct) | cse ece | csma
? Ten people in a dark room want to talk. What rule stops chaos?
: Listen before you speak (**carrier sense**), stop if two start together (**collision detect**), wait a random time, try again. For damage on the way, send extra check bits: parity and **CRC** detect errors, **Hamming** can also correct them.
e Polite dinner talk.
t Why can't Wi-Fi detect collisions like Ethernet? => Its own transmission drowns everything else at its antenna. So it avoids collisions (CSMA/CA) and waits for an ACK.
## ip | IP addressing and routing | \bIP\b|subnet|\bIPv[46]|routing|\bOSPF|\bRIP\b|\bBGP|\bNAT\b|\bCIDR|\bARP\b|\bTTL | cse ece | subnet
? How does a packet from Patna find one laptop in Tokyo in 0.1 s, when no router knows the full map?
: The address has two parts: **network** and **host**, like PIN code and house number. Each router only decides the next hop by the longest matching prefix. The mask says where the split is.
e Post offices sort by PIN code first, by house at the end.
t Why does a packet carry a TTL? => If routers disagree it could circle for ever. TTL falls by 1 each hop; at 0 it is dropped.
## tcp | TCP and UDP | \bTCP|\bUDP|handshake|congestion|port number|\bHTTP|\bDNS|\bACK|retransmi | cse ece | tcpwin
? The internet loses packets every second. Why do your downloads never have holes?
: **TCP** numbers every byte, waits for acknowledgements, resends what is lost and slows down when the network is crowded. **UDP** just sends: no waiting, no guarantee, good for live video, games and DNS.
e TCP = registered post with receipt. UDP = shouting across the road.
t Why does a video call prefer UDP? => A frame that arrives 2 s late is useless. Better to skip it than to wait.
## crypto | Security and encryption | encrypt|\bRSA|public key|cryptograph|digital signature|firewall|authentic|security|malware | cse ece
? How can you send a secret card number to a shop you never met, with strangers listening?
: **Public-key** cryptography: anyone can lock with the shop's public key, only the shop's private key opens it. It is slow, so it is used once to agree on a fast shared (symmetric) key. A **signature** works the other way round: sign with private, check with public.
e An open padlock that you hand to everyone: they can close it, only you can open it.
t Is hashing the same as encryption? => No. A hash cannot be reversed. It proves that data did not change; it does not hide it for later reading.
## prog | Programming languages | compiler|interpreter|call by|pass by|scope|object[- ]oriented|polymorph|inherit|encapsulat|pointer|recurs|\bstack frame|assembler|linker | cse ece | stackcall
? A CPU understands only numbers. Who turns "a = b + c" into them?
: A **compiler** translates the whole program first (C); an **interpreter** goes line by line (Python). A **variable** is a name for a memory place; a **pointer** stores the address of one. Each function call gets its own frame on the stack, so recursion works.
e Compiler = a translated book. Interpreter = a live translator at your side.
t Why does recursion without a base case crash? => Every call adds a frame. The stack has a limit: stack overflow.
## arr | Arrays and lists | \barray|linked list|contiguous|prefix sum|two[- ]pointer|sliding window tech | cse | twoptr
? You need the 500th item. Why is it instant in an array and slow in a linked list?
: An array is one straight row: address = start + i × size, so you **calculate** and jump. A list is a chain of notes, each telling where the next one is; you must follow all of them. But inserting in a list changes two pointers, in an array everything shifts.
e Numbered cinema seats versus a treasure hunt.
t Why are arrays often faster even for the same Big-O? => Neighbours sit together, so the cache loads several at once.
## stackq | Stack and queue | \bstack\b|\bqueue|\bLIFO|\bFIFO|postfix|\bpush|\bpop | cse
? How does the "Undo" button know which action to reverse?
: The last thing done must be undone first: **LIFO**, a **stack**. When fairness matters, first come first served: **FIFO**, a **queue** (printer, CPU ready list). The rule for removal is the whole idea.
e Stack of plates versus ticket line.
t Which one does recursion use, and which one BFS? => Recursion and DFS use a stack. BFS uses a queue.
## tree | Trees and heaps | binary (search )?tree|\bBST|\bAVL|\bheap|\btrie|traversal|inorder|preorder | cse
? How does a phone book of a million names find you in 20 steps?
: Each step throws away half. A **binary search tree** keeps smaller left, larger right. If it becomes a straight line, the magic is lost, so AVL trees rebalance. A **heap** only promises that the biggest (or smallest) is on top: perfect for priority queues.
e Guessing a number from 1 to 1000 with "higher/lower": 10 guesses.
t Inorder traversal of a BST gives what? => Sorted order.
## graph | Graphs | \bgraph|\bBFS|\bDFS|dijkstra|spanning tree|kruskal|\bprim|shortest path|topological|bellman | cse
? What do Google Maps, Facebook friends and course prerequisites have in common?
: All are dots joined by lines. **BFS** spreads out ring by ring (fewest steps), **DFS** goes deep and returns, **Dijkstra** finds the cheapest path when costs are not negative, an **MST** connects everybody with least wire.
e Ripples in a pond (BFS) versus exploring a maze with a thread (DFS).
t Why does Dijkstra fail with a negative edge? => It fixes a node's distance as final. A later negative edge could have made it smaller.
## bigo | Complexity and Big-O | \bO\(|asymptotic|complexity|recurrence|master theorem|worst case|NP-?|θ\(|Θ\( | cse
? One program is slow on an old PC, another on a new PC. How do we compare the *ideas* fairly?
: Count how the work **grows** with input size n and ignore the machine. Double n: O(n) doubles, O(n²) becomes 4 times, O(log n) adds one step. For large n growth beats any constant.
e Reading a book page by page (n) versus using the index (log n).
t Is O(n²) always slower than O(n log n)? => Not for small n. Insertion sort beats merge sort on about 20 items, so real libraries mix them.
## algo | Algorithm design ideas | greedy|dynamic prog|divide[- ]and[- ]conquer|knapsack|\bsort|binary search|memoi[sz]|huffman|backtrack | cse
? Making ₹30 change from coins 25, 10, 1: taking the biggest first gives 25+1+1+1+1+1. Is that best?
: No: 10+10+10. **Greedy** takes the best step now and is right only when local best = global best. **Dynamic programming** solves small cases once and reuses them. **Divide and conquer** splits, solves, joins.
e Greedy = always take the road that looks shortest now. DP = check the map.
t What two signs tell you to use DP? => Same subproblems repeat, and the best answer is made of best answers to parts.
`;

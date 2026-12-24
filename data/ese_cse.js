/* Core CS for ESE (Paper II: Computer Organization & Architecture, OS, databases, networks, languages).
   Shown in both tabs. The last part adds ESE-style statements to the older DSA and Algorithms chapters (%% id). */
(window.ESE_TXT = window.ESE_TXT || []).push(String.raw`
@@ coa
## co1 | Data representation & number systems | Complements, overflow, IEEE 754, codes | binary,logic | twos | Watch the wheel: one step past +7 lands on −8. That is overflow. | baseconv,twoscomp,ieee
# Fixed point
|n bits|Range|
|Unsigned|0 … 2ⁿ − 1|
|Sign-magnitude, 1's complement|−(2ⁿ⁻¹ − 1) … +(2ⁿ⁻¹ − 1), two zeros|
|2's complement|−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1, one zero|
- 2's complement = invert and add 1. Shortcut: copy from the right up to and including the first 1, invert the rest.
- **Overflow** when carry into the sign bit ≠ carry out of it. Two numbers of opposite sign never overflow in addition.
# Floating point (IEEE 754)
$$ (-1)^s\times1.f\times2^{e-bias},\qquad \text{single: }1+8+23,\ bias\ 127;\quad \text{double: }1+11+52,\ bias\ 1023 $$
- e = 0, f = 0 → zero. e = 255, f = 0 → infinity. e = 255, f ≠ 0 → NaN. e = 0, f ≠ 0 → denormal.
# Codes
ASCII 7 bits, EBCDIC 8, Unicode. BCD wastes 6 of 16 codes. Parity finds an odd number of errors. Hamming distance $d$: detects $d-1$, corrects $\lfloor(d-1)/2\rfloor$ errors.
? 1 || The range of an 8-bit 2's complement number is || −128 to +127 || −127 to +127 || 0 to 255 || −128 to +128 || −2⁷ to 2⁷ − 1. ||
? 1 || The bias of the exponent in IEEE single precision is || 127 || 128 || 1023 || 255 || ||
? 1 || The 2's complement of 01101000 is || 10011000 || 10010111 || 10011001 || 11101000 || Keep 1000, invert the rest. ||
? 2 || The decimal value of the 2's complement number 11110110 is || −10 || −9 || 246 || −118 || Complement: 00001010 = 10. ||
? 2 || (2F)₁₆ in decimal is || 47 || 32 || 215 || 42 || 2 × 16 + 15. ||
? 3 || To correct two errors the minimum Hamming distance of a code must be || 5 || 3 || 4 || 2 || 2t + 1. ||
? 3 || The IEEE single precision pattern 0 10000010 01000…0 stands for || 10 || 5 || 8 || 1.25 || e = 130 − 127 = 3; 1.01₂ × 8 = 1.25 × 8. ||
+ In 2's complement there is only one representation of zero.
+ Adding a positive and a negative number can never cause overflow.
+ A single parity bit can detect any odd number of bit errors.
+ One hexadecimal digit stands for four bits.
x Sign-magnitude has a single zero. => It has +0 and −0.
x A single parity bit can correct one error. => It only detects; it cannot tell which bit.
x 0.1 can be stored exactly in binary floating point. => Its binary form repeats for ever, so it is rounded.
x Overflow is shown by the carry out of the sign bit alone in 2's complement. => It is the XOR of the carries into and out of the sign bit.
a Computers use 2's complement for signed integers. || The same adder circuit works for addition and subtraction. || A ||
m Code / Property : Gray => One bit changes ; Excess-3 => Self-complementing ; BCD => Decimal digits ; ASCII => 7-bit characters ; Hamming => Error correcting

## co2 | CPU, instructions & addressing modes | Registers, instruction cycle, RISC, CISC, control unit, CPI | cpu,ff,clock,micro | cpu | Follow one ADD instruction through the registers. | cpi,instrbits
# Inside the CPU
- **PC** next address, **IR** current instruction, **MAR** address to memory, **MDR/MBR** data to and from memory, **AC**, **SP**, flags.
- Fetch: MAR ← PC; MDR ← M[MAR]; IR ← MDR; PC ← PC + 1.
$$ T_{CPU}=\frac{IC\times CPI}{f},\qquad MIPS=\frac{f}{CPI\times10^6},\qquad \text{Amdahl: }S=\frac{1}{(1-p)+p/n} $$
# Addressing modes
|Mode|Operand is|Use|
|Immediate|in the instruction|constants, no memory access|
|Register|in a register|fastest|
|Direct|at the given address|1 memory access|
|Indirect|address of the address|pointers, 2 accesses|
|Indexed|base + index|arrays|
|Relative|PC + offset|branches, relocatable code|
|Auto-increment|address in register, then +1|stacks, loops|
# RISC and CISC, control unit
|RISC|CISC|
|few, fixed-length instructions|many, variable length|
|load/store only touch memory|any instruction may|
|many registers, hardwired control|fewer registers, micro-programmed|
- **Hardwired**: fast, hard to change. **Micro-programmed**: flexible, slower. Horizontal microcode: wide word, parallel; vertical: encoded, short.
? 1 || The register that holds the address of the next instruction is the || program counter || instruction register || accumulator || stack pointer || ||
? 1 || In immediate addressing the operand is || in the instruction itself || in a register || at an address in memory || on the stack || No extra memory access. ||
? 1 || The mode most suitable for relocatable branches is || PC-relative || immediate || direct || register || Only the distance is stored. ||
? 2 || A program of 10⁶ instructions has CPI 2 on a 500 MHz processor. It runs in || 4 ms || 2 ms || 1 ms || 0.25 ms || 2×10⁶/5×10⁸. ||
? 2 || 80 % of a program is made 4 times faster. The total speed-up is || 2.5 || 4 || 3.2 || 1.25 || 1/(0.2 + 0.2). ||
? 3 || An instruction is 32 bits with 64 opcodes and 32 registers in a 3-register format. Bits left over are || 11 || 5 || 6 || 17 || 32 − 6 − 15. ||
? 3 || Hardwired control is preferred in RISC because it is || faster || easier to change || cheaper to modify || slower but larger || Simple fixed-format instructions suit it. ||
+ The program counter is updated during the fetch cycle.
+ RISC processors access memory only by load and store instructions.
+ A micro-programmed control unit is easier to modify than a hardwired one.
+ Indirect addressing needs more memory accesses than direct addressing.
x CISC instructions all have the same length. => RISC has fixed length; CISC length varies.
x The instruction register holds the address of the operand. => It holds the instruction being executed.
x A higher clock rate always means a faster computer. => Time also depends on instruction count and CPI.
x In register addressing the operand is in main memory. => It is in a CPU register.
a Register operands are faster than memory operands. || Registers are inside the CPU. || A ||
m Register / Holds : PC => Next instruction address ; IR => Current instruction ; MAR => Memory address ; MDR => Memory data ; SP => Top of stack address

## co3 | Memory hierarchy & cache | Locality, mapping, replacement, write policy, average access time | cache,cpu,ff | cachemap | Blocks 0 and 8 use the same line and keep throwing each other out. | amat,cachebits,hitr
# Hierarchy
Registers → L1 → L2 → L3 → RAM → SSD → disk → tape. Going down: bigger, slower, cheaper per bit. Works because of **temporal** and **spatial** locality.
$$ T_{avg}=h\,T_c+(1-h)(T_c+T_m)=T_c+(1-h)T_m $$
# Mapping
|Mapping|Block goes to|Address fields|Remarks|
|Direct|line = block mod lines|tag, line, offset|simple, conflict misses|
|k-way set|set = block mod sets|tag, set, offset|balance|
|Fully associative|any line|tag, offset|fewest conflicts, costly|
- offset = log₂(block size), index = log₂(sets), tag = the rest.
- Misses (3 C): compulsory, capacity, conflict.
# Write policy
- **Write-through**: cache and memory together, simple, more traffic. **Write-back**: memory only when the block is replaced, needs a dirty bit.
- Interleaving: consecutive words in different banks for faster block transfer.
? 1 || A cache works well because of || locality of reference || large size || low cost || non-volatility || Programs reuse nearby data soon. ||
? 1 || A dirty bit is used with || write-back caches || write-through caches || ROM || registers || It marks a block changed only in the cache. ||
? 1 || Conflict misses are greatest in || direct mapping || 4-way set associative mapping || fully associative mapping || registers || Each block has only one possible place. ||
? 2 || Cache access is 10 ns, memory 100 ns and hit ratio 0.9 (memory is accessed after a miss). The average time is || 20 ns || 19 ns || 100 ns || 55 ns || 10 + 0.1 × 100. || With simultaneous access it would be 19 ns.
? 2 || A direct-mapped cache of 16 KB has 32-byte blocks. The number of lines is || 512 || 256 || 1024 || 16 || 2¹⁴/2⁵. ||
? 3 || With 32-bit addresses, a 16 KB direct-mapped cache and 32-byte blocks, the tag has || 18 bits || 9 bits || 14 bits || 23 bits || 32 − 9 − 5. ||
? 3 || A 4-way set associative cache has 128 lines. Memory block 100 maps to set || 4 || 100 || 25 || 36 || 32 sets; 100 mod 32. ||
+ In a fully associative cache a block can be placed in any line.
+ A larger block size uses spatial locality better, up to a limit.
+ A write-through cache keeps main memory always up to date.
+ Set-associative mapping is a compromise between direct and fully associative mapping.
x Direct mapping needs a replacement algorithm. => There is only one possible line, so no choice is needed.
x Cache memory is made of DRAM. => It is made of SRAM.
x Increasing associativity increases conflict misses. => It reduces them.
x Main memory is faster than cache. => Cache is faster and smaller.
a Cache memory is placed between the CPU and main memory. || The CPU is much faster than main memory. || A ||
m Miss / Cause : Compulsory => First access to a block ; Capacity => Cache too small ; Conflict => Blocks share a line ; Coherence => Other core changed data

## co4 | Pipelining & I/O organisation | Hazards, speed-up, interrupts, DMA, buses | pipe,cpu,micro | pipe | Switch the stall on. One wait slides every later instruction by a cycle. | pipespeed,pipecyc
# Pipelining
$$ \text{cycles}=k+(n-1)+\text{stalls},\qquad S=\frac{nk}{k+n-1}\to k,\qquad CPI=1+\text{stalls per instruction} $$
|Hazard|Reason|Cure|
|Structural|same hardware wanted twice|more units, split caches|
|Data (RAW)|result not ready|forwarding, stall, reorder|
|Control|branch|prediction, delayed branch|
- RAW is a true dependency. WAR and WAW are name dependencies, removed by register renaming.
- Clock period = slowest stage + latch delay.
# I/O methods
|Method|Who moves data|CPU|
|Programmed (polling)|CPU|busy waiting|
|Interrupt-driven|CPU, when called|free between items|
|DMA|DMA controller|free during a block|
- Interrupt priority: daisy chain or priority encoder. Vectored: device gives the address.
- DMA modes: burst, **cycle stealing**, transparent.
- Memory-mapped I/O: same instructions as memory. Isolated I/O: IN and OUT.
- Flynn: SISD, SIMD (vector, GPU), MISD, MIMD (multicore).
? 1 || The ideal speed-up of a k-stage pipeline is || k || k² || 2k || log k || One instruction finishes per cycle. ||
? 1 || A branch instruction causes a || control hazard || structural hazard || data hazard || memory hazard || The next address is not yet known. ||
? 1 || The fastest way to move a large block between disk and memory is || DMA || programmed I/O || interrupt-driven I/O || polling || The CPU does not handle each byte. ||
? 2 || 100 instructions on a 5-stage pipeline without stalls take || 104 cycles || 500 cycles || 105 cycles || 100 cycles || 5 + 99. ||
? 2 || Stage delays are 5, 6, 11 and 8 ns with a latch delay of 1 ns. The clock period is || 12 ns || 11 ns || 30 ns || 31 ns || Slowest stage + latch. ||
? 3 || 20 % of instructions are branches and each costs 2 stall cycles. The CPI is || 1.4 || 1.2 || 2 || 3 || 1 + 0.2 × 2. ||
? 3 || ADD R1,R2,R3 followed by SUB R4,R1,R5 has a || RAW hazard || WAR hazard || WAW hazard || structural hazard || SUB reads R1 before ADD has written it. ||
+ Pipelining increases throughput but not the speed of a single instruction.
+ Operand forwarding reduces stalls due to data hazards.
+ In cycle stealing, the DMA controller takes the bus for one cycle at a time.
+ In memory-mapped I/O, ordinary memory instructions can access devices.
x Pipelining reduces the time needed to complete one instruction. => It slightly increases it because of latch delay.
x WAR hazards are true data dependencies. => RAW is the true dependency.
x Polling uses CPU time better than interrupts for slow devices. => Polling wastes CPU time.
x The clock of a pipeline is set by the average stage delay. => By the slowest stage.
a Register renaming removes WAR and WAW hazards. || These hazards come only from reusing names, not from real data flow. || A ||
m Flynn class / Example : SISD => Classic single processor ; SIMD => GPU, vector processor ; MIMD => Multicore computer ; MISD => Rare, fault-tolerant systems

@@ os
## os1 | Processes, threads & CPU scheduling | States, PCB, context switch, FCFS, SJF, RR | process,cpu | gantt | Change the quantum. Large turns into FCFS; small gives quick turns but many switches. | rrwait,sjfwait
# Process
- Program = passive file. **Process** = program in execution: code, data, heap, stack, PCB.
- States: new → ready → running → waiting → ready … → terminated.
- **Thread**: shares code, data and files; own stack, registers and PC. Kernel threads can run on many cores; if a user thread blocks, the whole process may block.
- fork() called $n$ times in a row creates $2^n-1$ new processes.
# Times
$$ TAT=\text{completion}-\text{arrival},\qquad WT=TAT-\text{burst},\qquad \text{response}=\text{first run}-\text{arrival} $$
# Algorithms
|Algorithm|Preemptive|Remember|
|FCFS|no|convoy effect|
|SJF|no|least average waiting time|
|SRTF|yes|preemptive SJF, best average|
|Priority|both|starvation → ageing|
|Round robin|yes|good response, quantum matters|
|Multilevel feedback|yes|moves processes between queues|
? 1 || The scheduling algorithm with minimum average waiting time for jobs that arrive together is || SJF || FCFS || round robin || priority || Short jobs delay fewer others. ||
? 1 || Starvation in priority scheduling is cured by || ageing || swapping || paging || spooling || Priority rises with waiting time. ||
? 1 || Threads of the same process do NOT share || the stack || the code || global data || open files || Each thread has its own function calls. ||
? 2 || Three jobs with bursts 24, 3 and 3 arrive together and run FCFS in that order. The average waiting time is || 17 || 3 || 10 || 27 || (0 + 24 + 27)/3. || In SJF order it is only 3.
? 2 || The statement fork(); fork(); fork(); makes in total (including the parent) || 8 processes || 3 processes || 4 processes || 7 processes || 2³. || New ones: 7.
? 3 || Round robin with a very large quantum behaves as || FCFS || SJF || SRTF || priority scheduling || Every job finishes in its first turn. ||
? 3 || A process moves from running to ready when || its time slice ends || it asks for I/O || it finishes || its I/O completes || || I/O request → waiting; I/O completion → ready from waiting.
+ A context switch saves the state of the running process in its PCB.
+ Round robin is suitable for time-sharing systems.
+ SRTF can cause starvation of long processes.
+ Switching between threads of a process is cheaper than switching between processes.
x FCFS is a preemptive algorithm. => It is non-preemptive.
x A process can go directly from waiting to running. => It must first become ready.
x A smaller quantum always improves throughput. => Too many context switches waste CPU time.
x User-level threads of one process run on many cores without kernel help. => The kernel sees only one process, so they share one core.
a SJF is hard to use in practice for short-term scheduling. || The length of the next CPU burst is not known in advance. || A ||
m Scheduler / Role : Long-term => Admits jobs to memory ; Short-term => Gives the CPU ; Medium-term => Swaps out and in ; Dispatcher => Does the context switch

## os2 | Synchronisation & deadlock | Critical section, semaphores, Coffman conditions, Banker's algorithm | sync,process | deadlock | Four steps to a deadlock, and the fifth shows the cure: a fixed order. | semval,deadres
# Critical section
Needs: **mutual exclusion**, **progress**, **bounded waiting**. Peterson's solution works for two processes. Hardware: test-and-set, swap.
# Semaphore
- wait(S): S−−, block if S < 0. signal(S): S++, wake one if S ≤ 0. If S is negative, |S| processes are waiting.
- Binary (mutex) for exclusion, counting for several copies. Classic problems: producer-consumer (mutex, empty = n, full = 0), readers-writers, dining philosophers.
- Wrong order of two wait() calls can cause deadlock.
# Deadlock: all four must hold
**Mutual exclusion, hold and wait, no preemption, circular wait.**
|Strategy|Idea|
|Prevention|break one of the four|
|Avoidance|Banker's algorithm, stay in a safe state|
|Detection + recovery|find cycle, kill or roll back|
|Ignore|"ostrich", used by most desktop systems|
- Resource graph: single instance: cycle ⇔ deadlock. Several instances: a cycle is necessary but not sufficient.
$$ \text{No deadlock with }m\text{ copies and }n\text{ processes each needing }k\text{ if }\ m\ge n(k-1)+1 $$
? 1 || Which of these is NOT a necessary condition of deadlock? || Preemption || Mutual exclusion || Hold and wait || Circular wait || The condition is "no preemption". ||
? 1 || Banker's algorithm is used for deadlock || avoidance || prevention || detection || recovery || It grants a request only if the state stays safe. ||
? 1 || The part of a program that uses shared data is the || critical section || remainder section || kernel || monitor queue || ||
? 2 || A semaphore is 7. After 20 wait and 15 signal operations it is || 2 || 42 || 12 || −2 || 7 − 20 + 15. ||
? 2 || 3 processes each need up to 2 copies of a resource. The minimum number of copies to be free of deadlock is || 4 || 3 || 6 || 5 || 3 × 1 + 1. ||
? 3 || A resource allocation graph with several instances per type has a cycle. Then || deadlock may or may not exist || deadlock surely exists || deadlock cannot exist || the system is safe || Another copy may be released. ||
? 3 || In producer-consumer, the producer calls wait(mutex) before wait(empty) with the buffer full. This can cause || deadlock || starvation only || overflow || nothing wrong || It sleeps holding mutex, so the consumer cannot enter. ||
+ An unsafe state is not necessarily a deadlock state.
+ Ordering resources and requesting them in increasing order prevents circular wait.
+ A counting semaphore can control access to several copies of a resource.
+ Bounded waiting means that no process waits for ever to enter its critical section.
x Every unsafe state is a deadlock. => It only may lead to one.
x A mutex can be released by any process. => Only the process that locked it should release it.
x Deadlock can occur with only three of the four conditions. => All four must hold together.
x Disabling interrupts is a good solution on multiprocessors. => Other processors continue to run.
a Busy waiting wastes CPU time. || A process in a spin lock keeps testing the lock in a loop. || A ||
m Condition / Prevention method : Hold and wait => Ask for all at once ; No preemption => Take resources back ; Circular wait => Number the resources ; Mutual exclusion => Spooling

## os3 | Memory management & virtual memory | Paging, segmentation, TLB, page replacement, thrashing | vmem,cache | pagerep | Compare FIFO, LRU and OPT on the same request string. | pagebits,tlb,faults
# Placement
- Fixed partitions → **internal** fragmentation. Variable partitions → **external** fragmentation (cure: compaction, paging).
- First fit (fast), best fit (small useless holes), worst fit.
# Paging
Logical address = page number + offset. Physical = frame number + offset. The offset does not change.
$$ \text{pages}=\frac{2^{LA}}{\text{page size}},\qquad \text{table size}=\text{pages}\times\text{entry size},\qquad EAT=h(t+m)+(1-h)(t+2m) $$
- Paging: no external, small internal fragmentation. Segmentation: logical units, external fragmentation. Both can be combined.
# Virtual memory
- **Demand paging**: load on first use. Page fault service ≈ ms, so the fault rate must be tiny.
$$ EAT=(1-p)\,m+p\times\text{fault time} $$
|Algorithm|Throws out|Note|
|FIFO|oldest|Belady's anomaly|
|Optimal|used farthest in future|best, not possible in practice|
|LRU|not used for longest|good, stack algorithm|
|Clock|second chance|cheap LRU|
- **Thrashing**: too many processes, too few frames. Cure: working set, page-fault frequency, fewer processes.
? 1 || Belady's anomaly can occur with || FIFO || LRU || optimal || none of these || More frames may give more faults. || LRU and OPT are stack algorithms.
? 1 || The TLB is a || cache for page table entries || cache for data || page replacement method || disk buffer || ||
? 1 || Paging removes || external fragmentation || internal fragmentation || page faults || the need for an MMU || Any free frame can be used. ||
? 2 || A 32-bit logical address with 4 KB pages has a page number of || 20 bits || 12 bits || 22 bits || 10 bits || 32 − 12. ||
? 2 || Memory access 100 ns, TLB 20 ns, hit ratio 80 %. The effective access time is || 140 ns || 120 ns || 220 ns || 124 ns || 0.8 × 120 + 0.2 × 220. ||
? 3 || Reference string 1 2 3 4 1 2 5 1 2 3 4 5 with 3 frames and FIFO gives || 9 page faults || 10 page faults || 12 page faults || 7 page faults || With 4 frames it gives 10: Belady's anomaly. ||
? 3 || When thrashing starts, CPU utilisation || falls sharply || rises to 100 % || stays constant || becomes zero at once || Processes wait for the disk most of the time. ||
+ The page offset is the same in the logical and the physical address.
+ LRU does not suffer from Belady's anomaly.
+ Increasing the degree of multiprogramming too far causes thrashing.
+ A larger page size makes the page table smaller.
x Paging causes external fragmentation. => It causes only internal fragmentation in the last page.
x The optimal algorithm is used in real systems. => It needs knowledge of the future; it is a yardstick.
x Segments must all be the same size. => Segments vary in size; pages are fixed.
x Best fit always gives the best memory use. => It leaves many tiny useless holes.
a Multilevel page tables are used in 32- and 64-bit systems. || A single flat page table would need a large contiguous area. || A ||
m Term / Meaning : TLB => Fast page table cache ; Dirty bit => Page was modified ; Working set => Pages used recently ; Valid bit => Page is in memory

## os4 | File systems, disks & protection | Allocation, inode, disk scheduling, RAID, security | file,crypto | disk | Same requests, three orders: see how far the arm travels. | diskcap,seekfcfs
# File allocation
|Method|Direct access|Problem|
|Contiguous|fast|external fragmentation, growth|
|Linked (FAT)|slow|pointer overhead|
|Indexed (inode)|good|index block overhead|
- Unix inode: 12 direct + single + double + triple indirect pointers. It does **not** hold the file name.
- Free space: bit map or linked list.
# Disk time
$$ T=\text{seek}+\text{rotational latency}\left(\tfrac12\cdot\tfrac{60}{rpm}\right)+\text{transfer} $$
|Algorithm|Idea|
|FCFS|fair, long movement|
|SSTF|nearest first, starvation possible|
|SCAN|elevator, goes to the end|
|C-SCAN|one direction only, uniform wait|
|LOOK / C-LOOK|turns at the last request|
- RAID 0 striping (no safety), 1 mirroring, 5 distributed parity (one disk may fail), 6 double parity.
# Protection and security
- Dual mode: user and kernel; system call enters the kernel. Access matrix: by column = access control list, by row = capability list.
- Virus (needs a host), worm (spreads alone), Trojan (disguised), ransomware. Principle of least privilege.
? 1 || Which RAID level gives no fault tolerance? || RAID 0 || RAID 1 || RAID 5 || RAID 6 || Only striping. ||
? 1 || Which disk scheduling may cause starvation? || SSTF || FCFS || SCAN || C-SCAN || Far requests may wait for ever. ||
? 1 || An inode does not contain || the file name || the file size || block addresses || permissions || Names are kept in the directory. ||
? 2 || A disk turns at 6000 rpm. The average rotational latency is || 5 ms || 10 ms || 2.5 ms || 6 ms || One turn = 10 ms; half of it. ||
? 2 || Head at 50, queue 82, 170, 43, 140 served FCFS. The total movement is || 344 || 120 || 247 || 435 || 32 + 88 + 127 + 97. ||
? 3 || RAID 5 with five 1 TB disks gives a usable capacity of || 4 TB || 5 TB || 2.5 TB || 3 TB || One disk's worth of parity. ||
? 3 || A file system has 4 KB blocks and 4-byte pointers. A single indirect block points to || 4 MB || 4 KB || 1 MB || 4 GB || 1024 pointers × 4 KB. ||
+ Contiguous allocation gives the best performance for sequential and direct access.
+ C-SCAN gives a more uniform waiting time than SCAN.
+ A system call switches the CPU from user mode to kernel mode.
+ RAID 5 distributes parity over all disks.
x Linked allocation supports fast direct access. => To reach block k you must follow k pointers.
x A worm needs a host program to spread. => A virus does; a worm spreads by itself.
x An SSD gains much from the SCAN algorithm. => It has no moving arm.
x Deleting a file overwrites its data blocks at once. => Usually only the entry is removed.
a Indexed allocation has no external fragmentation. || Any free block can be used for a file. || A ||
m Allocation / Example or feature : Contiguous => Fastest access ; Linked => FAT ; Indexed => Unix inode ; Bitmap => Free space management

@@ db
## db1 | Data models, keys & SQL | ER model, relational algebra, integrity, SQL | db | btree | Behind a query on a key there is a quick walk down a tree. | joinsize,superkeys
# Levels and models
- Three levels: external (views), conceptual, internal. **Logical** data independence: change the conceptual level without changing views. **Physical**: change storage without changing the conceptual level.
- Models: hierarchical (tree), network (graph), **relational** (tables), object, NoSQL.
# Keys
Super key ⊇ candidate key (minimal) → one becomes the **primary key** (unique, not null). **Foreign key** refers to a primary key, may be null.
- $n$ attributes, one candidate key with 1 attribute: $2^{n-1}$ super keys.
# ER model
Strong/weak entity (double box, partial key), 1:1, 1:N, M:N. An M:N relationship needs its own table.
# Relational algebra and SQL
σ select rows, π choose columns, ⋈ join, ∪, −, ×, ρ, ÷ ("for all").
- Order of execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- WHERE filters rows; **HAVING** filters groups. NULL compared with anything gives UNKNOWN. COUNT(*) counts nulls, COUNT(col) does not.
- DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK).
? 1 || A minimal super key is called a || candidate key || foreign key || secondary key || composite key || ||
? 1 || Which clause filters groups in SQL? || HAVING || WHERE || ORDER BY || DISTINCT || WHERE works before grouping. ||
? 1 || DROP TABLE is a command of || DDL || DML || DCL || TCL || It changes the structure. ||
? 2 || R has 5 rows and S has 4 rows. R × S has || 20 rows || 9 rows || 5 rows || 1 row || ||
? 2 || R(A, B, C, D) has the single candidate key A. The number of super keys is || 8 || 1 || 4 || 16 || 2³ sets contain A. ||
? 3 || R has n rows and S has m rows. The largest number of rows of a natural join with no common attribute is || n × m || n + m || max(n, m) || 0 || It becomes a Cartesian product. ||
? 3 || A column has values 10, 20, NULL. AVG(column) returns || 15 || 10 || NULL || 30 || Aggregates ignore NULL. ||
+ A foreign key may have null values.
+ A relation can have several candidate keys but only one primary key.
+ The projection operation in relational algebra removes duplicate rows.
+ Physical data independence is easier to achieve than logical data independence.
x A primary key can contain null values. => Entity integrity forbids it.
x WHERE can be used with aggregate functions such as SUM. => Use HAVING for conditions on aggregates.
x A weak entity has its own key. => It is identified with the help of its owner entity.
x DELETE without WHERE removes the table structure. => It removes all rows; DROP removes the table.
a SQL is called a non-procedural language. || The user says what data is wanted and not how to get it. || A ||
m Symbol / Operation : σ => Selection of rows ; π => Projection of columns ; ⋈ => Join ; ρ => Rename ; ÷ => Division

## db2 | Functional dependency & normalisation | Closure, candidate keys, 1NF to BCNF, lossless join | norm,db | btree | A good design keeps each fact once, so each search has one place to look. | closuren
# Functional dependency X → Y
Same X always means the same Y. Armstrong: reflexive, augmentation, transitive. **Closure** X⁺: all attributes that X decides. X is a super key if X⁺ = all attributes.
- An attribute that never appears on a right side must be in every key.
# Normal forms
|Form|Rule|
|1NF|atomic values|
|2NF|no partial dependency (non-prime on part of a key)|
|3NF|no transitive dependency: for X → A, X is a super key **or** A is prime|
|BCNF|for each X → A, X is a super key|
|4NF|no non-trivial multivalued dependency|
|5NF|no join dependency|
- BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. A relation with 2 attributes is always in BCNF.
- If every candidate key is a single attribute, the relation is at least in 2NF.
# Decomposition
- **Lossless**: the common attributes are a key of one part. **Dependency preserving**: all FDs can be checked without a join.
- 3NF: always possible with both properties. BCNF: lossless always, dependency preservation not always.
? 1 || A relation is in 2NF if it is in 1NF and has no || partial dependency || transitive dependency || multivalued dependency || foreign key || ||
? 1 || The normal form based on multivalued dependency is || 4NF || BCNF || 3NF || 2NF || ||
? 1 || Normalisation mainly reduces || redundancy || security || the number of tables || query time || Tables usually increase in number. ||
? 2 || R(A, B, C) with A → B and B → C. The highest normal form is || 2NF || 3NF || BCNF || 1NF || Key A is single, but C depends on A through B. ||
? 2 || R(A, B, C, D) with A → B, B → C and C → D. The closure of B is || {B, C, D} || {A, B, C, D} || {B, C} || {B} || B gives C, C gives D. ||
? 3 || R(A, B, C, D) with AB → C, C → D and D → A. The number of candidate keys is || 3 || 1 || 2 || 4 || AB, BC, BD: each closure is all of R. ||
? 3 || R(A, B, C) with AB → C and C → A is in || 3NF but not BCNF || BCNF || 2NF but not 3NF || 1NF only || A is prime, but C is not a super key. ||
+ Every relation in BCNF is also in 3NF.
+ A relation with only two attributes is always in BCNF.
+ A lossless and dependency-preserving 3NF decomposition always exists.
+ The insertion anomaly means a fact cannot be stored without another unrelated fact.
x Every 3NF relation is in BCNF. => 3NF allows X → A with A prime although X is not a key.
x BCNF decomposition always preserves dependencies. => Not always.
x If X → Y then Y → X. => The reverse does not follow.
x Normalisation always makes queries faster. => It may need more joins and slow down reading.
a A relation whose candidate keys are all single attributes is in 2NF. || A partial dependency needs a key with more than one attribute. || A ||
m Normal form / Removes : 1NF => Repeating groups ; 2NF => Partial dependency ; 3NF => Transitive dependency ; 4NF => Multivalued dependency

## db3 | Transactions & concurrency control | ACID, schedules, serializability, 2PL, recovery | txn,sync,db | xact | Run without locks and ₹30 disappears. Set locks to 1 and it is correct. | serialn
# ACID
|Property|Kept by|
|Atomicity|recovery manager (undo)|
|Consistency|programmer + constraints|
|Isolation|concurrency control|
|Durability|recovery manager (redo)|
# Problems without control
Lost update (WW), dirty read (WR), unrepeatable read (RW), phantom.
# Schedules
- Conflict: same item, different transactions, at least one write. **Conflict serializable** ⇔ precedence graph has no cycle.
- Conflict serializable ⊂ view serializable. $n$ transactions have $n!$ serial schedules.
- Strict ⊂ cascadeless ⊂ recoverable. Recoverable: a reader commits after the writer it read from.
# Protocols
- **2PL**: growing then shrinking phase. Guarantees conflict serializability; may deadlock. **Strict** 2PL holds X-locks to the end: no cascading rollback. Rigorous: all locks to the end.
- **Timestamp ordering**: no deadlock, starvation possible. Deadlock schemes: wait-die (old waits), wound-wait (old kills young).
- Recovery: write-ahead log, checkpoint; deferred update (no undo), immediate update (undo + redo).
? 1 || "All or nothing" describes || atomicity || consistency || isolation || durability || ||
? 1 || Two operations conflict when they are on the same item by different transactions and || at least one is a write || both are reads || both have committed || neither is a write || ||
? 1 || Reading data written by an uncommitted transaction is a || dirty read || phantom read || lost update || blind write || ||
? 2 || The number of serial schedules for 4 transactions is || 24 || 4 || 16 || 8 || 4!. ||
? 2 || A schedule is conflict serializable if its precedence graph || has no cycle || has a cycle || is complete || has one node || ||
? 3 || Schedule: r1(A), w2(A), w1(A). It is || not conflict serializable || conflict serializable as T1, T2 || conflict serializable as T2, T1 || serial || Edges T1 → T2 (r1, w2) and T2 → T1 (w2, w1). ||
? 3 || Which protocol is free from deadlock? || Timestamp ordering || Basic 2PL || Strict 2PL || Rigorous 2PL || Transactions never wait in a circle; they are rolled back. ||
+ Two-phase locking guarantees conflict serializability.
+ Every conflict serializable schedule is view serializable.
+ Strict 2PL prevents cascading rollbacks.
+ A shared lock can be held by several transactions together.
x 2PL is free from deadlock. => It can deadlock; conservative 2PL cannot.
x Every view serializable schedule is conflict serializable. => Blind writes break this.
x Durability is ensured by the concurrency control system. => By the recovery system.
x In the shrinking phase a transaction may obtain new locks. => It can only release locks.
a The log must be written to disk before the data is. || After a crash, the log is needed to undo or redo changes. || A || This is write-ahead logging.
m Anomaly / Conflict : Lost update => Write-write ; Dirty read => Write-read ; Unrepeatable read => Read-write ; Phantom => New rows appear

## db4 | Indexing & file organisation | Primary, secondary, dense, sparse, B and B+ trees, hashing | btree,file,db | btree | Three block reads to find 37; then follow the leaf links for a range. | btorder,blockf
# Index types
|Index|On|Kind|
|Primary|ordering key|sparse|
|Clustering|ordering non-key|sparse|
|Secondary|non-ordering field|dense|
- A file can have only **one** primary or clustering index, many secondary ones.
$$ bfr=\left\lfloor\frac{\text{block}}{\text{record}}\right\rfloor,\quad \text{blocks}=\left\lceil\frac{r}{bfr}\right\rceil,\quad \text{binary search}=\lceil\log_2 b\rceil,\quad \text{with index}=\lceil\log_2b_i\rceil+1 $$
# B and B+ trees
Order $p$: at most $p$ children, $p-1$ keys; each node except the root at least $\lceil p/2\rceil$ children. All leaves at the same level.
|B tree|B+ tree|
|data pointers in all nodes|only in leaves|
|a key appears once|keys repeated in leaves|
|poor range search|leaves linked, good range search|
- B+ internal node: $p\cdot P+(p-1)K\le\text{block}$. Larger fan-out → lower height.
# Hashing
Static (overflow chains), extendible, linear hashing. O(1) for equality, useless for ranges.
? 1 || In a B+ tree data pointers are stored || only in leaf nodes || only in the root || in all nodes || only in internal nodes || ||
? 1 || The number of primary indexes that a file can have is || one || two || many || none || Records have only one physical order. ||
? 1 || Which is best for range queries? || B+ tree || hashing || heap file || linked allocation || Its leaves are linked in order. ||
? 2 || A block has 1024 bytes and a record 100 bytes (unspanned). The blocking factor is || 10 || 11 || 10.24 || 100 || Floor. ||
? 2 || A sparse index has 64 blocks. A lookup by binary search plus the data block takes || 7 block accesses || 6 block accesses || 64 block accesses || 65 block accesses || 6 + 1. ||
? 3 || Block 512 B, key 8 B, block pointer 6 B. The largest order p of an internal node of a B+ tree is || 37 || 36 || 38 || 64 || 6p + 8(p − 1) ≤ 512 → p ≤ 37.1. ||
? 3 || A B+ tree of order 100 with 3 levels of nodes can reach at most about how many leaf pointers? || 10⁶ || 300 || 10⁴ || 100 || 100³. ||
+ All leaves of a B+ tree are at the same level.
+ A secondary index is dense.
+ Hashing is not suitable for range queries.
+ A B+ tree has a larger fan-out than a B tree for the same block size.
x A sparse index has an entry for each record. => A dense index does; a sparse one has an entry per block.
x An index speeds up insert operations. => It slows them, since the index must be updated.
x In a B tree a key may appear in both internal and leaf nodes. => That is true for the B+ tree.
x A clustering index can be built on many attributes of a file at once. => Only one clustering order is possible.
a B+ trees are preferred to binary search trees for disk data. || A node of a B+ tree has many children, so the tree is short and needs few disk reads. || A ||
m Structure / Best for : Hash index => Exact match ; B+ tree => Range search ; Heap file => Fast insertion ; Bitmap index => Few distinct values

@@ cn
## cn1 | Layers, physical layer & error control | OSI, topologies, Nyquist, CRC, Hamming, sliding window | osi,mac,info | osi | Headers are added going down and removed going up. | swuti,hamr,txdelay
# Data rate of a channel
$$ \text{Nyquist: }2B\log_2L,\qquad \text{Shannon: }B\log_2(1+S/N) $$
- Topologies: mesh $n(n-1)/2$ links, star $n$, ring $n$, bus one cable.
- Hub: layer 1, one collision domain. Switch: layer 2, one collision domain per port, one broadcast domain. Router: layer 3, separates broadcast domains.
# Error control
- **Parity**, **checksum** (transport and network layers), **CRC** (data link): divide by generator G(x) modulo 2; $r$ check bits catch all bursts of length ≤ r.
- **Hamming**: $2^r\ge m+r+1$; check bits at positions 1, 2, 4, 8…
# Flow control, a = T_p / T_t
|Protocol|Window S / R|Efficiency|
|Stop and wait|1 / 1|1/(1 + 2a)|
|Go-back-N|N / 1|N/(1 + 2a)|
|Selective repeat|N / N|N/(1 + 2a)|
- Sequence bits $k$: GBN $N\le2^k-1$, SR $N\le2^{k-1}$.
? 1 || The layer responsible for node-to-node delivery of frames is the || data link layer || network layer || transport layer || physical layer || || End-to-end delivery is the transport layer.
? 1 || The number of links in a full mesh of 6 nodes is || 15 || 6 || 30 || 12 || 6 × 5/2. ||
? 1 || The receiver window of go-back-N is || 1 || N || N − 1 || 2ᵏ || It accepts only the next frame in order. ||
? 2 || The number of check bits needed by a Hamming code for 7 data bits is || 4 || 3 || 7 || 5 || 2⁴ = 16 ≥ 7 + 4 + 1. ||
? 2 || Stop-and-wait with T_t = 1 ms and T_p = 4.5 ms has an efficiency of || 10 % || 18 % || 50 % || 1 % || 1/(1 + 9). ||
? 3 || With 4-bit sequence numbers the largest sender window for selective repeat is || 8 || 15 || 16 || 7 || 2^(k−1). || GBN: 15.
? 3 || A noiseless channel of 4 kHz uses 16 levels. The maximum rate is || 32 kbps || 16 kbps || 64 kbps || 128 kbps || 2 × 4 × 4. ||
+ A CRC with r check bits detects all burst errors of length up to r.
+ A switch divides a network into several collision domains.
+ Selective repeat resends only the damaged frame.
+ Framing is a function of the data link layer.
x A hub is a layer-3 device. => A hub is a layer-1 device.
x Go-back-N accepts frames out of order. => It discards them.
x The checksum can correct errors. => It only detects.
x In the OSI model encryption belongs to the physical layer. => It is a job of the presentation layer.
a Stop-and-wait is inefficient on satellite links. || The propagation delay is much larger than the transmission time. || A ||
m Device / Layer : Repeater => Physical ; Bridge => Data link ; Router => Network ; Gateway => All layers

## cn2 | Medium access & LAN | ALOHA, CSMA/CD, Ethernet, Wi-Fi, token passing, VLAN | mac,osi | csma | A frame must be long enough that A is still sending when the collision comes back. | csmafr,aloha
# Random access
|Protocol|Max throughput|Vulnerable time|
|Pure ALOHA|18.4 % at G = 0.5|2T_t|
|Slotted ALOHA|36.8 % at G = 1|T_t|
$$ \text{CSMA/CD: }T_t\ge2T_p\Rightarrow L_{min}=2T_pR,\qquad \eta\approx\frac1{1+6.44a} $$
- After the n-th collision choose a random wait from 0 to 2ⁿ − 1 slots (binary exponential back-off; n is capped at 10, stops after 16).
- **Wi-Fi** uses CSMA/CA with ACK, RTS/CTS for the hidden terminal.
# Ethernet
- Frame 64 to 1518 bytes; payload 46–1500; MAC 48 bits. 10BASE-T, 100BASE-TX, 1000BASE-T. Manchester coding in 10 Mbps: baud rate = 2 × bit rate.
- Token ring, FDDI: controlled access, no collisions. Bluetooth: FHSS, piconet of 1 master + 7 active slaves.
- **ARP**: IP → MAC. **VLAN**: logical LANs on one switch. **Spanning tree** protocol removes loops.
? 1 || The maximum throughput of slotted ALOHA is about || 36.8 % || 18.4 % || 50 % || 100 % || 1/e. ||
? 1 || Wireless LANs use || CSMA/CA || CSMA/CD || token passing || pure ALOHA || A radio cannot hear others while it transmits. ||
? 1 || The length of a MAC address is || 48 bits || 32 bits || 64 bits || 128 bits || ||
? 2 || A CSMA/CD network of 10 Mbps has T_p = 25.6 µs. The minimum frame is || 64 bytes || 32 bytes || 128 bytes || 512 bytes || 2 × 25.6 µs × 10⁷ = 512 bits. ||
? 2 || After the 3rd collision a station chooses its wait from || 0 to 7 slots || 0 to 3 slots || 0 to 8 slots || 1 to 3 slots || 2³ − 1. ||
? 3 || A LAN moves from 10 Mbps to 100 Mbps with the same minimum frame. The maximum cable length becomes || one tenth || ten times || the same || half || T_t falls 10 times, so T_p must as well. ||
+ Slotted ALOHA has twice the maximum throughput of pure ALOHA.
+ Collisions cannot be detected reliably in a wireless network.
+ ARP finds the MAC address for a known IP address.
+ The minimum Ethernet frame size is 64 bytes.
x CSMA/CD removes collisions completely. => It only detects them early and retries.
x Token passing suffers from collisions at heavy load. => Only the token holder may send.
x A MAC address changes when a computer moves to another network. => The IP address changes; the MAC stays.
x In Manchester coding the baud rate equals half the bit rate. => It is twice the bit rate.
a Ethernet has a minimum frame length. || A station must still be transmitting when news of a collision comes back. || A ||
m Standard / Technology : IEEE 802.3 => Ethernet ; IEEE 802.11 => Wi-Fi ; IEEE 802.15.1 => Bluetooth ; IEEE 802.5 => Token ring

## cn3 | IP addressing & routing | Classes, subnetting, CIDR, NAT, RIP, OSPF, BGP, IPv6 | ip,osi,graph | subnet | Slide the prefix: every extra network bit halves the number of hosts. | subnethosts,subnetn,ipfrag
# IPv4 classes
|Class|First octet|Default mask|
|A|1–126|/8|
|B|128–191|/16|
|C|192–223|/24|
|D|224–239|multicast|
- Private: 10/8, 172.16/12, 192.168/16. Loopback 127/8. Host bits all 0 = network, all 1 = broadcast.
$$ \text{usable hosts}=2^{32-n}-2,\qquad \text{subnets}=2^{\text{borrowed bits}} $$
# IP header
20–60 bytes. TTL falls by 1 at each router. Fragment offset is in units of **8 bytes**; the destination reassembles. Protocol: 1 ICMP, 6 TCP, 17 UDP.
# Routing
|Protocol|Method|Metric|
|RIP|distance vector (Bellman-Ford)|hops, max 15|
|OSPF|link state (Dijkstra)|cost|
|BGP|path vector|policy, between autonomous systems|
- Count to infinity: split horizon, poison reverse. Forwarding uses **longest prefix match**.
- NAT, DHCP (gives IP), ICMP (ping). **IPv6**: 128 bits, 40-byte fixed header, no broadcast, no header checksum, routers do not fragment.
? 1 || The IP address 172.16.5.4 belongs to class || B || A || C || D || 128 to 191. ||
? 1 || OSPF uses the algorithm of || Dijkstra || Bellman-Ford || Kruskal || Floyd || Link state. ||
? 1 || The length of an IPv6 address is || 128 bits || 64 bits || 32 bits || 48 bits || ||
? 2 || The number of usable hosts in a /27 network is || 30 || 32 || 27 || 62 || 2⁵ − 2. ||
? 2 || The network address of 192.168.10.70/26 is || 192.168.10.64 || 192.168.10.0 || 192.168.10.70 || 192.168.10.128 || Blocks of 64: 64 to 127. ||
? 3 || The broadcast address of 10.1.1.200/28 is || 10.1.1.207 || 10.1.1.255 || 10.1.1.192 || 10.1.1.223 || Blocks of 16: 192 to 207. ||
? 3 || An IP packet has fragment offset 175. The first byte of this fragment in the original data is number || 1400 || 175 || 21.875 || 700 || 175 × 8. ||
+ Private IP addresses are not routed on the public internet.
+ IPv6 has no header checksum.
+ BGP is used between autonomous systems.
+ A router chooses the longest matching prefix.
x RIP can use paths of up to 100 hops. => The limit is 15; 16 means unreachable.
x IPv4 fragments are reassembled at each router. => Only at the destination.
x The TTL field is measured in seconds in practice. => It counts hops.
x DHCP translates domain names to IP addresses. => DNS does that; DHCP assigns addresses.
a Distance vector routing suffers from the count-to-infinity problem. || Each router knows only what its neighbours tell it. || A ||
m Protocol / Function : ARP => IP to MAC ; DHCP => Gives an IP address ; DNS => Name to IP ; ICMP => Error messages and ping ; NAT => Private to public address

## cn4 | Transport, application & security | TCP, UDP, congestion, ports, DNS, HTTP, RSA, signatures | tcp,crypto,osi | tcpwin | Exponential start, straight line after the threshold, back to 1 after a timeout. | tcpw,rsa
# TCP and UDP
|TCP|UDP|
|connection, three-way handshake|connectionless|
|reliable, in order|best effort|
|20–60 byte header|8 byte header|
|HTTP, FTP, SMTP, SSH|DNS, DHCP, video, VoIP|
- SYN → SYN+ACK → ACK. SYN and FIN use one sequence number each. The ACK number is the **next byte expected**.
# Congestion control
Slow start (×2 each RTT) up to ssthresh, then congestion avoidance (+1 each RTT). Timeout: ssthresh = cwnd/2, cwnd = 1. Three duplicate ACKs (Reno): ssthresh = cwnd/2, cwnd = ssthresh.
$$ \text{send window}=\min(cwnd,\,rwnd) $$
# Ports and applications
FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, HTTPS 443.
# Security
- **RSA**: $n=pq$, $\phi=(p-1)(q-1)$, $ed\equiv1\ (mod\ \phi)$, $C=M^e\ mod\ n$. Diffie-Hellman exchanges keys.
- Encrypt with the receiver's **public** key. Sign with the sender's **private** key. Hash: SHA-256. $n$ users need $n(n-1)/2$ symmetric keys but only $2n$ public-key ones.
? 1 || HTTPS uses by default the port || 443 || 80 || 25 || 53 || ||
? 1 || The size of the UDP header is || 8 bytes || 20 bytes || 16 bytes || 32 bytes || ||
? 1 || A digital signature is made with the || sender's private key || sender's public key || receiver's private key || receiver's public key || Anyone can check it with the public key. ||
? 2 || RSA uses p = 3 and q = 11. φ(n) is || 20 || 33 || 14 || 30 || 2 × 10. ||
? 2 || A TCP segment has sequence number 1000 and 500 bytes of data. The acknowledgement will be || 1500 || 1499 || 1001 || 500 || Next byte expected. ||
? 3 || TCP starts with cwnd = 1 MSS and ssthresh = 8 MSS. After 5 successful round trips cwnd is || 10 MSS || 32 MSS || 8 MSS || 16 MSS || 1, 2, 4, 8, 9, 10. ||
? 3 || 10 users need secret symmetric keys for each pair. The number of keys is || 45 || 10 || 20 || 90 || 10 × 9/2. ||
+ TCP uses a three-way handshake to open a connection.
+ DNS normally uses UDP port 53.
+ In public-key encryption the sender uses the receiver's public key.
+ The receiver window is used for flow control.
x UDP guarantees that packets arrive in order. => It guarantees nothing.
x SMTP is used to download mail from a server. => SMTP sends mail; POP3 and IMAP fetch it.
x In slow start the window grows linearly. => It doubles each round trip.
x A hash function can be reversed with the right key. => It has no key and cannot be reversed.
a UDP is preferred for live voice. || A late retransmitted packet is of no use in a live call. || A ||
m Service / Port : SSH => 22 ; SMTP => 25 ; DNS => 53 ; HTTP => 80 ; HTTPS => 443

@@ pl
## pl1 | C programming & output questions | Pointers, storage classes, operators, loops, arrays | prog,arr,binary | stackcall | Each call gets its own copy of n. See the stack grow and shrink. | loopcnt,cexpr
# Points that examiners use
- \`a[i]\` is the same as \`*(a+i)\`. An array name is the address of its first element.
- \`i++\` uses then adds; \`++i\` adds then uses. Changing the same variable twice in one expression is **undefined**.
- Integer division truncates: 7/2 = 3. \`&&\` and \`||\` stop early (short circuit).
- \`sizeof\` is found at compile time (except for variable-length arrays). \`char\` is always 1 byte.
- **static** variable: created once, keeps its value, starts at 0. **auto**: garbage until set. **extern**: defined elsewhere. **register**: no address.
- C has only **call by value**. To change the caller's variable, pass its address.
- \`struct\` members have separate space (plus padding), \`union\` members share the largest.
# Dynamic memory
malloc (garbage), calloc (zeros), realloc, free. Not freeing = leak. Using after free = dangling pointer.
# Precedence
\`()  []  ->\` → unary → \`* / %\` → \`+ -\` → shift → relational → \`==\` → \`&\` → \`^\` → bit-or → \`&&\` → logical or → \`?:\` → \`=\` → comma
? 1 || In C, a static local variable is initialised by default to || 0 || a garbage value || 1 || NULL only || It lives in the data segment. ||
? 1 || The output of printf("%d", 7/2) is || 3 || 3.5 || 4 || 3.0 || Integer division. ||
? 1 || C passes function arguments by || value || reference || name || result || To change the caller's data, pass an address. ||
? 2 || int a[] = {10, 20, 30, 40}; int *p = a + 1; The value of *(p + 2) is || 40 || 30 || 20 || 12 || p points to 20. ||
? 2 || x = 5; the value of (x << 2) + (x & 3) is || 21 || 20 || 23 || 13 || 20 + 1. ||
? 3 || int f(int n){ static int s = 0; s += n; return s; } The result of f(1), f(2), f(3) called in order: the last call returns || 6 || 3 || 1 || 5 || s keeps its value: 1, 3, 6. ||
? 3 || int f(int n){ return n < 2 ? n : f(n-1) + f(n-2); } f(6) returns || 8 || 5 || 13 || 6 || Fibonacci: 0 1 1 2 3 5 8. ||
+ The expression a[i] is equivalent to *(a + i).
+ A union needs memory equal at least to its largest member.
+ calloc initialises the allocated memory to zero.
+ A do-while loop runs its body at least once.
x The address of a register variable can be taken with &. => C does not allow it.
x malloc sets the memory to zero. => Its contents are not defined; calloc sets zero.
x An array passed to a function is copied. => Only the address of its first element is passed.
x The value of sizeof('a') in C is always 1. => A character constant is an int in C, so it is usually 4.
a A function in C can change the elements of an array passed to it. || The address of the array is passed. || A ||
m Storage class / Property : auto => Default for local variables ; static => Keeps its value ; extern => Defined in another file ; register => No address

## pl2 | Language concepts & OOP | Paradigms, binding, scope, parameter passing, OOP, exceptions | prog | stackcall | Scope and lifetime are about which frame a name belongs to. | parampass
# Families
Machine → assembly → high level. Imperative (C, Fortran), object-oriented (Java, C++), functional (Lisp, Haskell), logic (Prolog), scripting (Python), query (SQL).
- **Compiler** (whole program, fast run), **interpreter** (line by line, easy debug), assembler, linker (joins modules), loader (puts in memory).
- Compiler phases: lexical → syntax → semantic → intermediate code → optimisation → code generation.
# Parameter passing
|Method|What is passed|
|Value|a copy|
|Reference|the address|
|Value-result|copy in, copy out at the end|
|Name|the expression, evaluated at each use|
# Binding and scope
- **Static** (lexical) scope: look in the text around the function. **Dynamic** scope: look in the caller.
- Early binding (compile time: overloading), late binding (run time: virtual functions).
# OOP: four pillars
**Encapsulation** (data + methods, hidden), **abstraction**, **inheritance** (is-a), **polymorphism** (one name, many forms).
- Constructor: same name as the class, no return type. Abstract class: cannot be instantiated. Java has no multiple inheritance of classes; it uses interfaces.
? 1 || The phase of a compiler that makes tokens is || lexical analysis || syntax analysis || semantic analysis || code generation || ||
? 1 || Run-time polymorphism is achieved by || method overriding || method overloading || encapsulation || constructors || The object decides at run time. ||
? 1 || Which language is mainly functional? || Haskell || C || COBOL || Fortran || ||
? 2 || void swap(int x, int y) is called with call by value on a = 3, b = 7. After the call || a = 3, b = 7 || a = 7, b = 3 || a = 7, b = 7 || a = 3, b = 3 || Only copies are swapped. ||
? 2 || The program that joins separately compiled modules is the || linker || loader || assembler || interpreter || ||
? 3 || f(x): x = x + 1; print(a) with a = 5 global and f(a) called by reference. The print shows || 6 || 5 || 7 || error || x is another name for a. || By value-result it would print 5.
? 3 || With dynamic scoping a free variable gets its value from || the most recent caller that has it || the enclosing text || the global scope only || the compiler || ||
+ Function overloading is resolved at compile time.
+ An abstract class cannot be instantiated.
+ A syntax analyser checks the program against its grammar.
+ An interpreter does not normally produce a separate object program.
x A constructor must return a value. => It has no return type at all.
x In call by reference a copy of the argument is made. => The address is passed.
x Java supports multiple inheritance of classes. => It allows it only through interfaces.
x Most modern languages use dynamic scoping. => They use static (lexical) scoping.
a Interpreted programs usually run slower than compiled ones. || An interpreter translates each statement every time it is executed. || A ||
m OOP term / Meaning : Encapsulation => Data and methods together ; Inheritance => Is-a relation ; Polymorphism => One interface, many forms ; Abstraction => Show only what matters

## pl3 | Software engineering & ICT basics | Life cycle, testing, complexity, cloud, e-governance | prog,crypto,db | osi | Cloud, web and mobile services all sit on the same network layers. | cyclo
# Life-cycle models
|Model|Best when|
|Waterfall|requirements are clear and fixed|
|Prototype|requirements are not clear|
|Spiral|high risk, large project|
|Agile/Scrum|requirements change often|
# Design and testing
- Good design: **high cohesion, low coupling**.
- **Black box**: equivalence classes, boundary values. **White box**: statement, branch, path.
$$ V(G)=E-N+2=\text{decisions}+1 $$
- Levels: unit → integration → system → acceptance. **Regression** testing: after a change. Alpha: at the developer's site. Beta: at the user's site.
- Verification: are we building the product right? Validation: are we building the right product?
- Maintenance: corrective, adaptive, perfective, preventive. It costs the most in the life of software.
# ICT for engineers (Paper I)
- Cloud: **IaaS** (machines), **PaaS** (platform), **SaaS** (ready software). Public, private, hybrid.
- Big data: volume, velocity, variety. IoT, blockchain, AI/ML. e-Governance: G2C, G2B, G2G, G2E. India: UMANG, DigiLocker, UPI, GeM, NPTEL/SWAYAM.
? 1 || Good software design has || high cohesion and low coupling || low cohesion and high coupling || high cohesion and high coupling || low cohesion and low coupling || Each module does one job and depends little on others. ||
? 1 || Gmail is an example of || SaaS || PaaS || IaaS || DaaS only || Ready-to-use software through the browser. ||
? 1 || The model that gives special attention to risk is the || spiral model || waterfall model || prototype model || V model || ||
? 2 || A flow graph has 12 edges and 9 nodes. Its cyclomatic complexity is || 5 || 3 || 21 || 4 || 12 − 9 + 2. ||
? 2 || Boundary value analysis is a method of || black-box testing || white-box testing || debugging || cost estimation || ||
? 3 || Testing done again after a bug is fixed, to see that nothing else has broken, is || regression testing || unit testing || alpha testing || stress testing || ||
+ Maintenance usually costs more than development over the life of software.
+ White-box testing needs knowledge of the code.
+ In IaaS the user manages the operating system.
+ A prototype model is useful when requirements are unclear.
x Beta testing is done by developers at their own site. => That is alpha testing; beta is at the user's site.
x The waterfall model suits projects whose requirements change often. => Agile suits them.
x Testing can prove that there are no bugs. => It can only show their presence.
x High coupling makes modules easier to reuse. => Low coupling does.
a Exhaustive testing is not possible for most programs. || The number of possible inputs and paths is extremely large. || A ||
m Maintenance / Purpose : Corrective => Fix faults ; Adaptive => New environment ; Perfective => New features ; Preventive => Avoid future faults

%% ds1
+ The address of any element of an array can be calculated in constant time.
+ Row-major order stores all elements of one row next to each other.
+ Inserting at the front of an array of n elements needs n shifts.
x Binary search can be applied to an unsorted array. => It needs sorted data.
x An array can grow after creation without copying in C. => Its size is fixed; realloc may copy.
a Array access is faster than linked-list access by position. || The address of an array element is calculated directly. || A ||
%% ds2
+ A doubly linked list allows traversal in both directions.
+ Deleting the last node of a singly linked list with only a head pointer needs O(n) time.
+ In a circular linked list no node has a NULL next pointer.
x Binary search on a linked list takes O(log n) time. => Reaching the middle already takes O(n).
x A singly linked list uses more pointers per node than a doubly linked list. => It uses one, the doubly linked list two.
a Linked lists do not need contiguous memory. || Each node stores the address of the next node. || A ||
%% ds3
+ Recursion uses a stack internally.
+ A postfix expression can be evaluated with one stack without brackets.
+ A queue can be made with two stacks.
x A stack works on the first-in first-out principle. => It is last-in first-out.
x A circular queue wastes more space than a linear queue. => It reuses freed places.
a BFS uses a queue. || Vertices must be visited in the order in which they are discovered. || A ||
%% ds4
+ The load factor is the number of keys divided by the number of slots.
+ Chaining can hold more keys than there are slots.
+ Linear probing suffers from primary clustering.
x Hashing gives O(1) search in the worst case. => The worst case is O(n) when all keys collide.
x Quadratic probing suffers from primary clustering. => It has only secondary clustering.
a Hash tables are not suited to finding the smallest key. || Hashing does not keep the keys in order. || A ||
%% ds5
+ Inorder traversal of a BST gives the keys in sorted order.
+ A binary tree with n nodes has n + 1 null links.
+ The height of an AVL tree with n nodes is O(log n).
x A BST always has a height of O(log n). => It can become a chain of height n − 1.
x Preorder alone fixes a unique binary tree. => Inorder is needed as well.
a AVL trees are searched faster than ordinary BSTs in the worst case. || An AVL tree keeps the heights of its two sides within one of each other. || A ||
%% ds6
+ A heap can be built from n elements in O(n) time.
+ The root of a max-heap is its largest element.
+ A binary heap is a complete binary tree.
x A max-heap is a sorted array. => Only parent and child are ordered, not brothers.
x Finding the minimum in a max-heap takes O(1). => It may be any leaf, so O(n).
a A heap is stored in an array without pointers. || It is a complete binary tree, so child positions can be calculated. || A ||
%% ds7
+ The adjacency matrix of an undirected graph is symmetric.
+ An adjacency list needs O(V + E) space.
+ The sum of degrees in an undirected graph is twice the number of edges.
x An adjacency matrix is better for sparse graphs. => It needs V² space; lists are better.
x A tree with n vertices has n edges. => It has n − 1.
a The number of vertices of odd degree in an undirected graph is even. || The sum of all degrees is even. || A ||
%% ds8
+ Search in a trie depends on the length of the key, not on the number of keys.
+ Words with a common prefix share a path in a trie.
x A trie uses less memory than a hash table in all cases. => Its many child pointers often need more.
x A trie needs a hash function. => It uses the characters directly.
a Tries are used for auto-complete. || All words with the same prefix lie under one node. || A ||
%% ds9
+ Union by rank keeps the trees shallow.
+ Path compression makes later find operations faster.
x Union-find can split a set efficiently. => It supports only union and find.
x Each find operation with path compression is O(n) on average. => It is almost constant when amortised.
a Kruskal's algorithm uses union-find. || It must check whether two vertices are already connected. || A ||
%% ds10
+ A segment tree answers a range query in O(log n).
+ A Fenwick tree needs less memory than a segment tree.
x A prefix-sum array handles point updates in O(1). => An update costs O(n).
x A Fenwick tree cannot do range sums. => It does them as the difference of two prefix sums.
a A segment tree suits data that changes between queries. || Both update and query take O(log n) time. || A ||
%% al1
+ Θ notation gives a tight bound.
+ log n grows more slowly than any positive power of n.
+ If f(n) = O(g(n)), then g(n) = Ω(f(n)).
x O notation always describes the worst case. => It is an upper bound on a function; best or average cases can also have one.
x 2^(2n) is O(2^n). => It is (2ⁿ)², which grows much faster.
a Constants are ignored in asymptotic analysis. || For large inputs the growth rate decides the running time. || A ||
%% al2
+ Merge sort takes O(n log n) in all cases.
+ Insertion sort is efficient for nearly sorted data.
+ Any comparison sort needs Ω(n log n) comparisons in the worst case.
x Quick sort takes O(n log n) in the worst case. => Its worst case is O(n²).
x Heap sort is a stable sort. => It is not stable.
a Merge sort is preferred for linked lists. || Merging a linked list needs no extra array. || A ||
%% al3
+ Binary search needs at most ⌈log₂(n + 1)⌉ comparisons of keys.
+ Binary search needs data in sorted order with direct access.
x Linear search is always slower than binary search. => For very small or unsorted data it can be better.
x Binary search on 1000 elements may need 100 comparisons. => About 10 are enough.
a Binary search takes O(log n) time. || Each comparison removes half of the remaining elements. || A ||
%% al4
+ Strassen's method multiplies 2 × 2 blocks with 7 multiplications.
+ T(n) = 2T(n/2) + n has the solution Θ(n log n).
x Divide and conquer needs overlapping subproblems. => Dynamic programming does.
x T(n) = 2T(n/2) + 1 is Θ(n log n). => It is Θ(n).
a Merge sort is a divide-and-conquer algorithm. || It solves two halves separately and then combines them. || A ||
%% al5
+ The fractional knapsack problem can be solved by a greedy method.
+ Huffman coding is a greedy algorithm.
+ Activity selection picks the activity that finishes first.
x The 0/1 knapsack problem is solved optimally by the greedy ratio rule. => It needs dynamic programming.
x A greedy algorithm changes earlier choices when needed. => It never goes back.
a No Huffman code is a prefix of another. || Symbols are placed only at the leaves of the tree. || A ||
%% al6
+ Dynamic programming needs optimal substructure and overlapping subproblems.
+ The longest common subsequence of lengths m and n takes O(mn) time.
x Memoisation is a bottom-up method. => It is top-down with stored results; tabulation is bottom-up.
x The 0/1 knapsack O(nW) algorithm is polynomial in the input size. => It is pseudo-polynomial.
a Dynamic programming is faster than plain recursion for Fibonacci numbers. || Each subproblem is solved only once. || A ||
%% al7
+ BFS finds shortest paths in an unweighted graph.
+ BFS and DFS both take O(V + E) with adjacency lists.
+ A directed graph has a topological order only if it has no cycle.
x DFS always finds the shortest path. => It finds some path; BFS finds the shortest in edges.
x A graph has only one topological order. => It may have many.
a DFS can detect a cycle in a directed graph. || A back edge to a vertex still on the recursion stack closes a cycle. || A ||
%% al8
+ Dijkstra's algorithm needs non-negative edge weights.
+ Bellman-Ford can detect a negative cycle.
+ Floyd-Warshall takes O(V³) time.
x Bellman-Ford is faster than Dijkstra. => It takes O(VE), which is slower.
x Adding a constant to every edge keeps shortest paths unchanged. => Paths with more edges grow more.
a Dijkstra's algorithm may fail with negative edges. || It never changes the distance of a vertex once it is finalised. || A ||
%% al9
+ A spanning tree of a graph with V vertices has V − 1 edges.
+ If all edge weights are different, the minimum spanning tree is unique.
+ Kruskal's algorithm takes edges in increasing order of weight.
x A minimum spanning tree always contains the shortest path between two vertices. => It minimises total weight, not each path.
x Prim's algorithm sorts all the edges first. => That is Kruskal; Prim grows one tree.
a The heaviest edge of a cycle is never needed in an MST when weights are distinct. || Removing it keeps the graph connected. || A ||
%% al10
+ Every problem in P is also in NP.
+ If one NP-complete problem has a polynomial solution, then P = NP.
x NP means "not polynomial". => It means non-deterministic polynomial: a solution can be checked quickly.
x The halting problem is NP-complete. => It is undecidable (NP-hard but not in NP).
a 2-SAT can be solved in polynomial time. || 3-SAT is NP-complete. || B || Both are true but one does not explain the other.
`);

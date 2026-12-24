/* Catalogue of all subjects. `bank` names the QBANK key once a subject's questions exist;
   subjects without a bank show their planned chapter map as "coming soon". */
window.SUBJECTS = [
  { id: "ml", name: "Machine Learning", glyph: "ŷ", color: "#b3261e", bank: "ml",
    note: "GATE DA syllabus: regression, classification, model selection, neural nets, clustering, PCA." },
  { id: "math", name: "Maths for AI", glyph: "∑", color: "#2d6a35", bank: "math",
    note: "Applied foundations: the linear algebra, calculus, probability, statistics and information theory that ML is built on." },
  { id: "dl", name: "Deep Learning", glyph: "∂", color: "#1c2a52", bank: "dl",
    note: "Optimisers, normalisation, CNNs, ResNets, RNN/LSTM, Transformers, VAEs, GANs, diffusion and contrastive learning." },
  { id: "meta", name: "Meta Learning", glyph: "μ", color: "#6b4c9a", bank: "meta",
    note: "Few-shot episodes, ProtoNets, MAML and Reptile, memory-augmented nets, benchmarks, meta-overfitting, meta-RL and in-context learning." },
  { id: "llm", name: "Large Language Models", glyph: "⟨T⟩", color: "#8a5a00", bank: "llm",
    note: "Tokenisation, positions, decoder Transformers, scaling laws, LoRA, RLHF/DPO, decoding, RAG, efficient inference and evaluation." },
  { id: "vlm", name: "Vision-Language Models", glyph: "◉", color: "#0f6e7a", bank: "vlm",
    note: "Image encoders, CLIP and SigLIP, captioning and VQA, Flamingo-style fusion, LLaVA-style projection, grounding and OCR, evaluation and hallucination." },
  { id: "mvlm", name: "Multimodal (MVLM)", glyph: "⊕", color: "#a0306a", bank: "mvlm",
    note: "Tokenising any modality, video-language models, audio and speech LMs, any-to-any generation, unified encoders and MoE, multimodal safety." },
  { id: "dsa", name: "Data Structures", glyph: "[ ]", color: "#4a5a1c", bank: "dsa",
    ese: 1, teacher: "Pankaj Sharma sir",
    note: "Arrays and two pointers, linked lists, stacks and queues, hashing, BSTs and AVL, heaps, graph representations, tries, union-find, segment and Fenwick trees." },
  { id: "algo", name: "Algorithms", glyph: "O(n)", color: "#5b3a1e", bank: "algo",
    ese: 1, teacher: "Pankaj Sharma sir",
    note: "Asymptotics and the Master theorem, sorting, binary search, divide and conquer, greedy, dynamic programming, BFS/DFS, shortest paths, MSTs, P vs NP." },
  { id: "py", name: "Python", glyph: ">>>", color: "#2f5f9e", bank: "py",
    ese: 1, teacher: "Pankaj Sharma sir",
    note: "Output tracing, control flow, scope and closures, collections, comprehensions and generators, OOP, exceptions and files, recursion, NumPy and pandas." },
  /* ---- ESE Electronics & Telecom, in the order of the official syllabus ---- */
  { id: "be", name: "Basic Electronics", glyph: "▷|", color: "#b3261e", bank: "be", ese: 1, teacher: "Umesh Dhande sir GATE Academy",
    note: "Semiconductors, diodes, BJT, FET and MOSFET, op-amps, optoelectronics." },
  { id: "ee", name: "Basic Electrical", glyph: "∿", color: "#8a5a00", bank: "ee", ese: 1, teacher: "GATE Academy",
    note: "DC and AC circuits, electromagnetism, transformers, machines, power sources and batteries." },
  { id: "ms", name: "Materials Science", glyph: "⬡", color: "#4a5a1c", bank: "ms", ese: 1, teacher: "ESE",
    note: "Crystals, ceramics and dielectrics, magnetic materials, superconductors, nanomaterials." },
  { id: "mi", name: "Measurements & Instrumentation", glyph: "◔", color: "#0f6e7a", bank: "mi", ese: 1, teacher: "GATE Academy",
    note: "Errors, meters and bridges, CRO and digital instruments, transducers and data acquisition." },
  { id: "nt", name: "Network Theory", glyph: "Ω", color: "#2f5f9e", bank: "nt", ese: 1, teacher: "Umesh Dhande sir GATE Academy",
    note: "Theorems and graphs, transients, resonance, two-port networks and state equations." },
  { id: "ad", name: "Analog & Digital Circuits", glyph: "&", color: "#6b4c9a", bank: "ad", ese: 1, teacher: "Umesh Dhande sir GATE Academy",
    note: "Amplifiers, feedback, oscillators, filters, logic, flip-flops, counters, converters, memories." },
  { id: "cm", name: "Communication Systems", glyph: "≈", color: "#a0306a", bank: "cm", ese: 1, teacher: "Umesh Dhande sir GATE Academy",
    note: "Random signals, noise and information, AM, FM, PCM, digital modulation, multiple access." },
  { id: "ct", name: "Control Systems", glyph: "⟲", color: "#2d6a35", bank: "ct", ese: 1, teacher: "Umesh Dhande sir GATE Academy",
    note: "Transfer functions, time response, Routh, root locus, Bode, Nyquist, PID and state space." },
  { id: "em", name: "Electromagnetics", glyph: "∇", color: "#1c2a52", bank: "em", ese: 1, teacher: "GATE Academy",
    note: "Maxwell's equations, plane waves, transmission lines, waveguides, antennas." },
  { id: "ae", name: "Advanced Electronics", glyph: "▦", color: "#5b3a1e", bank: "ae", ese: 1, teacher: "GATE Academy",
    note: "VLSI technology and design, testing, DSP, microprocessors, microcontrollers, embedded systems." },
  { id: "ac", name: "Advanced Communication", glyph: "⌁", color: "#b3541e", bank: "ac", ese: 1, teacher: "GATE Academy",
    note: "Networks and security, cellular, microwave and satellite, optical fibre." },
  /* ---- Core computer science: ESE Paper II, section 3, plus networks ---- */
  { id: "coa", name: "Computer Organization", glyph: "CPU", color: "#0f6e7a", bank: "coa", ese: 1, teacher: "GATE CSE",
    note: "Number systems, CPU and instructions, cache, pipelining and I/O." },
  { id: "os", name: "Operating Systems", glyph: "OS", color: "#2d6a35", bank: "os", ese: 1, teacher: "GATE CSE",
    note: "Processes and scheduling, deadlock, paging and virtual memory, files, disks, protection." },
  { id: "db", name: "Databases", glyph: "⋈", color: "#a0306a", bank: "db", ese: 1, teacher: "GATE CSE",
    note: "ER and SQL, normalisation, transactions and concurrency control, indexing." },
  { id: "cn", name: "Computer Networks", glyph: "IP", color: "#2f5f9e", bank: "cn", ese: 1, teacher: "Pankaj Sharma sir",
    note: "Layers and error control, medium access, IP and routing, TCP, applications and security." },
  { id: "pl", name: "Programming & Software", glyph: "{ }", color: "#8a5a00", bank: "pl", ese: 1, teacher: "Pankaj Sharma sir",
    note: "C output questions, language concepts and OOP, software engineering and ICT." }
];

/* The two tabs on the home page. */
window.TRACKS = {
  ece: { name: "ECE", exam: "ESE Electronics & Telecom", groups: [["Paper I syllabus", ["be", "ee", "ms", "mi", "nt", "ad"]], ["Paper II syllabus", ["cm", "ct", "em", "ae", "ac"]], ["Paper II: computer section", ["coa", "os", "db", "pl"]]] },
  cse: { name: "CSE", exam: "Computer Science in ESE style", groups: [["Core CS (in the ESE E&T Paper II)", ["coa", "os", "db", "pl", "cn"]], ["Data structures & coding", ["dsa", "algo", "py"]], ["AI and GATE DA", ["ml", "math", "dl", "meta", "llm", "vlm", "mvlm"]]] }
};
/* Date from the UPSC ESE 2027 schedule. Change it for the next cycle. */
window.EXAM = { name: "ESE 2027 Prelims", date: "2027-01-31" };

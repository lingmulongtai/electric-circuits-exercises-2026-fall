/*
 * ECE In-Class Test Notebook - question bank (40 questions).
 * Fields: en/ja (question), choices/choicesJa (4 options, index "correct" is right),
 * ans/ansJa (model answers), kw (key terms), f (KaTeX display formulas).
 * Edit this file to change questions; index.html and assets/app.js read it directly.
 */
window.QUESTIONS = [
  {
    "id": 1,
    "topic": "Intro",
    "en": "What is a 'virtual short' in an op-amp circuit?",
    "ja": "オペアンプ回路における『仮想短絡（virtual short）』とは何ですか？",
    "ans": "With negative feedback in the linear (unsaturated) region, the open-loop gain is huge, so the voltage difference between the non-inverting and inverting inputs is practically zero (V+ ≈ V-).",
    "ansJa": "負帰還がかかった線形動作領域（非飽和）では開ループ利得が非常に大きいため、非反転入力と反転入力の電位差がほぼゼロ（V+ ≈ V-）になる現象。",
    "kw": [
      "negative feedback",
      "linear region",
      "V+ ≈ V-",
      "high open-loop gain"
    ],
    "choices": [
      "With negative feedback in the linear region, V+ ≈ V- because open-loop gain is very large.",
      "The two input pins are physically soldered together with a wire.",
      "The output pin is shorted directly to ground through a capacitor.",
      "The power supply rails +Vs and GND are connected together."
    ],
    "choicesJa": [
      "負帰還がかかった線形領域で、開ループ利得が非常に大きいため V+ ≈ V- になること。",
      "2つの入力ピンを導線で物理的にはんだ付けして短絡すること。",
      "出力ピンをコンデンサ経由で直接GNDに短絡すること。",
      "電源レール +Vs と GND を直接つなぐこと。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{out}} = A_{OL}\\,(V_+ - V_-),\\quad A_{OL}\\to\\infty \\;\\Rightarrow\\; V_+ \\approx V_-"
    ]
  },
  {
    "id": 2,
    "topic": "Intro",
    "en": "What happens at the cutoff (corner) frequency fc = 1/(2πRC) of a 1st-order RC filter?",
    "ja": "1次RCフィルタの遮断周波数 fc = 1/(2πRC) では何が起きますか？",
    "ans": "The output amplitude drops to 1/√2 ≈ 0.707 of the passband value (-3 dB), and the phase shift is ±45° (+45° for HPF, -45° for LPF).",
    "ansJa": "出力振幅が通過帯域の 1/√2 ≈ 0.707倍（-3 dB）に低下し、位相が ±45°（HPF は +45°、LPF は -45°）ずれる。",
    "kw": [
      "1/√2 (0.707)",
      "-3 dB",
      "±45° phase shift"
    ],
    "choices": [
      "The output drops to 0.707 of passband amplitude (-3 dB) with a ±45° phase shift.",
      "The output drops to 0 V completely with a 180° phase shift.",
      "The output doubles (+6 dB) due to resonance.",
      "The capacitor behaves as an ideal short circuit with 0° phase shift."
    ],
    "choicesJa": [
      "出力が通過帯域振幅の 0.707倍（-3 dB）に下がり、位相が ±45° ずれる。",
      "出力が完全に 0 V になり、位相が 180° ずれる。",
      "共振によって出力が 2倍（+6 dB）になる。",
      "コンデンサが理想短絡のように振る舞い、位相差は 0° になる。"
    ],
    "correct": 0,
    "f": [
      "f_c = \\frac{1}{2\\pi RC},\\qquad |H(f_c)| = \\frac{1}{\\sqrt{2}} \\approx 0.707\\ \\ (-3\\ \\text{dB}),\\qquad \\varphi = \\pm 45^\\circ"
    ]
  },
  {
    "id": 3,
    "topic": "Session 1",
    "en": "How does a dynamic loudspeaker physically produce sound?",
    "ja": "ダイナミックスピーカーが物理的に音を出す仕組みは？",
    "ans": "AC audio current in the voice coil interacts with the permanent magnet's magnetic field, producing a Lorentz force (F = B·l·i) that moves the cone back and forth to create air pressure waves.",
    "ansJa": "永久磁石の磁界中にあるボイスコイルに音声の交流電流が流れるとローレンツ力（F = B·l·i）が発生し、振動板（コーン）を前後に動かして空気の圧力波（音）を作る。",
    "kw": [
      "voice coil",
      "permanent magnet",
      "Lorentz force (F=Bli)",
      "cone / pressure waves"
    ],
    "choices": [
      "AC current in the voice coil creates a Lorentz force in a magnetic field, moving the cone to make pressure waves.",
      "DC current heats the voice coil so expanding hot air produces sound.",
      "A piezoelectric crystal vibrates directly from the 50 Hz AC mains.",
      "Electrostatic sparks jump across the speaker terminals."
    ],
    "choicesJa": [
      "ボイスコイルの交流電流が磁界中でローレンツ力を生み、コーンを振動させて空気の圧力波を作る。",
      "直流電流でボイスコイルを加熱し、膨張した熱い空気で音を出す。",
      "圧電結晶が 50 Hz の商用交流電源で直接振動する。",
      "スピーカー端子間で静電気の火花が飛んで音が出る。"
    ],
    "correct": 0,
    "f": [
      "F = B\\,l\\,i(t)"
    ]
  },
  {
    "id": 4,
    "topic": "Session 1",
    "en": "How is a speaker modeled electrically in reality vs. in our basic PSpice simulation?",
    "ja": "スピーカーの実際の電気的等価モデルと、基本シミュレーションでの近似は？",
    "ans": "In reality it is an inductive, frequency-dependent load (coil resistance Re + inductance Le + mechanical resonance). In basic simulations we approximate it as a pure 8 Ω resistor.",
    "ansJa": "実際はボイスコイル抵抗 Re・インダクタンス Le・機械共振を含む周波数依存の誘導性負荷だが、基本シミュレーションでは公称インピーダンスと同じ純抵抗 8 Ω で近似する。",
    "kw": [
      "inductive load",
      "Re and Le",
      "mechanical resonance",
      "8 Ω resistor"
    ],
    "choices": [
      "Real: resistive + inductive (Re, Le) with mechanical resonance; Simulation: pure 8 Ω resistor.",
      "Real: pure capacitor; Simulation: ideal open circuit.",
      "Real: pure 8 Ω resistor at all frequencies; Simulation: 10 kΩ inductor.",
      "Real: ideal voltage source; Simulation: diode bridge."
    ],
    "choicesJa": [
      "実物：抵抗＋インダクタンス（Re, Le）と機械共振を持つ誘導性負荷／解析：純抵抗 8 Ω。",
      "実物：純粋なコンデンサ／解析：理想開放回路。",
      "実物：全周波数で純抵抗 8 Ω／解析：10 kΩ のインダクタ。",
      "実物：理想電圧源／解析：ダイオードブリッジ。"
    ],
    "correct": 0,
    "f": [
      "Z_{\\text{spk}}(f) = R_e + j2\\pi f L_e + Z_{\\text{mech}}(f)\\ \\approx\\ R_L = 8\\,\\Omega"
    ]
  },
  {
    "id": 5,
    "topic": "Session 1",
    "en": "What is the typical human audible frequency range?",
    "ja": "人間の可聴周波数帯域はおよそ何Hzから何Hzですか？",
    "ans": "Approximately 20 Hz to 20 kHz.",
    "ansJa": "およそ 20 Hz 〜 20 kHz。",
    "kw": [
      "20 Hz",
      "20 kHz"
    ],
    "choices": [
      "20 Hz to 20 kHz",
      "1 Hz to 1 kHz",
      "200 Hz to 5 kHz",
      "20 kHz to 200 kHz"
    ],
    "choicesJa": [
      "20 Hz 〜 20 kHz",
      "1 Hz 〜 1 kHz",
      "200 Hz 〜 5 kHz",
      "20 kHz 〜 200 kHz"
    ],
    "correct": 0,
    "f": [
      "20\\ \\text{Hz} \\le f_{\\text{audio}} \\le 20\\ \\text{kHz}"
    ]
  },
  {
    "id": 6,
    "topic": "Session 1",
    "en": "Why is a 100 nF ceramic capacitor (C5) connected in parallel with a 1 mF electrolytic capacitor (C3)?",
    "ja": "1 mF の電解コンデンサ（C3）に 100 nF のセラミック（C5）を並列にする理由は？",
    "ans": "For wideband supply decoupling: C3 handles low-frequency current surges but has high ESL (becomes inductive at high frequency), while low-ESL C5 shunts high-frequency noise to GND and prevents oscillation.",
    "ansJa": "広帯域デカップリングのため。電解コンデンサ C3 は低周波の大電流変動を吸収するが ESL が大きく高周波では誘導性になるため、ESL の小さいセラミック C5 で高周波ノイズを GND に逃がし発振を防ぐ。",
    "kw": [
      "wideband decoupling",
      "high ESL in electrolytic",
      "low ESL ceramic",
      "prevent oscillation"
    ],
    "choices": [
      "Wideband decoupling: C3 handles low frequencies, while low-ESL C5 shunts high-frequency noise where C3 becomes inductive.",
      "To increase total capacitance accurately from 1.0 mF to 1.0001 mF.",
      "To double the maximum voltage rating of the power supply.",
      "Because C3 only works for positive voltages and C5 only works for negative voltages."
    ],
    "choicesJa": [
      "広帯域デカップリング：C3 が低域を担当し、C3 が誘導性になる高域のノイズを低 ESL の C5 が GND へ逃がすため。",
      "合成容量を 1.0 mF から正確に 1.0001 mF に増やすため。",
      "電源の最大耐圧を 2 倍にするため。",
      "C3 は正電圧専用、C5 は負電圧専用だから。"
    ],
    "correct": 0,
    "f": [
      "Z_C(f) = \\text{ESR} + j\\left(2\\pi f\\,\\text{ESL} - \\frac{1}{2\\pi f C}\\right)"
    ]
  },
  {
    "id": 7,
    "topic": "Session 1",
    "en": "Which capacitor technologies are used in our TDA2050 circuit and why?",
    "ja": "TDA2050 回路で使われるコンデンサの種類（電解・セラミック・フィルム）と用途は？",
    "ans": "Electrolytic for large values (C2, C3, C4, C7; polarized, high ESL), ceramic for low-ESL high-frequency decoupling (C5), and film for stable, low-distortion signal/Zobel paths (C1, C6).",
    "ansJa": "電解は大容量用（C2, C3, C4, C7：有極性・ESL大）、セラミックは高周波デカップリング用（C5：低ESL）、フィルムは安定・低歪みが必要な経路用（C1, C6：無極性）。",
    "kw": [
      "electrolytic (large C, polarized)",
      "ceramic (low ESL)",
      "film (stable, low distortion)"
    ],
    "choices": [
      "Electrolytic for high capacitance (C2,C3,C4,C7), ceramic for HF decoupling (C5), film for low-distortion/Zobel (C1,C6).",
      "Only ceramic capacitors are used because electrolytic capacitors cannot exceed 1 nF.",
      "Only film capacitors are used because they are polarized.",
      "Electrolytic for 100 nF high-frequency bypass and ceramic for 1000 µF bulk storage."
    ],
    "choicesJa": [
      "大容量は電解（C2,C3,C4,C7）、高周波バイパスはセラミック（C5）、低歪み・ゾベルはフィルム（C1,C6）。",
      "電解は 1 nF 以上作れないためセラミックのみ使う。",
      "有極性なのでフィルムコンデンサのみを使う。",
      "100 nF の高周波バイパスに電解、1000 µF の大容量にセラミックを使う。"
    ],
    "correct": 0,
    "f": [
      "\\underbrace{C_2,\\ C_3,\\ C_4,\\ C_7}_{\\text{electrolytic}}\\qquad \\underbrace{C_5}_{\\text{ceramic}}\\qquad \\underbrace{C_1,\\ C_6}_{\\text{film}}"
    ]
  },
  {
    "id": 8,
    "topic": "Session 2 AC",
    "en": "What forms the input high-pass filter, and what is its cutoff frequency?",
    "ja": "入力ハイパスフィルタを構成する部品と遮断周波数は？",
    "ans": "C1 (2.2 µF) and R3 (22 kΩ) form a 1st-order HPF (with C2 AC-grounding V_BIAS). Its cutoff frequency is fc = 1/(2π·22k·2.2µ) ≈ 3.29 Hz (PSpice: 3.37 Hz).",
    "ansJa": "C2 により V_BIAS が交流接地された状態で、C1（2.2 µF）と R3（22 kΩ）が1次HPFを構成し、遮断周波数は約 3.29 Hz（PSpice: 3.37 Hz）。",
    "kw": [
      "C1 (2.2 µF)",
      "R3 (22 kΩ)",
      "3.3 Hz",
      "DC blocking"
    ],
    "choices": [
      "C1 (2.2 µF) and R3 (22 kΩ), giving fc ≈ 3.3 Hz.",
      "C7 (1000 µF) and R5 (22 kΩ), giving fc ≈ 20 kHz.",
      "R6 (2.2 Ω) and C6 (0.47 µF), giving fc ≈ 154 kHz.",
      "R1 and R2 alone, giving fc ≈ 1 kHz."
    ],
    "choicesJa": [
      "C1（2.2 µF）と R3（22 kΩ）で、遮断周波数は約 3.3 Hz。",
      "C7（1000 µF）と R5（22 kΩ）で、遮断周波数は約 20 kHz。",
      "R6（2.2 Ω）と C6（0.47 µF）で、遮断周波数は約 154 kHz。",
      "R1 と R2 のみで、遮断周波数は約 1 kHz。"
    ],
    "correct": 0,
    "f": [
      "f_c = \\frac{1}{2\\pi R_3 C_1} = \\frac{1}{2\\pi\\,(22\\,\\text{k}\\Omega)(2.2\\,\\mu\\text{F})} \\approx 3.3\\ \\text{Hz}"
    ]
  },
  {
    "id": 9,
    "topic": "Session 2 AC",
    "en": "Applying the superposition principle, how do C3 and C5 influence the input signal V(INP)/V(VIN)?",
    "ja": "重ね合わせの理より、C3 と C5 は入力信号 V(INP)/V(VIN) にどう影響しますか？",
    "ans": "Turning off the ideal DC supply shorts +Vs to GND, so C3 and C5 are in parallel with a short and have no effect on V(INP)/V(VIN). With a real noisy supply, they shunt supply ripple to ground.",
    "ansJa": "重ね合わせの理で理想直流電源 +Vs をゼロ（GND と短絡）と置くと、C3・C5 は短絡に並列なので入力伝達特性には影響しない。実回路では電源リップルを GND に逃がす。",
    "kw": [
      "superposition",
      "short ideal Vs to GND",
      "no effect on ideal input signal",
      "shunts real supply ripple"
    ],
    "choices": [
      "With an ideal Vs shorted to GND, C3 and C5 have no effect on V(INP)/V(VIN); in reality they shunt supply ripple.",
      "They cut the input signal in half across all audio frequencies.",
      "They act as a low-pass filter at 20 Hz on the input pin.",
      "They set the closed-loop gain of the amplifier to 33.3."
    ],
    "choicesJa": [
      "理想電源 Vs を短絡と置くと C3・C5 は入力特性に影響しない（実回路では電源リップルを GND へ逃がす）。",
      "すべての可聴周波数で入力信号を半分に減衰させる。",
      "入力ピンで 20 Hz のローパスフィルタとして働く。",
      "アンプの閉ループ利得を 33.3 倍に設定する。"
    ],
    "correct": 0,
    "f": [
      "V_S \\to 0\\ (\\text{short}) \\;\\Rightarrow\\; C_3, C_5 \\parallel \\text{short} \\;\\Rightarrow\\; \\frac{V_{\\text{INP}}}{V_{\\text{IN}}}\\ \\text{unchanged}"
    ]
  },
  {
    "id": 10,
    "topic": "Session 2 AC",
    "en": "What is the effect of removing capacitor C2 (100 µF)?",
    "ja": "コンデンサ C2（100 µF）を外すとどのような影響がありますか？",
    "ans": "Input resistance increases from 22 kΩ to 33 kΩ (lowering input fc from 3.37 Hz to 2.20 Hz), and Supply Voltage Rejection (SVR) degrades drastically—100 Hz supply hum at the speaker increases by >50 dB.",
    "ansJa": "実効入力抵抗が 22 kΩ → 33 kΩ に増えて入力遮断周波数が 3.37 Hz → 2.20 Hz に下がるが、それ以上に電源リップル除去比（SVR）が 50 dB 以上悪化し、大きな電源ハム雑音が出る。",
    "kw": [
      "Reff = 33 kΩ",
      "fc drops to 2.2 Hz",
      "SVR degrades >50 dB",
      "supply hum"
    ],
    "choices": [
      "Input fc drops slightly (3.37 → 2.20 Hz), and supply ripple rejection (SVR) degrades by >50 dB.",
      "The amplifier output immediately saturates to +15 V.",
      "The closed-loop gain increases from 30 dB to 80 dB.",
      "The speaker receives 7.5 V DC."
    ],
    "choicesJa": [
      "入力遮断周波数がわずかに下がり（3.37 → 2.20 Hz）、電源リップル除去比（SVR）が 50 dB 以上悪化する。",
      "アンプ出力が即座に +15 V に飽和する。",
      "閉ループ利得が 30 dB から 80 dB に上がる。",
      "スピーカーに 7.5 V の直流電圧がかかる。"
    ],
    "correct": 0,
    "f": [
      "R_{\\text{eff}} = R_3 + R_1 \\parallel R_2 = 22 + 11 = 33\\ \\text{k}\\Omega",
      "f_c = \\frac{1}{2\\pi\\,(33\\,\\text{k}\\Omega)(2.2\\,\\mu\\text{F})} \\approx 2.2\\ \\text{Hz}"
    ]
  },
  {
    "id": 11,
    "topic": "Session 2 AC",
    "en": "What is the nominal midband (flat-gain) voltage gain of our TDA2050 amplifier?",
    "ja": "TDA2050 アンプの通過帯域（平坦領域）の公称電圧利得は？",
    "ans": "G = 1 + R5/R4 = 1 + 22 kΩ / 680 Ω ≈ 33.35 V/V (30.46 dB; PSpice: 33.24 V/V = 30.43 dB).",
    "ansJa": "非反転増幅なので G = 1 + R5/R4 = 1 + 22 kΩ / 680 Ω ≈ 33.35 倍（30.46 dB、PSpice: 33.24 倍 = 30.43 dB）。",
    "kw": [
      "1 + R5/R4",
      "33.35 V/V",
      "30.46 dB"
    ],
    "choices": [
      "1 + R5/R4 ≈ 33.35 V/V (30.46 dB)",
      "R5/R4 ≈ 10 V/V (20 dB)",
      "1 V/V (0 dB)",
      "10,000 V/V (80 dB)"
    ],
    "choicesJa": [
      "1 + R5/R4 ≈ 33.35 倍（30.46 dB）",
      "R5/R4 ≈ 10 倍（20 dB）",
      "1 倍（0 dB）",
      "10,000 倍（80 dB）"
    ],
    "correct": 0,
    "f": [
      "G = 1 + \\frac{R_5}{R_4} = 1 + \\frac{22\\,\\text{k}\\Omega}{680\\,\\Omega} \\approx 33.35",
      "20\\log_{10}(33.35) \\approx 30.46\\ \\text{dB}"
    ]
  },
  {
    "id": 12,
    "topic": "Session 2 AC",
    "en": "What is the DC gain of the amplifier, and what happens if C4 is shorted or left open?",
    "ja": "直流利得はいくつか？また C4 を短絡・開放するとどうなりますか？",
    "ans": "Normal DC gain is 1 V/V (0 dB) because C4 is open at DC, keeping Pin 4 at Vs/2. Shorting C4 amplifies the 7.5 V bias by 33.35×, causing hard DC saturation (+13.45 V). Opening C4 makes gain = 1 (0 dB) at all frequencies.",
    "ansJa": "通常時は直流で C4 が開放となるため DC 利得は 1 倍（0 dB）で出力が Vs/2 に保たれる。C4 を短絡すると 7.5 V を 33.35 倍しようとして正電源側に飽和（+13.45 V）。C4 を開放すると全周波数で利得 1 倍（増幅しない）。",
    "kw": [
      "DC gain = 1 (0 dB)",
      "shorted → DC saturation",
      "open → unity gain at all f"
    ],
    "choices": [
      "DC gain = 1 (0 dB). Shorting C4 causes DC saturation (+13.45 V); opening C4 gives 0 dB gain at all frequencies.",
      "DC gain = 33.3. Shorting C4 improves bass response; opening C4 increases gain to 80 dB.",
      "DC gain = 0. Removing C4 has no effect on DC or AC operation.",
      "DC gain = -33.3. Shorting C4 turns the circuit into an oscillator."
    ],
    "choicesJa": [
      "DC 利得 = 1（0 dB）。C4 短絡で DC 飽和（+13.45 V）、C4 開放で全周波数 0 dB（増幅なし）。",
      "DC 利得 = 33.3。C4 短絡で低音が良くなり、C4 開放で利得が 80 dB に上がる。",
      "DC 利得 = 0。C4 を外しても直流・交流ともに変化なし。",
      "DC 利得 = -33.3。C4 短絡で発振器になる。"
    ],
    "correct": 0,
    "f": [
      "G_{\\text{DC}} = 1\\ \\ (C_4\\ \\text{open}),\\qquad G_{\\text{AC}} = 1 + \\frac{R_5}{R_4} \\approx 33.35"
    ]
  },
  {
    "id": 13,
    "topic": "Session 2 AC",
    "en": "What is the role of the R6C6 network (2.2 Ω and 0.47 µF) at the output?",
    "ja": "出力段の R6C6 フィルタ（ゾベルネットワーク）の役割は？",
    "ans": "It is a Zobel (Boucherot) network (fz ≈ 154 kHz). It keeps the load resistive at high frequencies where the speaker voice coil becomes inductive, preventing high-frequency parasitic oscillation.",
    "ansJa": "ゾベルネットワーク（fz ≈ 154 kHz）。スピーカーのボイスコイルが誘導性になる超高域で C6 が導通して抵抗性負荷を維持し、高周波の寄生発振を防止する。",
    "kw": [
      "Zobel network",
      "154 kHz",
      "resistive load at HF",
      "prevent oscillation"
    ],
    "choices": [
      "Zobel network: provides a resistive load at high frequencies to prevent oscillation with an inductive speaker.",
      "Blocks DC offset from reaching the speaker.",
      "Sets the midband gain to 30.46 dB.",
      "Filters out 50 Hz / 60 Hz mains hum."
    ],
    "choicesJa": [
      "ゾベルネットワーク：誘導性スピーカーに対し高周波で抵抗性負荷を与え、寄生発振を防ぐ。",
      "スピーカーに直流オフセットが流れないよう遮断する。",
      "通過帯域の利得を 30.46 dB に設定する。",
      "50 Hz / 60 Hz の商用電源ハムを除去する。"
    ],
    "correct": 0,
    "f": [
      "f_z = \\frac{1}{2\\pi R_6 C_6} = \\frac{1}{2\\pi\\,(2.2\\,\\Omega)(0.47\\,\\mu\\text{F})} \\approx 154\\ \\text{kHz}"
    ]
  },
  {
    "id": 14,
    "topic": "Session 2 AC",
    "en": "What is the best way to provide a volume control for the user, and why not vary R5?",
    "ja": "音量調節を実装する最適な方法と、R5 を可変抵抗にしない理由は？",
    "ans": "Insert an audio-taper (logarithmic) potentiometer as a voltage divider at the input before C1. Varying R5 risks dropping gain below the TDA2050's 24 dB stability minimum (oscillation) and cannot mute to zero.",
    "ansJa": "C1 の手前の入力段に Aカーブ（対数）ポテンショメータを分圧器として入れる。R5 を変えると TDA2050 の最低安定利得（24 dB）を下回って発振の危険があり、無音（0倍）にもできない。",
    "kw": [
      "input potentiometer before C1",
      "audio-taper / log",
      "min stable gain 24 dB",
      "cannot mute"
    ],
    "choices": [
      "Use a logarithmic potentiometer before C1; varying R5 risks oscillation below 24 dB gain and cannot mute to zero.",
      "Place a potentiometer in series with the 8 Ω speaker.",
      "Vary the power supply voltage Vs from 0 V to 15 V.",
      "Remove C4 to reduce the volume smoothly."
    ],
    "choicesJa": [
      "C1 手前に対数ポテンショメータを入れる。R5 可変は 24 dB 未満で発振の危険があり無音にもできない。",
      "8 Ω スピーカーと直列にポテンショメータを入れる。",
      "電源電圧 Vs を 0 V〜15 V で変化させる。",
      "C4 を取り外して滑らかに音量を下げる。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{in}}' = \\alpha\\,V_{\\text{in}}\\ \\ (0 \\le \\alpha \\le 1),\\qquad G_{\\min} = 24\\ \\text{dB} \\approx 15.8"
    ]
  },
  {
    "id": 15,
    "topic": "Session 2 AC",
    "en": "When replacing TDA2050 with µA741 (RL = 10 kΩ), how does AC behavior change and what does R6C6 do?",
    "ja": "µA741（RL=10 kΩ）に替えたときの周波数特性の変化と R6C6 の影響は？",
    "ans": "µA741 has lower GBWP (~1 MHz), cutting fH from ~80 kHz to ~30 kHz. Its high output resistance (~150 Ω) interacts with C6 (0.47 µF) to create an extra pole, reducing phase margin and causing a +5.5 dB resonant peak near 10–12 kHz.",
    "ansJa": "µA741 は GBWP（約 1 MHz）が小さく上限 fH が約 80 kHz → 30 kHz に低下する。さらに高い出力抵抗（約 150 Ω）と C6（0.47 µF）が追加の極を作り位相余裕が減って 10–12 kHz 付近に +5.5 dB の共振ピークが発生する。",
    "kw": [
      "lower GBWP (~1 MHz)",
      "high Rout (~150 Ω)",
      "extra pole",
      "+5.5 dB resonant peak"
    ],
    "choices": [
      "Lower GBWP cuts fH to ~30 kHz, and µA741's high Rout (~150 Ω) + C6 causes a +5.5 dB resonant peak near 10–12 kHz.",
      "Bandwidth expands to 10 MHz and R6C6 makes the gain completely flat.",
      "Midband gain drops to 0 dB because µA741 has no negative feedback.",
      "R6C6 eliminates all distortion and doubles the output current."
    ],
    "choicesJa": [
      "GBWP 低下で fH が約 30 kHz に下がり、高い出力抵抗（約 150 Ω）と C6 により 10–12 kHz に +5.5 dB の共振ピークが出る。",
      "帯域が 10 MHz に広がり、R6C6 で完全に平坦になる。",
      "µA741 は負帰還できないため通過帯域利得が 0 dB になる。",
      "R6C6 がすべての歪みを消し出力電流を 2 倍にする。"
    ],
    "correct": 0,
    "f": [
      "f_H \\approx \\frac{\\text{GBWP}}{G} = \\frac{1\\ \\text{MHz}}{33.35} \\approx 30\\ \\text{kHz}",
      "f_p \\approx \\frac{1}{2\\pi\\,(R_{\\text{out}} + R_6)\\,C_6} = \\frac{1}{2\\pi\\,(152\\,\\Omega)(0.47\\,\\mu\\text{F})} \\approx 2.2\\ \\text{kHz}"
    ]
  },
  {
    "id": 16,
    "topic": "Session 2 AC",
    "en": "What are the two roles of capacitor C7 (1000 µF)?",
    "ja": "出力コンデンサ C7（1000 µF）の2つの役割は？",
    "ans": "1) Blocks the Vs/2 DC offset so no DC current heats or offsets the speaker cone. 2) Forms the output high-pass filter with RL (fc = 1/(2π·RL·C7) ≈ 19.9 Hz at 8 Ω, 23.4 Hz at 6.8 Ω).",
    "ansJa": "① アンプ出力の Vs/2 直流オフセットを遮断してスピーカーの焼損・振動板偏りを防ぐ。② 負荷 RL と出力ハイパスフィルタを構成する（8 Ω で 19.9 Hz、6.8 Ω で 23.4 Hz）。",
    "kw": [
      "blocks Vs/2 DC offset",
      "protects speaker",
      "output HPF (~20 Hz)"
    ],
    "choices": [
      "Blocks the Vs/2 DC offset from the speaker and forms the output HPF (~20 Hz with 8 Ω).",
      "Sets the midband voltage gain and prevents RF oscillation.",
      "Smooths the DC power supply rail +Vs.",
      "Creates the +7.5 V mid-supply bias voltage."
    ],
    "choicesJa": [
      "スピーカーへの Vs/2 直流オフセットを遮断し、8 Ω と約 20 Hz の出力 HPF を構成する。",
      "通過帯域の電圧利得を決め、高周波発振を防ぐ。",
      "直流電源レール +Vs を平滑化する。",
      "+7.5 V の中点バイアス電圧を生成する。"
    ],
    "correct": 0,
    "f": [
      "f_c = \\frac{1}{2\\pi R_L C_7} = \\frac{1}{2\\pi\\,(8\\,\\Omega)(1000\\,\\mu\\text{F})} \\approx 19.9\\ \\text{Hz}"
    ]
  },
  {
    "id": 17,
    "topic": "Session 2-3",
    "en": "With Vs = 15 V and no input signal, what DC voltages do you expect at V_BIAS, Pin 1, Pin 2, Pin 4, and across the load?",
    "ja": "Vs=15 V・無信号時、V_BIAS・Pin 1/2/4・負荷両端の DC 電圧はそれぞれいくつ？",
    "ans": "V_BIAS, Pin 1, Pin 2, and Pin 4 (before C7) are all about +7.5 V (= Vs/2). Across the load resistor (after C7), the DC voltage is 0 V.",
    "ansJa": "V_BIAS、Pin 1、Pin 2、Pin 4（C7 前）はすべて約 +7.5 V（= Vs/2）。C7 後の負荷抵抗両端は 0 V。",
    "kw": [
      "+7.5 V (Vs/2)",
      "Pin 4 before C7 = 7.5 V",
      "load after C7 = 0 V"
    ],
    "choices": [
      "V_BIAS, Pin 1, Pin 2, Pin 4 ≈ +7.5 V (Vs/2); across load (after C7) ≈ 0 V.",
      "All nodes including the load resistor are at +7.5 V.",
      "Pin 1 and Pin 2 are at 0 V; Pin 4 and load are at +15 V.",
      "All nodes are at 0 V when there is no input signal."
    ],
    "choicesJa": [
      "V_BIAS・Pin 1・Pin 2・Pin 4 は約 +7.5 V（Vs/2）、C7 後の負荷両端は約 0 V。",
      "負荷抵抗を含めすべてのノードが +7.5 V。",
      "Pin 1・2 は 0 V、Pin 4 と負荷は +15 V。",
      "無信号なのですべてのノードが 0 V。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{BIAS}} = V_S\\,\\frac{R_2}{R_1 + R_2} = 15 \\times \\frac{22}{44} = 7.5\\ \\text{V}"
    ]
  },
  {
    "id": 18,
    "topic": "Session 2-3",
    "en": "For a 0.10 V peak sine input at 1 Hz, 1 kHz, and 10 kHz, what load outputs do you expect?",
    "ja": "0.10 V ピーク正弦波（1 Hz / 1 kHz / 10 kHz）入力時の負荷出力は？",
    "ans": "At 1 Hz, cascaded HPFs attenuate the output to ~4.8 mV peak. At 1 kHz and 10 kHz (in passband), we get clean ~3.33 V peak (6.66 Vpp) sine waves centered at 0 V.",
    "ansJa": "1 Hz は複数の HPF で大きく減衰し約 4.8 mV ピーク。1 kHz と 10 kHz は通過帯域内なので 0 V 中心の綺麗な正弦波（約 3.33 V ピーク＝6.66 Vpp）になる。",
    "kw": [
      "1 Hz ≈ 4.8 mV",
      "1 kHz & 10 kHz ≈ 3.33 Vp",
      "centered at 0 V"
    ],
    "choices": [
      "1 Hz is heavily attenuated (~4.8 mVp); 1 kHz and 10 kHz give clean ~3.33 Vp sine waves centered at 0 V.",
      "All three frequencies give the exact same 3.33 Vp output.",
      "1 Hz gives 3.33 Vp, while 1 kHz and 10 kHz are completely blocked.",
      "10 kHz clips severely because it is above the 2 kHz bandwidth."
    ],
    "choicesJa": [
      "1 Hz は大きく減衰（約 4.8 mVp）、1 kHz と 10 kHz は 0 V 中心の綺麗な約 3.33 Vp 正弦波。",
      "3つの周波数すべてでまったく同じ 3.33 Vp が出力される。",
      "1 Hz のみ 3.33 Vp で、1 kHz と 10 kHz は完全に遮断される。",
      "10 kHz は 2 kHz 帯域を超えるため激しくクリップする。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{out,peak}} = G\\,V_{\\text{in,peak}} \\approx 33.3 \\times 0.1\\ \\text{V} \\approx 3.33\\ \\text{V}"
    ]
  },
  {
    "id": 19,
    "topic": "Session 2-3",
    "en": "At 1 kHz with 0.10 Vp input, what is the load power dissipation, and where does the power come from?",
    "ja": "1 kHz・0.10 Vp 入力時の負荷消費電力はいくらで、その電力源はどこですか？",
    "ans": "With Vout ≈ 3.33 Vp (2.35 Vrms): P_avg ≈ 0.69 W (P_peak ≈ 1.38 W) into 8 Ω, or ~0.82 W into 6.8 Ω. The power comes from the DC power supply (+Vs), not the input source (<0.5 µW).",
    "ansJa": "Vout ≈ 3.33 Vp（2.35 Vrms）より、8 Ω で平均約 0.69 W（ピーク 1.38 W）、6.8 Ω で平均約 0.82 W。電力は入力信号源（<0.5 µW）ではなく直流電源（+Vs）から供給される。",
    "kw": [
      "P_avg = Vrms²/RL",
      "0.69 W (8 Ω) / 0.82 W (6.8 Ω)",
      "supplied by DC rail +Vs"
    ],
    "choices": [
      "~0.69 W avg (8 Ω) or ~0.82 W (6.8 Ω); supplied by the DC power supply (+Vs).",
      "~0.69 W avg; supplied directly by the signal generator input.",
      "~15 W avg; stored inside capacitor C1.",
      "~0.01 W avg; supplied by feedback resistor R5."
    ],
    "choicesJa": [
      "平均約 0.69 W（8 Ω）または約 0.82 W（6.8 Ω）。電力源は直流電源（+Vs）。",
      "平均約 0.69 W。電力源は信号発生器の入力信号そのもの。",
      "平均約 15 W。コンデンサ C1 に蓄えられた電力。",
      "平均約 0.01 W。帰還抵抗 R5 から供給される。"
    ],
    "correct": 0,
    "f": [
      "P_{\\text{avg}} = \\frac{V_{\\text{peak}}^2}{2R_L} = \\frac{(3.33\\ \\text{V})^2}{2 \\times 8\\,\\Omega} \\approx 0.69\\ \\text{W}"
    ]
  },
  {
    "id": 20,
    "topic": "Session 2-3",
    "en": "What happens when you increase the input amplitude to 1.0 V peak (Vs = 15 V), and what is the acoustic result?",
    "ja": "入力振幅を 1.0 V ピークまで上げると何が起き、音はどう聞こえますか？",
    "ans": "Output hits the headroom limits (±5.95 V at load) causing hard clipping (flat-topped wave). Volume increases, and strong odd-order harmonics create a harsh, buzzy, heavily distorted sound.",
    "ansJa": "出力がヘッドルーム限界（負荷両端で約 ±5.95 V）に当たり上下が平らになるハードクリッピングが発生。音量は大きくなるが奇数次高調波が大量に出てブザーのようなザラついた歪み音になる。",
    "kw": [
      "hard clipping",
      "±5.95 V limit",
      "odd harmonics",
      "harsh / buzzy distortion"
    ],
    "choices": [
      "Hard clipping at ±5.95 V produces odd harmonics, making a louder, harsh, buzzy distorted sound.",
      "Output reaches ±33.3 V cleanly with pure sound.",
      "The output frequency doubles cleanly with no distortion.",
      "The amplifier automatically lowers its gain to prevent clipping."
    ],
    "choicesJa": [
      "±5.95 V でハードクリッピングし奇数次高調波が発生、音量が大きくザラついたブザー状の歪み音になる。",
      "歪みなく ±33.3 V まで出力され澄んだ音になる。",
      "歪みなく出力周波数だけが 2 倍になる。",
      "アンプが自動で利得を下げてクリッピングを防ぐ。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{out,max}} \\approx \\frac{V_S}{2} - V_{\\text{drop}} = 7.5 - 1.55 = 5.95\\ \\text{V}"
    ]
  },
  {
    "id": 21,
    "topic": "Session 2-3",
    "en": "Why can't µA741 drive an 8 Ω speaker directly in transient simulation?",
    "ja": "時間応答で µA741 が 8 Ω スピーカーを直接駆動できない理由は？",
    "ans": "µA741 is a small-signal op-amp with an output current limit of only ~25 mA (TDA2050 is up to 5 A), so across 8 Ω its output collapses to ±0.325 V (~13 mW). Even at 10 kΩ, 10 kHz distorts due to its low slew rate (~0.5 V/µs).",
    "ansJa": "µA741 は小信号用で出力電流制限が約 25 mA しかない（TDA2050 は最大 5 A）ため、8 Ω 負荷では出力が ±0.325 V（約 13 mW）に崩壊する。10 kΩ 負荷でも低スルーレート（約 0.5 V/µs）で 10 kHz が歪む。",
    "kw": [
      "~25 mA current limit",
      "collapses to ±0.325 V",
      "low slew rate (~0.5 V/µs)"
    ],
    "choices": [
      "Its ~25 mA output current limit collapses the 8 Ω output to ±0.325 V (and low slew rate hurts 10 kHz).",
      "µA741 cannot operate with a 15 V power supply.",
      "µA741 only amplifies DC signals, not AC signals.",
      "µA741 has a gain of less than 1."
    ],
    "choicesJa": [
      "約 25 mA の出力電流制限により 8 Ω 負荷では ±0.325 V に崩壊する（また低スルーレートで 10 kHz が劣化）。",
      "µA741 は 15 V 電源では動作しない。",
      "µA741 は直流専用で交流信号を増幅できない。",
      "µA741 は利得が 1 未満しかない。"
    ],
    "correct": 0,
    "f": [
      "I_{\\text{peak}} = \\frac{V_{\\text{peak}}}{R_L} = \\frac{3.33\\ \\text{V}}{8\\,\\Omega} \\approx 0.42\\ \\text{A}\\ \\gg\\ 25\\ \\text{mA}"
    ]
  },
  {
    "id": 22,
    "topic": "Session 2-3",
    "en": "Why is a heat-sink needed for both the dummy load resistor and the TDA2050 IC?",
    "ja": "電力抵抗と TDA2050 の両方にヒートシンク（放熱対策）が必要な理由は？",
    "ans": "The load resistor turns all delivered AC power into Joule heat (>4 W when clipping). The TDA2050 is a linear class-AB amplifier whose output transistors drop voltage while carrying load current, generating internal heat; a heat-sink lowers thermal resistance to prevent thermal shutdown or damage.",
    "ansJa": "負荷抵抗は供給電力をすべてジュール熱に変える（クリップ時は 4 W 超）。TDA2050 はリニア AB 級アンプのため出力トランジスタに電圧降下と電流が同時にかかり内部発熱する。ヒートシンクで熱抵抗を下げ、サーマルシャットダウンや破損を防ぐ。",
    "kw": [
      "Joule heat in resistor",
      "class-AB internal loss",
      "lower thermal resistance",
      "prevent thermal shutdown"
    ],
    "choices": [
      "The resistor dissipates all load power as heat, and TDA2050 loses power internally across its output transistors; heatsinking prevents overheating/shutdown.",
      "To increase the voltage gain of the amplifier from 30 dB to 40 dB.",
      "To shield the circuit from 50 Hz magnetic fields only.",
      "Because capacitors C3 and C7 generate most of the heat."
    ],
    "choicesJa": [
      "抵抗は負荷電力をすべて熱に変え、TDA2050 も出力段の内部損失で発熱するため、過熱・サーマルシャットダウンを防ぐ。",
      "アンプの電圧利得を 30 dB から 40 dB に上げるため。",
      "50 Hz の磁界シールドのみが目的。",
      "コンデンサ C3 と C7 が最も発熱するため。"
    ],
    "correct": 0,
    "f": [
      "P_{\\text{DC}} = P_{\\text{load}} + P_{\\text{IC}},\\qquad P_{\\text{load}} = \\frac{V_{\\text{rms}}^2}{R_L}"
    ]
  },
  {
    "id": 23,
    "topic": "Session 4",
    "en": "How does changing the power supply voltage Vs between 10 V and 15 V affect the circuit?",
    "ja": "電源電圧 Vs を 10 V〜15 V の間で変えると回路動作はどう変わりますか？",
    "ans": "Small-signal gain stays ~33.2×, but V_BIAS shifts (5.0 → 7.5 V) and unclipped peak swing grows from ±3.45 V to ±5.95 V, tripling max unclipped average power (0.74 W → 2.21 W at 8 Ω).",
    "ansJa": "小信号利得（約 33.2 倍）は変わらないが、V_BIAS が 5.0 → 7.5 V に移り、最大無歪み出力振幅が ±3.45 V → ±5.95 V に拡大するため、最大無歪み平均電力が約 3 倍（8 Ω で 0.74 W → 2.21 W）になる。",
    "kw": [
      "gain unchanged",
      "V_BIAS = Vs/2",
      "headroom ±3.45 → ±5.95 V",
      "max power triples"
    ],
    "choices": [
      "Small-signal gain is unchanged, but V_BIAS and headroom grow, tripling max unclipped power (0.74 → 2.21 W at 8 Ω).",
      "Voltage gain increases linearly by 50% when Vs increases from 10 V to 15 V.",
      "The -3 dB lower cutoff frequency doubles at 15 V.",
      "Changing Vs has no effect on clipping threshold."
    ],
    "choicesJa": [
      "小信号利得は不変だが V_BIAS とヘッドルームが広がり、最大無歪み電力が約 3 倍（0.74 → 2.21 W @ 8 Ω）になる。",
      "Vs を 10 V から 15 V にすると電圧利得も比例して 50% 増える。",
      "15 V では下限 -3 dB 遮断周波数が 2 倍になる。",
      "Vs を変えてもクリッピング開始電圧は一切変わらない。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{out,max}} \\approx \\frac{V_S}{2} - 1.55\\ \\text{V},\\qquad P_{\\max} = \\frac{V_{\\text{out,max}}^2}{2R_L}",
      "10\\ \\text{V}:\\ 0.74\\ \\text{W} \\;\\longrightarrow\\; 15\\ \\text{V}:\\ 2.21\\ \\text{W}\\quad (R_L = 8\\,\\Omega)"
    ]
  },
  {
    "id": 24,
    "topic": "Session 4",
    "en": "What do you expect when applying a sum of two sinusoids (e.g., 1 kHz + 2 kHz) linearly vs. when clipping?",
    "ja": "2つの正弦波の和（1 kHz + 2 kHz など）を入力したとき、線形域とクリッピング域でどう違いますか？",
    "ans": "Linearly, superposition holds: both tones are amplified equally and only the original two spectral peaks appear. Under clipping, nonlinearity generates harmonics plus intermodulation distortion (IMD: f2 ± f1, 2f1 ± f2), sounding harsh/muddy.",
    "ansJa": "線形域では重ね合わせが成り立ち2成分が同じ倍率で増幅され元の2本のピークしか出ない。クリッピングすると非線形性により高調波に加えて混変調歪み（IMD: f2±f1 等）が生じ濁った音になる。",
    "kw": [
      "superposition in linear region",
      "same shape / 2 peaks",
      "clipping → harmonics + IMD"
    ],
    "choices": [
      "Linear: both tones amplify equally (2 peaks). Clipping: harmonics and intermodulation distortion (IMD) appear.",
      "The amplifier automatically filters out the lower frequency tone.",
      "Two tones always cancel each other out to 0 V.",
      "Clipping removes the higher frequency and leaves a pure 1 kHz sine."
    ],
    "choicesJa": [
      "線形域：2成分が同じ倍率で増幅（ピーク2本のみ）。クリップ時：高調波と混変調歪み（IMD）が発生。",
      "アンプが自動的に低い方の周波数成分を除去する。",
      "2つの正弦波は常に打ち消し合って 0 V になる。",
      "クリッピングすると高い周波数だけ消えて純粋な 1 kHz になる。"
    ],
    "correct": 0,
    "f": [
      "f_{\\text{IMD}} = m f_1 \\pm n f_2\\quad (\\text{e.g. } f_2 - f_1,\\ 2f_1 - f_2,\\ 2f_2 - f_1)"
    ]
  },
  {
    "id": 25,
    "topic": "Session 4",
    "en": "What is the simulated -3 dB bandwidth, and why can measured MATLAB sweep results differ from simulation?",
    "ja": "シミュレーションの -3 dB 帯域幅と、MATLAB スイープ実測と差が出る理由は？",
    "ans": "Simulated BW is 24.6 Hz–79.6 kHz (8 Ω; 27.8 Hz–78.9 kHz for 6.8 Ω). Differences arise from: 48 kHz PC DAC Nyquist limit (24 kHz, so fH needs a signal generator), actual RL (6.8 vs 8 Ω), ±20% electrolytic tolerance, and PC output filters.",
    "ansJa": "解析帯域は 24.6 Hz〜79.6 kHz（8 Ω、6.8 Ω では 27.8 Hz〜78.9 kHz）。実測差の理由は ① 48 kHz PC DAC のナイキスト限界（24 kHz、上限 fH 測定は信号発生器が必要）、② 負荷抵抗の差（6.8 Ω vs 8 Ω）、③ 電解コンデンサの ±20% 公差、④ PC 出力フィルタ。",
    "kw": [
      "24.6 Hz – 79.6 kHz",
      "48 kHz DAC Nyquist (24 kHz)",
      "RL difference",
      "±20% cap tolerance"
    ],
    "choices": [
      "24.6 Hz–79.6 kHz (8 Ω); differences come from PC 24 kHz Nyquist limit, actual RL, ±20% cap tolerance, and PC audio filters.",
      "50 Hz–100 Hz; differences only come from oscilloscope probe length.",
      "0 Hz–20 kHz; PC sound cards can test up to 1 MHz directly.",
      "1 kHz–10 kHz; electrolytic capacitors have 0.01% tolerance."
    ],
    "choicesJa": [
      "24.6 Hz〜79.6 kHz（8 Ω）。差の理由は PC 24 kHz ナイキスト限界・実負荷 RL・電解 ±20% 公差・PC 出力フィルタ。",
      "50 Hz〜100 Hz。差の理由はオシロプローブの長さだけ。",
      "0 Hz〜20 kHz。PC サウンドカードは 1 MHz まで直接測定できる。",
      "1 kHz〜10 kHz。電解コンデンサの公差は 0.01% である。"
    ],
    "correct": 0,
    "f": [
      "f_{\\text{Nyquist}} = \\frac{F_s}{2} = \\frac{48\\ \\text{kHz}}{2} = 24\\ \\text{kHz}\\ \\ll\\ f_H \\approx 79\\ \\text{kHz}"
    ]
  },
  {
    "id": 26,
    "topic": "Official Ex 1-8",
    "en": "[Ex 1.1] Which components form the THREE high-pass filters and the ONE low-pass filter in the TDA2050 circuit?",
    "ja": "[公式 Ex 1.1] TDA2050 回路で「3つのハイパスフィルタ」と「1つのローパスフィルタ」を構成する部品は？",
    "ans": "Three HPFs: (1) C1–R3 (input, ~3.3 Hz), (2) C4–R4 (feedback, ~10.6 Hz), (3) C7–RL (output, ~20 Hz at 8 Ω). One LPF: (R1 || R2) + C2 (bias network, ~0.14 Hz).",
    "ansJa": "3つのHPF：① 入力 C1–R3（約3.3 Hz）、② 帰還 C4–R4（約10.6 Hz）、③ 出力 C7–RL（8 Ωで約20 Hz）。1つのLPF：バイアス回路 (R1∥R2) + C2（約0.14 Hz）。",
    "kw": [
      "HPF: C1-R3, C4-R4, C7-RL",
      "LPF: (R1||R2)-C2",
      "3.3 / 10.6 / 20 Hz",
      "0.14 Hz"
    ],
    "choices": [
      "3 HPFs: C1–R3, C4–R4, C7–RL. 1 LPF: (R1 || R2) + C2.",
      "3 HPFs: C2–R1, C3–C5, R6–C6. 1 LPF: C1–R3.",
      "3 HPFs: R1–R2, R4–R5, C3–C5. 1 LPF: C7–RL.",
      "3 HPFs: C1–C7, R5–R6, C2–C3. 1 LPF: C4–R4."
    ],
    "choicesJa": [
      "3つのHPF：C1–R3、C4–R4、C7–RL。1つのLPF：(R1∥R2) + C2。",
      "3つのHPF：C2–R1、C3–C5、R6–C6。1つのLPF：C1–R3。",
      "3つのHPF：R1–R2、R4–R5、C3–C5。1つのLPF：C7–RL。",
      "3つのHPF：C1–C7、R5–R6、C2–C3。1つのLPF：C4–R4。"
    ],
    "correct": 0,
    "f": [
      "\\text{HPF: } C_1R_3 \\approx 3.3\\ \\text{Hz},\\quad C_4R_4 \\approx 10.6\\ \\text{Hz},\\quad C_7R_L \\approx 20\\ \\text{Hz}",
      "\\text{LPF: } (R_1 \\parallel R_2)\\,C_2 \\approx 0.14\\ \\text{Hz}"
    ]
  },
  {
    "id": 27,
    "topic": "Official Ex 1-8",
    "en": "[Ex 1.2 & 1.3] Which TWO capacitors block DC along the signal path, and which components set the AC gain vs. output DC voltage?",
    "ja": "[公式 Ex 1.2 & 1.3] 信号経路で直流を遮断する2つのコンデンサと、AC利得・出力DC電圧を決める部品は？",
    "ans": "DC-blocking caps in signal path: C1 (input) and C7 (output). AC gain is set by R5 and R4 (1 + R5/R4). Output DC voltage is set by R1 and R2 (Vs/2), with C4 ensuring DC gain = 1.",
    "ansJa": "信号経路のDC遮断：C1（入力）と C7（出力）。AC利得：R5 と R4。出力DC電圧：R1 と R2（分圧 Vs/2）および DC利得を1にする C4。",
    "kw": [
      "C1 & C7 block DC",
      "R5 & R4 set AC gain",
      "R1, R2 (& C4) set output DC"
    ],
    "choices": [
      "DC block: C1 & C7. AC gain: R5 & R4. Output DC level: R1 & R2 (with C4 keeping DC gain = 1).",
      "DC block: C3 & C5. AC gain: R1 & R2. Output DC level: R6 & C6.",
      "DC block: C2 & C4. AC gain: C1 & C7. Output DC level: R4 & R5.",
      "DC block: C5 & C6. AC gain: R3 & C1. Output DC level: C3 only."
    ],
    "choicesJa": [
      "DC遮断：C1・C7／AC利得：R5・R4／出力DC電圧：R1・R2（とDC利得1にするC4）。",
      "DC遮断：C3・C5／AC利得：R1・R2／出力DC電圧：R6・C6。",
      "DC遮断：C2・C4／AC利得：C1・C7／出力DC電圧：R4・R5。",
      "DC遮断：C5・C6／AC利得：R3・C1／出力DC電圧：C3のみ。"
    ],
    "correct": 0,
    "f": [
      "G = 1 + \\frac{R_5}{R_4},\\qquad V_{\\text{pin4,DC}} = V_S\\,\\frac{R_2}{R_1 + R_2}"
    ]
  },
  {
    "id": 28,
    "topic": "Official Ex 1-8",
    "en": "[Ex 2.3] With Vs = 15 V, someone mistakenly uses R1 = 33 kΩ and R2 = 22 kΩ. What is the new DC voltage at Pin 4, and which half of a large sine wave clips first?",
    "ja": "[公式 Ex 2.3] Vs=15 Vで誤って R1=33 kΩ, R2=22 kΩ にしたとき、Pin 4 のDC電圧はいくらになり、大振幅正弦波の上下どちらが先にクリップする？",
    "ans": "V_pin4 = 15 × 22/(33+22) = 6.0 V. Because 6.0 V is closer to GND (6 V headroom) than to +15 V (9 V headroom), the BOTTOM half (negative peaks) clips first.",
    "ansJa": "V_pin4 = 15 × 22/(33+22) = 6.0 V。中心が下にずれて GND までの余裕（6 V）が +15 V までの余裕（9 V）より狭いため、下半分（負のピーク / bottom half）が先にクリップする。",
    "kw": [
      "15 × 22/55 = 6.0 V",
      "bottom half clips first",
      "smaller downward headroom (6 V vs 9 V)"
    ],
    "choices": [
      "6.0 V; the bottom half (negative peaks) clips first because headroom to GND is smaller (6 V vs. 9 V).",
      "9.0 V; the bottom half clips first.",
      "6.0 V; the top half (positive peaks) clips first.",
      "7.5 V; both halves still clip symmetrically at the same time."
    ],
    "choicesJa": [
      "6.0 V。GND までの余裕（6 V）が +15 V まで（9 V）より狭いため、下半分が先にクリップする。",
      "9.0 V。下半分が先にクリップする。",
      "6.0 V。上半分（正のピーク）が先にクリップする。",
      "7.5 V。上下対称に同時にクリップする。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{pin4}} = 15 \\times \\frac{22}{33 + 22} = 6.0\\ \\text{V}",
      "\\text{headroom: } \\underbrace{6\\ \\text{V}}_{\\text{down to GND}} \\;<\\; \\underbrace{9\\ \\text{V}}_{\\text{up to } V_S}"
    ]
  },
  {
    "id": 29,
    "topic": "Official Ex 1-8",
    "en": "[Ex 3.1] Vs = 20 V. Input at IN is a 0.2 V peak 1 kHz sine + 3.3 V DC offset. What is the waveform at Pin 1 (after C1)?",
    "ja": "[公式 Ex 3.1] Vs=20 V、IN（C1前）が 0.2 Vp・1 kHz正弦波＋3.3 V DCオフセットのとき、Pin 1（C1後）の波形は？",
    "ans": "A 0.2 V peak, 1 kHz sine wave centered on Vs/2 = 10.0 V (swinging from 9.8 V to 10.2 V). The DC offset changes (3.3 V → 10.0 V), while AC amplitude and frequency stay the same.",
    "ansJa": "中心 10.0 V（Vs/2）、最大 10.2 V・最小 9.8 V の 1 kHz 正弦波。DCオフセットだけが 3.3 V → 10.0 V に変わり、AC振幅（0.2 Vp）と周波数（1 kHz）は変わらない。",
    "kw": [
      "DC center 10.0 V (Vs/2)",
      "9.8 V to 10.2 V",
      "DC changes, AC unchanged"
    ],
    "choices": [
      "Centered at 10.0 V (9.8 V to 10.2 V); DC offset changes (3.3 → 10 V) while AC amplitude & frequency stay the same.",
      "Centered at 13.3 V (13.1 V to 13.5 V) because the 3.3 V offset adds to Vs/2.",
      "Centered at 0 V (-0.2 V to +0.2 V) because C1 removes all DC completely.",
      "Centered at 10.0 V with amplitude amplified to 6.67 V peak."
    ],
    "choicesJa": [
      "中心 10.0 V（9.8〜10.2 V）。DCオフセットのみ 3.3→10 V に変わり、AC振幅・周波数は不変。",
      "3.3 V が Vs/2 に足されて中心 13.3 V（13.1〜13.5 V）になる。",
      "C1 がすべての直流を消すため中心 0 V（-0.2〜+0.2 V）になる。",
      "中心 10.0 V で振幅が 6.67 Vp に増幅される。"
    ],
    "correct": 0,
    "f": [
      "v_{\\text{pin1}}(t) = 10 + 0.2\\sin(2\\pi \\cdot 1000\\,t)\\ \\ \\text{V}"
    ]
  },
  {
    "id": 30,
    "topic": "Official Ex 1-8",
    "en": "[Ex 3.2 & 3.3] Continuing Ex 3 (Vs = 20 V, 0.2 Vp input, G = 33.35): what are the DC level, max, and min at Pin 4 and across the speaker?",
    "ja": "[公式 Ex 3.2 & 3.3] Ex 3 の続き（Vs=20 V, 0.2 Vp入力, G=33.35）：Pin 4 とスピーカー両端のDC中心・最大値・最小値は？",
    "ans": "AC peak = 0.2 × 33.35 = 6.67 V. Pin 4: DC = 10.0 V, max = 16.67 V, min = 3.33 V. Speaker (after C7): DC = 0 V, max = +6.67 V, min = -6.67 V (C7 blocks the 10 V DC).",
    "ansJa": "AC振幅 = 0.2×33.35 = 6.67 Vp。Pin 4：中心 10.0 V、最大 16.67 V、最小 3.33 V。スピーカー（C7後）：中心 0 V、最大 +6.67 V、最小 -6.67 V（C7が10 VのDCを遮断）。",
    "kw": [
      "AC peak 6.67 V",
      "Pin 4: 10 V (3.33–16.67 V)",
      "Speaker: 0 V (±6.67 V)"
    ],
    "choices": [
      "Pin 4: DC 10 V (min 3.33 V, max 16.67 V). Speaker: DC 0 V (min -6.67 V, max +6.67 V).",
      "Pin 4: DC 0 V (±6.67 V). Speaker: DC 10 V (3.33 V to 16.67 V).",
      "Pin 4: DC 10 V (clips at 0 V and 20 V). Speaker: ±10 V square wave.",
      "Pin 4: DC 3.3 V (0 V to 6.6 V). Speaker: DC 0 V (±3.3 V)."
    ],
    "choicesJa": [
      "Pin 4：中心 10 V（最小 3.33 V、最大 16.67 V）／スピーカー：中心 0 V（-6.67 V〜+6.67 V）。",
      "Pin 4：中心 0 V（±6.67 V）／スピーカー：中心 10 V（3.33〜16.67 V）。",
      "Pin 4：中心 10 V で 0 V と 20 V でクリップ／スピーカー：±10 V 矩形波。",
      "Pin 4：中心 3.3 V（0〜6.6 V）／スピーカー：中心 0 V（±3.3 V）。"
    ],
    "correct": 0,
    "f": [
      "v_{\\text{pin4}}(t) = 10 + 6.67\\sin\\omega t\\ \\text{V},\\qquad v_{\\text{spk}}(t) = 6.67\\sin\\omega t\\ \\text{V}"
    ]
  },
  {
    "id": 31,
    "topic": "Official Ex 1-8",
    "en": "[Ex 4.2] With Vs = 12 V, RL = 8 Ω, and a 0.1 V peak input, what are the peak output voltage and average speaker power?",
    "ja": "[公式 Ex 4.2] Vs=12 V、RL=8 Ω、入力 0.1 Vp のとき、出力ピーク電圧とスピーカー消費電力は？",
    "ans": "Vpeak = 0.1 × 33.35 = 3.34 V (Pin 4 swings 2.66–9.34 V around 6 V, no clipping). P = Vpeak² / (2·RL) = 3.335² / 16 ≈ 0.70 W (0.695 W).",
    "ansJa": "Vpeak = 0.1×33.35 = 3.34 V（Pin 4 は 6 V 中心で 2.66〜9.34 V、クリップしない）。P = Vpeak²/(2RL) = 3.335²/16 ≈ 0.70 W（0.695 W）。",
    "kw": [
      "Vpeak = 3.34 V",
      "P = Vpeak²/(2·RL)",
      "0.70 W (0.695 W)"
    ],
    "choices": [
      "Vpeak ≈ 3.34 V, P = 3.34² / (2×8) ≈ 0.70 W.",
      "Vpeak ≈ 3.34 V, P = 3.34² / 8 ≈ 1.39 W (average).",
      "Vpeak ≈ 6.0 V (clips immediately), P ≈ 2.25 W.",
      "Vpeak ≈ 1.2 V, P ≈ 0.09 W."
    ],
    "choicesJa": [
      "Vpeak ≈ 3.34 V、平均電力 P = 3.34²/(2×8) ≈ 0.70 W。",
      "Vpeak ≈ 3.34 V、平均電力 P = 3.34²/8 ≈ 1.39 W。",
      "Vpeak ≈ 6.0 V（即クリップ）、P ≈ 2.25 W。",
      "Vpeak ≈ 1.2 V、P ≈ 0.09 W。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{peak}} = 33.35 \\times 0.1 = 3.34\\ \\text{V},\\qquad P = \\frac{V_{\\text{peak}}^2}{2R_L} = \\frac{3.335^2}{16} \\approx 0.70\\ \\text{W}"
    ]
  },
  {
    "id": 32,
    "topic": "Official Ex 1-8",
    "en": "[Ex 4.3] With Vs = 12 V, the input rises to 0.5 V peak. What does the voltage at Pin 4 look like?",
    "ja": "[公式 Ex 4.3] Vs=12 V で入力が 0.5 Vp に上がったとき、Pin 4 の波形はどうなる？",
    "ans": "Ideal swing would be ±16.7 V around 6 V, far beyond the rails. Pin 4 is centered at 6.0 V and clips flat near the upper rail (12 V ideal / ~10.5 V real TDA2050) and lower rail (0 V ideal / ~1.5 V real).",
    "ansJa": "理想では 6 V 中心に ±16.7 V 必要だが電源範囲を超えるため、6.0 V 中心で上側（理想 12 V / 実 IC 約 10.5 V）と下側（理想 0 V / 実 IC 約 1.5 V）で平らにクリップする。",
    "kw": [
      "centered at 6 V",
      "ideal ±16.7 V exceeds rails",
      "clips at 0–12 V (real ~1.5–10.5 V)"
    ],
    "choices": [
      "Centered at 6 V, clipped flat at the top (~10.5–12 V) and bottom (~0–1.5 V) rails.",
      "Clean sine wave swinging from -10.7 V to +22.7 V.",
      "Centered at 0 V, clipped at ±6 V.",
      "Flat horizontal line stuck at 6 V with zero amplitude."
    ],
    "choicesJa": [
      "6 V 中心で、上側（約 10.5〜12 V）と下側（約 0〜1.5 V）の電源レールで平らにクリップする。",
      "-10.7 V から +22.7 V まで歪みなく振れる正弦波。",
      "0 V 中心で ±6 V でクリップする。",
      "振幅ゼロの 6 V 一直線になる。"
    ],
    "correct": 0,
    "f": [
      "33.35 \\times 0.5\\ \\text{V} = 16.7\\ \\text{V}\\ \\gg\\ 6\\ \\text{V headroom} \\;\\Rightarrow\\; \\text{clipping}"
    ]
  },
  {
    "id": 33,
    "topic": "Official Ex 1-8",
    "en": "[Ex 5.1] Redesign the gain to 25 dB while keeping R4 = 680 Ω. What value of R5 do you need?",
    "ja": "[公式 Ex 5.1] R4 = 680 Ω を保ったまま利得を 25 dB に変更したい。必要な R5 は？",
    "ans": "First convert 25 dB to linear: G = 10^(25/20) = 17.78. Then R5 = (G - 1)·R4 = 16.78 × 680 ≈ 11.41 kΩ (nearest standard: 11 kΩ or 12 kΩ).",
    "ansJa": "まず G = 10^(25/20) = 17.78 倍。次に R5 = (G - 1)×R4 = 16.78×680 ≈ 11.41 kΩ（標準値 11 kΩ または 12 kΩ）。",
    "kw": [
      "G = 10^(25/20) = 17.78",
      "R5 = (G-1)·R4",
      "11.4 kΩ"
    ],
    "choices": [
      "G = 10^(25/20) = 17.78 → R5 = (17.78 - 1) × 680 ≈ 11.4 kΩ.",
      "R5 = 25 × 680 = 17.0 kΩ.",
      "R5 = 22 kΩ × (25/30.5) ≈ 18.0 kΩ.",
      "R5 = 680 / 17.78 ≈ 38 Ω."
    ],
    "choicesJa": [
      "G = 10^(25/20) = 17.78 より、R5 = (17.78 - 1)×680 ≈ 11.4 kΩ。",
      "R5 = 25 × 680 = 17.0 kΩ。",
      "R5 = 22 kΩ × (25/30.5) ≈ 18.0 kΩ。",
      "R5 = 680 / 17.78 ≈ 38 Ω。"
    ],
    "correct": 0,
    "f": [
      "G = 10^{25/20} = 17.78",
      "R_5 = (G - 1)\\,R_4 = 16.78 \\times 680\\,\\Omega \\approx 11.4\\ \\text{k}\\Omega"
    ]
  },
  {
    "id": 34,
    "topic": "Official Ex 1-8",
    "en": "[Ex 5.2] Keeping R5 = 22 kΩ, what R4 gives 25 dB gain, and where does the C4–R4 corner frequency move?",
    "ja": "[公式 Ex 5.2] R5 = 22 kΩ 固定で 25 dB にする R4 の値と、C4–R4 コーナー周波数の変化は？",
    "ans": "R4 = R5 / (G - 1) = 22000 / 16.78 ≈ 1.31 kΩ. The C4–R4 corner moves DOWN from 10.64 Hz to f = 1/(2π·1311·22µ) ≈ 5.52 Hz.",
    "ansJa": "R4 = 22000 / (17.78 - 1) ≈ 1.31 kΩ。R4 が約 2 倍に増えるため、C4–R4 コーナー周波数は 10.64 Hz から 5.52 Hz へ約半分に下がる。",
    "kw": [
      "R4 = 1.31 kΩ",
      "fc moves down",
      "10.6 Hz → 5.52 Hz"
    ],
    "choices": [
      "R4 ≈ 1.31 kΩ; C4–R4 corner drops from 10.6 Hz down to 5.52 Hz.",
      "R4 ≈ 1.31 kΩ; C4–R4 corner rises from 10.6 Hz up to 21.3 Hz.",
      "R4 ≈ 340 Ω; C4–R4 corner stays fixed at 10.6 Hz.",
      "R4 ≈ 880 Ω; C4–R4 corner moves to 100 Hz."
    ],
    "choicesJa": [
      "R4 ≈ 1.31 kΩ。C4–R4 のコーナー周波数は 10.6 Hz から 5.52 Hz に下がる。",
      "R4 ≈ 1.31 kΩ。C4–R4 のコーナー周波数は 10.6 Hz から 21.3 Hz に上がる。",
      "R4 ≈ 340 Ω。コーナー周波数は 10.6 Hz のまま変わらない。",
      "R4 ≈ 880 Ω。コーナー周波数は 100 Hz に移る。"
    ],
    "correct": 0,
    "f": [
      "R_4 = \\frac{R_5}{G - 1} = \\frac{22\\,\\text{k}\\Omega}{16.78} \\approx 1.31\\ \\text{k}\\Omega",
      "f = \\frac{1}{2\\pi R_4 C_4} = \\frac{1}{2\\pi\\,(1.31\\,\\text{k}\\Omega)(22\\,\\mu\\text{F})} \\approx 5.5\\ \\text{Hz}"
    ]
  },
  {
    "id": 35,
    "topic": "Official Ex 1-8",
    "en": "[Ex 6.2 & 6.3] For the C1–R3 input HPF, what is the slope below fc = 3.3 Hz, and what C1 is needed for fc ≤ 2 Hz?",
    "ja": "[公式 Ex 6.2 & 6.3] 入力 HPF（C1–R3）の fc=3.3 Hz 以下の傾きと、fc ≤ 2 Hz にするための C1 の値は？",
    "ans": "Below 3.3 Hz, the slope is +20 dB/decade (dropping 20 dB per decade downward). For fc ≤ 2 Hz: C1 ≥ 1/(2π · 22 kΩ · 2 Hz) = 3.62 µF (standard: 4.7 µF).",
    "ansJa": "3.3 Hz 以下の傾きは +20 dB/decade（周波数が 1/10 になるごとに -20 dB）。fc ≤ 2 Hz には C1 ≥ 1/(2π·22k·2) = 3.62 µF（標準値 4.7 µF）。",
    "kw": [
      "+20 dB/decade",
      "C1 ≥ 3.62 µF",
      "standard 4.7 µF"
    ],
    "choices": [
      "Slope is +20 dB/decade below 3.3 Hz; required C1 ≥ 3.62 µF (use 4.7 µF).",
      "Slope is +40 dB/decade below 3.3 Hz; required C1 ≥ 1.0 µF.",
      "Slope is -20 dB/decade below 3.3 Hz; required C1 ≤ 1.3 µF.",
      "Slope is +6 dB/decade below 3.3 Hz; required C1 ≥ 22 µF."
    ],
    "choicesJa": [
      "3.3 Hz 以下の傾きは +20 dB/decade。必要な C1 ≥ 3.62 µF（標準値 4.7 µF）。",
      "傾きは +40 dB/decade。必要な C1 ≥ 1.0 µF。",
      "傾きは -20 dB/decade。必要な C1 ≤ 1.3 µF。",
      "傾きは +6 dB/decade。必要な C1 ≥ 22 µF。"
    ],
    "correct": 0,
    "f": [
      "C_1 \\ge \\frac{1}{2\\pi R_3 f_c} = \\frac{1}{2\\pi\\,(22\\,\\text{k}\\Omega)(2\\ \\text{Hz})} \\approx 3.6\\,\\mu\\text{F} \\;\\to\\; 4.7\\,\\mu\\text{F}"
    ]
  },
  {
    "id": 36,
    "topic": "Official Ex 1-8",
    "en": "[Ex 7.1 & 7.2] What is the C7 (1000 µF) cutoff with an 8 Ω vs. 4 Ω speaker, and which speaker loses more bass?",
    "ja": "[公式 Ex 7.1 & 7.2] C7=1000 µF の遮断周波数は 8 Ω と 4 Ω でそれぞれいくつ？低音を多く失うのはどっち？",
    "ans": "8 Ω: fc = 1/(2π·8·1000µ) ≈ 19.9 Hz (~20 Hz). 4 Ω: fc = 1/(2π·4·1000µ) ≈ 39.8 Hz (~40 Hz). The 4 Ω speaker loses more bass because its cutoff frequency is twice as high (40 Hz).",
    "ansJa": "8 Ω で約 19.9 Hz（約 20 Hz）、4 Ω で約 39.8 Hz（約 40 Hz）。カットオフが 2 倍の 40 Hz に上がるため、4 Ω スピーカーの方が低音を多く失う。",
    "kw": [
      "8 Ω → ~20 Hz",
      "4 Ω → ~40 Hz",
      "4 Ω loses more bass"
    ],
    "choices": [
      "8 Ω: ~20 Hz; 4 Ω: ~40 Hz. The 4 Ω speaker loses more bass.",
      "8 Ω: ~20 Hz; 4 Ω: ~10 Hz. The 8 Ω speaker loses more bass.",
      "Both give ~20 Hz because C7 is unchanged.",
      "8 Ω: ~40 Hz; 4 Ω: ~20 Hz. The 8 Ω speaker loses more bass."
    ],
    "choicesJa": [
      "8 Ω：約 20 Hz、4 Ω：約 40 Hz。4 Ω スピーカーの方が低音を多く失う。",
      "8 Ω：約 20 Hz、4 Ω：約 10 Hz。8 Ω の方が低音を失う。",
      "C7 が同じなので両方とも約 20 Hz。",
      "8 Ω：約 40 Hz、4 Ω：約 20 Hz。8 Ω の方が低音を失う。"
    ],
    "correct": 0,
    "f": [
      "f_c = \\frac{1}{2\\pi R_L C_7}:\\quad 8\\,\\Omega \\to 19.9\\ \\text{Hz},\\qquad 4\\,\\Omega \\to 39.8\\ \\text{Hz}"
    ]
  },
  {
    "id": 37,
    "topic": "Official Ex 1-8",
    "en": "[Ex 7.3] With a 4 Ω speaker, what value of C7 is required to keep the cutoff at 20 Hz or lower?",
    "ja": "[公式 Ex 7.3] 4 Ω スピーカーで遮断周波数を 20 Hz 以下にするには、C7 はいくら以上必要？",
    "ans": "C7 ≥ 1/(2π · 4 Ω · 20 Hz) = 1989 µF ≈ 2000 µF (next standard electrolytic value: 2200 µF). Halving RL requires doubling C7.",
    "ansJa": "C7 ≥ 1/(2π·4·20) = 1989 µF ≈ 2000 µF（標準値 2200 µF）。負荷抵抗が半分になると同じカットオフを保つには C7 を 2 倍にする必要がある。",
    "kw": [
      "≥ 1989 µF (~2000 µF)",
      "standard 2200 µF",
      "half RL → double C7"
    ],
    "choices": [
      "C7 ≥ 1989 µF (≈ 2000 µF; use standard 2200 µF).",
      "C7 ≥ 500 µF (use standard 470 µF).",
      "C7 ≥ 100 µF.",
      "C7 ≥ 10,000 µF."
    ],
    "choicesJa": [
      "C7 ≥ 1989 µF（約 2000 µF、標準値 2200 µF）。",
      "C7 ≥ 500 µF（標準値 470 µF）。",
      "C7 ≥ 100 µF。",
      "C7 ≥ 10,000 µF。"
    ],
    "correct": 0,
    "f": [
      "C_7 \\ge \\frac{1}{2\\pi\\,(4\\,\\Omega)(20\\ \\text{Hz})} \\approx 1989\\,\\mu\\text{F} \\;\\to\\; 2200\\,\\mu\\text{F}"
    ]
  },
  {
    "id": 38,
    "topic": "Official Ex 1-8",
    "en": "[Ex 8.2] On the amplifier gain-frequency plot (0.1 Hz to 1 kHz) caused by C4, what are the TWO corner frequencies?",
    "ja": "[公式 Ex 8.2] C4 によるアンプの利得-周波数特性（0.1 Hz〜1 kHz）における「2つのコーナー周波数」は？",
    "ans": "Corner 1 (zero, starts rising from 0 dB at +20 dB/dec): f1 = 1/(2π·(R4+R5)·C4) = 1/(2π·22.68k·22µ) ≈ 0.32 Hz. Corner 2 (pole, flattens at 30.5 dB): f2 = 1/(2π·R4·C4) ≈ 10.6 Hz.",
    "ansJa": "下側コーナー f1（0 dB から +20 dB/dec で上昇開始）：1/(2π(R4+R5)C4) ≈ 0.32 Hz。上側コーナー f2（30.5 dB で平坦化）：1/(2π R4 C4) ≈ 10.6 Hz。",
    "kw": [
      "f1 = 1/(2π(R4+R5)C4) ≈ 0.32 Hz",
      "f2 = 1/(2πR4C4) ≈ 10.6 Hz",
      "0 dB → 30.5 dB"
    ],
    "choices": [
      "f1 = 1/(2π(R4+R5)C4) ≈ 0.32 Hz (leaves 0 dB) and f2 = 1/(2πR4C4) ≈ 10.6 Hz (reaches 30.5 dB).",
      "f1 = 3.3 Hz and f2 = 20 Hz.",
      "f1 = 20 Hz and f2 = 20 kHz.",
      "Only one corner exists at 10.6 Hz; below it the gain drops to -∞ dB."
    ],
    "choicesJa": [
      "f1 = 1/(2π(R4+R5)C4) ≈ 0.32 Hz（0 dB から上昇開始）と f2 = 1/(2πR4C4) ≈ 10.6 Hz（30.5 dB で平坦化）。",
      "f1 = 3.3 Hz と f2 = 20 Hz。",
      "f1 = 20 Hz と f2 = 20 kHz。",
      "コーナーは 10.6 Hz の 1 つだけで、それ以下は -∞ dB まで落ち続ける。"
    ],
    "correct": 0,
    "f": [
      "G(j\\omega) = \\frac{1 + j\\omega\\,(R_4 + R_5)\\,C_4}{1 + j\\omega\\,R_4 C_4}",
      "f_1 = \\frac{1}{2\\pi\\,(R_4 + R_5)\\,C_4} \\approx 0.32\\ \\text{Hz},\\qquad f_2 = \\frac{1}{2\\pi R_4 C_4} \\approx 10.6\\ \\text{Hz}"
    ]
  },
  {
    "id": 39,
    "topic": "Official Ex 1-8",
    "en": "[Ex 8.3] If C4 is accidentally shorted (replaced by a wire), what does Pin 4 look like in time with a small sine input?",
    "ja": "[公式 Ex 8.3] C4 を誤って導線で短絡したとき、小信号正弦波を入力した Pin 4 の時間波形はどうなる？",
    "ans": "DC gain becomes 33.35×, so the amplifier tries to multiply Vs/2 by 33.35 and slams into positive rail saturation (+Vs, or ~Vs - 1.5 V). Pin 4 is a flat horizontal line stuck at the upper rail with no sine wave.",
    "ansJa": "DC 利得も 33.35 倍になるため Vs/2 を 33.35 倍しようとして正電源レール上限（+Vs 付近／実 IC 約 Vs-1.5 V）に張り付き、小信号正弦波は全く出ない一直線の水平線になる。",
    "kw": [
      "DC gain = 33.35×",
      "positive rail saturation",
      "flat horizontal line",
      "no sine output"
    ],
    "choices": [
      "A flat horizontal line stuck at the positive supply rail (+Vs / ~Vs - 1.5 V); no AC sine wave appears.",
      "A clean amplified sine wave centered at 0 V.",
      "A 1× unity-gain copy of the input sine wave centered at Vs/2.",
      "A square wave oscillating between 0 V and +Vs."
    ],
    "choicesJa": [
      "正電源レール上限（+Vs 付近）に張り付いた一直線の水平線になり、正弦波は一切出ない。",
      "0 V 中心の綺麗な増幅正弦波が出る。",
      "Vs/2 中心で入力と同じ振幅（利得 1 倍）の正弦波が出る。",
      "0 V と +Vs の間を行き来する矩形波になる。"
    ],
    "correct": 0,
    "f": [
      "G_{\\text{DC}} = 33.35 \\;\\Rightarrow\\; 33.35 \\times \\frac{V_S}{2} \\gg V_S \\;\\Rightarrow\\; v_{\\text{pin4}} \\approx V_S\\ \\ (\\text{stuck})"
    ]
  },
  {
    "id": 40,
    "topic": "Official Ex 1-8",
    "en": "[Summary Terminology] Distinguish between a 'decoupling (coupling) capacitor' and a 'bypass capacitor' as defined in the course summary.",
    "ja": "[公式 Summary 用語] 配布資料の定義における『カップリング／デカップリングコンデンサ』と『バイパスコンデンサ』の違いは？",
    "ans": "A coupling/de-coupling capacitor is in SERIES with the signal path: it passes AC and blocks DC (C1, C7). A bypass capacitor goes from the supply/bias node to GROUND: it shunts AC noise/ripple to keep DC steady (C2, C3, C5).",
    "ansJa": "カップリング（デカップリング）コンデンサは信号経路に『直列』に入り AC を通して DC を遮断（C1, C7）。バイパスコンデンサは電源・バイアス点から『GND』へ入りノイズを逃がして DC を安定化（C2, C3, C5）。",
    "kw": [
      "in series: passes AC, blocks DC",
      "to ground: keeps DC steady",
      "C1, C7 vs C2, C3, C5"
    ],
    "choices": [
      "In series with signal (passes AC, blocks DC: C1, C7) vs. from supply/bias to ground (keeps DC steady: C2, C3, C5).",
      "Both are connected in series with the speaker.",
      "Decoupling capacitors only work at DC, while bypass capacitors block all AC.",
      "Bypass capacitors set the closed-loop gain, while decoupling capacitors set the supply voltage."
    ],
    "choicesJa": [
      "信号経路に直列（AC通過・DC遮断：C1, C7）vs. 電源・バイアスからGNDへ（DC安定化：C2, C3, C5）。",
      "どちらもスピーカーと直列に接続する。",
      "デカップリングはDC専用、バイパスはすべてのACを遮断する。",
      "バイパスは利得を決め、デカップリングは電源電圧を決める。"
    ],
    "correct": 0,
    "f": []
  }
];

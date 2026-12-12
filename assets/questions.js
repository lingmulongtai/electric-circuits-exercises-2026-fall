/*
 * ECE In-Class Test Notebook — 60 questions (Lv.1 Basics -> Lv.2 Standard -> Lv.3 Exam).
 * Each question links to a Step 0–6 lesson (field "lesson") and carries a gentle hint ("hint").
 */
window.QUESTIONS = [
  {
    "id": 101,
    "code": "B1",
    "topic": "Basics",
    "level": 1,
    "lesson": 0,
    "en": "Which signal is DC (direct current) and which is AC (alternating current)?",
    "ja": "直流（DC）と交流（AC）の違いとして正しいのはどれ？",
    "hint": "電池みたいに「ずっと一定の高さ」が DC、音楽みたいに「上下に揺れる波」が AC。",
    "ans": "DC is a steady voltage that stays constant over time (like a 15 V power supply), while AC oscillates up and down over time (like an audio/music waveform).",
    "ansJa": "DC（直流）は時間がたっても一定の電圧（15 V 電源など）、AC（交流）は時間とともに上下に揺れる波（音楽・音声信号など）。",
    "kw": [
      "DC = steady voltage",
      "AC = oscillating wave",
      "music is AC"
    ],
    "choices": [
      "DC is a steady constant voltage; AC is a wave that varies over time (like music).",
      "DC is music and voice; AC is a flat battery voltage.",
      "DC only flows through speakers; AC only comes from batteries.",
      "DC and AC mean the exact same thing."
    ],
    "choicesJa": [
      "DC はずっと一定の電圧、AC は音楽のように時間とともに上下に揺れる波。",
      "DC が音楽や声で、AC が乾電池のような平らな電圧。",
      "DC はスピーカー専用で、AC は乾電池からしか出ない。",
      "DC と AC はまったく同じ意味。"
    ],
    "correct": 0,
    "f": [
      "\\text{DC: } v(t) = V_0\\ (\\text{const.}),\\qquad \\text{AC: } v(t) = V_p \\sin(2\\pi f t)"
    ]
  },
  {
    "id": 102,
    "code": "B2",
    "topic": "Basics",
    "level": 1,
    "lesson": 0,
    "en": "Two equal resistors (R1 = 22 kΩ, R2 = 22 kΩ) are connected in series between +12 V and GND (0 V). What is the voltage at the midpoint?",
    "ja": "+12 V と GND（0 V）の間に同じ抵抗 2 本（22 kΩ と 22 kΩ）を直列につなぐと、真ん中の点の電圧は何 V？",
    "hint": "同じ大きさの抵抗 2 本で分け合うので、ちょうど半分（Vs / 2）になるよ！",
    "ans": "Since R1 = R2, the voltage divider splits 12 V exactly in half: V = 12 × 22/(22+22) = 6.0 V.",
    "ansJa": "同じ抵抗 2 本の分圧なので、12 V のちょうど半分の 6.0 V になる。",
    "kw": [
      "voltage divider",
      "R1 = R2 → Vs/2",
      "6.0 V"
    ],
    "choices": [
      "6.0 V (half of 12 V)",
      "12.0 V (same as the supply)",
      "0 V (same as ground)",
      "24.0 V (double the supply)"
    ],
    "choicesJa": [
      "6.0 V（12 V のちょうど半分）",
      "12.0 V（電源そのまま）",
      "0 V（GND と同じ）",
      "24.0 V（電源の 2 倍）"
    ],
    "correct": 0,
    "f": [
      "V = V_S \\times \\frac{R_2}{R_1 + R_2} = 12 \\times \\frac{22}{22 + 22} = 6.0\\ \\text{V}"
    ]
  },
  {
    "id": 103,
    "code": "B3",
    "topic": "Basics",
    "level": 1,
    "lesson": 0,
    "en": "What does \"GND\" (Ground) mean in a circuit schematic?",
    "ja": "回路図に出てくる「GND（グラウンド）」とは何のこと？",
    "hint": "建物の「地面（高さ 0 m）」と同じで、すべての電圧を測るときの基準点だよ。",
    "ans": "GND is the 0 V reference point of the circuit. All other node voltages (like +15 V or +7.5 V) are measured relative to GND.",
    "ansJa": "回路の 0 V の基準点（地面）のこと。+15 V や +7.5 V など他の点の電圧はすべて GND を基準に測る。",
    "kw": [
      "0 V reference",
      "common return"
    ],
    "choices": [
      "The 0 V reference point that all voltages in the circuit are measured against.",
      "The highest positive voltage (+Vs) in the circuit.",
      "A special type of resistor that amplifies sound.",
      "The speaker cone that produces sound."
    ],
    "choicesJa": [
      "回路内のすべての電圧を測る基準になる「0 V の点」。",
      "回路の中で一番高い正の電圧（+Vs）。",
      "音を増幅する特別な抵抗器。",
      "音を出すスピーカーの振動板。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{GND}} = 0\\ \\text{V}"
    ]
  },
  {
    "id": 104,
    "code": "B4",
    "topic": "Basics",
    "level": 1,
    "lesson": 0,
    "en": "In a single-supply amplifier (powered from 0 V and +Vs only), why must we lift the audio signal to Vs/2 before amplifying?",
    "ja": "単電源アンプ（0 V と +Vs だけ）で、音楽の波をわざわざ Vs/2 に持ち上げる（バイアスする）理由は？",
    "hint": "0 V より下（マイナス電圧）が出せないから、波の上半分と下半分がどっちも入るように真ん中へずらすんだ。",
    "ans": "Because a single-supply amplifier cannot output negative voltages below 0 V. Shifting the signal center to Vs/2 lets the wave swing equally up and down without clipping.",
    "ansJa": "単電源は 0 V より低いマイナス電圧を出せないため。波の中心を真ん中の Vs/2 に持ち上げておけば、上下どちらにも同じだけ大きく振れる。",
    "kw": [
      "cannot output negative voltage",
      "bias at Vs/2",
      "symmetric swing"
    ],
    "choices": [
      "It cannot output negative voltages, so centering the wave at Vs/2 gives room to swing both up and down.",
      "Because human ears can only hear positive DC voltages.",
      "To make the speaker consume constant DC current.",
      "Because resistors stop working below 5 V."
    ],
    "choicesJa": [
      "マイナス電圧を出せないため、波の中心を Vs/2 に置けば上下どちらにも余裕をもって振れるから。",
      "人間の耳はプラスの直流電圧しか聞こえないから。",
      "スピーカーに一定の直流電流を流し続けるため。",
      "抵抗は 5 V 以下だと動かなくなるから。"
    ],
    "correct": 0,
    "f": [
      "0\\ \\text{V} \\;<\\; \\underbrace{\\frac{V_S}{2} \\pm v_{\\text{ac}}(t)}_{\\text{stays positive!}} \\;<\\; +V_S"
    ]
  },
  {
    "id": 105,
    "code": "B5",
    "topic": "Basics",
    "level": 1,
    "lesson": 1,
    "en": "How does an ideal capacitor behave for DC (0 Hz) vs. high-frequency AC?",
    "ja": "コンデンサは「直流（DC: 0 Hz）」と「高い周波数の交流（AC）」に対して、それぞれどう振る舞う？",
    "hint": "Step 1 の合言葉：「DC は止める（切れた線）、AC は通す（つながった線）」！",
    "ans": "For DC (f = 0 Hz), Xc → ∞ so a capacitor acts as an OPEN circuit (blocks DC). For high-frequency AC, Xc → 0 so it acts like a SHORT circuit (passes AC).",
    "ansJa": "DC（0 Hz）では抵抗成分 Xc → ∞ で「開放（切れた電線＝通さない）」、高い周波数の AC では Xc → 0 で「短絡（つながった電線＝通す）」として振る舞う。",
    "kw": [
      "DC → open (blocks)",
      "AC → short (passes)",
      "Xc = 1/(2πfC)"
    ],
    "choices": [
      "Blocks DC (acts like an open circuit) and passes AC (acts close to a short circuit at high frequency).",
      "Passes DC easily and completely blocks all AC signals.",
      "Blocks both DC and AC at every frequency.",
      "Amplifies voltage by 33 times."
    ],
    "choicesJa": [
      "DC は遮断し（開放）、高い周波数の AC は通す（短絡に近づく）。",
      "DC はスイスイ通し、AC は完全に遮断する。",
      "DC も AC もすべての周波数で遮断する。",
      "電圧を 33 倍に増幅する。"
    ],
    "correct": 0,
    "f": [
      "X_C = \\frac{1}{2\\pi f C}:\\quad f=0 \\Rightarrow X_C=\\infty,\\quad f\\to\\infty \\Rightarrow X_C\\to 0"
    ]
  },
  {
    "id": 106,
    "code": "B6",
    "topic": "Basics",
    "level": 1,
    "lesson": 1,
    "en": "When the frequency f doubles, what happens to a capacitor's reactance Xc = 1/(2πfC)?",
    "ja": "周波数 f が 2 倍になると、コンデンサのリアクタンス（通りにくさ）Xc = 1/(2πfC) はどうなる？",
    "hint": "f は分数の「分母（下側）」にいるよ！下側が 2 倍になると全体の値は？",
    "ans": "Because f is in the denominator, doubling f cuts Xc in HALF—higher frequencies pass through a capacitor more easily.",
    "ansJa": "f は分母にあるので、f が 2 倍になると Xc は半分（1/2）になる。つまり高い周波数ほど通りやすい。",
    "kw": [
      "inversely proportional",
      "Xc halves",
      "easier at high f"
    ],
    "choices": [
      "Xc becomes half (1/2) — higher frequencies pass more easily.",
      "Xc doubles (2×) — higher frequencies are blocked more strongly.",
      "Xc stays exactly the same.",
      "Xc becomes four times larger (4×)."
    ],
    "choicesJa": [
      "半分（1/2）になる（高い周波数ほど通りやすい）。",
      "2 倍になる（高い周波数ほど通りにくくなる）。",
      "まったく変わらない。",
      "4 倍になる。"
    ],
    "correct": 0,
    "f": [
      "X_C = \\frac{1}{2\\pi f C} \\propto \\frac{1}{f}"
    ]
  },
  {
    "id": 107,
    "code": "B7",
    "topic": "Basics",
    "level": 1,
    "lesson": 1,
    "en": "Which capacitor type is polarized (+ and − legs) and must NEVER be connected backward on a breadboard?",
    "ja": "＋と−の向き（極性）があり、ブレッドボードで逆向きに挿してはいけないコンデンサはどれ？",
    "hint": "円筒形の大きなコンデンサ（100 µF や 1000 µF）で、白い帯に「−」マークがついているやつ！",
    "ans": "Aluminum electrolytic capacitors (C2, C3, C4, C7) are polarized. Connecting them backward can damage or burst them. Ceramic and film capacitors are non-polarized.",
    "ansJa": "アルミ電解コンデンサ（C2, C3, C4, C7）は有極性。逆に接続すると破損・破裂の危険がある。セラミックとフィルムは無極性。",
    "kw": [
      "electrolytic",
      "polarized (+ / -)",
      "ceramic & film are non-polarized"
    ],
    "choices": [
      "Electrolytic capacitor (e.g., 100 µF, 1000 µF).",
      "Ceramic capacitor (e.g., 100 nF).",
      "Film capacitor (e.g., 0.47 µF).",
      "Carbon film resistor (e.g., 22 kΩ)."
    ],
    "choicesJa": [
      "アルミ電解コンデンサ（100 µF、1000 µF など）。",
      "セラミックコンデンサ（100 nF など）。",
      "フィルムコンデンサ（0.47 µF など）。",
      "抵抗器（22 kΩ など）。"
    ],
    "correct": 0,
    "f": [
      "\\text{Electrolytic: } (+)\\;|\\![\\;(-)\\quad \\text{polarized!}"
    ]
  },
  {
    "id": 108,
    "code": "B8",
    "topic": "Basics",
    "level": 1,
    "lesson": 2,
    "en": "What does a High-Pass Filter (HPF) do vs. a Low-Pass Filter (LPF)?",
    "ja": "ハイパスフィルタ（HPF）とローパスフィルタ（LPF）の働きの違いは？",
    "hint": "英語の名前そのまま！High-Pass =「高い周波数を通す」、Low-Pass =「低い周波数を通す」。",
    "ans": "A High-Pass Filter lets frequencies ABOVE fc pass (blocking DC and very low frequencies). A Low-Pass Filter lets frequencies BELOW fc pass (blocking high-frequency noise).",
    "ansJa": "HPF は fc より高い周波数を通して DC や超低音をカット。LPF は fc より低い周波数（DC 含む）を通して高周波ノイズをカット。",
    "kw": [
      "HPF: passes above fc",
      "LPF: passes below fc"
    ],
    "choices": [
      "HPF passes frequencies above fc (blocks DC/lows); LPF passes frequencies below fc (blocks highs).",
      "HPF passes only DC; LPF passes only 20 kHz.",
      "HPF increases volume by 30 dB; LPF reduces volume to 0.",
      "HPF uses only resistors; LPF uses only wires."
    ],
    "choicesJa": [
      "HPF は fc より高い周波数を通す（DC/低音をカット）、LPF は fc より低い周波数を通す（高域をカット）。",
      "HPF は DC だけを通し、LPF は 20 kHz だけを通す。",
      "HPF は音量を 30 dB 上げ、LPF は音量を 0 にする。",
      "HPF は抵抗だけ、LPF は導線だけで作る。"
    ],
    "correct": 0,
    "f": [
      "\\text{HPF: } f > f_c \\text{ passes},\\qquad \\text{LPF: } f < f_c \\text{ passes}"
    ]
  },
  {
    "id": 109,
    "code": "B9",
    "topic": "Basics",
    "level": 1,
    "lesson": 2,
    "en": "If you double the capacitance C in an RC filter (with R kept fixed), what happens to the cutoff frequency fc = 1/(2πRC)?",
    "ja": "RC フィルタで R はそのまま、コンデンサ C を 2 倍に大きくすると、遮断周波数 fc = 1/(2πRC) はどうなる？",
    "hint": "C も分母にあるよ！分母が 2 倍になると fc は半分になる（HPF ならもっと低い音まで通るようになる！）。",
    "ans": "Since C is in the denominator of fc = 1/(2πRC), doubling C cuts fc in HALF. For a high-pass filter, a larger capacitor lets lower bass notes through.",
    "ansJa": "C は分母にあるので、C を 2 倍にすると fc は半分（1/2）に下がる。ハイパスフィルタではコンデンサを大きくするほど低い低音まで通るようになる。",
    "kw": [
      "fc halves",
      "larger C → lower fc",
      "more bass"
    ],
    "choices": [
      "fc becomes half (1/2) — it drops to a lower frequency.",
      "fc doubles (2×) — it moves to a higher frequency.",
      "fc does not change at all.",
      "fc becomes zero immediately."
    ],
    "choicesJa": [
      "半分（1/2）に下がる（より低い周波数まで通るようになる）。",
      "2 倍に上がる。",
      "まったく変わらない。",
      "いきなり 0 Hz になる。"
    ],
    "correct": 0,
    "f": [
      "f_c = \\frac{1}{2\\pi R C} \\;\\Longrightarrow\\; C \\times 2 \\ \\Rightarrow\\ f_c \\div 2"
    ]
  },
  {
    "id": 110,
    "code": "B10",
    "topic": "Basics",
    "level": 1,
    "lesson": 2,
    "en": "In decibels (dB), what voltage gain does 0 dB mean, and what does 20 dB mean?",
    "ja": "デシベル（dB）で「0 dB」と「20 dB」は、それぞれ電圧が何倍という意味？",
    "hint": "G(dB) = 20·log10(G) に G = 1 と G = 10 を入れてみよう！ log10(1) = 0, log10(10) = 1 だよ。",
    "ans": "0 dB means gain = 1 (output equals input, no amplification). 20 dB means gain = 10 (output is 10 times larger than input).",
    "ansJa": "0 dB は「1 倍（入力と出力が同じ＝増幅も減衰もなし）」、20 dB は「10 倍（出力が入力の 10 倍）」。",
    "kw": [
      "0 dB = ×1",
      "20 dB = ×10",
      "20·log10(G)"
    ],
    "choices": [
      "0 dB = ×1 (unity gain); 20 dB = ×10.",
      "0 dB = 0 V (completely muted); 20 dB = ×20.",
      "0 dB = ×10; 20 dB = ×2.",
      "0 dB = ×2; 20 dB = ×100."
    ],
    "choicesJa": [
      "0 dB = 1 倍（そのまま）、20 dB = 10 倍。",
      "0 dB = 0 V（無音）、20 dB = 20 倍。",
      "0 dB = 10 倍、20 dB = 2 倍。",
      "0 dB = 2 倍、20 dB = 100 倍。"
    ],
    "correct": 0,
    "f": [
      "20\\log_{10}(1) = 0\\ \\text{dB},\\qquad 20\\log_{10}(10) = 20\\ \\text{dB}"
    ]
  },
  {
    "id": 111,
    "code": "B11",
    "topic": "Basics",
    "level": 1,
    "lesson": 2,
    "en": "How do you convert a gain given in dB (e.g. 25 dB) back to a normal multiplier G?",
    "ja": "「25 dB」のように dB で書かれた利得を、ふつうの倍率 G に戻す式はどれ？",
    "hint": "G(dB) = 20·log10(G) を逆に解くよ！まず 20 で割ってから 10 のべき乗！",
    "ans": "Divide by 20 and raise 10 to that power: G = 10^(G_dB / 20). For 25 dB: 10^(25/20) = 10^1.25 ≈ 17.78.",
    "ansJa": "20 で割ってから 10 のべき乗にする：G = 10^(dB/20)。25 dB なら 10^(1.25) ≈ 17.78 倍。",
    "kw": [
      "G = 10^(dB/20)",
      "25 dB → 17.78×"
    ],
    "choices": [
      "G = 10^(G_dB / 20)  (e.g., 25 dB → 10^1.25 ≈ 17.8)",
      "G = G_dB / 20  (e.g., 25 dB → 1.25)",
      "G = 20 × G_dB  (e.g., 25 dB → 500)",
      "G = 10^(G_dB / 10)  (e.g., 25 dB → 316)"
    ],
    "choicesJa": [
      "G = 10^(dB / 20)（例：25 dB → 10^1.25 ≈ 17.8 倍）",
      "G = dB / 20（例：25 dB → 1.25 倍）",
      "G = 20 × dB（例：25 dB → 500 倍）",
      "G = 10^(dB / 10)（例：25 dB → 316 倍）"
    ],
    "correct": 0,
    "f": [
      "G_{\\text{dB}} = 20\\log_{10} G \\;\\Longleftrightarrow\\; G = 10^{G_{\\text{dB}}/20}"
    ]
  },
  {
    "id": 112,
    "code": "B12",
    "topic": "Basics",
    "level": 1,
    "lesson": 2,
    "en": "Which SI unit conversions are correct when entering R and C into a calculator?",
    "ja": "電卓で fc = 1/(2πRC) を計算するときの、kΩ・µF・nF の正しい変換はどれ？",
    "hint": "k（キロ）= 10³、µ（マイクロ）= 10⁻⁶、n（ナノ）= 10⁻⁹！",
    "ans": "1 kΩ = 10³ Ω (1000 Ω), 1 µF = 10⁻⁶ F, and 1 nF = 10⁻⁹ F. For example, 22 kΩ = 22×10³ Ω and 2.2 µF = 2.2×10⁻⁶ F.",
    "ansJa": "1 kΩ = 10³ Ω、1 µF = 10⁻⁶ F、1 nF = 10⁻⁹ F。たとえば 22 kΩ = 22000 Ω、1000 µF = 1000×10⁻⁶ F = 0.001 F。",
    "kw": [
      "k = 10³",
      "µ = 10⁻⁶",
      "n = 10⁻⁹"
    ],
    "choices": [
      "k = 10³,  µ = 10⁻⁶,  n = 10⁻⁹",
      "k = 10³,  µ = 10⁻³,  n = 10⁻⁶",
      "k = 10⁶,  µ = 10⁻⁶,  n = 10⁻¹²",
      "k = 10²,  µ = 10⁻⁴,  n = 10⁻⁸"
    ],
    "choicesJa": [
      "k = 10³、µ = 10⁻⁶、n = 10⁻⁹",
      "k = 10³、µ = 10⁻³、n = 10⁻⁶",
      "k = 10⁶、µ = 10⁻⁶、n = 10⁻¹²",
      "k = 10²、µ = 10⁻⁴、n = 10⁻⁸"
    ],
    "correct": 0,
    "f": [
      "1\\,\\text{k}\\Omega = 10^3\\,\\Omega,\\qquad 1\\,\\mu\\text{F} = 10^{-6}\\text{ F},\\qquad 1\\,\\text{nF} = 10^{-9}\\text{ F}"
    ]
  },
  {
    "id": 113,
    "code": "B13",
    "topic": "Basics",
    "level": 1,
    "lesson": 3,
    "en": "How much DC current flows INTO the + input (Pin 1) of an ideal op-amp?",
    "ja": "理想オペアンプの ＋入力ピン（Pin 1）の中に流れ込む電流はいくつ？",
    "hint": "入力インピーダンスが無限大（∞）なので、電流は一切中に入れないよ！",
    "ans": "Zero (0 A), because an ideal op-amp has infinite input impedance. That is why there is no DC voltage drop across R3, so Pin 1 sits at the same voltage as V_BIAS (Vs/2).",
    "ansJa": "0 A（ゼロ）。理想オペアンプは入力インピーダンスが無限大なので電流が入らない。だから R3 で電圧降下が起きず、Pin 1 は V_BIAS（Vs/2）と同じ電圧になる。",
    "kw": [
      "0 A input current",
      "infinite input impedance",
      "no drop across R3"
    ],
    "choices": [
      "0 A (zero) — infinite input impedance, so no DC voltage drops across R3.",
      "About 1 A drawn directly from the input jack.",
      "The exact same current as the 8 Ω speaker.",
      "It depends on the song volume."
    ],
    "choicesJa": [
      "0 A（ゼロ）。入力インピーダンスが無限大なので R3 に電圧降下が起きない。",
      "入力ジャックから約 1 A がそのまま流れ込む。",
      "8 Ω スピーカーに流れるのとまったく同じ電流。",
      "曲の音量によって決まる。"
    ],
    "correct": 0,
    "f": [
      "I_+ = I_- = 0\\ \\text{A} \\;\\Longrightarrow\\; V_{\\text{pin1}} = V_{\\text{BIAS}} - I_+ R_3 = V_{\\text{BIAS}}"
    ]
  },
  {
    "id": 114,
    "code": "B14",
    "topic": "Basics",
    "level": 1,
    "lesson": 3,
    "en": "A non-inverting amplifier has R5 = 10 kΩ and R4 = 1 kΩ. What is its voltage gain G = 1 + R5/R4?",
    "ja": "非反転増幅回路で R5 = 10 kΩ、R4 = 1 kΩ のとき、電圧利得 G = 1 + R5/R4 は何倍？",
    "hint": "最後の「+ 1」を忘れずに！ 1 + (10 / 1) = ？",
    "ans": "G = 1 + R5/R4 = 1 + 10 kΩ / 1 kΩ = 1 + 10 = 11 V/V. (Do not forget the \"+ 1\" for non-inverting amplifiers!)",
    "ansJa": "G = 1 + 10/1 = 11 倍。非反転増幅は「1 +」が付くのがポイント！",
    "kw": [
      "1 + R5/R4",
      "11 V/V",
      "remember the +1"
    ],
    "choices": [
      "11 V/V",
      "10 V/V",
      "0.1 V/V",
      "1 V/V"
    ],
    "choicesJa": [
      "11 倍",
      "10 倍",
      "0.1 倍",
      "1 倍"
    ],
    "correct": 0,
    "f": [
      "G = 1 + \\frac{R_5}{R_4} = 1 + \\frac{10\\,\\text{k}\\Omega}{1\\,\\text{k}\\Omega} = 11"
    ]
  },
  {
    "id": 115,
    "code": "B15",
    "topic": "Basics",
    "level": 1,
    "lesson": 3,
    "en": "What is the voltage gain of an amplifier if R4 is disconnected (open circuit, R4 → ∞)?",
    "ja": "非反転増幅回路で R4 を切り離して開放（R4 → ∞）にすると、電圧利得 G = 1 + R5/R4 は何倍になる？",
    "hint": "R5 ÷ ∞ = 0 になるから、1 + 0 = ？ これが DC での C4 の働きと同じ！",
    "ans": "G = 1 + R5/∞ = 1 + 0 = 1 V/V (0 dB, a voltage follower). This is exactly what happens at DC when C4 is open!",
    "ansJa": "G = 1 + 0 = 1 倍（0 dB、ボルテージフォロワ）。直流（DC）のときに C4 が開放になるおかげで、この仕組みで DC 利得がちょうど 1 倍になる！",
    "kw": [
      "G = 1 (0 dB)",
      "voltage follower",
      "same as C4 at DC"
    ],
    "choices": [
      "1 V/V (0 dB — output equals input)",
      "∞ (infinite gain)",
      "0 V/V (output is 0 V)",
      "33.35 V/V (unchanged)"
    ],
    "choicesJa": [
      "1 倍（0 dB：出力 = 入力のまま）",
      "無限大（∞）",
      "0 倍（出力 0 V）",
      "33.35 倍のまま変わらない"
    ],
    "correct": 0,
    "f": [
      "R_4 \\to \\infty \\;\\Longrightarrow\\; G = 1 + \\frac{R_5}{\\infty} = 1\\ \\ (0\\ \\text{dB})"
    ]
  },
  {
    "id": 116,
    "code": "B16",
    "topic": "Basics",
    "level": 1,
    "lesson": 4,
    "en": "In the TDA2050 chip (5 pins), what are Pin 1, Pin 2, Pin 3, Pin 4, and Pin 5?",
    "ja": "TDA2050（5本足）の Pin 1〜5 の役割の組み合わせとして正しいのは？",
    "hint": "1と2が入力（+ と −）、3が GND、4が出力、5が +Vs！",
    "ans": "Pin 1 = + input (non-inverting), Pin 2 = − input (inverting), Pin 3 = GND, Pin 4 = Output, Pin 5 = +Vs (positive supply).",
    "ansJa": "Pin 1：＋入力、Pin 2：−入力、Pin 3：GND（0 V）、Pin 4：出力（OUT）、Pin 5：＋電源（+Vs）。",
    "kw": [
      "Pin 1: +IN",
      "Pin 2: -IN",
      "Pin 3: GND",
      "Pin 4: OUT",
      "Pin 5: +Vs"
    ],
    "choices": [
      "Pin 1: +IN,  Pin 2: −IN,  Pin 3: GND,  Pin 4: OUT,  Pin 5: +Vs",
      "Pin 1: +Vs,  Pin 2: GND,  Pin 3: OUT,  Pin 4: +IN,  Pin 5: −IN",
      "Pin 1: OUT,  Pin 2: +Vs,  Pin 3: +IN,  Pin 4: −IN,  Pin 5: GND",
      "Pin 1: GND,  Pin 2: OUT,  Pin 3: +Vs,  Pin 4: +IN,  Pin 5: −IN"
    ],
    "choicesJa": [
      "Pin 1: ＋入力、Pin 2: −入力、Pin 3: GND、Pin 4: 出力、Pin 5: ＋電源",
      "Pin 1: ＋電源、Pin 2: GND、Pin 3: 出力、Pin 4: ＋入力、Pin 5: −入力",
      "Pin 1: 出力、Pin 2: ＋電源、Pin 3: ＋入力、Pin 4: −入力、Pin 5: GND",
      "Pin 1: GND、Pin 2: 出力、Pin 3: ＋電源、Pin 4: ＋入力、Pin 5: −入力"
    ],
    "correct": 0,
    "f": [
      "\\text{1: }(+) \\quad \\text{2: }(-) \\quad \\text{3: GND} \\quad \\text{4: OUT} \\quad \\text{5: }+V_S"
    ]
  },
  {
    "id": 117,
    "code": "B17",
    "topic": "Basics",
    "level": 1,
    "lesson": 4,
    "en": "In the 4-step signal chain of our TDA2050 amplifier, what is the correct order of what happens to the music signal?",
    "ja": "TDA2050 単電源アンプで、入力された音楽信号が通る「4ステップの正しい順番」は？",
    "hint": "①入口のDCを消す(C1) → ②Vs/2へ持ち上げる(R1,R2) → ③33倍に増幅 → ④出口のVs/2を消す(C7)！",
    "ans": "1. Block input DC (C1) → 2. Lift to Vs/2 (R1, R2, R3) → 3. Amplify AC by ×33 while keeping DC at ×1 (R4, R5, C4) → 4. Remove Vs/2 DC before the speaker (C7).",
    "ansJa": "① 入力の変なDCを遮断（C1）→ ② Vs/2 に持ち上げ（R1,R2,R3）→ ③ ACだけ33倍・DCは1倍（R4,R5,C4）→ ④ スピーカー前にVs/2を遮断（C7）。",
    "kw": [
      "1. Block DC (C1)",
      "2. Lift to Vs/2",
      "3. Amplify AC ×33",
      "4. Remove DC (C7)"
    ],
    "choices": [
      "Block input DC (C1) → Lift to Vs/2 (R1,R2) → Amplify AC ×33 (R4,R5,C4) → Remove DC (C7).",
      "Amplify DC ×33 first → Remove AC with C7 → Lift to Vs/2 at the speaker.",
      "Send 15 V DC to the speaker → Block music with C1 → Divide voltage with R4, R5.",
      "Remove DC with C2 → Amplify with C3 → Filter with R1, R2."
    ],
    "choicesJa": [
      "入力DC遮断（C1）→ Vs/2持ち上げ（R1,R2）→ ACだけ33倍増幅（R4,R5,C4）→ 出力DC遮断（C7）。",
      "先にDCを33倍 → C7で音楽を消す → スピーカーでVs/2に持ち上げ。",
      "スピーカーに15 V直流を送る → C1で音楽を遮断 → R4,R5で分圧。",
      "C2でDC除去 → C3で増幅 → R1,R2でフィルタリング。"
    ],
    "correct": 0,
    "f": [
      "\\text{1. }C_1 \\;\\to\\; \\text{2. }R_1,R_2 \\;\\to\\; \\text{3. }R_4,R_5,C_4 \\;\\to\\; \\text{4. }C_7"
    ]
  },
  {
    "id": 118,
    "code": "B18",
    "topic": "Basics",
    "level": 1,
    "lesson": 4,
    "en": "Why would connecting an 8 Ω speaker directly to Pin 4 (WITHOUT C7) be dangerous?",
    "ja": "C7 をつけずに 8 Ω スピーカーを Pin 4 に直接つなぐと、なぜ危険なの？",
    "hint": "Pin 4 には無信号でも +7.5 V の直流電圧が出ているよ！ 7.5 V ÷ 8 Ω = 約 1 A 流れっぱなしになる！",
    "ans": "Pin 4 sits at +Vs/2 (+7.5 V at Vs = 15 V). Without C7, constant DC current (7.5 V / 8 Ω ≈ 0.94 A, ~7 W of heat!) flows through the voice coil even with no music, overheating and damaging the speaker or IC.",
    "ansJa": "Pin 4 は無信号でも +7.5 V（Vs/2）の直流が出ているため、C7 がないと約 0.94 A（約 7 W の熱！）もの直流電流が流れ続け、スピーカーや IC が焼損する。",
    "kw": [
      "constant DC current",
      "7.5 V / 8 Ω ≈ 0.94 A",
      "~7 W heat",
      "burns speaker"
    ],
    "choices": [
      "Constant DC voltage (+Vs/2) drives large continuous DC current into the speaker, overheating/damaging it.",
      "The speaker becomes completely silent because it needs 15 V DC to work.",
      "The gain drops from 33 to 1.",
      "Only frequencies above 100 kHz can pass."
    ],
    "choicesJa": [
      "+Vs/2 の直流電圧により大きな直流電流が流れ続け、スピーカーや IC が発熱・焼損するから。",
      "スピーカーは 15 V 直流がないと動かないので無音になるから。",
      "利得が 33 倍から 1 倍に下がるだけだから。",
      "100 kHz 以上しか通らなくなるから。"
    ],
    "correct": 0,
    "f": [
      "I_{\\text{DC}} = \\frac{7.5\\ \\text{V}}{8\\,\\Omega} = 0.94\\ \\text{A},\\qquad P_{\\text{DC}} = \\frac{7.5^2}{8} \\approx 7.0\\ \\text{W}!"
    ]
  },
  {
    "id": 119,
    "code": "B19",
    "topic": "Basics",
    "level": 1,
    "lesson": 5,
    "en": "What is \"clipping\" (saturation) in an audio amplifier?",
    "ja": "オーディオアンプの「クリッピング（飽和）」とはどんな現象？",
    "hint": "波の大きさが電源の天井（+Vs）や床（0 V）を超えてしまい、頭と底が平らにつぶれること！",
    "ans": "When the amplified signal tries to go above +Vs or below 0 V (exceeding the power supply limits), the peaks are cut off flat, causing harsh audible distortion.",
    "ansJa": "増幅された波が電源の天井（+Vs）や床（0 V）を超えてしまい、波の頂上と底が平らに削れて音がザラザラに歪む現象。",
    "kw": [
      "exceeds supply rails",
      "flat peaks",
      "audible distortion"
    ],
    "choices": [
      "The output hits the power supply limits so the wave peaks flatten out, causing harsh distortion.",
      "The signal becomes too quiet to hear.",
      "The capacitor disconnects from the breadboard.",
      "The frequency of the music smoothly slows down."
    ],
    "choicesJa": [
      "出力が電源の上下限にぶつかり波の頭が平らにつぶれて、耳障りな音割れが起きること。",
      "音が小さすぎて聞こえなくなること。",
      "コンデンサがブレッドボードから抜けること。",
      "音楽の再生スピードがゆっくりになること。"
    ],
    "correct": 0,
    "f": [
      "V_{\\text{peak,ideal}} > \\frac{V_S}{2} - V_{\\text{drop}} \\;\\Longrightarrow\\; \\text{flat-topped clipping}"
    ]
  },
  {
    "id": 120,
    "code": "B20",
    "topic": "Basics",
    "level": 1,
    "lesson": 5,
    "en": "If the speaker peak voltage is 4.0 V across an 8 Ω speaker, what is the average power P = Vpeak² / (2·RL)?",
    "ja": "8 Ω スピーカーにかかる正弦波のピーク電圧が 4.0 V のとき、平均電力 P = Vpeak² / (2·RL) は何 W？",
    "hint": "公式そのまま！ 4² ÷ (2 × 8) = 16 ÷ 16 = ？",
    "ans": "P = Vpeak² / (2·RL) = 4² / (2 × 8) = 16 / 16 = 1.0 W.",
    "ansJa": "P = 4² / (2 × 8) = 16 / 16 = 1.0 W。（公式の分母に「2」が付くのが平均電力のポイント！）",
    "kw": [
      "P = Vpeak² / (2·RL)",
      "16 / 16 = 1.0 W"
    ],
    "choices": [
      "1.0 W",
      "2.0 W",
      "0.5 W",
      "4.0 W"
    ],
    "choicesJa": [
      "1.0 W",
      "2.0 W",
      "0.5 W",
      "4.0 W"
    ],
    "correct": 0,
    "f": [
      "P = \\frac{V_{\\text{peak}}^2}{2R_L} = \\frac{4^2}{2 \\times 8} = \\frac{16}{16} = 1.0\\ \\text{W}"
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
    ],
    "code": "Q5",
    "level": 1,
    "lesson": 0,
    "hint": "低い方が 20 Hz、高い方が 20 kHz！（Step 0）。"
  },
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
    ],
    "code": "Q1",
    "level": 2,
    "lesson": 3,
    "hint": "負帰還があるとき、オペアンプは V+ と V− の差がほぼ 0 になるように出力を調整するよ（Step 3）。"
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
    ],
    "code": "Q2",
    "level": 2,
    "lesson": 2,
    "hint": "遮断周波数 fc では振幅が約 7 割（1/√2 = 0.707 = -3 dB）になり、位相は ±45°（Step 2）。"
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
    ],
    "code": "Q3",
    "level": 2,
    "lesson": 4,
    "hint": "磁石の中でコイルに交流電流が流れると力（ローレンツ力 F = Bli）が働いてコーンが動くよ（Step 4）。"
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
    ],
    "code": "Q4",
    "level": 2,
    "lesson": 4,
    "hint": "実物はコイルだからインダクタンス Le や共振を持つけど、基本シミュレーションでは単純な 8 Ω 抵抗にするよ（Step 4）。"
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
    ],
    "code": "Q6",
    "level": 2,
    "lesson": 1,
    "hint": "電解（1 mF）は低周波担当、セラミック（100 nF）は高周波担当！合計容量を増やすためじゃないよ（Step 1）。"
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
    ],
    "code": "Q7",
    "level": 2,
    "lesson": 1,
    "hint": "大容量は電解、高周波バイパスはセラミック、低歪み・ゾベルはフィルム（Step 1）。"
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
    ],
    "code": "Q8",
    "level": 2,
    "lesson": 2,
    "hint": "C1（2.2 µF）と R3（22 kΩ）で fc = 1/(2πRC) ≈ 3.3 Hz のハイパスフィルタになるよ（Step 2）。"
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
    ],
    "code": "Q9",
    "level": 2,
    "lesson": 1,
    "hint": "重ね合わせの理では理想電源 Vs を 0 V（GNDと短絡）に置き換えるよ。短絡と並列の部品はどうなる？（Step 1）。"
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
    ],
    "code": "Q10",
    "level": 2,
    "lesson": 4,
    "hint": "C2 はバイアス点の電源ノイズを GND に逃がす番人！外すと電源のハム雑音が一気に増えるよ（Step 4）。"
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
    ],
    "code": "Q11",
    "level": 2,
    "lesson": 3,
    "hint": "非反転増幅の式 G = 1 + R5/R4 に 22 kΩ と 680 Ω を入れてみよう（Step 3）。"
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
    ],
    "code": "Q12",
    "level": 2,
    "lesson": 4,
    "hint": "DC で C4 は「切れた線（開放）」→ 利得 1。短絡すると DC も 33 倍になって飽和する！（Step 4）。"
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
    ],
    "code": "Q13",
    "level": 2,
    "lesson": 4,
    "hint": "スピーカーは超高周波でコイルっぽくなるので、R6–C6 が抵抗負荷を作って発振を防ぐよ（Step 4）。"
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
    ],
    "code": "Q14",
    "level": 2,
    "lesson": 4,
    "hint": "TDA2050 は利得 24 dB 未満で発振の危険あり！だから帰還抵抗 R5 じゃなく入口の前で絞る（Step 4）。"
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
    ],
    "code": "Q16",
    "level": 2,
    "lesson": 4,
    "hint": "役割は 2 つ：① Vs/2 の直流を止める、② RL と出力ハイパスフィルタ（約 20 Hz）を作る（Step 4）。"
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
    ],
    "code": "Q17",
    "level": 2,
    "lesson": 4,
    "hint": "Pin 1・2・4 はぜんぶ中点 Vs/2 = 7.5 V。C7 の向こう側（負荷）だけ DC が消えて 0 V！（Step 4）。"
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
    ],
    "code": "Q18",
    "level": 2,
    "lesson": 4,
    "hint": "1 Hz はカットオフ（20 Hz）よりずっと低いから激減。1 kHz と 10 kHz は通過帯域なので 0.1 × 33.3 ≈ 3.33 V（Step 4）。"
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
    ],
    "code": "Q19",
    "level": 2,
    "lesson": 5,
    "hint": "P = Vpeak²/(2·RL) で計算！電力の出どころは入力信号じゃなく +Vs 電源だよ（Step 5）。"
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
    ],
    "code": "Q20",
    "level": 2,
    "lesson": 5,
    "hint": "1 V × 33.3 倍 = 33 V なんて 15 V 電源から出せない！上下が平らにつぶれてブザー音になる（Step 5）。"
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
    ],
    "code": "Q22",
    "level": 2,
    "lesson": 5,
    "hint": "ダミー抵抗は受けた電力をぜんぶ熱に変え、TDA2050 も内部の出力段で発熱するよ（Step 5）。"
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
    ],
    "code": "Q23",
    "level": 2,
    "lesson": 5,
    "hint": "利得は抵抗比（R5/R4）で決まるから不変！変わるのは天井の高さ（ヘッドルーム）と最大電力（Step 5）。"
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
    ],
    "code": "Q26",
    "level": 2,
    "lesson": 4,
    "hint": "HPF は C1–R3、C4–R4、C7–RL の 3 つ！LPF はバイアス部の (R1∥R2) + C2 の 1 つ！（Step 4）。"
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
    ],
    "code": "Q27",
    "level": 2,
    "lesson": 4,
    "hint": "信号経路の DC ブロックは入口 C1 と出口 C7。利得は R5・R4、出力 DC は R1・R2（と C4）（Step 4）。"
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
    "f": [],
    "code": "Q40",
    "level": 2,
    "lesson": 1,
    "hint": "信号経路に「直列」がカップリング（C1, C7）、電源・バイアスから「GND へ」がバイパス（C2, C3, C5）（Step 1）。"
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
    ],
    "code": "Q15",
    "level": 3,
    "lesson": 6,
    "hint": "µA741 は GBWP が小さく、出力抵抗（150 Ω）が高いので C6 と組み合わさって共振ピークが出る（Step 6）。"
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
    ],
    "code": "Q21",
    "level": 3,
    "lesson": 6,
    "hint": "µA741 は最大 25 mA しか電流を出せないから、8 Ω の重い負荷は全然鳴らせないよ（Step 6）。"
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
    ],
    "code": "Q24",
    "level": 3,
    "lesson": 5,
    "hint": "線形ならそのまま 2 本のピーク。クリップすると高調波に加えて 2 つの音の和・差（IMD）が出る（Step 5）。"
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
    ],
    "code": "Q25",
    "level": 3,
    "lesson": 6,
    "hint": "48 kHz サンプリングの PC は半分（24 kHz）までしか出せないから、上限 79 kHz には届かない！（Step 6）。"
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
    ],
    "code": "Q28",
    "level": 3,
    "lesson": 5,
    "hint": "分圧 15 × 22/(33+22) = 6.0 V！ 7.5 V より下に下がったので、床（0 V）が近くて下半分が先にぶつかる（Step 5）。"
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
    ],
    "code": "Q29",
    "level": 3,
    "lesson": 4,
    "hint": "C1 が元の 3.3 V を消して、R1/R2 が新しい中心 Vs/2 = 10 V に載せ替える。波の大きさ 0.2 Vp はそのまま！（Step 4）。"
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
    ],
    "code": "Q30",
    "level": 3,
    "lesson": 4,
    "hint": "AC 振幅は 0.2 × 33.35 = 6.67 Vp！Pin 4 は 10 V ± 6.67 V、スピーカーは C7 で 10 V が消えて ±6.67 V（Step 4）。"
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
    ],
    "code": "Q31",
    "level": 3,
    "lesson": 5,
    "hint": "Vpeak = 0.1 × 33.35 = 3.34 V（12 V 電源でも 6 ± 3.34 V なのでセーフ！）。あとは P = Vpeak²/(2×8)（Step 5）。"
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
    ],
    "code": "Q32",
    "level": 3,
    "lesson": 5,
    "hint": "0.5 × 33.35 = 16.7 Vp は 12 V 電源に全然収まらない！6 V 中心で上下のレールにぶつかって平らになる（Step 5）。"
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
    ],
    "code": "Q33",
    "level": 3,
    "lesson": 6,
    "hint": "まず 25 dB を倍率に直す（10^(25/20) = 17.78）。そこから R5 = (G − 1) × 680 Ω！（Step 6）。"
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
    ],
    "code": "Q34",
    "level": 3,
    "lesson": 6,
    "hint": "R4 = 22 kΩ / (17.78 − 1) ≈ 1.31 kΩ。R4 が約 2 倍になるので fc = 1/(2πR4C4) は約半分に下がる！（Step 6）。"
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
    ],
    "code": "Q35",
    "level": 3,
    "lesson": 6,
    "hint": "1 次フィルタの傾きは ±20 dB/decade！ C1 = 1/(2π · 22k · 2 Hz) で逆算しよう（Step 6）。"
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
    ],
    "code": "Q36",
    "level": 3,
    "lesson": 6,
    "hint": "RL が 8 Ω → 4 Ω（半分）になると、分母が半分なので fc が 2 倍の 40 Hz に上がって低音が減る！（Step 6）。"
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
    ],
    "code": "Q37",
    "level": 3,
    "lesson": 6,
    "hint": "RL が半分（4 Ω）になったので、同じ 20 Hz を保つには C7 を 2 倍の約 2000 µF（標準 2200 µF）にする（Step 6）。"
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
    ],
    "code": "Q38",
    "level": 3,
    "lesson": 6,
    "hint": "坂の入口 f1 = 1/(2π(R4+R5)C4) ≈ 0.32 Hz、坂の出口 f2 = 1/(2πR4C4) ≈ 10.6 Hz の 2 つ！（Step 6）。"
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
    ],
    "code": "Q39",
    "level": 3,
    "lesson": 6,
    "hint": "C4 短絡 → DC も 33 倍しようとして正の天井に張り付き、波が一切出ない一直線になる（Step 6）。"
  }
];

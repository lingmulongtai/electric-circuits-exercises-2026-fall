# Electric Circuits Exercises — English Quiz Study Guide (Intro – Session 4)

来週月曜日（2026-12-14）のクイズに向けて、**Intro（オペアンプ基礎）〜Session 4（MATLAB波形・電源電圧・帯域幅）** の全設問を「英語で理解し、英語で簡潔に答える」ための対策ガイド。

- ブラウザで4択・フラッシュカード演習をする場合: [`quiz_practice.html`](./quiz_practice.html) をダブルクリックで開く。

---

## Part A: Must-Know Technical Vocabulary & Formulas（必須英単語・公式）

| English Term | 日本語 | Key Formula / One-Line Meaning |
| :--- | :--- | :--- |
| **Non-inverting amplifier** | 非反転増幅回路 | $G = 1 + R_5 / R_4 \approx 33.35\text{ V/V}$ ($30.46\text{ dB}$) |
| **Virtual short** | 仮想短絡 | With negative feedback (linear region), $V_+ \approx V_-$ |
| **Cutoff / Corner frequency ($-3\text{ dB}$)** | 遮断周波数（コーナー周波数） | $f_c = \dfrac{1}{2\pi RC}$ (gain drops to $1/\sqrt{2} \approx 70.7\%$) |
| **High-pass / Low-pass / Band-pass** | HPF / LPF / BPF | Passes high / low / mid frequencies |
| **Decoupling / Bypass capacitor** | デカップリング / バイパスコンデンサ | Shunts AC noise/ripple to GND |
| **Coupling / DC-blocking capacitor** | カップリング / 直流遮断コンデンサ | Passes AC signal, blocks DC offset ($C_1, C_7$) |
| **ESR / ESL** | 等価直列抵抗 / 等価直列インダクタンス | Parasitics in real capacitors; electrolytic has high ESL |
| **Superposition principle** | 重ね合わせの理 | Analyze one source at a time (short other voltage sources) |
| **Supply Voltage Rejection (SVR)** | 電源電圧変動除去比 | How well the circuit blocks supply ripple ($C_2$ improves SVR) |
| **Zobel network ($R_6 C_6$)** | ゾベルネットワーク | Keeps high-freq load resistive to prevent oscillation |
| **Gain-Bandwidth Product (GBWP)** | 利得帯域幅積 | $\text{GBWP} = G_\mathrm{CL} \times f_H = \text{const.}$ |
| **Slew rate (SR)** | スルーレート | Max rate of output voltage change ($dV/dt$, in $\text{V}/\mu\text{s}$) |
| **DC offset / Bias point** | 直流オフセット / 動作点 | $V_\mathrm{BIAS} = V_S / 2$ ($7.5\text{ V}$ at $V_S = 15\text{ V}$) |
| **Saturation / Hard clipping** | 飽和 / ハードクリッピング | Output hits rail headroom ($\pm 5.95\text{ V}$ at $15\text{ V}$), flattening peaks |
| **Average / Peak power** | 平均電力 / 瞬時最大電力 | $P_\mathrm{avg} = \dfrac{V_\mathrm{rms}^2}{R_L} = \dfrac{V_\mathrm{peak}^2}{2 R_L}$, $P_\mathrm{peak} = \dfrac{V_\mathrm{peak}^2}{R_L}$ |
| **Headroom** | ヘッドルーム（余裕電圧） | Unclipped swing limit: $V_\mathrm{out,max} \approx V_S/2 - V_\mathrm{drop}$ |
| **Harmonics / IMD** | 高調波 / 混変調歪み | Extra frequencies ($3f, 5f, f_2 \pm f_1$) created by clipping |
| **Heat-sink / Thermal dissipation** | ヒートシンク / 放熱 | Lowers thermal resistance so IC / resistor do not overheat |

---

## Part B: Complete English Q&A (All 25 Questions: Intro – Session 4)

各問題について **Short Answer** をまず丸暗記し、余裕があれば **Key Details** の数値・理由も言えるようにする。

---

### Section 0: Op-Amp & Filter Basics (Intro)

#### Q1. What are the properties of an ideal op-amp, and what is "virtual short"?
- **日本語**: 理想オペアンプの特性と「仮想短絡」とは何か？
- **Short Answer**:
  > An ideal op-amp has infinite open-loop gain, infinite input impedance, zero output impedance, and infinite bandwidth. With negative feedback in the linear region, the voltage difference between the two inputs is practically zero ($V_+ \approx V_-$); this is called a **virtual short**.

#### Q2. How do you calculate the cutoff frequency of a 1st-order RC filter, and what happens at that frequency?
- **日本語**: 1次RCフィルタの遮断周波数の式と、その周波数で何が起きるか？
- **Short Answer**:
  > The cutoff frequency is $f_c = \frac{1}{2\pi RC}$. At $f_c$, the output amplitude drops to $1/\sqrt{2} \approx 0.707$ of the passband value (which is **$-3\text{ dB}$**), and the phase shift is $\pm 45^\circ$ ($+45^\circ$ for HPF, $-45^\circ$ for LPF).

---

### Section 1: Speaker, Capacitors & TDA2050 Schematic (Session 1)

#### Q3. How does a dynamic loudspeaker physically work?
- **日本語**: ダイナミックスピーカーが音を出す物理的な仕組みは？
- **Short Answer**:
  > Audio AC current flows through a voice coil placed in a permanent magnetic field, generating a Lorentz force ($F = B l i$). This force moves the attached diaphragm (cone) back and forth, creating air pressure waves that we hear as sound.

#### Q4. How is a loudspeaker represented electrically, and how do we model it in simulation?
- **日本語**: スピーカーの電気的等価モデルと、シミュレーションでの近似は？
- **Short Answer**:
  > A real speaker is an inductive, frequency-dependent load: voice-coil resistance ($R_e$) and inductance ($L_e$) in series with a mechanical resonance network. In basic simulations, we approximate it as a pure **$8\,\Omega$ resistor** (its nominal impedance).

#### Q5. What is the human audible frequency range?
- **日本語**: 人間の可聴周波数帯域は？
- **Short Answer**:
  > Approximately **20 Hz to 20 kHz**. An audio amplifier should keep a flat gain across this entire band.

#### Q6. Compare electrolytic, ceramic, and film capacitors and their roles in our circuit.
- **日本語**: 電解・セラミック・フィルムコンデンサの違いと回路内での役割は？
- **Short Answer**:
  > **Electrolytic** capacitors offer large capacitance (for DC blocking $C_7$, bias bypass $C_2$, bulk supply $C_3$, feedback $C_4$), but are polarized and have high ESL/ESR. **Ceramic** capacitors are non-polarized with very low ESL/ESR, ideal for high-frequency decoupling ($C_5$). **Film** capacitors are non-polarized, stable, and low-distortion, used in the Zobel network ($C_6$) and input coupling ($C_1$).

#### Q7. Why is a 100 nF capacitor ($C_5$) connected in parallel with a 1 mF capacitor ($C_3$)?
- **日本語**: なぜ 1 mF に 100 nF を並列接続するのか（合計 1.0001 mF の意味は）？
- **Short Answer**:
  > Not to increase total capacitance, but to achieve **wideband supply decoupling**. The 1 mF electrolytic ($C_3$) absorbs low-frequency current surges, but its high ESL makes it inductive at high frequencies. The 100 nF ceramic ($C_5$) has very low ESL, so it shunts high-frequency noise to ground and prevents oscillation.

---

### Section 2: Frequency (AC) Analysis (Session 2)

#### Q8. Characterize the input filter ($V_\mathrm{in}$ to non-inverting input). What is its cutoff frequency?
- **日本語**: 入力フィルタの周波数特性と遮断周波数は？
- **Short Answer**:
  > With $C_2$ bypassing $V_\mathrm{BIAS}$ to AC ground, $C_1$ ($2.2\,\mu\text{F}$) and $R_3$ ($22\text{ k}\Omega$) form a 1st-order high-pass filter with $f_c = \frac{1}{2\pi R_3 C_1} \approx \mathbf{3.3\text{ Hz}}$ (PSpice: $3.37\text{ Hz}$). It blocks DC while passing all audio frequencies with $0\text{ dB}$ gain.

#### Q9. Using the superposition principle, how do $C_3$ and $C_5$ affect the input signal?
- **日本語**: 重ね合わせの理を使って、$C_3$ と $C_5$ が入力信号に与える影響を説明せよ。
- **Short Answer**:
  > By superposition, we turn off the DC supply (replacing an ideal $+V_S$ source with a short to GND). Because $C_3$ and $C_5$ are in parallel with that ideal short, they have **no effect** on the input-to-INP transfer function. In a real circuit with supply impedance and ripple, they shunt power-supply noise to ground.

#### Q10. What is the effect of capacitor $C_2$ on the input signal and on supply noise?
- **日本語**: コンデンサ $C_2$ が入力信号と電源ノイズに与える影響は？
- **Short Answer**:
  > Without $C_2$, $V_\mathrm{BIAS}$ is no longer AC-grounded, so $R_1 \parallel R_2$ ($11\text{ k}\Omega$) adds in series with $R_3$ ($22\text{ k}\Omega$), lowering the input cutoff from $3.37\text{ Hz}$ to $2.20\text{ Hz}$. More importantly, $C_2$ drastically improves **Supply Voltage Rejection (SVR)**—reducing 100 Hz supply hum at the speaker by over **50 dB** (from $-9\text{ dB}$ to $-60\text{ dB}$).

#### Q11. What is the nominal midband (flat-gain) voltage gain of the amplifier?
- **日本語**: アンプの通過帯域（平坦領域）における公称利得は？
- **Short Answer**:
  > It is a non-inverting amplifier with $G = 1 + \frac{R_5}{R_4} = 1 + \frac{22\text{ k}\Omega}{680\,\Omega} \approx \mathbf{33.35\text{ V/V}}$ (**$30.46\text{ dB}$**; PSpice: $33.24\text{ V/V} = 30.43\text{ dB}$).

#### Q12. What is the DC (zero-frequency) gain, and what happens if you remove $C_4$?
- **日本語**: 直流利得はいくつか？また $C_4$ を取り除くとどうなるか？
- **Short Answer**:
  > At DC, $C_4$ is an open circuit, so the feedback branch carries no current and the **DC gain is $1\text{ V/V}$ ($0\text{ dB}$)**, keeping the output biased at $V_S/2$. If $C_4$ is **shorted**, the $7.5\text{ V}$ bias is amplified by $33.35\times$, saturating the output to the positive rail ($+13.45\text{ V}$) so no audio passes. If $C_4$ is **left open**, the gain becomes $1$ ($0\text{ dB}$) at all frequencies (no amplification).

#### Q13. What is the role of the $R_6 C_6$ filter (Zobel network)?
- **日本語**: $R_6 C_6$ フィルタの役割は？
- **Short Answer**:
  > $R_6$ ($2.2\,\Omega$) and $C_6$ ($0.47\,\mu\text{F}$) form a **Zobel network** ($f_z \approx 154\text{ kHz}$). It has negligible effect in the audio band, but at very high frequencies—where a speaker voice coil becomes inductive—$C_6$ conducts and presents a resistive load, preventing high-frequency **oscillation**.

#### Q14. How would you add a volume control to this amplifier?
- **日本語**: ユーザーに音量調節機能を提供するにはどうすればよいか？
- **Short Answer**:
  > Place a **logarithmic (audio-taper) potentiometer** ($10\text{–}50\text{ k}\Omega$) as a voltage divider at the **input before $C_1$**. Varying $R_5$ is not recommended because the TDA2050 becomes unstable below $24\text{ dB}$ gain and cannot mute to zero.

#### Q15. What changes when replacing TDA2050 / ideal op-amp with $\mu\text{A741}$ in AC analysis (and re-discuss $R_6 C_6$)?
- **日本語**: $\mu\text{A741}$ に置き換えたときの周波数特性の変化と、$R_6 C_6$ の再考察は？
- **Short Answer**:
  > First, $\mu\text{A741}$ has a much lower **GBWP** ($\approx 1\text{ MHz}$ vs. $2.65\text{ MHz}$), so the upper $-3\text{ dB}$ frequency drops from $\sim 80\text{ kHz}$ to $\sim 30\text{ kHz}$. Second, $\mu\text{A741}$ has a high open-loop output impedance ($\sim 150\,\Omega$). Connecting $C_6 = 0.47\,\mu\text{F}$ creates an extra pole inside the loop, reducing phase margin and causing a **$+5.5\text{ dB}$ resonant peak** around 10–12 kHz. Removing $R_6 C_6$ eliminates this peak.

#### Q16. What is the role of capacitor $C_7$?
- **日本語**: 出力コンデンサ $C_7$ の役割は？
- **Short Answer**:
  > $C_7$ ($1000\,\mu\text{F}$) **blocks the $V_S/2$ DC offset** from reaching the speaker (preventing constant DC current, overheating, and cone offset). Together with the load $R_L$, it also forms the output high-pass filter ($f_c = \frac{1}{2\pi R_L C_7} \approx 19.9\text{ Hz}$ for $8\,\Omega$, or $23.4\text{ Hz}$ for $6.8\,\Omega$).

---

### Section 3: Time (Transient) Analysis & Breadboard (Sessions 2 & 3)

#### Q17. What DC voltages do you expect at representative nodes with no input signal ($V_S = 15\text{ V}$)?
- **日本語**: 無信号時（15 V電源）の代表ノードの DC 電圧は？
- **Short Answer**:
  > $V_\mathrm{BIAS}$, Pin 1 ($+$), Pin 2 ($-$), and Pin 4 (output before $C_7$) should all be at **$V_S/2 \approx +7.5\text{ V}$**. Across the load resistor (after $C_7$), the DC voltage must be **$0\text{ V}$**.

#### Q18. With a 0.1 V peak input at 1 Hz, 1 kHz, and 10 kHz, what outputs do you expect?
- **日本語**: 0.1 V ピーク入力（1 Hz / 1 kHz / 10 kHz）での出力波形は？
- **Short Answer**:
  > At **1 Hz**, the cascaded HPFs strongly attenuate the signal ($\approx 4.8\text{ mV}_\mathrm{peak}$). At **1 kHz** and **10 kHz** (inside the passband), we get clean sine waves of **$\approx 3.33\text{ V}_\mathrm{peak}$** ($6.66\text{ V}_\mathrm{pp}$) centered at $0\text{ V}$ across the load.

#### Q19. What is the load power dissipation at 1 kHz (0.1 Vp input), and where does this power come from?
- **日本語**: 負荷の消費電力はいくらか？その電力はどこから供給されるか？
- **Short Answer**:
  > With $V_\mathrm{peak} \approx 3.33\text{ V}$ ($V_\mathrm{rms} \approx 2.35\text{ V}$): for $8\,\Omega$, **$P_\mathrm{avg} \approx 0.69\text{ W}$** ($P_\mathrm{peak} \approx 1.38\text{ W}$); for $6.8\,\Omega$, **$P_\mathrm{avg} \approx 0.82\text{ W}$**. This power comes from the **DC power supply ($+V_S$)**—the input source delivers less than $0.5\,\mu\text{W}$ and only controls the IC output transistors.

#### Q20. What happens if you increase the input amplitude (e.g., to 1 V peak), and what does it sound like?
- **日本語**: 入力振幅を大きくすると何が起き、音はどうなるか？
- **Short Answer**:
  > The output hits the supply headroom limits ($\pm 5.95\text{ V}$ at $V_S = 15\text{ V}$) and suffers **hard clipping** (flat-topped waveform). Acoustically, the volume increases, but strong **odd-order harmonics** ($3f, 5f, \dots$) turn the pure tone into a **harsh, buzzy, distorted** sound.

#### Q21. Why does $\mu\text{A741}$ fail to drive an $8\,\Omega$ speaker in transient analysis?
- **日本語**: 時間応答で $\mu\text{A741}$ が 8 Ω スピーカーを駆動できない理由は？
- **Short Answer**:
  > $\mu\text{A741}$ is a small-signal op-amp with an output current limit of only **$\sim 25\text{ mA}$** (vs. $5\text{ A}$ for TDA2050). Into $8\,\Omega$, the output collapses to $\pm 0.325\text{ V}$ ($13\text{ mW}$). At high load ($10\text{ k}\Omega$), 1 kHz works, but 10 kHz still degrades due to its low **slew rate** ($\sim 0.5\text{ V}/\mu\text{s}$) and low GBWP.

#### Q22. Why is a heat-sink needed for both the power resistor and the TDA2050?
- **日本語**: 電力抵抗と TDA2050 の両方にヒートシンク（放熱）が必要な理由は？
- **Short Answer**:
  > The dummy **power resistor** turns all delivered AC power into Joule heat ($P = V_\mathrm{rms}^2/R_L$, exceeding $4\text{ W}$ during clipping). Inside the **TDA2050** (a linear class-AB amplifier), the output transistors drop voltage while conducting load current, dissipating significant internal heat ($P_\mathrm{DC} = P_\mathrm{load} + P_\mathrm{IC}$). A heat-sink lowers thermal resistance to prevent thermal shutdown or damage.

---

### Section 4: MATLAB Waveforms, Supply Variation & Bandwidth (Session 4)

#### Q23. How does changing the power supply voltage $V_S$ between 10 V and 15 V affect the circuit?
- **日本語**: 電源電圧 $V_S$ を 10 V〜15 V で変えると回路動作はどう変わるか？
- **Short Answer**:
  > Small-signal gain stays the same ($33.3\times$), but the DC bias shifts ($V_S/2$: $5.0\text{ V} \to 7.5\text{ V}$) and the unclipped output swing grows from **$\pm 3.45\text{ V}$ to $\pm 5.95\text{ V}$**. Because $P \propto V^2$, maximum unclipped power **triples** (from $0.74\text{ W}$ to $2.21\text{ W}$ into $8\,\Omega$). Lowering $V_S$ causes clipping to start at a smaller input amplitude.

#### Q24. What happens when you apply a sum of two sinusoids (e.g., 1 kHz + 2 kHz), linearly vs. with clipping?
- **日本語**: 2つの正弦波の和（1 kHz + 2 kHz など）を入力すると、線形時とクリッピング時でどうなるか？
- **Short Answer**:
  > In the **linear region**, superposition holds: both frequencies are amplified equally ($\approx 33.2\times$) with the same waveform shape and only the original two peaks in the spectrum. Under **clipping**, nonlinearity creates both harmonics and **intermodulation distortion (IMD)** products ($f_2 \pm f_1, 2f_1 \pm f_2$), making the sound muddy and dissonant.

#### Q25. What is the simulated $-3\text{ dB}$ bandwidth, and why can measured sweep results differ from simulation?
- **日本語**: シミュレーションの $-3\text{ dB}$ 帯域幅は？実測とシミュレーションに差が出る理由は？
- **Short Answer**:
  > Simulated bandwidth is **$24.6\text{ Hz}$ to $79.6\text{ kHz}$** ($8\,\Omega$; or $27.8\text{ Hz}$ to $78.9\text{ kHz}$ for $6.8\,\Omega$). Measured results can differ because: (1) a **48 kHz PC sound card** cannot exceed its $24\text{ kHz}$ Nyquist limit (so $f_H \approx 79\text{ kHz}$ requires a lab function generator), (2) actual **$R_L$** ($6.8\,\Omega$ vs. $8\,\Omega$) shifts $f_L$, (3) electrolytic capacitors have **$\pm 20\%$ tolerance**, and (4) the PC audio output has its own coupling/anti-aliasing filters.

---

## Part C: 6-Day Study Plan (Tue Dec 8 – Sun Dec 13)

| Day | Focus (15–20 min/day) | Goal |
| :--- | :--- | :--- |
| **Tue (12/8)** | Part A（英単語・公式）＋ Q1–Q7（Intro & Session 1） | 英語の質問文を見て意味がすぐ取れるようにする |
| **Wed (12/9)** | Q8–Q16（Session 2 AC 解析・$C_2, C_4, R_6 C_6, C_7, \mu\text{A741}$） | 各部品の役割を英語1–2文で言えるようにする |
| **Thu (12/10)** | Q17–Q22（Session 2 Transient & Session 3 実機・電力・放熱） | 電力式・クリッピング・ヒートシンク理由を英語で言える |
| **Fri (12/11)** | Q23–Q25（Session 4 電源 10–15 V・複合波・帯域幅） | 10–15 V の変化と実測差の理由を英語で言える |
| **Sat (12/12)** | [`quiz_practice.html`](./quiz_practice.html) で全25問 4択テスト → 苦手チェック | 4択で 90% 以上、要復習リストを潰す |
| **Sun (12/13)** | [`quiz_practice.html`](./quiz_practice.html) のフラッシュカードで声に出して総仕上げ | 全25問を英語で即答できる状態にする |

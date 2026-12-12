# Official Preparation Exercises 1–8 — Complete Solutions (English + 日本語解説)

先生配布の `TDA2050_Amplifier_Summary.pdf` および `TDA2050_Exercise_01.pdf` 〜 `08.pdf` の全小問に対する**完全解答（途中式・英語模範解答・スケッチ要点・日本語解説）**。

- **GitHub Pages クイズ＆図解アプリ**: https://lingmulongtai.github.io/electric-circuits-exercises-2026-fall/
- **公式標準部品値（Fig. 3）**: $R_1 = R_2 = R_3 = 22\text{ k}\Omega$, $R_4 = 680\,\Omega$, $R_5 = 22\text{ k}\Omega$, $R_6 = 2.2\,\Omega$, $R_L = 8\,\Omega$, $C_1 = 2.2\,\mu\text{F}$, $C_2 = 100\,\mu\text{F}$, $C_3 = 1000\,\mu\text{F}$, $C_4 = 22\,\mu\text{F}$, $C_5 = 100\text{ nF}$, $C_6 = 0.47\,\mu\text{F}$, $C_7 = 1000\,\mu\text{F}$

---

## Exercise 1: Name the parts ★

### 1.1 Three high-pass filters and one low-pass filter
- **English Answer**:
  - **Three high-pass filters**:
    1. Input coupling HPF: **$C_1$ and $R_3$** ($f_c \approx 3.3\text{ Hz}$)
    2. Feedback HPF: **$C_4$ and $R_4$** ($f_c \approx 10.6\text{ Hz}$)
    3. Output coupling HPF: **$C_7$ and $R_L$** ($f_c \approx 20\text{ Hz}$ for $8\,\Omega$)
  - **One low-pass filter**:
    - Bias-network LPF: **$R_1 \parallel R_2$ and $C_2$** ($f_c \approx 0.14\text{ Hz}$)
  - *(Note: $R_6$ and $C_6$ form the output HF filter / Zobel network to ground, $f_c \approx 154\text{ kHz}$.)*

### 1.2 Which two capacitors block DC along the signal path?
- **English Answer**: **$C_1$** (blocks any DC offset from the input source) and **$C_7$** (blocks the $V_S/2$ DC bias from reaching the speaker).

### 1.3 Which components set the gain and which set the DC voltage of the output?
- **English Answer**:
  - **Midband AC gain**: **$R_5$ and $R_4$** ($G = 1 + R_5/R_4 \approx 33.35$).
  - **Output DC voltage**: **$R_1$ and $R_2$** set $V_\mathrm{BIAS} = V_S \cdot \frac{R_2}{R_1+R_2} = V_S/2$, and **$C_4$** keeps DC gain at $1$ so Pin 4 equals $V_\mathrm{BIAS}$.

---

## Exercise 2: Finding the bias point ★★ ($V_S = 15\text{ V}$)

### 2.1 DC voltage on Pin 1
$$V_{\text{pin 1}} = V_\mathrm{BIAS} = V_S \cdot \frac{R_2}{R_1 + R_2} = 15\text{ V} \cdot \frac{22\text{ k}\Omega}{22\text{ k}\Omega + 22\text{ k}\Omega} = \mathbf{7.5\text{ V}}$$
- **English Explanation**: Because $C_1$ is open at DC and Pin 1 draws zero input current (infinite input impedance), there is no DC voltage drop across $R_3$, so $V_{\text{pin 1}} = V_\mathrm{BIAS} = 7.5\text{ V}$.

### 2.2 DC voltage on Pin 4 (and why it equals Pin 1)
$$V_{\text{pin 4 (DC)}} = \mathbf{7.5\text{ V}}$$
- **English Explanation**: At DC, $C_4$ acts as an open circuit, so no DC current flows through $R_4$ or $R_5$. The amplifier has unity DC gain ($G_\mathrm{DC} = 1$), and negative feedback forces $V_{\text{pin 4}} = V_{\text{pin 2}} \approx V_{\text{pin 1}} = 7.5\text{ V}$.

### 2.3 Mistake: $R_1 = 33\text{ k}\Omega, R_2 = 22\text{ k}\Omega$ — new Pin 4 DC voltage & which half clips first?
$$V_{\text{pin 4 (DC)}} = 15\text{ V} \cdot \frac{22\text{ k}\Omega}{33\text{ k}\Omega + 22\text{ k}\Omega} = 15 \cdot \frac{22}{55} = \mathbf{6.0\text{ V}}$$
- **Which half clips first?**: The **bottom half (negative peaks)** clips first.
- **English Explanation**: Because the DC operating point shifted down from $7.5\text{ V}$ to $6.0\text{ V}$, the downward headroom to GND ($6.0\text{ V}$) is smaller than the upward headroom to $+V_S = 15\text{ V}$ ($9.0\text{ V}$). Therefore, the negative peaks hit the lower rail first.
- **日本語ポイント**: 中点 $7.5\text{ V}$ より下にずれた（$6.0\text{ V}$）ので、下側の余裕（$6\text{ V}$）が上側の余裕（$9\text{ V}$）より狭くなり、**下半分（bottom half）が先にクリップ**する！

---

## Exercise 3: Signals in time at each node ★★★ ($V_S = 20\text{ V}$, $V_\mathrm{in} = 3.3\text{ V} + 0.2\sin(2\pi \cdot 1000 t)$)

2 periods at $1\text{ kHz}$ = **$2\text{ ms}$** ($1\text{ period} = 1\text{ ms}$).

| Node | DC Center | AC Peak | Highest Value | Lowest Value |
| :--- | :---: | :---: | :---: | :---: |
| **IN (before $C_1$)** | $+3.3\text{ V}$ | $0.2\text{ V}$ | $+3.5\text{ V}$ | $+3.1\text{ V}$ |
| **Pin 1 (after $C_1$)** | **$+10.0\text{ V}$** ($V_S/2$) | $0.2\text{ V}$ | **$+10.2\text{ V}$** | **$+9.8\text{ V}$** |
| **Pin 4 (OUT, before $C_7$)** | **$+10.0\text{ V}$** | $0.2 \times 33.35 = \mathbf{6.67\text{ V}}$ | **$+16.67\text{ V}$** | **$+3.33\text{ V}$** |
| **Speaker (after $C_7$)** | **$0.0\text{ V}$** | $\mathbf{6.67\text{ V}}$ | **$+6.67\text{ V}$** | **$-6.67\text{ V}$** |

- **3.1 What changes and what stays the same between IN and Pin 1?**
  - **Changes**: The DC offset changes from $+3.3\text{ V}$ to $V_S/2 = +10.0\text{ V}$ ($C_1$ blocks the source DC, and $R_1, R_2, R_3$ re-bias the signal to $10\text{ V}$).
  - **Stays the same**: The AC sine amplitude ($0.2\text{ V}_\mathrm{peak}$) and frequency ($1\text{ kHz}$, period $1\text{ ms}$).
- **3.3 Why is the speaker voltage centered on 0 V again?**
  - **English Answer**: Capacitor $C_7$ ($1000\,\mu\text{F}$) blocks the $+10\text{ V}$ DC bias at Pin 4 and only passes the amplified AC audio signal ($\pm 6.67\text{ V}$), keeping the average DC voltage across the speaker at $0\text{ V}$.

---

## Exercise 4: Gain and saturation (signal clipping) ★★ ($V_S = 12\text{ V}$, $R_L = 8\,\Omega$)

### 4.1 Voltage gain $G$ (number and dB)
$$G = 1 + \frac{R_5}{R_4} = 1 + \frac{22000}{680} = \mathbf{33.35\text{ V/V}}$$
$$G(\text{dB}) = 20\log_{10}(33.35) = \mathbf{30.46\text{ dB}} \approx \mathbf{30.5\text{ dB}}$$

### 4.2 For $0.1\text{ V}_\mathrm{peak}$ input: peak output voltage and speaker power
$$V_\mathrm{out,peak} = G \cdot V_\mathrm{in,peak} = 33.35 \times 0.1\text{ V} = \mathbf{3.34\text{ V}}$$
*(At Pin 4: $6.0 \pm 3.34\text{ V} = 2.66\text{ V}$ to $9.34\text{ V}$, safely inside $0\text{–}12\text{ V}$ without clipping.)*
$$P = \frac{V_\mathrm{out,peak}^2}{2 R_L} = \frac{3.335^2}{2 \times 8} = \frac{11.12}{16} = \mathbf{0.695\text{ W}} \approx \mathbf{0.70\text{ W}}$$

### 4.3 Input rises to $0.5\text{ V}_\mathrm{peak}$ — Pin 4 waveform sketch
- Ideal amplified peak would be $33.35 \times 0.5 = 16.68\text{ V}$ around $6.0\text{ V}$ ($-10.68\text{ V}$ to $+22.68\text{ V}$), which far exceeds the supply rails.
- **Sketch at Pin 4**: Centered at $6.0\text{ V}$, the sine wave rises steeply and **clips flat** at the upper limit (ideal: $12\text{ V}$; real TDA2050 with $\sim 1.5\text{ V}$ drop: $\approx 10.5\text{ V}$) and at the lower limit (ideal: $0\text{ V}$; real TDA2050: $\approx 1.5\text{ V}$).

---

## Exercise 5: Designing the gain ★★★ (Target: $25\text{ dB}$)

First convert $25\text{ dB}$ to linear gain:
$$G = 10^{25/20} = 10^{1.25} = \mathbf{17.78\text{ V/V}}$$
*(Check: $25\text{ dB} > 24\text{ dB}$, so it satisfies the TDA2050 minimum stable gain.)*

### 5.1 Keep $R_4 = 680\,\Omega$, calculate $R_5$
$$G = 1 + \frac{R_5}{R_4} \implies R_5 = (G - 1) R_4 = (17.78 - 1) \times 680 = \mathbf{11.41\text{ k}\Omega} \quad (\text{nearest standard: } 11\text{ k}\Omega \text{ or } 12\text{ k}\Omega)$$

### 5.2 Keep $R_5 = 22\text{ k}\Omega$, calculate $R_4$ and new $C_4\text{–}R_4$ corner frequency
$$R_4 = \frac{R_5}{G - 1} = \frac{22000}{16.78} = \mathbf{1.31\text{ k}\Omega} \quad (\approx 1.3\text{ k}\Omega)$$
$$f_{c,\text{new}} = \frac{1}{2\pi R_4 C_4} = \frac{1}{2\pi (1311\,\Omega)(22\,\mu\text{F})} = \mathbf{5.52\text{ Hz}}$$
- **Comparison**: Increasing $R_4$ from $680\,\Omega$ to $1.31\text{ k}\Omega$ moves the $C_4\text{–}R_4$ corner frequency **down from $10.64\text{ Hz}$ to $5.52\text{ Hz}$** (better low-frequency extension).

---

## Exercise 6: The input filter ★★

### 6.1 Cutoff frequency of $C_1\text{–}R_3$
$$f_c = \frac{1}{2\pi R_3 C_1} = \frac{1}{2\pi (22\times 10^3)(2.2\times 10^{-6})} = \mathbf{3.29\text{ Hz}} \approx \mathbf{3.3\text{ Hz}}$$

### 6.2 Sketch gain-frequency plot ($0.1\text{ Hz}$ to $100\text{ kHz}$)
- Flat at **$0\text{ dB}$** for $f \gg 3.3\text{ Hz}$.
- Passes through **$-3\text{ dB}$ at $f_c = 3.3\text{ Hz}$**.
- Slope below $f_c$ is **$+20\text{ dB/decade}$** (e.g., $\approx -20\text{ dB}$ at $0.33\text{ Hz}$, $\approx -30\text{ dB}$ at $0.1\text{ Hz}$).

### 6.3 Required $C_1$ for $f_c \le 2\text{ Hz}$
$$C_1 \ge \frac{1}{2\pi R_3 f_c} = \frac{1}{2\pi (22\times 10^3)(2)} = \mathbf{3.62\,\mu\text{F}} \quad (\text{next standard value: } \mathbf{4.7\,\mu\text{F}})$$

---

## Exercise 7: The output capacitor ★★

### 7.1 Cutoff frequency of $C_7 = 1000\,\mu\text{F}$ with $8\,\Omega$ and $4\,\Omega$
- **$8\,\Omega$ speaker**: $f_c = \dfrac{1}{2\pi (8)(1000\times 10^{-6})} = \mathbf{19.9\text{ Hz}} \approx \mathbf{20\text{ Hz}}$
- **$4\,\Omega$ speaker**: $f_c = \dfrac{1}{2\pi (4)(1000\times 10^{-6})} = \mathbf{39.8\text{ Hz}} \approx \mathbf{40\text{ Hz}}$

### 7.2 Sketch both curves ($1\text{ Hz}$ to $20\text{ kHz}$) — which loses more bass?
- Both curves are flat at $0\text{ dB}$ at high frequencies and roll off at $+20\text{ dB/dec}$ at low frequencies, but the $4\,\Omega$ curve shifts right by 1 octave ($f_c = 40\text{ Hz}$ vs. $20\text{ Hz}$).
- **The $4\,\Omega$ speaker loses more bass** because its lower cutoff frequency is twice as high ($40\text{ Hz}$), attenuating low bass frequencies between $20\text{ Hz}$ and $40\text{ Hz}$.

### 7.3 Required $C_7$ for $4\,\Omega$ speaker to have $f_c \le 20\text{ Hz}$
$$C_7 \ge \frac{1}{2\pi (4)(20)} = \mathbf{1989\,\mu\text{F}} \approx \mathbf{2000\,\mu\text{F}} \quad (\text{next standard value: } \mathbf{2200\,\mu\text{F}})$$

---

## Exercise 8: What does $C_4$ really do? ★★★

### 8.1 Gain at DC and at $1\text{ kHz}$
- **DC ($f = 0\text{ Hz}$)**: $C_4$ is open $\implies G_\mathrm{DC} = \mathbf{1\text{ V/V}}$ (**$0\text{ dB}$**).
- **$1\text{ kHz}$**: $X_{C4} = \frac{1}{2\pi (1000)(22\mu)} = 7.2\,\Omega \ll 680\,\Omega \implies G_{1\text{kHz}} \approx 1 + \frac{22000}{680} = \mathbf{33.35\text{ V/V}}$ (**$30.46\text{ dB}$**).

### 8.2 Sketch gain-frequency plot ($0.1\text{ Hz}$ to $1\text{ kHz}$) with the TWO corner frequencies
The exact non-inverting gain is:
$$G(j\omega) = 1 + \frac{R_5}{R_4 + \frac{1}{j\omega C_4}} = \frac{1 + j\omega (R_4 + R_5) C_4}{1 + j\omega R_4 C_4}$$
- **Low-frequency gain**: **$0\text{ dB}$** ($1\text{ V/V}$) for $f \ll 0.32\text{ Hz}$.
- **Corner 1 (zero, rise starts at $+20\text{ dB/dec}$)**:
  $$f_1 = \frac{1}{2\pi (R_4 + R_5) C_4} = \frac{1}{2\pi (22680\,\Omega)(22\,\mu\text{F})} = \mathbf{0.319\text{ Hz}} \approx \mathbf{0.32\text{ Hz}}$$
- **Corner 2 (pole, flattens out)**:
  $$f_2 = \frac{1}{2\pi R_4 C_4} = \frac{1}{2\pi (680\,\Omega)(22\,\mu\text{F})} = \mathbf{10.64\text{ Hz}} \approx \mathbf{10.6\text{ Hz}}$$
- **High-frequency (passband) gain**: **$30.46\text{ dB}$** ($33.35\text{ V/V}$) for $f \gg 10.6\text{ Hz}$.

### 8.3 $C_4$ accidentally shorted (replaced by a wire)
- **What happens to DC voltage at Pin 4?**: The amplifier tries to amplify the DC bias $V_S/2$ by $33.35\times$ (e.g., $7.5\text{ V} \times 33.35 = 250\text{ V}$ at $V_S = 15\text{ V}$), so **Pin 4 saturates hard against the positive supply rail** ($+V_S$, or $\approx V_S - 1.5\text{ V}$ on a real TDA2050).
- **Time-domain sketch at Pin 4**: A **flat horizontal line stuck at the upper rail** ($+V_S$ / $+V_S - 1.5\text{ V}$); the small sinusoidal input produces **no visible AC waveform** at the output.

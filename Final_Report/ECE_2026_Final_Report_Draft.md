# Electric Circuits Exercises (MM334124) — Final Technical Report (Working Draft)

- **Project**: Single-Supply TDA2050 Audio Power Amplifier and LM317 Linear Power Supply
- **Team / Group**: `[TODO: Group Number & Member Names / Student IDs]`
- **Instructor**: Alberto Castellazzi
- **Date**: `[TODO: Submission Date]`
- **Status**: Draft — Design rationale, PSpice simulations (Sessions 1–2), and MATLAB test setup (Session 4) completed. Experimental measurements (Sessions 3–8) are marked with `[TODO]` placeholders to be filled after lab work.

---

## 1. Project Overview

The goal of this project is to design, simulate, build, and test a standalone audio amplification system made of two blocks:

1. **Audio Power Amplifier (TDA2050)**: A single-supply non-inverting amplifier driving a dynamic loudspeaker (nominal $8\,\Omega$ impedance; tested first with a power resistor dummy load).
2. **Linear Power Supply (LM317 / LM117)**: A regulated DC supply stepping down and rectifying AC mains to provide a stable 10–15 V rail for the amplifier.

The workflow follows a standard CAD-to-hardware cycle: datasheet study and PSpice 9.1 modeling, breadboard validation, MATLAB test waveform generation, PCB assembly with heatsinking, and full system integration.

---

## 2. Audio Amplifier Design (TDA2050 Single-Supply Circuit)

### 2.1 Circuit Topology and Component Selection

We adopted the single-supply application schematic from the TDA2050 datasheet (Figure 3, `M98TDA2050-04`). Because the IC runs between $+V_S$ and GND without a negative rail, the input and output must be biased around $V_S/2$ for DC while passing AC audio signals across the 20 Hz–20 kHz audible band.

| Component | Value | Technology | Design Role |
| :--- | :--- | :--- | :--- |
| $R_1, R_2$ | $22\text{ k}\Omega$ each | Metal/Carbon film | Sets DC mid-supply bias $V_\mathrm{BIAS} = V_S/2$ ($7.5\text{ V}$ at $V_S = 15\text{ V}$). |
| $C_2$ | $100\,\mu\text{F}$ | Al electrolytic | Bypasses $V_\mathrm{BIAS}$ to AC ground ($f_c \approx 0.145\text{ Hz}$), improving Supply Voltage Rejection (SVR). |
| $C_1, R_3$ | $2.2\,\mu\text{F}$, $22\text{ k}\Omega$ | Film / Electrolytic | Blocks DC at the input and forms the input 1st-order HPF ($f_{c(\mathrm{in})} = 1/(2\pi R_3 C_1) \approx 3.29\text{ Hz}$). |
| $R_4, R_5$ | $680\,\Omega$, $22\text{ k}\Omega$ | Film resistor | Sets closed-loop midband gain $G = 1 + R_5/R_4 \approx 33.35\text{ V/V}$ ($30.46\text{ dB}$), above the TDA2050 minimum stable gain ($24\text{ dB}$). |
| $C_4$ | $22\,\mu\text{F}$ | Al electrolytic | Forces DC gain to $1\text{ V/V}$ ($0\text{ dB}$) so the output stays at $V_S/2$ instead of saturating; sets feedback HPF corner at $10.64\text{ Hz}$. |
| $R_6, C_6$ | $2.2\,\Omega$, $0.47\,\mu\text{F}$ | Film cap + resistor | Zobel (Boucherot) network ($f_z \approx 154\text{ kHz}$) that keeps the load resistive at high frequencies to prevent oscillation with an inductive speaker voice coil. |
| $C_7$ | $1000\,\mu\text{F}$ | Al electrolytic | Blocks the $V_S/2$ DC offset from the load; forms output HPF with $R_L$ ($19.9\text{ Hz}$ at $8\,\Omega$, $23.4\text{ Hz}$ at $6.8\,\Omega$). |
| $C_3, C_5$ | $1000\,\mu\text{F} \parallel 100\text{ nF}$ | Electrolytic + Ceramic | Wideband supply decoupling: $C_3$ handles low-frequency current surges, while low-ESL $C_5$ shunts high-frequency noise where $C_3$ becomes inductive. |

### 2.2 Volume Control Choice

To adjust volume without risking instability, an audio-taper potentiometer ($10\text{–}50\text{ k}\Omega$) should be placed as a voltage divider before $C_1$. Varying $R_5$ directly is avoided because the TDA2050 requires closed-loop gain $\ge 24\text{ dB}$ for stability and cannot mute below unity gain.

---

## 3. Simulation Results (PSpice 9.1 & MATLAB/Python Analysis)

### 3.1 Frequency-Domain Response (AC Sweep)

Simulations were run in PSpice 9.1 at $V_S = 15\text{ V}$ with $R_L = 8\,\Omega$ using `TDA2050_SIMPLE` (open-loop gain $80\text{ dB}$, GBWP $\approx 2.65\text{ MHz}$, $R_\mathrm{out} = 0.1\,\Omega$), an ideal op-amp, and a general-purpose $\mu\text{A741}$.

- **Input HPF (`V(INP)/V(VIN)`)**: Simulated $-3\text{ dB}$ corner is **$3.37\text{ Hz}$** (theory: $3.29\text{ Hz}$). Removing $C_2$ lowers this corner to $2.20\text{ Hz}$ ($R_\mathrm{eff} = 33\text{ k}\Omega$), but degrades $100\text{ Hz}$ power-supply ripple rejection at the speaker from **$-59.7\text{ dB}$** to **$-9.0\text{ dB}$** (a $50.7\text{ dB}$ loss).
- **Midband Gain & Bandwidth**: At $1\text{ kHz}$, simulated load gain is **$33.24\text{ V/V}$ ($30.43\text{ dB}$)**. The $-3\text{ dB}$ bandwidth across the $8\,\Omega$ load is **$24.6\text{ Hz}$ to $79.6\text{ kHz}$** (with a $6.8\,\Omega$ power resistor, $f_L$ shifts up to **$27.8\text{ Hz}$** while $f_H \approx 78.9\text{ kHz}$).
- **Role of $C_4$**: Shorting $C_4$ amplifies the $+7.5\text{ V}$ DC bias by $33.35\times$, pinning the output to the upper rail ($+13.45\text{ V}$) and collapsing AC gain to $-164.6\text{ dB}$. Opening $C_4$ turns the circuit into a unity-gain buffer ($0\text{ dB}$).
- **Comparison with $\mu\text{A741}$**: With its smaller GBWP ($\approx 1\text{ MHz}$) and high open-loop output resistance ($\approx 150\,\Omega$), connecting the $R_6 C_6$ Zobel network to $\mu\text{A741}$ ($R_L = 10\text{ k}\Omega$) creates a $+5.5\text{ dB}$ resonant peak around 10–12 kHz and cuts $f_H$ to $20.5\text{ kHz}$ ($30.2\text{ kHz}$ without $R_6 C_6$).

![Input Filter Bode Plot](../Session_01_02_OpAmp_PSpice_Simulation/Figures/01_input_filter_bode.png)
![Amplifier Bode Comparison](../Session_01_02_OpAmp_PSpice_Simulation/Figures/02_amplifier_bode_comparison.png)
![uA741 and R6C6 Bode Comparison](../Session_01_02_OpAmp_PSpice_Simulation/Figures/03_r6c6_and_ua741_bode.png)

### 3.2 Time-Domain Response, Power Dissipation, and Clipping

- **Small-Signal Sinusoids ($V_\mathrm{in} = 0.10\text{ V}_\mathrm{peak}$)**:
  - At **$1\text{ Hz}$**, the cascaded high-pass poles attenuate the load output to $4.8\text{ mV}_\mathrm{peak}$.
  - At **$1\text{ kHz}$** and **$10\text{ kHz}$**, the output is a clean sine wave of **$3.326\text{ V}_\mathrm{peak}$** and **$3.300\text{ V}_\mathrm{peak}$**, centered at $0\text{ V}$ after $C_7$.
  - At $1\text{ kHz}$ into $8\,\Omega$, peak load power is **$1.38\text{ W}$** and steady-state average power is **$0.69\text{ W}$** (supplied by the DC rail $V_S$, since input source power is $< 0.5\,\mu\text{W}$).
- **Clipping ($V_\mathrm{in} = 1.0\text{ V}_\mathrm{peak}$, $V_S = 15\text{ V}$)**: Output hits the internal headroom limits ($1.55\text{ V}$ to $13.45\text{ V}$ at Pin 4, i.e., **$\pm 5.95\text{ V}$** across the load), producing a flat-topped waveform rich in odd harmonics (harsh, buzzy sound) and raising average load power to **$4.06\text{ W}$**.
- **$\mu\text{A741}$ Drive Limit**: Into $8\,\Omega$, $\mu\text{A741}$ hits its $\sim 25\text{ mA}$ current limit and collapses to $\pm 0.325\text{ V}$ ($13.2\text{ mW}$), confirming it cannot drive a loudspeaker directly.

![Transient Frequencies](../Session_01_02_OpAmp_PSpice_Simulation/Figures/04_transient_frequencies.png)
![Power and Clipping](../Session_01_02_OpAmp_PSpice_Simulation/Figures/05_transient_power_and_clipping.png)

### 3.3 Supply Voltage Variation (10 V to 15 V) and MATLAB Test Signals

Using the same circuit parameters, varying $V_S$ from $10\text{ V}$ to $15\text{ V}$ keeps small-signal gain unchanged, but shifts $V_\mathrm{BIAS}$ ($5.0\text{ V} \to 7.5\text{ V}$) and increases maximum unclipped output swing from **$\pm 3.45\text{ V}$ to $\pm 5.95\text{ V}$**, tripling maximum unclipped average power ($0.74\text{ W} \to 2.21\text{ W}$ at $8\,\Omega$; $0.88\text{ W} \to 2.60\text{ W}$ at $6.8\,\Omega$).

For hardware testing (Session 4), unit-amplitude $48\text{ kHz}$ / 16-bit WAV files were generated in MATLAB: single tones (`20 Hz`, `200 Hz`, `2 kHz`, `20 kHz`), two-tone sums (`1 kHz + 2 kHz`, `200 Hz + 2 kHz`), and frequency sweeps (`50–100 Hz` original, `5–500 Hz` log sweep for $f_L$, and `10 Hz–20 kHz` log sweep). Because a $48\text{ kHz}$ PC DAC is limited to a $24\text{ kHz}$ Nyquist frequency, $f_L$ ($\sim 25\text{–}28\text{ Hz}$) can be measured directly with the MATLAB sweep, whereas $f_H$ ($\sim 79\text{ kHz}$) requires a lab function generator.

![Supply Voltage 10V to 15V](../Session_04_05_PCB_and_Speaker_Test/Figures/02_supply_voltage_10V_to_15V.png)
![Bandwidth and Sweep Prediction](../Session_04_05_PCB_and_Speaker_Test/Figures/04_sweep_bandwidth_prediction.png)

---

## 4. Hardware Assembly and Experimental Results `[TODO: Fill After Lab Sessions 3–5]`

### 4.1 Breadboard & PCB Implementation

- `[TODO: Insert photos of the breadboard prototype and soldered PCB with heatsink and thermal paste.]`
- `[TODO: Record actual resistance of the dummy power resistor (measured with DMM) and any component deviations.]`

### 4.2 DC Bias & 1 kHz Functional Verification (Session 3)

| Test Point / Metric | Expected ($V_S = 15\text{ V}$) | Measured (Breadboard) | Measured (PCB) | Notes |
| :--- | :---: | :---: | :---: | :--- |
| $V_\mathrm{BIAS}$ (no signal) | $7.50\text{ V}$ | `[TODO]` | `[TODO]` | |
| Pin 1 (+IN) / Pin 2 (-IN) | $7.50\text{ V}$ | `[TODO]` | `[TODO]` | |
| Pin 4 (OUT, before $C_7$) | $7.50\text{ V}$ | `[TODO]` | `[TODO]` | |
| Load voltage (after $C_7$, DC) | $0.00\text{ V}$ | `[TODO]` | `[TODO]` | |
| 1 kHz gain ($0.10\text{ V}_p$ input) | $33.2\text{ V/V}$ ($30.4\text{ dB}$) | `[TODO]` | `[TODO]` | |
| Load average power ($P_\mathrm{avg}$) | $0.69\text{ W}$ ($8\,\Omega$) / $0.82\text{ W}$ ($6.8\,\Omega$) | `[TODO]` | `[TODO]` | |

### 4.3 MATLAB Waveform, Supply Sweep, and Bandwidth Tests (Sessions 4–5)

- `[TODO: Insert captured oscilloscope plots (Excel export) for single tones, clipping onset, two-tone sums, and frequency sweep.]`
- `[TODO: Compare measured f_L and f_H against simulation (24.7–27.8 Hz and ~79 kHz) and explain discrepancies (electrolytic capacitance tolerance, PC sound card roll-off, actual R_L).]`
- `[TODO: Record IC and resistor temperature rise with/without heatsink and summarize acoustic impressions with the real loudspeaker and MP3 music.]`

---

## 5. Linear Power Supply Design & Testing (LM317) `[TODO: Fill After Sessions 6–8]`

### 5.1 Architecture and Simulation (Session 6)

- `[TODO: Summarize switching vs. linear regulator trade-offs (noise/ripple vs. efficiency/heat) and transformer + full-wave bridge rectifier diode selection (PIV, forward current, forward voltage drop).]`
- `[TODO: Add PSpice feedback linear regulator model (QDarBreakN + ideal op-amp) and input voltage / temperature sweep plots.]`

### 5.2 Power Supply Hardware Results & Full System Integration (Sessions 7–8)

- `[TODO: Record no-load vs. loaded output voltage, ripple voltage, power efficiency, heatsink temperature rise, and final standalone audio demonstration results.]`

---

## 6. Conclusion `[TODO: Finalize After All Measurements]`

- `[TODO: Summarize how well the built amplifier + LM317 power supply met the design targets (gain, bandwidth, output power, thermal stability, and audio quality) and note key lessons learned.]`

"""
Generate Session 4 analysis and simulation comparison figures for
Electric Circuits Exercises (TDA2050 Single-Supply Audio Amplifier).

Outputs (saved in ./Figures/):
  01_session4_test_waveforms.png
  02_supply_voltage_10V_to_15V.png
  03_two_tone_response_and_clipping.png
  04_sweep_bandwidth_prediction.png
"""

from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy import signal
import matplotlib.pyplot as plt

BASE_DIR = Path(__file__).resolve().parent
WAV_DIR = BASE_DIR / "Audio_Waveforms"
FIG_DIR = BASE_DIR / "Figures"
FIG_DIR.mkdir(exist_ok=True)

plt.rcParams.update({
    "font.size": 10,
    "axes.grid": True,
    "grid.alpha": 0.35,
    "figure.dpi": 150,
})

# Circuit constants matching Session 1-2 PSpice model (TDA2050_SIMPLE)
R1 = 22e3
R2 = 22e3
R3 = 22e3
R4 = 680.0
R5 = 22e3
R6 = 2.2
C1 = 2.2e-6
C2 = 100e-6
C4 = 22e-6
C6 = 0.47e-6
C7 = 1000e-6
A_OL0 = 1e4        # 80 dB open-loop DC gain (TDA2050_SIMPLE)
F_P1 = 265.258     # Open-loop dominant pole -> GBWP ≈ 2.65 MHz
R_OUT_IC = 0.1     # Output resistance of TDA2050_SIMPLE
V_DROP = 1.55      # Headroom per rail at Vs = 15 V (Session 2 PSpice: 1.55 V..13.45 V)


def amp_transfer_function(f_hz, rl=8.0):
    """Exact small-signal AC transfer function Vout(load)/Vin for TDA2050 single-supply."""
    w = 2.0 * np.pi * f_hz
    s = 1j * w

    # Input HPF: C1 + R3 (with C2 bypassing V_BIAS to AC GND)
    z_c1 = 1.0 / (s * C1)
    z_bias = 1.0 / (1.0 / R1 + 1.0 / R2 + s * C2)
    h_in = (R3 + z_bias) / (z_c1 + R3 + z_bias) * (R3 / (R3 + z_bias))  # voltage at INP
    # More accurately: V(INP) = Vin * (R3 + z_bias)/(z_c1 + R3 + z_bias)
    h_in = (R3 + z_bias) / (z_c1 + R3 + z_bias)

    # Feedback network: Z2 = R4 + 1/(s C4), Z1 = R5
    z2 = R4 + 1.0 / (s * C4)
    beta = z2 / (R5 + z2)
    a_ol = A_OL0 / (1.0 + s / (2.0 * np.pi * F_P1))

    # Output load impedance seen by IC: (R6 + 1/(s C6)) || (1/(s C7) + rl)
    z_zobel = R6 + 1.0 / (s * C6)
    z_load_branch = 1.0 / (s * C7) + rl
    z_total_load = 1.0 / (1.0 / z_zobel + 1.0 / z_load_branch)

    # Closed-loop gain with finite open-loop output resistance
    a_loaded = a_ol * z_total_load / (R_OUT_IC + z_total_load)
    g_cl = a_loaded / (1.0 + a_loaded * beta)

    # Output coupling HPF: C7 + rl
    h_out = rl / (rl + 1.0 / (s * C7))

    return h_in * g_cl * h_out


def load_wav_norm(filename):
    fs, data = wavfile.read(WAV_DIR / filename)
    if data.ndim > 1:
        data = data[:, 0]
    return fs, data.astype(np.float64) / 32768.0


def plot_fig1_test_waveforms():
    fig, axes = plt.subplots(3, 2, figsize=(12, 8.5))
    fig.suptitle("Session 4: MATLAB-Generated Test Waveforms (48 kHz, 16-bit WAV)", fontsize=13, fontweight="bold")

    specs = [
        ("sine_20Hz.wav", "Task 1: 20 Hz Sine (2 cycles = 100 ms)", 0.10, "tab:blue"),
        ("sine_200Hz.wav", "Task 1: 200 Hz Sine (2 cycles = 10 ms)", 0.010, "tab:cyan"),
        ("sine_2kHz.wav", "Task 1: 2 kHz Sine (4 cycles = 2 ms)", 0.002, "tab:green"),
        ("sine_20kHz.wav", "Task 1: 20 kHz Sine (4 cycles = 0.2 ms)", 0.0002, "tab:olive"),
        ("sum_1kHz_2kHz.wav", "Task 4: 1 kHz + 2 kHz Sum (3 ms)", 0.003, "tab:orange"),
        ("sum_200Hz_2kHz.wav", "Task 4: 200 Hz + 2 kHz Sum (10 ms)", 0.010, "tab:red"),
    ]

    for ax, (fname, title, t_win, color) in zip(axes.flat, specs):
        fs, y = load_wav_norm(fname)
        n = int(round(t_win * fs))
        t_ms = np.arange(n) / fs * 1000.0
        ax.plot(t_ms, y[:n], color=color, linewidth=1.3)
        ax.set_title(title, fontsize=10.5)
        ax.set_xlabel("Time [ms]")
        ax.set_ylabel("Amplitude [norm.]")
        ax.set_ylim(-1.15, 1.15)

    plt.tight_layout(rect=[0, 0, 1, 0.96])
    out = FIG_DIR / "01_session4_test_waveforms.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"Saved {out.name}")


def plot_fig2_supply_voltage():
    vs = np.linspace(10.0, 15.0, 101)
    v_bias = vs / 2.0
    v_peak_max = vs / 2.0 - V_DROP
    g_1k = np.abs(amp_transfer_function(1000.0, rl=8.0))
    v_in_clip = v_peak_max / g_1k
    p_max_8 = (v_peak_max ** 2) / (2.0 * 8.0)
    p_max_68 = (v_peak_max ** 2) / (2.0 * 6.8)

    fig, axes = plt.subplots(1, 3, figsize=(14, 4.4))
    fig.suptitle("Session 4 (Task 3): Effect of Power Supply Voltage Vs (10 V to 15 V)", fontsize=13, fontweight="bold")

    # (a) Bias & Headroom
    ax = axes[0]
    ax.plot(vs, v_bias, "b-", lw=2, label="DC Bias V_BIAS = Vs/2")
    ax.plot(vs, v_peak_max, "r-", lw=2, label="Max Unclipped Vout_peak")
    ax.fill_between(vs, v_bias - v_peak_max, v_bias + v_peak_max, color="tab:red", alpha=0.12, label="Linear Swing Range")
    ax.set_title("(a) DC Bias & Linear Swing Range")
    ax.set_xlabel("Supply Voltage Vs [V]")
    ax.set_ylabel("Voltage [V]")
    ax.set_xlim(10, 15)
    ax.set_ylim(0, 15)
    ax.legend(fontsize=8.5, loc="upper left")

    # (b) Max unclipped power & clipping input threshold
    ax = axes[1]
    l1, = ax.plot(vs, p_max_8, "g-", lw=2, label="Max Unclipped P_avg (8 Ω)")
    l2, = ax.plot(vs, p_max_68, "g--", lw=1.8, label="Max Unclipped P_avg (6.8 Ω)")
    ax.set_title("(b) Max Unclipped Power & Input Limit")
    ax.set_xlabel("Supply Voltage Vs [V]")
    ax.set_ylabel("Average Power [W]", color="g")
    ax.tick_params(axis="y", labelcolor="g")
    ax.set_xlim(10, 15)
    ax.set_ylim(0, 3.0)

    ax2 = ax.twinx()
    l3, = ax2.plot(vs, v_in_clip * 1000.0, "m-", lw=2, label="Clip Threshold Vin_peak [mV]")
    ax2.set_ylabel("Clipping Input Peak [mV]", color="m")
    ax2.tick_params(axis="y", labelcolor="m")
    ax2.set_ylim(80, 210)
    ax2.grid(False)
    lines = [l1, l2, l3]
    ax.legend(lines, [l.get_label() for l in lines], fontsize=8.2, loc="upper left")

    # (c) Output waveform at fixed Vin = 0.15 Vpeak (1 kHz) for Vs = 10, 12, 15 V
    ax = axes[2]
    t_ms = np.linspace(0, 2.0, 1000)
    v_lin = 0.15 * g_1k * np.sin(2.0 * np.pi * 1.0 * t_ms)
    for v_sup, col, ls in [(15.0, "tab:blue", "-"), (12.0, "tab:orange", "--"), (10.0, "tab:red", "-.")]:
        v_lim = v_sup / 2.0 - V_DROP
        v_out = np.clip(v_lin, -v_lim, v_lim)
        ax.plot(t_ms, v_out, color=col, linestyle=ls, lw=1.9, label=f"Vs = {v_sup:.0f} V (limit ±{v_lim:.2f} V)")
    ax.set_title("(c) Load Waveform (Vin = 0.15 Vp, 1 kHz)")
    ax.set_xlabel("Time [ms]")
    ax.set_ylabel("Load Voltage Vout [V]")
    ax.set_ylim(-6.5, 6.5)
    ax.legend(fontsize=8.3, loc="upper right")

    plt.tight_layout(rect=[0, 0, 1, 0.94])
    out = FIG_DIR / "02_supply_voltage_10V_to_15V.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"Saved {out.name}")


def plot_fig3_two_tone():
    fs = 48000
    t = np.arange(0, 0.05, 1.0 / fs)
    g_pass = np.abs(amp_transfer_function(1000.0, rl=8.0))
    v_lim = 15.0 / 2.0 - V_DROP  # ±5.95 V at Vs = 15 V

    # Use 1 kHz + 2 kHz and 200 Hz + 2 kHz
    s_1k2k = 0.5 * np.sin(2 * np.pi * 1000 * t) + 0.5 * np.sin(2 * np.pi * 2000 * t)
    s_200_2k = 0.5 * np.sin(2 * np.pi * 200 * t) + 0.5 * np.sin(2 * np.pi * 2000 * t)

    # Linear (Vin_scale = 0.10 V) vs Clipped (Vin_scale = 0.30 V)
    out_lin_1 = np.clip(0.10 * g_pass * s_1k2k, -v_lim, v_lim)
    out_clp_1 = np.clip(0.30 * g_pass * s_1k2k, -v_lim, v_lim)
    out_lin_2 = np.clip(0.10 * g_pass * s_200_2k, -v_lim, v_lim)

    fig, axes = plt.subplots(2, 2, figsize=(12.5, 7.2))
    fig.suptitle("Session 4 (Task 4): Two-Tone Output Prediction (Vs = 15 V, G ≈ 33.2 V/V)", fontsize=13, fontweight="bold")

    # (a) 1 kHz + 2 kHz Linear vs Clipped waveform
    ax = axes[0, 0]
    m = int(0.003 * fs)
    ax.plot(t[:m] * 1000, out_lin_1[:m], "b-", lw=1.6, label="Linear (Vin = 0.10 V scale)")
    ax.plot(t[:m] * 1000, out_clp_1[:m], "r--", lw=1.6, label="Clipped (Vin = 0.30 V scale)")
    ax.axhline(v_lim, color="gray", ls=":", lw=1)
    ax.axhline(-v_lim, color="gray", ls=":", lw=1)
    ax.set_title("(a) 1 kHz + 2 kHz Output Waveform")
    ax.set_xlabel("Time [ms]")
    ax.set_ylabel("Load Voltage Vout [V]")
    ax.legend(fontsize=8.5)

    # (b) 1 kHz + 2 kHz FFT spectrum (Linear vs Clipped)
    ax = axes[0, 1]
    win = np.hanning(len(t))
    freqs = np.fft.rfftfreq(len(t), 1.0 / fs) / 1000.0
    spec_lin = 20 * np.log10(np.abs(np.fft.rfft(out_lin_1 * win)) / (np.sum(win) / 2) + 1e-12)
    spec_clp = 20 * np.log10(np.abs(np.fft.rfft(out_clp_1 * win)) / (np.sum(win) / 2) + 1e-12)
    ax.plot(freqs, spec_lin, "b-", lw=1.4, label="Linear (1 & 2 kHz only)")
    ax.plot(freqs, spec_clp, "r-", lw=1.2, alpha=0.85, label="Clipped (+ Harmonics & IMD)")
    ax.set_xlim(0, 10)
    ax.set_ylim(-60, 15)
    ax.set_title("(b) 1 kHz + 2 kHz Output Spectrum")
    ax.set_xlabel("Frequency [kHz]")
    ax.set_ylabel("Magnitude [dBV]")
    ax.legend(fontsize=8.5)

    # (c) 200 Hz + 2 kHz Linear output
    ax = axes[1, 0]
    m2 = int(0.010 * fs)
    ax.plot(t[:m2] * 1000, 0.10 * s_200_2k[:m2] * 10, "k--", lw=1.1, alpha=0.65, label="Input × 10")
    ax.plot(t[:m2] * 1000, out_lin_2[:m2], "tab:green", lw=1.5, label="Predicted Load Output")
    ax.set_title("(c) 200 Hz + 2 kHz Linear Output (2 cycles of 200 Hz)")
    ax.set_xlabel("Time [ms]")
    ax.set_ylabel("Voltage [V]")
    ax.legend(fontsize=8.5)

    # (d) 200 Hz + 2 kHz Spectrum
    ax = axes[1, 1]
    spec_2 = 20 * np.log10(np.abs(np.fft.rfft(out_lin_2 * win)) / (np.sum(win) / 2) + 1e-12)
    ax.plot(freqs, spec_2, "tab:green", lw=1.5, label="Linear Output (200 Hz + 2 kHz)")
    ax.set_xlim(0, 5)
    ax.set_ylim(-60, 15)
    ax.set_title("(d) 200 Hz + 2 kHz Output Spectrum")
    ax.set_xlabel("Frequency [kHz]")
    ax.set_ylabel("Magnitude [dBV]")
    ax.legend(fontsize=8.5)

    plt.tight_layout(rect=[0, 0, 1, 0.95])
    out = FIG_DIR / "03_two_tone_response_and_clipping.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"Saved {out.name}")


def plot_fig4_sweep_bandwidth():
    f = np.logspace(0, 6, 4000)
    h8 = amp_transfer_function(f, rl=8.0)
    h68 = amp_transfer_function(f, rl=6.8)
    db8 = 20 * np.log10(np.abs(h8))
    db68 = 20 * np.log10(np.abs(h68))

    g_mid_8 = np.max(db8)
    g_mid_68 = np.max(db68)

    def find_corners(freqs, db_vals, g_mid):
        target = g_mid - 3.0
        above = np.where(db_vals >= target)[0]
        f_l = freqs[above[0]]
        f_h = freqs[above[-1]]
        return f_l, f_h

    fl8, fh8 = find_corners(f, db8, g_mid_8)
    fl68, fh68 = find_corners(f, db68, g_mid_68)
    print(f"8.0 ohm: mid={g_mid_8:.2f} dB, f_L={fl8:.2f} Hz, f_H={fh8/1000:.2f} kHz")
    print(f"6.8 ohm: mid={g_mid_68:.2f} dB, f_L={fl68:.2f} Hz, f_H={fh68/1000:.2f} kHz")

    fig, axes = plt.subplots(1, 2, figsize=(13.5, 4.8))
    fig.suptitle("Session 4 (Task 5): Bandwidth (-3 dB Corner Frequencies) & Sweep Prediction", fontsize=13, fontweight="bold")

    # (a) Bode magnitude plot with audio band shaded
    ax = axes[0]
    ax.semilogx(f, db8, "b-", lw=2.0, label=f"RL = 8.0 Ω (fL={fl8:.1f} Hz, fH={fh8/1000:.1f} kHz)")
    ax.semilogx(f, db68, "r--", lw=1.8, label=f"RL = 6.8 Ω (fL={fl68:.1f} Hz, fH={fh68/1000:.1f} kHz)")
    ax.axhline(g_mid_8 - 3.0, color="gray", ls=":", lw=1.2, label=f"-3 dB line ({g_mid_8-3.0:.2f} dB)")
    ax.axvspan(20, 20000, color="tab:green", alpha=0.10, label="PC Audio Band (20 Hz–20 kHz)")
    ax.axvline(24000, color="k", ls="-.", lw=1.0, alpha=0.7, label="48 kHz DAC Nyquist (24 kHz)")
    ax.set_xlim(1, 5e5)
    ax.set_ylim(10, 35)
    ax.set_title("(a) Simulated Frequency Response & Measurement Window")
    ax.set_xlabel("Frequency [Hz]")
    ax.set_ylabel("Voltage Gain [dB]")
    ax.legend(fontsize=8.0, loc="lower center")

    # (b) Predicted output envelope for sweep_low_5Hz_500Hz_log.wav
    ax = axes[1]
    t_sweep = np.linspace(0, 10.0, 1000)
    f_inst = 5.0 * (500.0 / 5.0) ** (t_sweep / 10.0)
    env8 = np.abs(amp_transfer_function(f_inst, rl=8.0)) / (10 ** (g_mid_8 / 20.0))
    env68 = np.abs(amp_transfer_function(f_inst, rl=6.8)) / (10 ** (g_mid_68 / 20.0))
    t_total = t_sweep + 1.0  # 1 s pre-hold in sweep_low_5Hz_500Hz_log.wav

    ax.plot(t_total, env8 * 100.0, "b-", lw=2.0, label="RL = 8.0 Ω Envelope")
    ax.plot(t_total, env68 * 100.0, "r--", lw=1.8, label="RL = 6.8 Ω Envelope")
    ax.axhline(70.71, color="gray", ls=":", lw=1.3, label="-3 dB (70.7% of passband)")

    t_fl8 = 1.0 + 10.0 * np.log(fl8 / 5.0) / np.log(100.0)
    t_fl68 = 1.0 + 10.0 * np.log(fl68 / 5.0) / np.log(100.0)
    ax.plot(t_fl8, 70.71, "bo", ms=6)
    ax.plot(t_fl68, 70.71, "ro", ms=6)
    ax.annotate(f"8 Ω: t={t_fl8:.2f} s\n({fl8:.1f} Hz)", xy=(t_fl8, 70.71), xytext=(t_fl8 - 2.4, 83),
                arrowprops=dict(arrowstyle="->", color="b"), fontsize=8.5, color="b")
    ax.annotate(f"6.8 Ω: t={t_fl68:.2f} s\n({fl68:.1f} Hz)", xy=(t_fl68, 70.71), xytext=(t_fl68 + 1.1, 44),
                arrowprops=dict(arrowstyle="->", color="r"), fontsize=8.5, color="r")

    ax.set_xlim(1, 11)
    ax.set_ylim(0, 110)
    ax.set_title("(b) Low-Freq Log Sweep (5→500 Hz) Output Envelope")
    ax.set_xlabel("Playback Time in sweep_low_5Hz_500Hz_log.wav [s]")
    ax.set_ylabel("Normalized Output Amplitude [%]")
    ax.legend(fontsize=8.2, loc="lower right")

    plt.tight_layout(rect=[0, 0, 1, 0.94])
    out = FIG_DIR / "04_sweep_bandwidth_prediction.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"Saved {out.name}")


if __name__ == "__main__":
    plot_fig1_test_waveforms()
    plot_fig2_supply_voltage()
    plot_fig3_two_tone()
    plot_fig4_sweep_bandwidth()

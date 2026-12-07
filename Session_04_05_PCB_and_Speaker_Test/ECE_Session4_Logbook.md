# 電気回路演習 2026 秋 — Session 4 ログブック＆実験ガイド

配布ガイド `ECE_2026_Session4.pdf` の全5タスクに対応する **MATLAB テスト波形（WAV 9種）・理論／シミュレーション予想値・実機測定手順・記録シート** をまとめたログブック。

- [Session 4 & 5 フォルダ README](./README.md) · [MATLAB スクリプト](./MATLAB/) · [生成済み WAV 音源](./Audio_Waveforms/)
- [Session 1・2 ログブック（PSpice 基準値）](../Session_01_02_OpAmp_PSpice_Simulation/ECE_Session1_Session2_Logbook.md) · [Session 3 ブレッドボード準備](../Session_03_Breadboard_Testing/README.md)

---

## Task 1 — MATLAB による単一正弦波テスト波形の作成と試聴

### 1.1 生成ファイルと条件
[`MATLAB/generate_session4_waveforms.m`](./MATLAB/generate_session4_waveforms.m) を MATLAB R2026a で実行し、サンプリング周波数 $F_s = 48\text{ kHz}$・16-bit PCM・長さ $10\text{ s}$・**単位振幅（peak = 1.0、音量はPC側で調整）** の単一正弦波 WAV ファイルを生成した。

| ファイル名 | 周波数 $f$ | 1周期 $T$ | 振幅 | 聴感の予想・特徴（可聴域 20 Hz〜20 kHz） |
| :--- | ---: | ---: | ---: | :--- |
| `Audio_Waveforms/sine_20Hz.wav` | **20 Hz** | 50.0 ms | 1.000 | 可聴域の下限。PC 内蔵スピーカーではほぼ音が出ず、ヘッドホンでも「音程」より空気の振動・圧迫感としてわずかに感じる程度。 |
| `Audio_Waveforms/sine_200Hz.wav` | **200 Hz** | 5.0 ms | 1.000 | 低い純音（男性の話し声の基本周波数付近）。はっきりとした低い「ブー」という音。 |
| `Audio_Waveforms/sine_2kHz.wav` | **2 kHz** | 0.50 ms | 1.000 | 人間の耳の感度が最も高い帯域（2〜4 kHz、等ラウドネス曲線の谷）。同じ振幅でも最も大きく鋭い「ピー」という高音に聞こえる。 |
| `Audio_Waveforms/sine_20kHz.wav` | **20 kHz** | 0.050 ms | 1.000 | 可聴域の上限。多くの人にはほぼ無音、若い耳でもごく微かにキーンと感じる程度（$F_s=48\text{ kHz}$ で1周期 2.4 サンプル、DAC 内の再構成フィルタで正弦波に復元される）。 |

> **MATLAB での試聴コマンド例**:
> ```matlab
> [y, Fs] = audioread('Audio_Waveforms/sine_2kHz.wav');
> sound(y, Fs);   % 必ずPC音量を小さめにしてから再生する
> ```

![Session 4 MATLAB Test Waveforms](Figures/01_session4_test_waveforms.png)

---

## Task 2 — オーディオケーブル接続・振幅変化テスト・温度記録

### 2.1 接続手順（負荷は引き続き電力抵抗を使用）
1. **ケーブル配線**: 3.5 mm ステレオ（またはモノラル）オーディオプラグの **Sleeve（根元）を回路の共通 GND** に、**Tip（先端：Lch）を入力コンデンサ $C_1$ の手前（$V_\mathrm{in}$）** に接続する（Ring / Rch は未接続で絶縁する）。
2. **プローブ接続**: オシロスコープ CH1 を $C_1$ 手前（入力 $V_\mathrm{in}$）、CH2 を $C_7$ 後段の負荷抵抗両端（出力 $V_\mathrm{out}$）へつなぎ、両プローブの GND クリップは共通 GND に接続する。
3. **安全な音量スイープ**: PC の音量を **最小（5〜10%）** から始め、$V_\mathrm{in}$ のピーク値と $V_\mathrm{out}$ を記録しながら最大音量まで段階的に上げる。

### 2.2 シミュレーション予想値（$V_S = 15\text{ V}$、通過帯域 $G \approx 33.24\text{ V/V} = 30.43\text{ dB}$）

| 周波数 | 予想電圧利得（8 Ω / 6.8 Ω） | 入力 $V_\mathrm{in,peak} = 0.10\text{ V}$ 時の予想出力 | 備考 |
| :--- | ---: | ---: | :--- |
| **20 Hz** | 21.1 / 19.3 V/V（26.5 / 25.7 dB） | 約 2.11 Vp / 1.93 Vp | $C_7$–$R_L$ の低域ロールオフにより 1 kHz より減衰 |
| **200 Hz** | 33.0 / 32.9 V/V（30.36 dB） | 約 3.30 Vp | 通過帯域内（ほぼ平坦） |
| **2 kHz** | 33.2 / 33.2 V/V（30.43 dB） | 約 3.32 Vp | 通過帯域内（最も基準にしやすい） |
| **20 kHz** | 32.2 / 32.2 V/V（30.16 dB） | 約 3.22 Vp | TDA2050 の上限（約 79 kHz）より低くほぼ平坦だが、PC DAC 側で若干減衰する場合あり |

### 2.3 シミュレーションと実測に差が出る主な理由
- **PC オーディオ出力の特性**: PC ヘッドホン出力自体の出力インピーダンス・カップリングコンデンサ・DAC ローパスフィルタにより、20 Hz 付近や 20 kHz 付近で入力側がすでに減衰・歪みを持つ場合がある。
- **負荷抵抗値の違い**: Session 2 のシミュレーションは $R_L = 8\,\Omega$、実験室の電力抵抗が $6.8\,\Omega$ の場合、同じ出力電圧でも出力電流・消費電力が約 $8/6.8 \approx 1.18$ 倍になり、低域遮断周波数も上がる。
- **部品公差と熱**: 電解コンデンサ（$C_1, C_4, C_7$）は通常 $\pm 20\%$ の公差を持つ。また大振幅・クリッピング時は IC と電力抵抗が発熱し、TDA2050 の出力飽和電圧降下 $V_\mathrm{drop}$ がわずかに変化する。

### 2.4 実測ログ（Task 2）
- 測定日・条件: ＿＿＿＿　$V_S =$ ＿＿ V　$R_L =$ ＿＿ Ω（実測）

| 入力波形 | PC音量 [%] | 入力 $V_\mathrm{in}$ [Vpp] | 出力 $V_\mathrm{out}$ [Vpp] | 実測利得 [倍] | クリッピング有無 | IC / 負荷抵抗の温度・発熱メモ |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `sine_20Hz.wav` | | | | | | |
| `sine_200Hz.wav` | | | | | | |
| `sine_2kHz.wav` | | | | | | |
| `sine_20kHz.wav` | | | | | | |
| `sine_2kHz.wav` (大振幅) | | | | | | |
| `sine_2kHz.wav` (最大) | | | | | | |

---

## Task 3 — 電源電圧 $V_S$ を 10 V 〜 15 V で変化させたときの影響

### 3.1 理論・シミュレーション解析結果
単電源回路では、無信号時の DC 動作点は $V_\mathrm{BIAS} = V_S / 2$ で決まり、出力端子（Pin 4）は電源レールから上下約 $V_\mathrm{drop} \approx 1.55\text{ V}$（`TDA2050_SIMPLE` 基準）内側までしか振れない。したがって、

$$
V_\mathrm{out,max} \approx \frac{V_S}{2} - V_\mathrm{drop}, \qquad
V_\mathrm{in,clip} \approx \frac{V_\mathrm{out,max}}{G}, \qquad
P_\mathrm{max,avg} = \frac{V_\mathrm{out,max}^2}{2 R_L}
$$

| 電源電圧 $V_S$ | 無信号バイアス $V_\mathrm{BIAS}$ | 最大無歪み出力 $V_\mathrm{out,max}$ | クリッピング開始入力 $V_\mathrm{in,clip}$ | 最大無歪み平均電力（8 Ω） | 最大無歪み平均電力（6.8 Ω） |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **10 V** | 5.00 V | ±3.45 V（6.90 Vpp） | 0.104 Vp（0.208 Vpp） | **0.74 W** | **0.88 W** |
| **11 V** | 5.50 V | ±3.95 V（7.90 Vpp） | 0.119 Vp（0.238 Vpp） | **0.98 W** | **1.15 W** |
| **12 V** | 6.00 V | ±4.45 V（8.90 Vpp） | 0.134 Vp（0.268 Vpp） | **1.24 W** | **1.46 W** |
| **13 V** | 6.50 V | ±4.95 V（9.90 Vpp） | 0.149 Vp（0.298 Vpp） | **1.53 W** | **1.80 W** |
| **14 V** | 7.00 V | ±5.45 V（10.90 Vpp） | 0.164 Vp（0.328 Vpp） | **1.86 W** | **2.18 W** |
| **15 V** | 7.50 V | ±5.95 V（11.90 Vpp） | 0.179 Vp（0.358 Vpp） | **2.21 W** | **2.60 W** |

### 3.2 要点まとめ（口頭試問・レポート向け）
1. **小信号の電圧利得と帯域幅はほぼ変わらない**: 閉ループ利得 $G = 1 + R_5/R_4 \approx 33.35$ 倍は抵抗比で決まるため、クリッピングしない小信号入力では $V_S$ を 10 V にしても 15 V にしても出力振幅は同じになる。
2. **DC 動作点が $V_S/2$ に比例して移動する**: $V_S = 10\text{ V}$ で 5.0 V、$15\text{ V}$ で 7.5 V。
3. **最大出力振幅（ヘッドルーム）と最大無歪み電力が大きく変わる**: $V_S$ を 10 V → 15 V に上げると、出力電圧ヘッドルームは ±3.45 V → ±5.95 V（約 1.72 倍）に広がり、電力は電圧の2乗に比例するため **最大無歪み出力電力は約 3.0 倍（0.74 W → 2.21 W @ 8 Ω）** に増加する。
4. **固定大振幅入力での挙動**: たとえば $V_\mathrm{in} = 0.15\text{ Vp}$（予想出力 ±5.0 Vp）を固定入力した場合、$V_S = 15\text{ V}$ では綺麗な正弦波だが、$12\text{ V}$ や $10\text{ V}$ に下げると上下が潰れてハードクリッピングが発生する。

![Supply Voltage 10V to 15V Effect](Figures/02_supply_voltage_10V_to_15V.png)

### 3.3 実測ログ（Task 3）
| 電源電圧 $V_S$ [V] | 無信号 $V_\mathrm{BIAS}$ [V] | 無信号 Pin 4 [V] | クリッピング開始 $V_\mathrm{out}$ [Vpp] | 固定入力時の波形の様子 |
| :---: | :---: | :---: | :---: | :--- |
| **10 V** | | | | |
| **12 V** | | | | |
| **15 V** | | | | |

---

## Task 4 — 複合正弦波（2周波の和）の生成と回路テスト

### 4.1 生成ファイルと特徴
[`MATLAB/generate_session4_waveforms.m`](./MATLAB/generate_session4_waveforms.m) により、DAC でクリップしないよう各成分を 0.5 ずつ合成した複合波を生成した。

- `Audio_Waveforms/sum_1kHz_2kHz.wav`: $y(t) = 0.5\sin(2\pi \cdot 1000 t) + 0.5\sin(2\pi \cdot 2000 t)$（ピーク 0.880）。基本波 1 kHz と第2高調波 2 kHz の和であり、オクターブ（1:2）の和音として聞こえる。
- `Audio_Waveforms/sum_200Hz_2kHz.wav`: $y(t) = 0.5\sin(2\pi \cdot 200 t) + 0.5\sin(2\pi \cdot 2000 t)$（ピーク 0.994）。低い 200 Hz の波の上に高い 2 kHz の波が乗った（重畳された）波形になる。

### 4.2 線形領域とクリッピング時の予想結果
- **線形動作域（小信号）**: 重ね合わせの理により、200 Hz・1 kHz・2 kHz はいずれも通過帯域内で同じ利得（約 33.2 倍）・ほぼ同じ位相で増幅されるため、出力は**入力と相似な複合波形**になり、周波数スペクトル上も元の2本のピークしか現れない。
- **クリッピング域（大振幅）**: 非線形飽和により、各周波数の高調波（$2f_1, 3f_1, \dots$）に加えて**混変調歪み（IMD: Intermodulation Distortion、$f_2 \pm f_1, 2f_1 \pm f_2$ など）**が大量に発生し、不協和で濁った音になる。

![Two-Tone Output Prediction and Clipping](Figures/03_two_tone_response_and_clipping.png)

### 4.3 実測ログ（Task 4）
- `sum_1kHz_2kHz.wav`: 入力 ＿＿ Vpp → 出力 ＿＿ Vpp　保存ファイル名: ＿＿＿＿　波形の印象: ＿＿＿＿
- `sum_200Hz_2kHz.wav`: 入力 ＿＿ Vpp → 出力 ＿＿ Vpp　保存ファイル名: ＿＿＿＿　波形の印象: ＿＿＿＿

---

## Task 5 — `sweep.m` を用いた −3 dB 帯域幅の測定と比較

### 5.1 生成したスイープ WAV ファイル（[`MATLAB/sweep_bandwidth.m`](./MATLAB/sweep_bandwidth.m)）
配布の [`MATLAB/sweep.m`](./MATLAB/sweep.m)（原本のまま保存済み）は **50 Hz → 100 Hz** の狭い線形スイープであるため、−3 dB コーナー周波数を直接読み取れるよう以下の3種類を生成した。

1. `Audio_Waveforms/sweep_original_50Hz_100Hz.wav`: 配布 `sweep.m` そのまま（12 s、50→100 Hz 線形スイープ、ステレオ I/Q）。
2. `Audio_Waveforms/sweep_low_5Hz_500Hz_log.wav`: **下限 −3 dB 周波数 $f_L$ 測定用**（1 s 保持 → 10 s 対数スイープ 5→500 Hz → 1 s 保持）。
   - スイープ開始からの経過時間 $\tau = t - 1.0\text{ [s]}$ に対する瞬時周波数は：
     $$f(\tau) = 5 \times 100^{\tau / 10} \text{ [Hz]}$$
   - 出力振幅が通過帯域（500 Hz 側）の **$1/\sqrt{2} \approx 70.7\%$** になる時刻 $t$ をオシロで読み取れば $f_L$ が求まる（8 Ω 予想: $t = 4.47\text{ s} \Rightarrow 24.7\text{ Hz}$、6.8 Ω 予想: $t = 4.72\text{ s} \Rightarrow 27.8\text{ Hz}$）。
3. `Audio_Waveforms/sweep_audio_10Hz_20kHz_log.wav`: **可聴域全体（10 Hz → 20 kHz）** の平坦性確認用（14 s、対数スイープ）。

### 5.2 シミュレーション基準値と測定上の重要ポイント

| 負荷抵抗 $R_L$ | 通過帯域利得（1 kHz） | −3 dB ライン | 下限 $f_L$ | 上限 $f_H$ |
| :---: | :---: | :---: | :---: | :---: |
| **8.0 Ω（Session 2 基準）** | 30.43 dB（33.24 倍） | 27.43 dB | **24.68 Hz** | **79.20 kHz** |
| **6.8 Ω（電力抵抗想定）** | 30.43 dB（33.24 倍） | 27.43 dB | **27.76 Hz** | **78.93 kHz** |

> **シミュレーションと実測の差に対する考察（設問: *Can you explain the differences you observe?*）**:
> 1. **上限周波数 $f_H$ の測定限界（PC オーディオのナイキスト制限）**: アンプ本体のシミュレーション上限は **$f_H \approx 79\text{ kHz}$** だが、PC サウンドカード（$F_s = 48\text{ kHz}$）はナイキスト周波数 **24 kHz**（実用上 20 kHz）までしか出力できない。そのため PC スイープだけではアンプの上限ロールオフに到達せず、20 kHz 付近で減衰が見えた場合は**PC 側 DAC のアンチエイリアシングフィルタ**の影響である。アンプ本来の $f_H$ を測るには、実験室の**ファンクションジェネレータで 20 kHz〜150 kHz を掃引**する必要がある。
> 2. **下限周波数 $f_L$ のずれ**:
>    - 負荷抵抗が $8\,\Omega$ でなく $6.8\,\Omega$ の場合、出力 HPF $f_{c(\mathrm{out})} = 1/(2\pi R_L C_7)$ が $19.9\text{ Hz} \to 23.4\text{ Hz}$ へ上昇するため、$f_L$ が約 $3\text{ Hz}$ 高くなる。
>    - 電解コンデンサ（$C_7 = 1000\,\mu\text{F}$, $C_4 = 22\,\mu\text{F}$）の容量公差（$\pm 20\%$）や、PC オーディオ出力内蔵のカップリングコンデンサによる低域カットが加わると、実測 $f_L$ がさらに上下する。
>    - **必ず CH1（$V_\mathrm{in}$）と CH2（$V_\mathrm{out}$）の比 $|V_\mathrm{out}/V_\mathrm{in}|$ で評価**すれば、PC サウンドカード自身の周波数特性をキャンセルしてアンプ単体の帯域幅を正確に求められる。

![Bandwidth and Sweep Prediction](Figures/04_sweep_bandwidth_prediction.png)

### 5.3 実測ログ（Task 5）
- 通過帯域基準（1 kHz）: $V_\mathrm{in} =$ ＿＿ Vpp、$V_\mathrm{out} =$ ＿＿ Vpp、利得 $G_\mathrm{mid} =$ ＿＿ 倍（＿＿ dB）
- −3 dB 目標利得（$0.707 \times G_\mathrm{mid}$）: ＿＿ 倍（＿＿ dB）
- 実測下限 $f_L$（スイープ / 信号発生器）: ＿＿ Hz（予想: 24.7 Hz @ 8 Ω / 27.8 Hz @ 6.8 Ω）
- 実測上限 $f_H$（信号発生器 20 kHz〜150 kHz）: ＿＿ kHz（予想: 約 79 kHz）
- 保存ファイル名・考察メモ: ＿＿＿＿

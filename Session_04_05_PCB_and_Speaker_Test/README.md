# Session 4 & 5: MATLABテスト波形生成・回路特性評価・PCB実装・スピーカー音響試験

このフォルダには **Session 4（MATLAB テスト波形生成・回路特性評価）** のスクリプト・生成 WAV 音源・シミュレーション比較図・ログブック、および次回の **Session 5（PCB 実装・スピーカー試聴）** の資料を整理しています。

---

## 📂 フォルダ構成（Session 4 完了）

| パス | 内容 |
| :--- | :--- |
| **[`ECE_Session4_Logbook.md`](./ECE_Session4_Logbook.md)** | Session 4 全5タスクの解説・理論／シミュレーション予想値・測定手順・実測ログ欄 |
| **[`MATLAB/generate_session4_waveforms.m`](./MATLAB/generate_session4_waveforms.m)** | Task 1（単一正弦波 4種）＆ Task 4（複合正弦波 2種）の WAV 自動生成スクリプト |
| **[`MATLAB/sweep_bandwidth.m`](./MATLAB/sweep_bandwidth.m)** | Task 5 用スイープ生成スクリプト（原本 `50→100 Hz` ＋ 低域 `5→500 Hz` 対数 ＋ 可聴域 `10→20 kHz` 対数） |
| **[`MATLAB/sweep.m`](./MATLAB/sweep.m)** | 授業配布の原本スイープスクリプト |
| **[`Audio_Waveforms/`](./Audio_Waveforms/)** | MATLAB R2026a で生成済みの全9種類の WAV テスト音源（48 kHz / 16-bit） |
| **[`Figures/`](./Figures/)** | 波形確認図・電源電圧 10–15 V 解析図・複合波＆クリッピング予測図・帯域幅スイープ予測図（計4枚） |
| **[`generate_session4_figures.py`](./generate_session4_figures.py)** | 上記解析図4枚を再生成する Python スクリプト |

---

## ⚡ Session 4 テスト音源一覧（`Audio_Waveforms/`）

- **Task 1（単一正弦波・10 s・単位振幅）**: `sine_20Hz.wav`, `sine_200Hz.wav`, `sine_2kHz.wav`, `sine_20kHz.wav`
- **Task 4（2周波の和・10 s・正規化済み）**: `sum_1kHz_2kHz.wav`, `sum_200Hz_2kHz.wav`
- **Task 5（周波数スイープ）**: `sweep_original_50Hz_100Hz.wav`, `sweep_low_5Hz_500Hz_log.wav`, `sweep_audio_10Hz_20kHz_log.wav`

---

## 🔜 Session 5（次回予定：`ECE_2026_Session5.pdf` より）
1. プリント基板（PCB）への部品ハンダ付けとヒートシンク（サーマルペースト塗布）の取り付け
2. スピーカー接続と Session 4 の MATLAB テスト音源・MP3 音楽再生による音響品質評価
3. スピーカー接続状態での電源電圧 $10\text{ V}\sim 15\text{ V}$ 変化テスト

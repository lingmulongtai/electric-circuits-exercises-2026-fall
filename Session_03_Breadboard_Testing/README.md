# Session 3 — TDA2050アンプのブレッドボード試作

TDA2050の単電源アンプをブレッドボード上に組み、電力抵抗を負荷として動作を確認する。スピーカー台の結線と試聴は配布ガイドの Session 5。

## 授業中に使う資料

- 配布資料 `ECE_2026_Session3.pdf` と `tda2050.pdf`。データシートは p. 2 がピン配置、p. 6 上段の Fig. 3 が単電源回路図、下段の Fig. 4 が基板配置図。
- [回路図の日本語解説](../Docs_Japanese_Guides/TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf) · [オペアンプ講義の日本語解説](../Docs_Japanese_Guides/OperationalAmplifier2026_日本語解説.pdf)
- [配布図と同じ配置の回路図（.sch）](../Session_01_02_OpAmp_PSpice_Simulation/PSpice_Models/TDA2050_M98TDA2050_04.sch) · [前回のシミュレーション回路（.sch）](../Session_01_02_OpAmp_PSpice_Simulation/PSpice_Models/TDA2050_Amplifier.sch)
- [Session 1・2 ログブック](../Session_01_02_OpAmp_PSpice_Simulation/ECE_Session1_Session2_Logbook.md) · [Excel解析データ](../Session_01_02_OpAmp_PSpice_Simulation/ECE_Session1_Session2_Results.xlsx) · [グラフ全6枚](../Session_01_02_OpAmp_PSpice_Simulation/Figures/)
- [前回の時間波形（1 kHzは中央）](../Session_01_02_OpAmp_PSpice_Simulation/Figures/04_transient_frequencies.png) · [クリッピングの比較図](../Session_01_02_OpAmp_PSpice_Simulation/Figures/05_transient_power_and_clipping.png)
- [Session 1・2 の全資料と開き方](../Session_01_02_OpAmp_PSpice_Simulation/) · [共有用ZIP](../Session_01_02_OpAmp_PSpice_Simulation/TDA2050_PSpice_Share.zip)

## 当日の手順

1. Session 2 に残りがあれば仕上げる。オシロスコープ、DMM、安定化電源、信号発生器、オシロ波形をExcel互換形式に保存する専用ソフトの使い方を確認する。
2. **電源出力をオフにして** Fig. 3 を組む。TDA2050は Pin 1 が非反転入力、Pin 2 が反転入力、Pin 3 が GND、Pin 4 が出力、Pin 5 が +VS。電解コンデンサの極性、ブレッドボードの電源レールの分断、機器間の共通 GND を確認。C5 は Pin 5 と GND の近くに配置し、負荷は **C7の後段**に接続する。
3. **無信号でDC電圧を測る。** 電源電圧と電流制限は実験室の指示に従う。基準点 VBIAS、Pin 1・2・4 はおよそ $V_S/2$、C7後の負荷両端は充電が落ち着いた後におよそ 0 V。15 Vで動かす場合、$V_S/2$ は約7.5 V。合わなければ電源を切り、GND、ピン向き、C7、配線を確認する。
4. **1 kHzの正弦波を入力する。** 前回と比較する場合は C1 手前の実測値を **0.10 Vピーク＝0.20 Vpp** に合わせる。信号発生器の表示が 50 Ω負荷を前提にしていると振幅がずれるので、オシロの CH1 で実際の入力を確認する。CH2 は C7 後の負荷両端を測る。プローブの GND は共通 GND へつなぐ。
5. **振幅を少しずつ上げ、クリッピングを観察する。** 波形の上下が平らになると高調波が増え、スピーカーにつないだ場合は音が歪む。負荷抵抗は消費した電力を熱に変え、ICにも電圧降下と出力電流による損失が生じる。放熱器は熱を逃がし、部品温度を下げる。
6. 通常入力とクリッピング時の入出力波形を専用ソフトで **Excel互換形式**で保存する。DC電圧、電源・負荷・入力設定、計算した電力、予想との差をログブックに記録する。

## 測定値の目安

- **負荷の表記**。Session 3 の原文には `6.8W power resistor` とある。Wは電力の単位なので、抵抗値は部品表示か電源オフ時のDMMで確認し、その値を電力計算に使う。以下では $6.8\,\Omega$ を例にする。
- **前回の予想波形**。15 V電源、8 Ω負荷、1 kHz・0.10 Vピーク入力の解析で、出力は約3.33 Vピーク（約6.66 Vpp）、利得は約33倍。今日の比較では負荷の違いも記録する。
- **負荷の平均電力**。$P_\mathrm{avg}=V_\mathrm{rms}^2/R_L$。歪みの少ない正弦波なら $V_\mathrm{rms}=V_\mathrm{pp}/(2\sqrt{2})$。6.8 Ωで6.66 Vppを測った場合は約 **0.82 W**、瞬時ピークは約 **1.63 W**。クリッピング後は波形データからRMSを求める。

## 実測ログ

- グループ・測定日・条件　＿＿＿＿　電源 $V_S$ ＿＿ V　電流制限 ＿＿ A　負荷 $R_L$ ＿＿ Ω（定格 ＿＿ W）
- 無信号DC　VBIAS ＿＿ V　Pin 1 ＿＿ V　Pin 2 ＿＿ V　Pin 4（C7前）＿＿ V　負荷（C7後）＿＿ V
- 1 kHz　入力 ＿＿ Vpp　出力 ＿＿ Vpp／＿＿ V RMS　利得 ＿＿ 倍　負荷平均電力 ＿＿ W
- クリッピング開始　入力 ＿＿ Vpp　出力 ＿＿ Vpp　波形・発熱の様子 ＿＿＿＿
- 保存ファイル名と前回解析との差　＿＿＿＿

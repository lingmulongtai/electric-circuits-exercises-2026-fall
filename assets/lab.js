/* ==========================================================
   ECE Study Notebook — Kit Build & Final Report Guide data
   Grounded in: tda2050.pdf (p.2, p.6, p.10), ECE_2026_Plan.pdf,
   ECE_2026_Session3–6.pdf, ECE_2026_Final_Report_Draft.md
   ========================================================== */
window.LAB_GUIDE = {
  refs: [
    {
      num: '1',
      badge: 'まず開く回路図',
      color: '#3d6fb4',
      fill: '#d9e9fb',
      title: 'このサイトの「🔌 回路図で理解」＋ 日本語解説PDF',
      files: [
        { label: '🔌 回路図で理解タブ（部品タップで役割表示）', action: 'circuit' },
        { label: 'Docs_Japanese_Guides/TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf', path: 'Docs_Japanese_Guides/TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf' }
      ],
      note: '授業で組む単電源回路（M98TDA2050-04）の全15部品が色分けされていて、無信号時の正解電圧（+7.5 V / 0 V）も一目で確認できる。'
    },
    {
      num: '2',
      badge: '公式データシート（ここだけ見る）',
      color: '#d2554d',
      fill: '#ffd9d5',
      title: 'tda2050.pdf の p.2 と p.6（Fig. 3 & Fig. 4）',
      files: [
        { label: 'OneDrive_1_11-22-2026/Data-Sheet/tda2050.pdf', path: 'OneDrive_1_11-22-2026/Data-Sheet/tda2050.pdf' }
      ],
      note: 'p.2＝ピン配置（Top view）、p.6 上段 Fig. 3＝単電源回路図、p.6 下段 Fig. 4＝PCB部品配置図。⚠ p.1 / p.4 の Fig. 1 は両電源（Split Supply）なので間違えて見ない！さらに p.7 表の R4/R5 はデータシート誤植で逆になっているので必ず p.6 Fig. 3（R4=680 Ω, R5=22 kΩ）に従うこと。'
    },
    {
      num: '3',
      badge: '測定手順・WAV音源・レポート原本',
      color: '#3f8f5f',
      fill: '#d3efcd',
      title: 'Session 3・4 ガイド ＆ 最終レポートドラフト',
      files: [
        { label: 'Session_03_Breadboard_Testing/README.md', path: 'Session_03_Breadboard_Testing/README.md' },
        { label: 'Session_04_05_PCB_and_Speaker_Test/ECE_Session4_Logbook.md', path: 'Session_04_05_PCB_and_Speaker_Test/ECE_Session4_Logbook.md' },
        { label: 'Final_Report/ECE_2026_Final_Report_Draft.md', path: 'Final_Report/ECE_2026_Final_Report_Draft.md' }
      ],
      note: 'Session 4 の MATLAB テスト WAV 9種は Audio_Waveforms/ に生成済み。実験室ではこのサイトの実測メモに数値を入れて、オシロ波形（Excel形式）を持ち帰ればOK。'
    }
  ],

  pins: [
    { pin: 1, name: '+IN (Non-Inverting)', row: '奥列（奇数）', conn: 'C1 の後ろ & R3 の先（無信号時 +7.5 V）', color: '#3d7fc4' },
    { pin: 2, name: '−IN (Inverting)', row: '前列（偶数）', conn: 'R5（Pin 4 から帰還）& C4–R4（GND 側）（無信号時 +7.5 V）', color: '#3f8f5f' },
    { pin: 3, name: '−Vs = GND', row: '奥列（奇数）', conn: '共通 GND（0 V）★放熱タブ（金属部）と内部直結！', color: '#2e3a55' },
    { pin: 4, name: 'OUTPUT', row: '前列（偶数）', conn: 'R5、R6–C6、C7 の＋側（無信号時 +7.5 V）', color: '#d2554d' },
    { pin: 5, name: '+Vs (+15 V)', row: '奥列（奇数）', conn: 'DC 電源の＋（10〜15 V）& C3・C5 の＋側', color: '#e07a3f' }
  ],

  breadboard: {
    note: '列 1〜29 だけで完結（30列ハーフでも63列フルの左半分でも電源レール分断を踏まずに組めます）。下段の赤レールは使わず、上下の青レールを黒ジャンパで共通 GND にします。',
    steps: [
      { id: 'all', label: '全部表示', summary: '全 15 部品＋ジャンパ 4 本の完成図。部品をタップすると挿す穴番号と極性が出ます。' },
      { id: 's1', label: '① 電源＆IC', summary: 'まず上下の青レール（GND）をつなぎ、TDA2050 を中央溝またぎ（13e, 14f, 15e, 16f, 17e）で挿して電源線とバイパスコンデンサ（C5, C3）を置きます。' },
      { id: 's2', label: '② バイアス', summary: '列 7 を中点 VBIAS (+7.5 V) にして、R1・R2（22 kΩ）と C2（100 µF）を挿します。7e は DMM 測定用に空けておきます。' },
      { id: 's3', label: '③ 入力＆帰還', summary: '列 10 を入力 IN にして C1・R3 を Pin 1（列 13）へつなぎ、下側で R5（Pin 2↔Pin 4）と C4–R4（Pin 2→列 11→GND）を挿します。' },
      { id: 's4', label: '④ 出力＆負荷', summary: 'Pin 4（列 16 下）に R6–C6（スナバ）をつなぎ、橙ジャンパで列 22 へ引き出して C7（1000 µF）→ 列 25 → 負荷抵抗 RL → 下段 GND へ落とします。' }
    ],
    items: [
      { id: 'J_GND1', step: 's1', kind: 'wire', color: '#2e3a55', label: '黒線', val: '上下GND接続', from: '上段青(列2)', to: '下段青(列2)', tip: '上下の青レールを共通 GND (0 V) にする。下段の赤レールは誤配線防止のため使わない。' },
      { id: 'U1', step: 's1', kind: 'ic', color: '#3a4357', label: 'TDA2050', val: 'Pentawatt 5-pin', from: '1:13e / 2:14f / 3:15e', to: '4:16f / 5:17e', tip: '印字面を手前（下）・金属タブを上にして中央溝をまたぐ。足を軽く広げて 1 列ずつずらすと隣ピンと絶対ショートしない。' },
      { id: 'J_P3', step: 's1', kind: 'wire', color: '#2e3a55', label: '黒線(Pin3)', val: 'Pin3→GND', from: '15a (Pin 3)', to: '上段青(列15)', tip: 'TDA2050 の 3番ピン（−Vs）を共通 GND に落とす。' },
      { id: 'J_P5', step: 's1', kind: 'wire', color: '#d2554d', label: '赤線(Pin5)', val: 'Pin5→+Vs', from: '17a (Pin 5)', to: '上段赤(列17)', tip: 'TDA2050 の 5番ピン（+Vs）へ +15 V を供給する。' },
      { id: 'C5', step: 's1', kind: 'cap_np', color: '#e07a3f', label: 'C5', val: '100 nF (104)', from: '17b (Pin 5)', to: '上段青(列18)', tip: '無極性セラミック。Pin 5 のすぐ横から最短で GND へ挿して高周波発振を防ぐ。' },
      { id: 'C3', step: 's1', kind: 'cap_el', color: '#e07a3f', label: 'C3', val: '1000 µF 電解', from: '＋ 上段赤(列20)', to: '− 上段青(列20)', tip: '極性注意！＋を上段赤(+Vs)、白い帯の−を上段青(GND)に挿す。' },
      { id: 'R1', step: 's2', kind: 'res', color: '#7b5fc4', label: 'R1', val: '22 kΩ', from: '上段赤(列7)', to: '7a (VBIAS)', tip: '無極性。R2 と 1:1 分圧して列 7 に +Vs/2 (+7.5 V) を作る。' },
      { id: 'R2', step: 's2', kind: 'res', color: '#7b5fc4', label: 'R2', val: '22 kΩ', from: '7b (VBIAS)', to: '上段青(列8)', tip: '無極性。列 7 (VBIAS) と上段 GND を結ぶ。' },
      { id: 'C2', step: 's2', kind: 'cap_el', color: '#7b5fc4', label: 'C2', val: '100 µF 電解', from: '＋ 7c (VBIAS)', to: '− 上段青(列6)', tip: '極性注意！＋を列 7 (VBIAS)、白い帯の−を上段青(GND)へ。電源リップルを除去する。' },
      { id: 'C1', step: 's3', kind: 'cap_el', color: '#3d7fc4', label: 'C1', val: '2.2 µF', from: '− 10c (IN)', to: '＋ 13c (Pin 1)', tip: '電解なら＋を Pin 1 側 (13c)、−を入力側 (10c) へ。フィルムなら無極性。入力信号と CH1 は 10a につなぐ。' },
      { id: 'R3', step: 's3', kind: 'res', color: '#3d7fc4', label: 'R3', val: '22 kΩ', from: '7d (VBIAS)', to: '13d (Pin 1)', tip: '無極性。列 7 (VBIAS) から Pin 1 (列 13) へ横に渡す。' },
      { id: 'R5', step: 's3', kind: 'res', color: '#3f8f5f', label: 'R5', val: '22 kΩ', from: '14g (Pin 2)', to: '16g (Pin 4)', tip: '無極性（p.7表は誤植なので必ず 22 kΩ！）。Pin 4 と Pin 2 を結ぶ負帰還抵抗。' },
      { id: 'C4', step: 's3', kind: 'cap_el', color: '#3f8f5f', label: 'C4', val: '22 µF 電解', from: '＋ 14i (Pin 2)', to: '− 11i (中継)', tip: '極性注意！＋を Pin 2 側 (14i)、白い帯の−を列 11 (R4 側) へ。' },
      { id: 'R4', step: 's3', kind: 'res', color: '#3f8f5f', label: 'R4', val: '680 Ω', from: '11j (C4−側)', to: '下段青(列11)', tip: '無極性（p.7表は誤植なので必ず 680 Ω！）。C4 と直列で下段 GND へ落とす。' },
      { id: 'R6', step: 's4', kind: 'res', color: '#2f8f9d', label: 'R6', val: '2.2 Ω', from: '16i (Pin 4)', to: '20i (スナバ)', tip: '無極性。Pin 4 から列 20 へ横に渡す高周波安定化抵抗。' },
      { id: 'C6', step: 's4', kind: 'cap_np', color: '#2f8f9d', label: 'C6', val: '0.47 µF (474)', from: '20j (R6先)', to: '下段青(列20)', tip: '無極性フィルム。R6 と直列で下段 GND へ落とす（ゾーベル回路）。' },
      { id: 'J_OUT', step: 's4', kind: 'wire', color: '#e3963e', label: '橙線(OUT)', val: 'Pin4→C7＋', from: '16h (Pin 4)', to: '22h (C7＋側)', tip: 'Pin 4 出力を右側の広い列 22 へ引き出すジャンパ線。' },
      { id: 'C7', step: 's4', kind: 'cap_el', color: '#d2554d', label: 'C7', val: '1000 µF 電解', from: '＋ 22g (Pin 4)', to: '− 25g (負荷側)', tip: '極性超重要！＋を Pin 4 側 (22g)、白い帯の−を負荷側 (25g) へ。+7.5 V の DC を遮断する。' },
      { id: 'RL', step: 's4', kind: 'load', color: '#d2554d', label: 'RL', val: '6.8 Ω / 8 Ω 負荷', from: '25i (C7後)', to: '下段青(列27)', tip: '必ず C7 の後ろ (列 25) ↔ 下段 GND に挿す。電力抵抗は発熱するので足を少し浮かせて挿す！オシロ CH2 は 25f で測る。' }
    ]
  },

  bom: [
    { id: 'U1', part: 'TDA2050', val: 'Pentawatt 5-pin', kind: 'パワーアンプ IC', mark: '印字面を正面・穴あきタブ上で左から 1–5', pol: '向き厳守（タブ＝Pin 3 GND）', conn: 'Pin 1:+IN / 2:−IN / 3:GND / 4:OUT / 5:+Vs' },
    { id: 'R1', part: 'R1', val: '22 kΩ', kind: '抵抗（無極性）', mark: '赤-赤-橙（4本帯）/ 赤-赤-黒-赤（5本帯）', pol: '無極性', conn: '+Vs ライン ↔ 中点 VBIAS' },
    { id: 'R2', part: 'R2', val: '22 kΩ', kind: '抵抗（無極性）', mark: '赤-赤-橙 / 赤-赤-黒-赤', pol: '無極性', conn: '中点 VBIAS ↔ GND' },
    { id: 'R3', part: 'R3', val: '22 kΩ', kind: '抵抗（無極性）', mark: '赤-赤-橙 / 赤-赤-黒-赤', pol: '無極性', conn: '中点 VBIAS ↔ Pin 1 (+IN)' },
    { id: 'R4', part: 'R4', val: '680 Ω', kind: '抵抗（無極性）', mark: '青-灰-茶（4本）/ 青-灰-黒-黒（5本）⚠p.7表は誤植', pol: '無極性', conn: 'C4 と直列にして Pin 2 ↔ GND' },
    { id: 'R5', part: 'R5', val: '22 kΩ', kind: '抵抗（無極性）', mark: '赤-赤-橙 / 赤-赤-黒-赤 ⚠p.7表は誤植', pol: '無極性', conn: 'Pin 4 (OUT) ↔ Pin 2 (−IN)' },
    { id: 'R6', part: 'R6', val: '2.2 Ω', kind: '抵抗（無極性）', mark: '赤-赤-金（4本）/ 赤-赤-黒-銀（5本）', pol: '無極性', conn: 'Pin 4 ↔ C6（直列スナバ）' },
    { id: 'RL', part: 'RL', val: '6.8 Ω / 8 Ω', kind: '電力抵抗 → スピーカー', mark: 'セメント抵抗等（先に DMM で Ω 実測！）', pol: '無極性', conn: '必ず C7 の後ろ ↔ GND' },
    { id: 'C1', part: 'C1', val: '2.2 µF', kind: 'フィルム or 電解', mark: '電解なら白い帯が −（短い足）', pol: '電解なら ＋を Pin 1 側 / −を IN 側', conn: '入力 IN ↔ Pin 1 (+IN)' },
    { id: 'C2', part: 'C2', val: '100 µF', kind: '電解コンデンサ', mark: '円筒形・白帯が −（短い足）', pol: '＋を VBIAS (+7.5 V) / −を GND', conn: '中点 VBIAS ↔ GND' },
    { id: 'C3', part: 'C3', val: '1000 µF', kind: '電解コンデンサ', mark: '大型円筒・白帯が −', pol: '＋を +Vs (+15 V) / −を GND', conn: '+Vs ↔ GND（Pin 5 付近）' },
    { id: 'C4', part: 'C4', val: '22 µF', kind: '電解コンデンサ', mark: '小型円筒・白帯が −', pol: '＋を Pin 2 側 (+7.5 V) / −を GND 側', conn: 'Pin 2 ↔ R4 ↔ GND（直列）' },
    { id: 'C5', part: 'C5', val: '100 nF (0.1 µF)', kind: 'セラミック / フィルム', mark: '印字「104」', pol: '無極性', conn: 'Pin 5 直近 ↔ GND（最短距離で）' },
    { id: 'C6', part: 'C6', val: '0.47 µF (470 nF)', kind: 'フィルムコンデンサ', mark: '印字「474」', pol: '無極性', conn: 'R6 の先 ↔ GND' },
    { id: 'C7', part: 'C7', val: '1000 µF', kind: '電解コンデンサ', mark: '大型円筒・白帯が −', pol: '＋を Pin 4 (+7.5 V) / −を RL 側 (0 V)', conn: 'Pin 4 ↔ 負荷 RL（DC遮断）' }
  ],

  prePowerChecks: [
    { id: 'chk_off', text: '電源装置の出力が OFF になっている（配線中に通電しない）' },
    { id: 'chk_dmm_r', text: '電力抵抗 RL（および余裕があれば R4, R5）の抵抗値を電源 OFF のまま DMM で実測してメモした' },
    { id: 'chk_pins', text: 'TDA2050 の正面から左→右で Pin 1(+IN), 2(−IN), 3(GND), 4(OUT), 5(+Vs) を確認。放熱タブ（GND）が +Vs に触れていない' },
    { id: 'chk_caps', text: '電解コンデンサ 5個（C1※, C2, C3, C4, C7）の「＋」が高電位側、「−」（白帯）が低電位/GND 側を向いている' },
    { id: 'chk_rails', text: 'ブレッドボード電源レールの中央分断を確認し、C5 は Pin 5 直近、負荷 RL は C7 の後ろ、全測定器の GND を共通接続した' },
    { id: 'chk_limit', text: '電源投入は電流制限をかけて無信号から開始 → VBIAS・Pin 1・2・4 が約 Vs/2（7.5 V）、RL 両端が約 0 V か確認！' }
  ],

  doneSections: [
    { sec: '§1 Project Overview', desc: 'TDA2050 アンプ＋LM317 電源の全体構成と CAD→試作→評価の流れ（執筆済み）' },
    { sec: '§2 Audio Amplifier Design', desc: 'Fig. 3 全15部品の選定理由・カットオフ周波数・音量調整を C1 前段に置く理由（執筆済み）' },
    { sec: '§3 Simulation & MATLAB Prep', desc: 'PSpice 9.1（図6枚・Excel）＆ Session 4 WAV 9種＋予測図4枚（執筆・生成済み）' }
  ],

  grading: [
    { label: 'Hardware demo', pct: '40%', note: 'チーム点（動く実機）', color: '#3f8f5f' },
    { label: 'Individual Q&A', pct: '30%', note: '個人点（口頭試問）', color: '#3d6fb4' },
    { label: 'Short report', pct: '20%', note: 'チーム点（配布テンプレ確認！）', color: '#e3963e' },
    { label: 'Engagement', pct: '10%', note: '個人点（出席・貢献）', color: '#8565b8' }
  ],

  roadmap: [
    {
      id: 'step0',
      tag: 'Step 0 · 電源ON前',
      reportSec: 'Report §4.1',
      color: '#8565b8',
      fill: '#e8def6',
      title: 'キット検品・部品実測・写真撮影',
      tasks: [
        { id: 'r0_parts', text: 'キット部品を全15部品表と照合（アンプ一式か、LM317 電源部品も入っているか確認）' },
        { id: 'r0_rl', text: 'ダミー負荷の電力抵抗を DMM で実測（ガイド表記「6.8W」は定格電力の誤記の可能性があるため実際の Ω を記録）' },
        { id: 'r0_photo', text: 'ブレッドボード試作＆後のハンダ付け PCB（ヒートシンク付き）の写真を撮っておく' }
      ],
      takeHome: '部品写真、RL の実測抵抗値 [Ω]、部品公差や変更点メモ'
    },
    {
      id: 'step1',
      tag: 'Step 1 · Session 3',
      reportSec: 'Report §4.1–4.2',
      color: '#3d6fb4',
      fill: '#d9e9fb',
      title: 'ブレッドボード試作・無信号DC・1 kHz 基本測定',
      tasks: [
        { id: 'r1_dc', text: '無信号（Vs = 15 V）で VBIAS・Pin 1・Pin 2・Pin 4（予想 ≈ 7.50 V）と C7 後の負荷両端（予想 ≈ 0.00 V）を DMM で測定' },
        { id: 'r1_1khz', text: '信号発生器で 1 kHz・0.10 Vp（0.20 Vpp、必ずオシロ CH1 で実測合わせ）を入力し、CH2 負荷出力から利得と平均電力 Pavg = Vrms²/RL を計算' },
        { id: 'r1_clip', text: '入力振幅を上げてクリッピング開始の入出力 Vpp と、IC・電力抵抗の発熱を記録' },
        { id: 'r1_excel', text: '通常時とクリッピング時のオシロ波形を専用ソフトで Excel 互換形式（CSV等）で保存' }
      ],
      takeHome: 'DC 5点の実測値、1 kHz 利得＆電力、クリッピング開始点、Excel 波形データ',
      tip: '信号発生器の画面表示が 50 Ω 負荷前提だと実際の振幅が 2 倍ずれるので、必ずオシロ CH1 で C1 手前を 0.20 Vpp に合わせる。'
    },
    {
      id: 'step2',
      tag: 'Step 2 · Session 4',
      reportSec: 'Report §4.3',
      color: '#3f8f5f',
      fill: '#d3efcd',
      title: 'MATLAB 音源・電源 10–15 V 変化・−3 dB 帯域幅測定',
      tasks: [
        { id: 'r2_sine', text: '生成済み WAV（sine_20Hz / 200Hz / 2kHz / 20kHz）を 3.5 mm ケーブル（Tip=IN, Sleeve=GND）で入力し、各周波数の利得・大振幅クリッピング・温度を記録' },
        { id: 'r2_vs', text: '電源電圧 Vs を 10 V / 12 V / 15 V に変え、VBIAS・Pin 4・最大無歪み出力 Vpp の変化を確認' },
        { id: 'r2_sum', text: '複合波 2 種（sum_1kHz_2kHz.wav, sum_200Hz_2kHz.wav）の線形域／クリッピング域の波形を保存' },
        { id: 'r2_bw', text: '−3 dB 帯域幅を測定：下限 fL（予想 25–28 Hz）は sweep_low_5Hz_500Hz_log.wav または信号発生器、上限 fH（予想 ≈ 79 kHz）は信号発生器で 20–150 kHz を掃引' }
      ],
      takeHome: '各テストのオシロ波形（Excel）、10/12/15 V 比較表、実測 fL・fH とシミュレーション差の理由',
      tip: 'PC サウンドカード（48 kHz）は 24 kHz がナイキスト上限なので、上限 fH（≈ 79 kHz）は必ず実験室のファンクションジェネレータで測る！CH2/CH1 の比をとれば PC 側の減衰をキャンセルできる。'
    },
    {
      id: 'step3',
      tag: 'Step 3 · Session 5',
      reportSec: 'Report §4.1–4.3',
      color: '#e3963e',
      fill: '#ffe4c6',
      title: 'PCB ハンダ付け・ヒートシンク取付・スピーカー試聴',
      tasks: [
        { id: 'r3_pcb', text: 'tda2050.pdf p.6 Fig. 4 を見ながら PCB へハンダ付けし、TDA2050 にサーマルペーストを塗ってヒートシンクをねじ止め（完成写真を撮影）' },
        { id: 'r3_recheck', text: 'PCB 版でも無信号 DC 5点と 1 kHz 利得を再測定（レポート §4.2 の Measured (PCB) 列を埋める）' },
        { id: 'r3_temp', text: 'ヒートシンク有無・大出力時の IC と負荷抵抗の温度上昇を記録' },
        { id: 'r3_spk', text: 'スピーカー台を接続して MATLAB 波形＆MP3 音楽を再生し、Vs = 10〜15 V 変化時の音質・歪み・音量感をメモ' }
      ],
      takeHome: 'PCB 写真、PCB 実測値（§4.2）、温度上昇メモ、スピーカー試聴の定性評価',
      tip: '単電源では TDA2050 の金属タブ＝Pin 3 (GND) なので絶縁シートは不要（データシート p.10）。ただしヒートシンクが +Vs 配線に触れないよう注意。'
    },
    {
      id: 'step4',
      tag: 'Step 4 · Session 6–8',
      reportSec: 'Report §5.1–5.2',
      color: '#d2554d',
      fill: '#ffd9d5',
      title: 'LM317 リニア電源（PSpice → 実機測定 → 全体統合）',
      tasks: [
        { id: 'r4_sim', text: '【PCで先行可】LM317 調査（スイッチング vs リニア、トランス＆全波整流ダイオード選定基準）＋ QDarBreakN と理想オペアンプの PSpice 電源モデル作成・入力電圧/温度スイープ' },
        { id: 'r4_hw', text: '電源回路のブレッドボード／PCB 実装：無負荷 vs 負荷時の出力電圧、リップル電圧、効率 η、ヒートシンク温度上昇を測定' },
        { id: 'r4_sys', text: 'LM317 電源＋TDA2050 PCB＋スピーカーを接続し、スタンドアロン音楽再生デモ（Hardware demo 40%）を完了' }
      ],
      takeHome: '電源 PSpice 図、無負荷/負荷電圧・リップル・効率・温度データ、統合システム写真'
    },
    {
      id: 'step5',
      tag: 'Step 5 · 仕上げ',
      reportSec: 'Report §6 & 提出',
      color: '#2f8f9d',
      fill: '#d6eef1',
      title: 'Final Report の [TODO] 解消・配布テンプレ確認',
      tasks: [
        { id: 'r5_tpl', text: 'Teams 等で授業公式の Short Report テンプレートが配布されていないか確認（シラバスに template provided 表記あり）' },
        { id: 'r5_fill', text: 'このサイトの実測メモをコピーし、オシロ Excel 波形・写真と一緒に ECE_2026_Final_Report_Draft.md へ反映 → §6 Conclusion とグループ番号・氏名・日付を記入' },
        { id: 'r5_docx', text: 'build_report_docx.py で Word (.docx) を再生成して誤字・図表番号・単位を最終チェック' }
      ],
      takeHome: '提出用 Short Report（.docx / PDF）＋ ログブック（全セッション記録）'
    }
  ]
};

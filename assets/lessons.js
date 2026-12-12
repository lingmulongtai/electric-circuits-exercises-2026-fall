/* ==========================================================
   ECE In-Class Test Notebook — Step 0 to Step 6 Beginner Lessons
   Written for zero prior circuit knowledge -> exam readiness.
   ========================================================== */
window.LESSONS = [
  {
    id: 0,
    tag: 'Step 0 · 超入門',
    color: 'green',
    tape: 'tape-green',
    title: 'DCとAC・電圧・分圧って何？',
    enTitle: 'DC vs. AC, Voltage & Potential Divider',
    tldr: '電気は「水の高さ（電圧）」で考えると一発でわかる！電池みたいな一定の高さが DC、音楽みたいに上下に揺れる波が AC。',
    diagram: 'dc_ac',
    sections: [
      {
        heading: '① DC（直流）と AC（交流）の違い',
        points: [
          '<b>DC（Direct Current / 直流）</b>：時間がたっても高さが変わらない、まっすぐな電圧（例：15 V の電源・乾電池）。',
          '<b>AC（Alternating Current / 交流）</b>：プラスとマイナスを行ったり来たりする「波」。<b>音楽・声の信号はぜんぶ AC</b>（人間が聞こえるのは <b>20 Hz 〜 20 kHz</b>）。',
          '<b>GND（グラウンド / 0 V）</b>：高さの基準になる「地面」。すべての電圧は GND（0 V）から測る。'
        ]
      },
      {
        heading: '② 抵抗の「分圧（Voltage Divider）」＝すべり台の途中の高さ',
        points: [
          '電源 +Vs と地面 0 V のあいだに抵抗を 2 本（R1, R2）直列につなぐと、真ん中の点はその比で割り算された高さになる。',
          '<b>R1 = R2（同じ値、例：22 kΩ と 22 kΩ）</b>なら、真ん中はちょうど半分 <b>Vs / 2</b>！（15 V なら 7.5 V、20 V なら 10 V、12 V なら 6 V）。',
          'この「波の中心になる直流の高さ」を <b>Bias（バイアス / DC オフセット）</b> と呼ぶ。'
        ]
      }
    ],
    formulas: [
      String.raw`V_{\text{BIAS}} = V_S \times \frac{R_2}{R_1 + R_2}`,
      String.raw`R_1 = R_2 \;\Longrightarrow\; V_{\text{BIAS}} = \frac{V_S}{2}`
    ],
    vocab: [
      ['DC supply', '直流電源（一定の電圧）'],
      ['AC signal', '交流信号（音楽などの波）'],
      ['Voltage divider', '分圧回路（抵抗2本で電圧を分ける）'],
      ['Bias / DC offset', '波の中心の高さ（Vs/2）'],
      ['Audible range', '可聴域（20 Hz 〜 20 kHz）']
    ]
  },
  {
    id: 1,
    tag: 'Step 1 · コンデンサの正体',
    color: 'blue',
    tape: 'tape-blue',
    title: 'コンデンサは「DCを止めて、ACだけ通すゴム膜」',
    enTitle: 'Capacitors: Block DC, Pass AC & Types',
    tldr: '回路にコンデンサがたくさん出てくる理由はこれ1つだけ：「直流（DC）はブロックし、交流（AC＝音楽やノイズ）だけ通す」！',
    diagram: 'cap_rule',
    sections: [
      {
        heading: '① 覚えるルールはたった2行',
        points: [
          '<b>DC（f = 0 Hz）のとき</b>：コンデンサは <b>切れた電線（オープン / 開放）</b> と同じ → 直流は一切通れない！',
          '<b>高い周波数の AC のとき</b>：コンデンサは <b>つながった電線（ショート / 短絡）</b> に近づく → 音楽やノイズはスイスイ通る！',
          '通りにくさ（リアクタンス Xc）は周波数 f と容量 C が大きいほど小さくなる。'
        ]
      },
      {
        heading: '② 置き場所で名前が2つに分かれる（公式 Summary 頻出！）',
        points: [
          '<b>信号の通り道に直列（Coupling / De-coupling）</b>：音楽（AC）だけ通して変な DC をカットする関所 → <b>C1（入口）</b> と <b>C7（出口）</b>。',
          '<b>電源やバイアス点から GND へ（Bypass）</b>：電源に乗ったノイズ（AC）だけ地面（GND）へ逃がし、DC をピタッと安定させる → <b>C2, C3, C5</b>。'
        ]
      },
      {
        heading: '③ 3種類のコンデンサと「なぜ C3 (1 mF) と C5 (100 nF) を並列？」',
        points: [
          '<b>電解（Electrolytic）</b>：大容量が作れる（22 µF〜1000 µF）が、＋/−の向き（極性）があり、コイル成分（ESL）が大きくて超高周波が苦手。',
          '<b>セラミック / フィルム（Ceramic / Film）</b>：容量は小さいが ESL が極小で、超高周波ノイズを逃がすのが大得意。',
          'だから <b>C3（電解 1000 µF）で低周波、C5（100 nF）で高周波</b> を分担する（合計を 1.0001 mF に増やすためではない！）。'
        ]
      }
    ],
    formulas: [
      String.raw`X_C = \frac{1}{2\pi f C} \quad \begin{cases} f=0\ (\text{DC}) \Rightarrow X_C \to \infty\ (\text{open}) \\ f \text{ 大 (AC)} \Rightarrow X_C \to 0\ (\text{short}) \end{cases}`
    ],
    vocab: [
      ['Coupling / De-coupling cap', '信号に直列：AC通過・DC遮断（C1, C7）'],
      ['Bypass cap', '電源〜GND間：ノイズをGNDへ逃がす（C2, C3, C5）'],
      ['Open / Short circuit', '開放（切れてる）/ 短絡（直結）'],
      ['Electrolytic / Ceramic / Film', '電解 / セラミック / フィルム'],
      ['ESL (Equivalent Series Inductance)', '内部のコイル成分（電解は大きい）']
    ]
  },
  {
    id: 2,
    tag: 'Step 2 · フィルタと dB',
    color: 'purple',
    tape: '',
    title: 'ハイパス／ローパス・遮断周波数・dB と電卓の使い方',
    enTitle: 'RC Filters, Cutoff Frequency & Decibels (dB)',
    tldr: 'R と C を1個ずつ組むと「通す高さ（周波数）を選ぶふるい＝フィルタ」になる。境目の周波数が fc = 1/(2πRC)！',
    diagram: 'hpf_lpf',
    sections: [
      {
        heading: '① HPF と LPF の見分け方',
        points: [
          '<b>ハイパスフィルタ（HPF: High-Pass）</b>：C が信号に直列 → DC や超低音をカットし、高い音（fc より上）を通す（例：C1–R3, C4–R4, C7–RL）。',
          '<b>ローパスフィルタ（LPF: Low-Pass）</b>：C が GND にぶら下がる → 高いノイズを GND へ捨てて、DC や低い成分だけ残す（例：R1∥R2 + C2）。',
          '<b>遮断周波数 fc（Cutoff / Corner）</b>：ちょうど音量が <b>約 70.7%（1/√2 倍 ＝ −3 dB）</b> に落ちる境目。そこから 1/10 の周波数に行くごとに <b>−20 dB（+20 dB/decade の傾き）</b> 下がる。'
        ]
      },
      {
        heading: '② dB（デシベル）の変換と関数電卓の押し方',
        points: [
          '倍率 G → dB に直すとき：<b>20 × log10(G)</b>（例：1倍 = <b>0 dB</b>、2倍 ≈ <b>6 dB</b>、10倍 = <b>20 dB</b>、33.35倍 ≈ <b>30.5 dB</b>）。',
          'dB → 倍率 G に戻すとき（テスト Ex 5 頻出！）：<b>10^(dB ÷ 20)</b>（例：25 dB → 25÷20 = 1.25 → 10^1.25 = <b>17.78倍</b>）。',
          '単位の換算：<b>kΩ = ×10³</b>、<b>µF = ×10⁻⁶</b>、<b>nF = ×10⁻⁹</b>。電卓では <code>22e3</code> や <code>2.2e-6</code> を使うとミスゼロ！'
        ]
      }
    ],
    formulas: [
      String.raw`f_c = \frac{1}{2\pi R C} \quad \Longleftrightarrow \quad C = \frac{1}{2\pi R f_c}`,
      String.raw`G_{\text{dB}} = 20\log_{10}(G) \quad \Longleftrightarrow \quad G = 10^{G_{\text{dB}}/20}`
    ],
    vocab: [
      ['High-pass filter (HPF)', '高域通過フィルタ（低い音・DCをカット）'],
      ['Low-pass filter (LPF)', '低域通過フィルタ（高いノイズをカット）'],
      ['Cutoff / Corner frequency (fc)', '遮断周波数（-3 dB = 0.707倍の点）'],
      ['dB per decade', '周波数が10倍変わるときの傾き（1次は ±20 dB/dec）'],
      ['Passband', '通過帯域（利得が平らに通る範囲）']
    ]
  },
  {
    id: 3,
    tag: 'Step 3 · オペアンプの基本',
    color: 'orange',
    tape: 'tape-pink',
    title: 'オペアンプ・仮想短絡・増幅率 G = 1 + R5/R4',
    enTitle: 'Op-Amp, Virtual Short & Non-Inverting Gain',
    tldr: 'オペアンプは「＋ピンと−ピンの電圧差を 0 にしようと全力で出力を動かす部品」。出力を抵抗で分けて−ピンに返すと、狙い通りの倍率になる！',
    diagram: 'opamp_basic',
    sections: [
      {
        heading: '① 理想オペアンプの3大ルール（これだけで回路が読める）',
        points: [
          '<b>入力に電流は流れない</b>（入力インピーダンス ∞）：Pin 1（+）も Pin 2（−）も電流 0 A。だから R3 には直流電流が流れず、Pin 1 はそのまま Vs/2 になる！',
          '<b>仮想短絡（Virtual Short）</b>：出力から − 入力へつなぐ（負帰還 / Negative Feedback）と、オペアンプが頑張って <b>V+ ≈ V−</b> に保つ。',
          '<b>単体の利得は超巨大</b>（TDA2050 で約 10,000 倍 = 80 dB）だから、外付け抵抗 R4, R5 でちょうどいい倍率（約 33 倍）に落ち着かせる。'
        ]
      },
      {
        heading: '② なぜ G = 1 + R5/R4 になるの？',
        points: [
          '今回の回路は信号が＋ピン（Pin 1）に入る <b>非反転増幅（Non-inverting amplifier）</b>。',
          '出力 Vout を R5 と R4 で分圧した電圧が − ピンに戻る。仮想短絡で V− = V+ = Vin になるように出力が決まるから、<b>G = 1 + R5/R4</b>！',
          '標準値（R5 = 22 kΩ, R4 = 680 Ω）を入れると：<b>1 + 22000/680 = 33.35 倍（30.46 dB）</b>。0.1 V 入れると約 3.33 V が出てくる！'
        ]
      }
    ],
    formulas: [
      String.raw`V_+ \approx V_- \quad (\text{Virtual short})`,
      String.raw`G = \frac{V_{\text{out}}}{V_{\text{in}}} = 1 + \frac{R_5}{R_4} = 1 + \frac{22000}{680} \approx 33.35\ \ (30.46\ \text{dB})`
    ],
    vocab: [
      ['Virtual short', '仮想短絡（負帰還で V+ ≈ V− になること）'],
      ['Negative feedback', '負帰還（出力の一部を − 入力に戻して利得を安定化）'],
      ['Non-inverting amplifier', '非反転増幅（＋ピンに入力、G = 1 + R5/R4）'],
      ['Open-loop gain', '開ループ利得（抵抗なし単体の超巨大倍率、80 dB）'],
      ['Closed-loop gain', '閉ループ利得（帰還抵抗で決まる実用の倍率、30.5 dB）']
    ]
  },
  {
    id: 4,
    tag: 'Step 4 · TDA2050 回路の全体地図',
    color: 'yellow',
    tape: '',
    title: '音楽が入口からスピーカーまで通る「4ステップの旅」',
    enTitle: 'TDA2050 Single-Supply Signal Chain (4 Steps)',
    tldr: '単電源（0 V 〜 +Vs）はマイナス電圧を出せない！だから「① 変な DC を消す → ② Vs/2 に持ち上げる → ③ 音楽だけ 33 倍 → ④ 最後に Vs/2 を消す」の 4 段階！',
    diagram: 'signal_chain',
    sections: [
      {
        heading: '① 4つのステップと担当部品（ここがテストのど真ん中！）',
        points: [
          '<b>Step A：入口で変な DC を消す（C1, R3）</b> → C1（2.2 µF）が入力の DC オフセットをカット（HPF: fc ≈ 3.3 Hz）。',
          '<b>Step B：波の中心を Vs/2 に持ち上げる（R1, R2, C2）</b> → R1 = R2 = 22 kΩ でちょうど半分 Vs/2 を作り、C2（100 µF）で電源ノイズを消す（LPF: fc ≈ 0.14 Hz、SVR を 50 dB 以上改善）。',
          '<b>Step C：音楽だけ 33 倍、DC は 1 倍のまま（R4, R5, C4）</b> → 音楽（AC）は C4 が通るので 33.35 倍。DC は C4 が止めるので <b>1 倍（0 dB）</b> → 出力 Pin 4 の中心が Vs/2 のまま保たれる！（もし C4 を短絡すると Vs/2×33倍 しようとして +Vs に張り付く！）',
          '<b>Step D：出口で Vs/2 を消してスピーカーへ（C7 + R6, C6）</b> → C7（1000 µF）が Vs/2 を止めて 0 V 中心に戻す（HPF: 8 Ω で 20 Hz、4 Ω で 40 Hz）。R6–C6（ゾベル、154 kHz）は高周波発振を防ぐ。'
        ]
      },
      {
        heading: '② 音量調整とスピーカーのしくみ',
        points: [
          '<b>スピーカー</b>：永久磁石の中でコイルに交流電流が流れるとローレンツ力（F = Bli）でコーンが振動し音が出る。基本解析では <b>8 Ω 抵抗</b> で近似。',
          '<b>音量調整（Volume Control）</b>：入口（C1 の前）に対数ポテンショメータを入れるのが正解！R5 をいじると TDA2050 の最低安定利得（<b>24 dB</b>）を下回って発振する危険がある。'
        ]
      }
    ],
    formulas: [
      String.raw`\text{IN} \xrightarrow[\text{HPF } 3.3\text{ Hz}]{C_1, R_3} \text{Pin 1 }(V_S/2) \xrightarrow[\text{AC }\times 33,\ \text{DC }\times 1]{R_4, R_5, C_4} \text{Pin 4 }(V_S/2) \xrightarrow[\text{HPF } 20\text{ Hz}]{C_7, R_L} \text{Speaker }(0\text{ V})`
    ],
    vocab: [
      ['Single-supply', '単電源（0 V と +Vs だけで動かす方式）'],
      ['SVR (Supply Voltage Rejection)', '電源ノイズ除去性能（C2 で大幅アップ）'],
      ['Zobel network (R6C6)', '高周波の誘導性負荷を抵抗性にして発振を防ぐ回路'],
      ['Lorentz force (F = Bli)', 'スピーカーを動かす電磁力'],
      ['Potentiometer (Audio-taper)', '音量つまみ用の対数可変抵抗']
    ]
  },
  {
    id: 5,
    tag: 'Step 5 · 音割れ・電力・発熱',
    color: 'red',
    tape: 'tape-pink',
    title: 'クリッピング・片側クリップ・電力計算・ヒートシンク',
    enTitle: 'Clipping, Power Dissipation & Heatsinking',
    tldr: '波が大きすぎて天井（+Vs）や床（0 V）に頭をぶつけると平らにつぶれる＝クリッピング！出力が大きいほど抵抗も IC も熱くなるからヒートシンクが必須。',
    diagram: 'clip_power',
    sections: [
      {
        heading: '① クリッピング（音割れ）と「片側だけ先にクリップ」のワケ',
        points: [
          '出力 Pin 4 は 0 V 〜 +Vs の外には絶対に出られない（実物の TDA2050 は上下に約 1.5 V の余裕が必要なので <b>1.5 V 〜 Vs−1.5 V</b> が限界）。',
          '入力を大きくしすぎると波の上下が平らに削れる（<b>Hard Clipping</b>）。すると奇数次高調波が増えて<b>ブザーみたいにザラついた歪み音</b>になる。',
          '<b>公式 Ex 2.3 の必出ポイント</b>：誤って R1 = 33 kΩ, R2 = 22 kΩ にすると中心が <b>6.0 V</b> に下がる。すると床（0 V）まで 6 V、天井（15 V）まで 9 V → <b>床が近いから下半分（Bottom half）が先にクリップする！</b>'
        ]
      },
      {
        heading: '② 電源電圧 Vs（10 V → 15 V）と電力・ヒートシンク',
        points: [
          'Vs を 10 V → 15 V に上げても<b>小信号の利得（33.3 倍）は変わらない</b>！変わるのは「天井までの余裕（ヘッドルーム）」で、クリップせずに出せる最大電力は <b>約 3 倍</b> になる（電力は電圧の 2 乗に比例）。',
          '<b>負荷の電力</b>：P = Vpeak² / (2·RL)。この電力は入力信号（ごくわずか）ではなく <b>直流電源 +Vs</b> から供給される。',
          '<b>ヒートシンクが必要な理由</b>：ダミー抵抗は電力をぜんぶ熱に変え、TDA2050 内部でも出力トランジスタの損失で発熱するため、過熱・サーマルシャットダウンを防ぐ必要がある。'
        ]
      }
    ],
    formulas: [
      String.raw`P_{\text{avg}} = \frac{V_{\text{peak}}^2}{2 R_L} = \frac{V_{\text{rms}}^2}{R_L}`,
      String.raw`V_{\text{out,max}} \approx \frac{V_S}{2} - V_{\text{drop}} \quad (V_{\text{drop}} \approx 1.5\text{ V})`
    ],
    vocab: [
      ['Hard clipping / Saturation', '波の上下が平らにつぶれる飽和現象'],
      ['Headroom', 'クリップせずに振れる電圧の余裕'],
      ['Odd-order harmonics', 'クリッピングで発生するブザー音の正体（3f, 5f…）'],
      ['Intermodulation distortion (IMD)', '2つの音を混ぜてクリップさせたときに出る濁り成分'],
      ['Thermal shutdown / Heat-sink', '過熱保護停止 / 熱を逃がす放熱器']
    ]
  },
  {
    id: 6,
    tag: 'Step 6 · テスト本番の攻略ワザ',
    color: 'purple',
    tape: 'tape-blue',
    title: '逆算レシピ・C4 の2つの折れ点・µA741 比較・帯域幅',
    enTitle: 'Exam Recipes: Redesign, C4 Two Corners, µA741 & BW',
    tldr: '公式演習 Ex 5〜8 の「差がつく難問」を3行レシピにまとめました。ここを押さえれば本番で満点が狙えます！',
    diagram: 'c4_recipe',
    sections: [
      {
        heading: '① 逆算3行レシピ（Ex 5, 6, 7 で毎回使う！）',
        points: [
          '<b>目標 dB から R5 や R4 を求める（Ex 5）</b>：① まず <code>G = 10^(dB/20)</code> で倍率に戻す → ② <code>R5 = (G − 1) × R4</code> または <code>R4 = R5 / (G − 1)</code>。',
          '<b>目標 fc から C を求める（Ex 6, 7）</b>：<code>fc = 1/(2πRC)</code> の C と fc を入れ替えるだけ → <code>C = 1 / (2π R fc)</code>！',
          '<b>スピーカーが 8 Ω → 4 Ω（半分）になると？</b>：fc = 1/(2π RL C7) の分母が半分なので <b>fc が 2 倍（20 Hz → 40 Hz）に上がり、4 Ω の方が低音を失う！</b> 戻すには C7 を 2 倍（2000 µF → 標準 2200 µF）にする。'
        ]
      },
      {
        heading: '② 難問 Ex 8.2：なぜ C4 のグラフに「2つのコーナー周波数」があるの？',
        points: [
          '超低周波（DC）では利得が 0 dB（1 倍）で平ら。そこから周波数を上げていくと <b>f1 = 1 / (2π (R4 + R5) C4) ≈ 0.32 Hz</b> で坂道（+20 dB/dec）が始まる！',
          'さらに上げて <b>f2 = 1 / (2π R4 C4) ≈ 10.6 Hz</b> に着くと、C4 がほぼショートになって <b>30.5 dB（33.35 倍）</b> でまた平らになる。この「坂の入口 f1」と「出口 f2」の2点を描けば満点！'
        ]
      },
      {
        heading: '③ µA741 との比較 ＆ 実測帯域幅がシミュレーションとズレる理由',
        points: [
          '<b>µA741（小信号オペアンプ）</b>：最大電流が <b>25 mA</b> しかなく 8 Ω スピーカーを鳴らせない（±0.325 V で崩壊）。GBWP も 1 MHz と小さく、高い出力抵抗（150 Ω）が C6 とぶつかって 10–12 kHz で <b>+5.5 dB の共振ピーク</b> を起こす。',
          '<b>帯域幅（24.6 Hz 〜 79.6 kHz）の実測差</b>：PC の 48 kHz サウンドカードはナイキスト限界 <b>24 kHz</b> までしか出ないので、上限 79 kHz を測るには実験室の信号発生器が必要。下限は RL の違い（6.8 Ω vs 8 Ω）や電解コンデンサの ±20% 公差でズレる。'
        ]
      }
    ],
    formulas: [
      String.raw`f_1 = \frac{1}{2\pi (R_4 + R_5) C_4} \approx 0.32\ \text{Hz},\qquad f_2 = \frac{1}{2\pi R_4 C_4} \approx 10.6\ \text{Hz}`,
      String.raw`R_5 = (10^{G_{\text{dB}}/20} - 1)\,R_4,\qquad C = \frac{1}{2\pi R f_c}`
    ],
    vocab: [
      ['Two corner frequencies', 'C4 による 2 つの折れ点（0.32 Hz と 10.6 Hz）'],
      ['GBWP (Gain-Bandwidth Product)', '利得帯域幅積（利得×上限周波数 = 一定）'],
      ['Slew rate', '出力電圧が追いつける最大スピード（V/µs）'],
      ['Resonant peaking', 'µA741 の高い出力抵抗 + C6 で起きる利得のコブ'],
      ['Nyquist limit', 'サンプリング周波数の半分（48 kHz なら 24 kHz）']
    ]
  }
];

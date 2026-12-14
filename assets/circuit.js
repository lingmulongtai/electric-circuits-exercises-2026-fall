/* ==========================================================
   ECE In-Class Test Notebook — interactive Fig. 3 schematic data
   Blocks, colours and wording follow TDA2050_Amplifier_Summary.pdf.
   `ja` fields may hold <b>; `en` fields are plain text (subscripted by fmt()).
   ========================================================== */
window.CIRCUIT = {
  blocks: {
    power: {
      color: '#e07a3f', fill: '#fde3d3',
      en: 'Power supply network', ja: '電源とバイパス',
      parts: ['C3', 'C5'], lesson: 4,
      what: '<b>pin 5 に +Vs、pin 3 に GND</b>。アンプのエネルギーは全部ここから来る（最大 50 V）。<b>C3（大きい電解）と C5（小さいフィルム）</b>はチップのすぐ横に置く「小さなタンク」で、電源のゆれを吸収し、急に大きな電流がいるときに助ける。C3 は低い周波数、C5 は高い周波数を担当。',
      answer: 'Pin 5 takes +Vs and pin 3 is ground. C3 and C5 are bypass capacitors from the supply to ground: they keep the supply steady. C3 (electrolytic, 1000 µF) handles low-frequency changes, C5 (film, 100 nF) handles high-frequency noise.'
    },
    bias: {
      color: '#7b5fc4', fill: '#e9e2f8',
      en: 'Bias network (Vs/2 shift)', ja: 'バイアス回路（Vs/2 に持ち上げる）',
      parts: ['R1', 'R2', 'C2'], lesson: 0,
      what: '単電源なのでアンプはマイナスの電圧を出せない。そこで <b>R1 = R2 で電源をちょうど半分（Vs/2）に分けて</b>、音の波の「中心」をそこに置く。<b>C2</b> は R1∥R2 と組んで <b>LPF（約 0.14 Hz）</b>になり、Vs/2 を静かでまっすぐな DC に保つ（電源ノイズを入れない）。',
      answer: 'R1 and R2 are equal, so they divide the supply exactly in half: Vs/2. This is the middle point the signal swings around. C2 with R1 ∥ R2 forms a low-pass filter (≈ 0.14 Hz) that keeps the bias a clean, steady DC level.',
      tex: String.raw`V_{\text{BIAS}} = V_S\frac{R_2}{R_1+R_2} = \frac{V_S}{2},\qquad f_c = \frac{1}{2\pi (R_1 \parallel R_2) C_2} \approx 0.14\ \text{Hz}`
    },
    input: {
      color: '#3d7fc4', fill: '#dceafa',
      en: 'Signal input (high-pass filter 1)', ja: '入力カップリング（HPF ①）',
      parts: ['C1', 'R3'], lesson: 1,
      what: '<b>C1</b> は音楽（AC）だけを通して、入力に混ざっている<b>知らない DC を止める</b>。<b>R3</b> は + 入力（pin 1）を Vs/2 の点につなぐ。C1 と R3 で <b>HPF（約 3.3 Hz）</b>。',
      answer: 'C1 is a coupling capacitor: it passes the AC music and blocks any DC from the source. R3 ties the + input (pin 1) to the Vs/2 point. C1 and R3 form a high-pass filter with fc ≈ 3.3 Hz.',
      tex: String.raw`f_c = \frac{1}{2\pi R_3 C_1} = \frac{1}{2\pi (22\,\text{k}\Omega)(2.2\,\mu\text{F})} \approx 3.3\ \text{Hz}`
    },
    amp: {
      color: '#6b7488', fill: '#eceff3',
      en: 'The TDA2050 chip (amplifier)', ja: 'TDA2050 チップ（増幅器）',
      parts: ['U1'], lesson: 3,
      what: '中身は強力な<b>オペアンプ</b>。+ 入力（pin 1）と − 入力（pin 2）を比べて、<b>その差がほぼ 0 になるように出力（pin 4）を動かす</b>。単体の利得は約 80 dB（×10,000）と大きすぎるので、まわりの抵抗（R4, R5）でちょうどいい倍率に決める。',
      answer: 'Inside is a powerful operational amplifier. It compares its + and − inputs and drives the output so that their difference becomes almost zero. Its open-loop gain is about 80 dB (×10,000); the resistors around it set a precise, useful gain.'
    },
    feedback: {
      color: '#3f8f5f', fill: '#dcefe0',
      en: 'Feedback & gain (high-pass filter 2)', ja: '帰還と利得（HPF ②）',
      parts: ['R5', 'R4', 'C4'], lesson: 3,
      what: '出力の一部を R5 で − 入力に戻す（<b>負帰還</b>）。<b>R5 と R4 の比で利得が決まる</b>：G = 1 + R5/R4 ≈ 33（30.5 dB）。<b>C4</b> は DC では「開放」なので DC の利得は ×1 → 出力の中心は Vs/2 のまま。音楽（AC）では「短絡」なので ×33。',
      answer: 'R5 feeds part of the output back to the − input (negative feedback). The ratio R5/R4 sets the gain: G = 1 + R5/R4 ≈ 33 (30.5 dB). C4 is open at DC, so the DC gain is 1 and the output stays at Vs/2; for the AC music C4 is a short, so the gain is 33.',
      tex: String.raw`G = 1+\frac{R_5}{R_4} = 1+\frac{22000}{680} \approx 33.35\ (30.5\ \text{dB}),\qquad f = \frac{1}{2\pi R_4 C_4} \approx 10.6\ \text{Hz}`
    },
    hf: {
      color: '#2f8f9d', fill: '#d6eef1',
      en: 'Output high-frequency filter', ja: '出力 高周波フィルタ（ゾーベル）',
      parts: ['R6', 'C6'], lesson: 4,
      what: '<b>R6 と C6</b> は出力から GND への小さな RC。可聴域では C6 がほぼ開放なので音楽には影響しない。<b>とても高い周波数（約 154 kHz〜）だけ GND へ逃がす</b>。不要な高周波を消し、アンプから見た負荷を「ただの抵抗」に近づける（インピーダンス整合）。',
      answer: 'R6 and C6 form a small RC filter from the output to ground. At audio frequencies C6 is almost open, so the music is untouched; at very high frequencies (≈ 154 kHz) C6 conducts and gives them an easy path to ground. It keeps the load seen by the amplifier close to a simple resistance.',
      tex: String.raw`f_c = \frac{1}{2\pi R_6 C_6} = \frac{1}{2\pi (2.2\,\Omega)(0.47\,\mu\text{F})} \approx 154\ \text{kHz}`
    },
    output: {
      color: '#d2554d', fill: '#fadcd9',
      en: 'Output de-coupling (high-pass filter 3)', ja: '出力カップリング（HPF ③）',
      parts: ['C7', 'RL'], lesson: 5,
      what: 'pin 4 は Vs/2 という大きな DC に乗っている。DC がスピーカーのコイルに流れると電流が流れっぱなしで<b>スピーカーやアンプが壊れる</b>。そこで <b>C7 が Vs/2 を止めて音楽（AC）だけ</b>を通す。スピーカーは 8 Ω と小さいので、低音を通すには C7 を大きく（1000 µF）する必要がある。<b>この HPF がいちばん低い音（約 20 Hz）を決める</b>。',
      answer: 'The output is biased at Vs/2. DC through the speaker coil would damage the speaker and/or the amplifier, so C7 blocks it and lets only the amplified AC music pass. Because RL is only 8 Ω, C7 must be large to let the bass through; this filter sets the lowest note: fc ≈ 20 Hz with 8 Ω, ≈ 40 Hz with 4 Ω.',
      tex: String.raw`f_c = \frac{1}{2\pi R_L C_7} = \frac{1}{2\pi (8\,\Omega)(1000\,\mu\text{F})} \approx 20\ \text{Hz}`
    }
  },

  parts: {
    C1: {
      block: 'input', value: '2.2 µF', kind: '電解コンデンサ', kindEn: 'Electrolytic / film cap',
      en: 'Input coupling (de-coupling) capacitor', ja: '入力カップリングコンデンサ',
      role: '音楽（AC）は通し、入力にまざった<b>知らない DC を止める</b>。R3 と HPF（約 3.3 Hz）。',
      answer: 'C1 passes the AC music signal and blocks any unknown DC bias from the source, so the source does not upset the amplifier bias. With R3 it is a high-pass filter, fc ≈ 3.3 Hz.',
      whatif: [
        ['C1 を導線にしたら（短絡）？', '入力の DC がそのまま pin 1 に入り、Vs/2 がずれる → 出力の中心がずれて<b>片側だけ早くクリップ</b>。', 'What if C1 is shorted?', 'Source DC enters pin 1 and shifts the Vs/2 bias → output clips asymmetrically on one side.'],
        ['C1 を小さくしたら？', 'fc = 1/(2πR3C1) が上がり、<b>低音が削れる</b>。', 'What if C1 is smaller?', 'fc = 1/(2πR3C1) rises and low bass frequencies are attenuated.'],
        ['C1 が切れたら（開放）？', '音が pin 1 に届かない → <b>無音</b>（出力は Vs/2 の DC のまま）。', 'What if C1 is open?', 'No AC signal reaches pin 1 → silent output (pin 4 stays flat at Vs/2).']
      ]
    },
    R3: {
      block: 'input', value: '22 kΩ', kind: '抵抗', kindEn: 'Resistor',
      en: 'Input bias resistor', ja: '入力バイアス抵抗',
      role: '+ 入力（pin 1）を <b>Vs/2 の点につなぐ</b>。DC 電流が流れない（pin 1 は入力インピーダンス無限大、C1 は DC で開放）ので<b>電圧降下ゼロ → pin 1 = Vs/2</b>。C1 と HPF を作る。',
      answer: 'R3 ties the + input (pin 1) to the Vs/2 bias point. No DC current flows through it (pin 1 has infinite input impedance and C1 is open at DC), so there is no voltage drop and pin 1 sits at Vs/2. With C1 it sets the input high-pass corner.',
      whatif: [
        ['なぜ R3 があっても pin 1 は Vs/2 ちょうど？', 'R3 に<b>電流が流れない</b>から。電流 0 → 電圧降下 V = IR = 0。', 'Why is pin 1 exactly Vs/2 despite R3?', 'Zero DC current flows through R3 → zero voltage drop (V = I·R = 0).'],
        ['R3 を大きくしたら？', '入力 HPF の fc が下がり、より低い音まで通る。', 'What if R3 is larger?', 'Input HPF corner fc drops, passing lower frequencies.']
      ],
      tex: String.raw`I_{R_3} = 0 \;\Rightarrow\; V_{\text{pin 1}} = V_{\text{BIAS}} = \frac{V_S}{2}`
    },
    R1: {
      block: 'bias', value: '22 kΩ', kind: '抵抗（上側）', kindEn: 'Resistor (upper)',
      en: 'Bias divider resistor (upper)', ja: '分圧抵抗（上側）',
      role: 'R2 と組んで電源を分圧し、<b>Vs/2 を作る</b>（R1 = R2 だからちょうど半分）。',
      answer: 'R1 and R2 form a potential divider that sets the bias: V_BIAS = Vs · R2/(R1 + R2) = Vs/2 because R1 = R2.',
      whatif: [
        ['R1 = 33 kΩ に間違えたら（Vs = 15 V）？', '15 × 22/55 = <b>6.0 V</b> に下がる → 下側の余裕が 6 V、上側が 9 V → <b>下半分が先にクリップ</b>（Ex 2.3）。', 'What if R1 = 33 kΩ by mistake (Vs = 15 V)?', 'Bias drops to 15 × 22/55 = 6.0 V (6 V to GND vs. 9 V to +15 V) → bottom half clips first (Ex 2.3).'],
        ['R1 が切れたら？', 'pin 1 が GND に引かれて 0 V → 出力は下に張り付き、音が出ない／ひどく歪む。', 'What if R1 is open?', 'Pin 1 is pulled to 0 V → output saturates near GND with no clean audio.']
      ],
      tex: String.raw`V_{\text{BIAS}} = V_S\frac{R_2}{R_1+R_2}`
    },
    R2: {
      block: 'bias', value: '22 kΩ', kind: '抵抗（下側）', kindEn: 'Resistor (lower)',
      en: 'Bias divider resistor (lower)', ja: '分圧抵抗（下側）',
      role: 'R1 と組んで <b>Vs/2</b> を作る下側の抵抗。',
      answer: 'R2 is the lower half of the bias divider; with R1 = R2 the bias point is exactly Vs/2.',
      whatif: [
        ['R2 を大きくしたら？', 'バイアスが Vs/2 より上へ → 上側の余裕が減り<b>上半分が先にクリップ</b>。', 'What if R2 is larger?', 'Bias rises above Vs/2 → less upper headroom, so the top half clips first.'],
        ['R2 が切れたら？', 'pin 1 が +Vs まで引き上げられる → 出力は + 側に張り付く。', 'What if R2 is open?', 'Pin 1 is pulled up to +Vs → output sticks at the positive rail.']
      ]
    },
    C2: {
      block: 'bias', value: '100 µF', kind: '電解コンデンサ（+ は上側）', kindEn: 'Electrolytic cap (+ at VBIAS)',
      en: 'Bias filter capacitor', ja: 'バイアス安定用コンデンサ',
      role: 'R1∥R2（11 kΩ）と <b>LPF（約 0.14 Hz）</b>。電源のノイズやリプルを Vs/2 に入れず、<b>きれいで一定の DC</b> にする。',
      answer: 'C2 with R1 ∥ R2 forms a low-pass filter (≈ 0.14 Hz). It filters any noise on the supply so the Vs/2 bias stays a clean, steady DC level and does not get amplified.',
      whatif: [
        ['C2 を外したら？', '電源のリプル（ブーン音）が pin 1 に入り、<b>×33 されてスピーカーからハム音</b>。', 'What if C2 is removed?', 'Supply ripple enters pin 1 and gets amplified ×33 → audible hum at the speaker (SVR drops >50 dB).']
      ],
      tex: String.raw`f_c = \frac{1}{2\pi (R_1\parallel R_2) C_2} = \frac{1}{2\pi (11\,\text{k}\Omega)(100\,\mu\text{F})} \approx 0.14\ \text{Hz}`
    },
    U1: {
      block: 'amp', value: 'TDA2050', kind: 'IC（パワーオペアンプ）', kindEn: 'Audio Power Op-Amp IC',
      en: 'TDA2050 power op-amp', ja: 'TDA2050（パワーオペアンプ）',
      role: '<b>pin 1 = + 入力、pin 2 = − 入力、pin 3 = GND、pin 4 = 出力、pin 5 = +Vs</b>。負帰還があるので <b>V+ ≈ V−</b>（仮想短絡）になるように出力を動かす。',
      answer: 'The TDA2050 is a power operational amplifier: pin 1 is the non-inverting (+) input, pin 2 the inverting (−) input, pin 3 ground, pin 4 the output and pin 5 the positive supply +Vs. With negative feedback it drives pin 4 so that V+ ≈ V−.',
      whatif: [
        ['なぜ pin 2 の電圧は pin 1 とほぼ同じ？', '負帰還で差がほぼ 0 になるように出力が動くから（<b>仮想短絡</b>）。', 'Why is pin 2 almost equal to pin 1?', 'Negative feedback drives the output so V+ ≈ V− (virtual short).'],
        ['出力はどこまで振れる？', '0 V 〜 +Vs の間だけ（単電源）。中心 Vs/2 から上下に約 Vs/2 まで。超えると<b>クリップ</b>。', 'How far can the output swing?', 'Only between 0 V and +Vs (real IC: ~1.5 V to Vs − 1.5 V); exceeding it causes clipping.']
      ]
    },
    R5: {
      block: 'feedback', value: '22 kΩ', kind: '抵抗（帰還抵抗）', kindEn: 'Feedback resistor',
      en: 'Feedback resistor', ja: '帰還抵抗',
      role: '出力（pin 4）を − 入力（pin 2）に戻す。<b>R4 との比で利得が決まる</b>。',
      answer: 'R5 feeds the output back to the inverting input (negative feedback). Together with R4 it sets the gain G = 1 + R5/R4.',
      whatif: [
        ['R5 を大きくしたら？', '利得が上がる（例：R5 = 33 kΩ → G ≈ 49.5）。目標 dB の逆算は R5 = (G − 1)·R4（Ex 5）。', 'What if R5 is larger?', 'Gain increases (e.g., R5 = 33 kΩ → G ≈ 49.5). Reverse formula: R5 = (G − 1)·R4 (Ex 5).'],
        ['R5 が切れたら？', '負帰還がなくなり、ほぼ開ループ（×10,000）→ <b>出力がレールに張り付いて大きく歪む</b>。', 'What if R5 is open?', 'Feedback is lost → open-loop gain (~10,000×) slams output into the rails.']
      ],
      tex: String.raw`R_5 = (G-1)\,R_4`
    },
    R4: {
      block: 'feedback', value: '680 Ω', kind: '抵抗', kindEn: 'Gain resistor',
      en: 'Gain-setting resistor', ja: '利得設定抵抗',
      role: 'R5 と組んで<b>利得 G = 1 + R5/R4 ≈ 33</b> を決める。C4 と <b>HPF（約 10.6 Hz）</b>も作る。',
      answer: 'R4 and R5 set the midband gain G = 1 + R5/R4 = 1 + 22000/680 ≈ 33.35 (30.5 dB). R4 with C4 also sets the feedback corner frequency 1/(2π R4 C4) ≈ 10.6 Hz.',
      whatif: [
        ['R4 を小さくしたら？', '利得が上がり、C4–R4 の折れ点 1/(2πR4C4) も上がる。', 'What if R4 is smaller?', 'Midband gain rises, and the C4–R4 corner 1/(2πR4C4) also shifts higher.'],
        ['目標 25 dB にするには？', 'G = 10^(25/20) = 17.78 → R4 = R5/(G − 1) ≈ 1.31 kΩ。', 'How to set gain to 25 dB?', 'G = 10^(25/20) = 17.78 → R4 = R5/(G − 1) ≈ 1.31 kΩ.']
      ],
      tex: String.raw`G = 1+\frac{R_5}{R_4}\approx 33.35\ (30.5\ \text{dB})`
    },
    C4: {
      block: 'feedback', value: '22 µF', kind: '電解コンデンサ（+ は pin 2 側）', kindEn: 'Electrolytic cap (+ at pin 2)',
      en: 'Feedback (DC-blocking) capacitor', ja: '帰還用コンデンサ',
      role: '<b>DC では開放 → DC 利得 ×1</b>（出力の中心が Vs/2 のまま）。<b>AC では短絡 → ×33</b>。折れ点は <b>f1 ≈ 0.32 Hz</b> と <b>f2 ≈ 10.6 Hz</b> の 2 つ。',
      answer: 'C4 is open at DC, so no DC current flows through R4 and the DC gain is 1: pin 4 stays at Vs/2, the same as pin 1. For the AC music C4 is a short, so the gain is 1 + R5/R4 ≈ 33. The gain rises from 0 dB at f1 = 1/(2π(R4 + R5)C4) ≈ 0.32 Hz and flattens at 30.5 dB at f2 = 1/(2π R4 C4) ≈ 10.6 Hz.',
      whatif: [
        ['C4 を導線で短絡したら？', 'DC も ×33 される → Vs/2 × 33 は +Vs を超えるので <b>pin 4 は +Vs 付近に張り付いた一直線</b>（Ex 8.3）。', 'What if C4 is shorted by a wire?', 'DC gain becomes 33.35× → Vs/2 × 33 exceeds +Vs, pinning pin 4 flat near the positive rail (Ex 8.3).'],
        ['C4 が切れたら（開放）？', 'R4 に電流が流れず利得 ×1 → <b>音がとても小さい</b>。', 'What if C4 is open?', 'No AC current through R4 → circuit acts as a 1× unity-gain buffer (very quiet).']
      ],
      tex: String.raw`f_1 = \frac{1}{2\pi (R_4+R_5)C_4}\approx 0.32\ \text{Hz},\quad f_2 = \frac{1}{2\pi R_4 C_4}\approx 10.6\ \text{Hz}`
    },
    C3: {
      block: 'power', value: '1000 µF', kind: '電解コンデンサ（+ は +Vs 側）', kindEn: 'Electrolytic cap (+ at +Vs)',
      en: 'Supply bypass capacitor (bulk)', ja: '電源バイパス（大容量）',
      role: '+Vs から GND への<b>バイパスコンデンサ</b>。低い周波数のゆれや、低音で急に電流がいるときのタンク。',
      answer: 'C3 is an electrolytic bypass capacitor from the supply to ground. It acts as local energy storage, covering low-frequency changes and sudden current demand, so the supply stays steady.',
      whatif: [
        ['C3 を外したら？', '大きい低音で電源電圧がゆれ、<b>歪み・ハム</b>が出やすくなる。', 'What if C3 is removed?', 'Supply voltage sags on heavy bass peaks, causing distortion and hum.']
      ]
    },
    C5: {
      block: 'power', value: '100 nF', kind: 'フィルムコンデンサ（極性なし）', kindEn: 'Ceramic / film cap (non-polarized)',
      en: 'Supply bypass capacitor (high-frequency)', ja: '電源バイパス（高周波用）',
      role: 'C3 が苦手な<b>高い周波数のノイズ</b>を GND へ逃がす。チップのすぐ近くに置く。',
      answer: 'C5 is a small film bypass capacitor placed right next to the chip. It covers the high-frequency noise that the large electrolytic C3 cannot handle.',
      whatif: [
        ['なぜ C3 と C5 を並列にする？', '大きい電解（C3）は低い周波数、小さいフィルム（C5）は高い周波数が得意。<b>並列で全周波数をカバー</b>。', 'Why put C3 and C5 in parallel?', 'Large electrolytic C3 handles low-frequency surges while low-ESL C5 shunts HF noise — together they cover all frequencies.']
      ]
    },
    R6: {
      block: 'hf', value: '2.2 Ω', kind: '抵抗', kindEn: 'Resistor',
      en: 'Output filter resistor (Zobel)', ja: '出力フィルタ抵抗（ゾーベル）',
      role: 'C6 と直列で出力→GND。<b>約 154 kHz 以上の高周波だけ</b>を逃がす。',
      answer: 'R6 in series with C6 forms the output high-frequency filter to ground (fc ≈ 154 kHz). It removes very high frequencies and keeps the load close to a simple resistance.',
      whatif: [
        ['R6/C6 を外したら？', '高周波で負荷がおかしくなり、<b>発振（不安定）</b>しやすくなる。', 'What if R6/C6 are removed?', 'Inductive speaker impedance rises at HF, risking high-frequency oscillation.']
      ],
      tex: String.raw`f_c = \frac{1}{2\pi R_6 C_6}\approx 154\ \text{kHz}`
    },
    C6: {
      block: 'hf', value: '0.47 µF', kind: 'フィルムコンデンサ', kindEn: 'Film capacitor',
      en: 'Output filter capacitor (Zobel)', ja: '出力フィルタコンデンサ（ゾーベル）',
      role: '可聴域（〜20 kHz）では<b>ほぼ開放</b>で音楽に影響しない。超高周波だけ通して GND へ。',
      answer: 'At audio frequencies C6 is almost an open circuit, so the music is untouched; at very high frequencies it conducts and sends them to ground through R6.',
      whatif: [
        ['なぜ音楽には影響しない？', 'Xc = 1/(2πfC) は低い周波数ほど大きい → 可聴域では C6 はほぼ「切れている」のと同じ。', 'Why does C6 not affect audio?', 'Xc = 1/(2πfC) is large across 20 Hz–20 kHz, so C6 is effectively open in the audible band.']
      ],
      tex: String.raw`X_C = \frac{1}{2\pi f C}`
    },
    C7: {
      block: 'output', value: '1000 µF', kind: '電解コンデンサ（+ は pin 4 側）', kindEn: 'Electrolytic cap (+ at pin 4)',
      en: 'Output coupling (de-coupling) capacitor', ja: '出力カップリングコンデンサ',
      role: 'pin 4 の <b>Vs/2 の DC を止めて</b>、音楽（AC）だけをスピーカーへ。RL と <b>HPF（8 Ω で約 20 Hz）</b>。',
      answer: 'C7 blocks the Vs/2 DC level at pin 4 and passes only the amplified AC music, so the speaker voltage is centred on 0 V. With RL it is a high-pass filter: fc ≈ 20 Hz with 8 Ω and ≈ 40 Hz with 4 Ω.',
      whatif: [
        ['C7 を短絡したら？', 'Vs/2 の DC がスピーカーに直接かかり、大きな DC 電流（例 10 V / 8 Ω = 1.25 A）→ <b>コイルが焼ける／アンプが壊れる</b>。', 'What if C7 is shorted?', 'Vs/2 DC flows directly through the speaker coil (e.g., 10 V / 8 Ω = 1.25 A), overheating/destroying the speaker or amp.'],
        ['4 Ω スピーカーにしたら？', 'fc が 2 倍の約 40 Hz → <b>低音が減る</b>。20 Hz を保つには C7 ≥ 2000 µF（標準値 2200 µF）。', 'What with a 4 Ω speaker?', 'fc doubles to ≈ 40 Hz (more bass lost); double C7 (≥ 2000 µF → use 2200 µF) to keep ≈ 20 Hz.'],
        ['なぜ + は左（pin 4 側）？', 'pin 4 側は Vs/2（プラス）、スピーカー側は 0 V。<b>電圧の高い側が +</b>。', 'Why is + on the left (pin 4 side)?', 'Pin 4 sits at +Vs/2 while the speaker side is 0 V — always put + on the higher DC side.']
      ],
      tex: String.raw`f_c = \frac{1}{2\pi R_L C_7}`
    },
    RL: {
      block: 'output', value: '8 Ω', kind: 'スピーカー（負荷）', kindEn: 'Speaker / dummy load',
      en: 'Speaker (load)', ja: 'スピーカー（負荷）',
      role: '最終的に音を出す負荷。抵抗が小さい（8 Ω）ので大きな電流が流れる。電力は <b>P = Vpeak² / (2RL)</b>。',
      answer: 'The speaker is the load, about 8 Ω. Its voltage is centred on 0 V thanks to C7, and the average power is P = Vpeak²/(2 RL).',
      whatif: [
        ['0.1 V 入力のときの電力（8 Ω）？', 'Vout = 33.35 × 0.1 = 3.34 V → P = 3.34² / 16 ≈ <b>0.70 W</b>。', 'Power at 0.1 Vp input into 8 Ω?', 'Vout = 33.35 × 0.1 = 3.34 Vp → P = 3.34² / 16 ≈ 0.70 W.']
      ],
      tex: String.raw`P = \frac{V_{\text{peak}}^2}{2R_L}`
    }
  },

  /* Signal journey — numbers from Exercise 3: Vs = 20 V, Vin = 3.3 V + 0.2 sin(2π·1000t) */
  tour: [
    {
      title: '⓪ 電源：pin 5 に +20 V、pin 3 は GND',
      enTitle: '0. Supply: +20 V on pin 5, GND on pin 3',
      en: 'Power: pin 5 gets +Vs, pin 3 is ground; C3/C5 keep the supply steady.',
      ja: 'ここでは Vs = 20 V（Ex 3 の例）。出力は 0〜20 V の間でしか動けない。だから波の中心を真ん中の 10 V に置く必要がある。',
      blocks: ['power'], tags: [['vs', '+20 V (DC)']]
    },
    {
      title: '① 入力：C1 で知らない DC を捨てる',
      enTitle: '1. Input: C1 blocks source DC',
      en: 'Block any DC on the input: C1 passes the AC music and blocks the source DC.',
      ja: '入力は 3.3 V の DC に 0.2 V の波が乗っている。C1 は DC を通さないので、0.2 V の波（AC）だけが右へ進む。',
      blocks: ['input'], tags: [['in', '3.3 V ± 0.2 V']]
    },
    {
      title: '② R1・R2 で Vs/2 = 10 V に持ち上げる',
      enTitle: '2. Bias: R1 & R2 lift center to Vs/2 = 10 V',
      en: 'Lift to Vs/2: R1 = R2 divide 20 V in half; no current in R3, so pin 1 is also 10 V.',
      ja: '20 V を R1 = R2 で半分 → 10 V。R3 には電流が流れないので pin 1 も 10 V。波の大きさ（±0.2 V）と周波数（1 kHz）はそのまま、中心だけ 3.3 V → 10 V に変わる。',
      blocks: ['bias', 'input'], tags: [['bias', '10 V (DC)'], ['pin1', '10 V ± 0.2 V']]
    },
    {
      title: '③ R5/R4 で AC だけ ×33、C4 で DC は ×1',
      enTitle: '3. Amplify: AC ×33 via R5/R4, DC ×1 via C4',
      en: 'Amplify: AC gain 1 + R5/R4 ≈ 33.35, DC gain 1 because C4 is open at DC.',
      ja: '0.2 V × 33.35 = 6.67 V。でも中心の 10 V は C4 のおかげで ×1 のまま。pin 4 は 10 ± 6.67 V（3.33 V〜16.67 V）で、0〜20 V の中に収まるのでクリップしない。',
      blocks: ['amp', 'feedback'], tags: [['pin2', '≈ pin 1 (V+ ≈ V−)'], ['pin4', '10 V ± 6.67 V']]
    },
    {
      title: '④ C7 で持ち上げを外す → 0 V 中心へ',
      enTitle: '4. Output: C7 strips DC → centered on 0 V',
      en: 'Remove the lift: C7 blocks the 10 V DC; only the music reaches the speaker.',
      ja: 'C7 が 10 V の DC を止めるので、スピーカーには ±6.67 V の波だけ（0 V 中心）。R6/C6 は超高周波だけ GND に逃がす係で、音楽には影響しない。',
      blocks: ['output', 'hf'], tags: [['pin4', '10 V ± 6.67 V'], ['spk', '0 V ± 6.67 V']]
    }
  ],

  /* Exam-style "explain on the schematic" questions */
  qa: [
    {
      ex: 'Ex 1.1', q: 'Which components form the three high-pass filters, and which form the low-pass filter?',
      ja: '3 つの HPF と 1 つの LPF はどの部品？',
      parts: ['C1', 'R3', 'C4', 'R4', 'C7', 'RL', 'R1', 'R2', 'C2'], lesson: 2,
      answer: 'High-pass: (1) C1 + R3 at the input (≈ 3.3 Hz), (2) C4 + R4 in the feedback (≈ 10.6 Hz), (3) C7 + RL at the output (≈ 20 Hz). Low-pass: R1 ∥ R2 + C2 in the bias network (≈ 0.14 Hz).',
      note: '<b>HPF（3つ）</b>：①入力 C1+R3（約3.3 Hz）、②帰還 C4+R4（約10.6 Hz）、③出力 C7+RL（約20 Hz）。<b>LPF（1つ）</b>：バイアス R1∥R2+C2（約0.14 Hz）。C が信号に直列なら HPF、GND へ並列なら LPF。'
    },
    {
      ex: 'Ex 1.2', q: 'Which two capacitors block DC along the signal path?',
      ja: '信号の通り道で DC を止める 2 つのコンデンサは？',
      parts: ['C1', 'C7'], lesson: 1,
      answer: 'C1 (blocks the DC from the source) and C7 (blocks the Vs/2 bias from the speaker).',
      note: '<b>C1</b>（入力側の DC を遮断）と <b>C7</b>（pin 4 の Vs/2 をスピーカーへ出さない）の 2 つ。信号の通り道（IN→C1→pin 1→pin 4→C7→RL）に直列で入っている。'
    },
    {
      ex: 'Ex 1.3', q: 'Which components set the gain, and which set the DC voltage of the output?',
      ja: '利得を決める部品と、出力の DC 電圧を決める部品は？',
      parts: ['R5', 'R4', 'R1', 'R2', 'C4'], lesson: 3,
      answer: 'Gain: R5 and R4, G = 1 + R5/R4 ≈ 33. Output DC voltage: R1 and R2 set V_BIAS = Vs/2, and C4 keeps the DC gain at 1, so pin 4 also sits at Vs/2.',
      note: '利得は <b>R5 と R4</b>（G = 1 + R5/R4 ≈ 33 倍）。出力の DC 電圧は <b>R1・R2</b> が Vs/2 を作り、<b>C4</b> が DC 利得を 1 倍に保つことで pin 4 も Vs/2 になる。'
    },
    {
      ex: 'Ex 2.1', q: 'Why is pin 1 exactly at Vs/2, even though R3 sits between it and the divider?',
      ja: 'R3 をはさんでいるのに pin 1 がちょうど Vs/2 なのはなぜ？',
      parts: ['R3', 'C1', 'R1', 'R2'], lesson: 0,
      answer: 'No DC current flows through R3: C1 is open at DC and pin 1 has (ideally) infinite input impedance. With zero current there is no voltage drop across R3, so pin 1 equals V_BIAS = Vs/2.',
      note: 'C1 は DC で開放、pin 1 も入力インピーダンス∞で電流が入らないため <b>R3 の DC 電流は 0 A → 電圧降下 0 V</b>。よって pin 1 = VBIAS = Vs/2。'
    },
    {
      ex: 'Ex 2.2', q: 'Why is the DC voltage on pin 4 the same as on pin 1?',
      ja: 'pin 4 の DC 電圧が pin 1 と同じなのはなぜ？',
      parts: ['C4', 'R5', 'R4', 'U1'], lesson: 3,
      answer: 'At DC, C4 is open, so no DC current flows through R4 or R5. The amplifier is then a unity-gain follower for DC, and negative feedback forces pin 4 = pin 2 ≈ pin 1 = Vs/2.',
      note: 'DC では C4 が開放になり R4・R5 に DC 電流が流れない → DC に対して利得 1 倍のボルテージフォロワとなり <b>pin 4 = pin 2 ≈ pin 1 = Vs/2</b>。'
    },
    {
      ex: 'Ex 3.3', q: 'Why is the speaker voltage centred on 0 V again?',
      ja: 'スピーカーの電圧がまた 0 V 中心に戻るのはなぜ？',
      parts: ['C7', 'RL'], lesson: 5,
      answer: 'C7 blocks the Vs/2 DC bias at pin 4 and passes only the amplified AC signal, so the average voltage across the speaker is 0 V.',
      note: '<b>C7（1000 µF）</b>が pin 4 の +Vs/2 直流成分を遮断し、増幅された交流（音楽）だけを通すため、スピーカー両端の平均電圧は 0 V になる。'
    },
    {
      ex: 'Terms', q: 'Which capacitors are bypass capacitors and which are de-coupling capacitors?',
      ja: 'バイパスコンデンサとカップリング（デカップリング）コンデンサはどれ？',
      parts: ['C3', 'C5', 'C1', 'C7'], lesson: 1,
      answer: 'Bypass (from the supply to ground, keep the supply steady): C3 and C5. De-coupling (in series with the signal, pass AC and block DC): C1 and C7.',
      note: '<b>バイパス＝C3, C5</b>（電源→GND に並列で電源を安定化）、<b>カップリング／デカップリング＝C1, C7</b>（信号経路に直列で AC 通過・DC 遮断）。'
    },
    {
      ex: 'Ex 8.3', q: 'C4 is replaced by a wire (shorted). What happens at pin 4?',
      ja: 'C4 を導線で短絡したら pin 4 はどうなる？',
      parts: ['C4', 'R4', 'R5'], lesson: 6,
      answer: 'The DC gain becomes 1 + R5/R4 ≈ 33 as well, so the Vs/2 bias is multiplied by 33. That is far above +Vs, so the output saturates and pin 4 stays stuck near the positive rail: a flat line, no music.',
      note: 'DC 利得も約 33 倍になり Vs/2 × 33 が +Vs を大幅に超えるため、<b>pin 4 は +Vs 付近に張り付いた一直線（飽和・無音）</b>になる。'
    },
    {
      ex: 'Ex 7', q: 'Why must C7 be so large, and what happens with a 4 Ω speaker?',
      ja: 'なぜ C7 はこんなに大きい？ 4 Ω スピーカーだとどうなる？',
      parts: ['C7', 'RL'], lesson: 6,
      answer: 'RL is very small (8 Ω), so C7 must be large (1000 µF) to keep fc = 1/(2π RL C7) ≈ 20 Hz and pass the bass. With 4 Ω the cutoff doubles to ≈ 40 Hz, so more bass is lost; C7 ≥ 2000 µF (use 2200 µF) restores ≈ 20 Hz.',
      note: 'スピーカー抵抗 RL（8 Ω）が小さいため、低音 20 Hz まで通すには <b>C7 = 1000 µF</b> が必要。4 Ω にすると fc が 2 倍の <b>約 40 Hz</b> になり低音が減る（C7 を 2200 µF に増やせば約 20 Hz に戻る）。'
    },
    {
      ex: 'Polarity', q: 'Which side of each electrolytic capacitor is +, and why?',
      ja: '電解コンデンサの + はどちら側？ なぜ？',
      parts: ['C2', 'C3', 'C4', 'C7'], lesson: 1,
      answer: 'The + side always faces the higher DC voltage: C2 + toward the bias point, C3 + toward +Vs, C4 + toward pin 2 (Vs/2), C7 + toward pin 4 (Vs/2) with the speaker side at 0 V.',
      note: '必ず <b>DC 電圧の高い側が「＋」</b>：C2 は VBIAS 側、C3 は +Vs 側、C4 は pin 2 (Vs/2) 側、C7 は pin 4 (Vs/2) 側（スピーカー側は 0 V なので −）。'
    }
  ]
};

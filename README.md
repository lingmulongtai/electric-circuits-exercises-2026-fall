# Electric Circuits Exercises (2026 Fall)

電気回路演習（Electric Circuits Exercises）の全セッション（Session 1〜8）の **PSpice 9.1 回路モデル・日本語解説スライドPDF・シミュレーション結果・実験ノート（Logbook）** をセッションごとに整理したリポジトリです。

---

## 🗂️ セッション別フォルダ構成（目次）

| フォルダ | 対象セッション | 内容・ステータス |
| :--- | :--- | :--- |
| **[`Docs_Japanese_Guides/`](./Docs_Japanese_Guides/)** | **共通講義資料・回路解説** | ✅ **完成**<br>・[オペアンプ基礎理論と応用 日本語完全解説PDF（全9ページ）](./Docs_Japanese_Guides/OperationalAmplifier2026_日本語解説.pdf)<br>・[単電源アンプ回路図 `M98TDA2050-04` 日本語完全図解PDF（全2ページ）](./Docs_Japanese_Guides/TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf) |
| **[`Session_01_02_OpAmp_PSpice_Simulation/`](./Session_01_02_OpAmp_PSpice_Simulation/)** | **Session 1 & 2**<br>（Week 8–10） | ✅ **完成**<br>・[友達共有用 1クリックPSpiceセットアップZIP (`TDA2050_PSpice_Share.zip`)](./Session_01_02_OpAmp_PSpice_Simulation/TDA2050_PSpice_Share.zip)<br>・[PSpice 9.1 回路図（`.sch`）＆ネットリスト一式](./Session_01_02_OpAmp_PSpice_Simulation/PSpice_Models/)<br>・[Session 1 & 2 実験ノート（Logbook）](./Session_01_02_OpAmp_PSpice_Simulation/ECE_Session1_Session2_Logbook.md)<br>・[Excelデータ＆グラフ集](./Session_01_02_OpAmp_PSpice_Simulation/ECE_Session1_Session2_Results.xlsx) ＆ [プロット画像（6枚）](./Session_01_02_OpAmp_PSpice_Simulation/Figures/) |
| **[`Session_03_Breadboard_Testing/`](./Session_03_Breadboard_Testing/)** | **Session 3**<br>（Week 11） | **実験準備**<br>・ブレッドボード組み立て、DC測定、1 kHzの波形確認、測定ログ欄、Session 1・2の比較資料 |
| **[`Session_04_05_PCB_and_Speaker_Test/`](./Session_04_05_PCB_and_Speaker_Test/)** | **Session 4 & 5**<br>（Week 12–13） | ✅ **Session 4 準備・解析完了**（Session 5 順次追加）<br>・[Session 4 ログブック＆測定ガイド](./Session_04_05_PCB_and_Speaker_Test/ECE_Session4_Logbook.md)<br>・[MATLAB スクリプト群](./Session_04_05_PCB_and_Speaker_Test/MATLAB/) ＆ [生成済みテスト WAV 音源（9種）](./Session_04_05_PCB_and_Speaker_Test/Audio_Waveforms/)<br>・[解析・比較シミュレーション図（4枚）](./Session_04_05_PCB_and_Speaker_Test/Figures/)（10–15 V 電源変化・複合波・−3 dB 帯域幅） |
| **[`Session_06_08_Power_Supply_LM317/`](./Session_06_08_Power_Supply_LM317/)** | **Session 6, 7 & 8**<br>（Week 14–15） | 🔜 **順次追加予定**<br>・LM317 / LM117 リニア電源回路（トランス・整流回路・ダーリントンBJT制御）のPSpiceモデル・熱設計・アンプとの最終統合 |
| **[`Final_Report/`](./Final_Report/)** | **最終レポート**<br>（Short Report, 20%） | 📝 **ドラフト作成済み（実測待ち）**<br>・[最終レポート英語ドラフト（Word `.docx`）](./Final_Report/ECE_2026_Final_Report_Draft.docx)<br>・[最終レポート Markdown 原本](./Final_Report/ECE_2026_Final_Report_Draft.md) ＆ [Word 再生成スクリプト](./Final_Report/build_report_docx.py) |
| **[`Quiz_Prep/`](./Quiz_Prep/)** | **テスト対策パック**<br>（ゼロから基礎〜公式 Ex 1–8） | ✅ **GitHub Pages 公開中（回路図タップ解説＋Step 0–6 入門＋全60問＋スケッチ＋計算ドリル）**<br>・🌐 **[手書きノート風オンライン演習サイト（GitHub Pages）](https://lingmulongtai.github.io/electric-circuits-exercises-2026-fall/)**<br>・[公式演習 Exercise 1–8 完全解答集（英語＋途中式＋日本語）](./Quiz_Prep/Official_Exercises_01_to_08_Solutions.md)<br>・[英語 Q&A 対策ガイド（用語・公式・25問）](./Quiz_Prep/ECE_Quiz_English_QA_Guide.md) |

---

## ⚡ すぐ使えるクイックリンク（Session 1 & 2）

### 1. 他のPC（友達のPC）で PSpice 回路図を1クリックで開く
1. **[`Session_01_02_OpAmp_PSpice_Simulation/TDA2050_PSpice_Share.zip`](./Session_01_02_OpAmp_PSpice_Simulation/TDA2050_PSpice_Share.zip)** をダウンロードして**「すべて展開（解凍）」**します。
2. フォルダ内の **`1_Click_Setup_and_Open.bat`** をダブルクリックします。
   - 自動的にカスタム部品（`TDA2050_SIMPLE`）がPSpice 9.1に登録され、エラーが出ない英語パス（`C:\Users\<ユーザー名>\ECE_PSpice\`）から授業スライドと同じ配置の回路図が立ち上がります。

### 2. 日本語解説PDFを読む
- 📘 **[`OperationalAmplifier2026_日本語解説.pdf`](./Docs_Japanese_Guides/OperationalAmplifier2026_日本語解説.pdf)**：講義スライド全9ページの日本語訳＋仮想短絡・仮想接地・非反転／反転利得・GBWP・RCフィルタ・ボード線図の導出解説
- 📙 **[`TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf`](./Docs_Japanese_Guides/TDA2050_単電源回路_M98TDA2050-04_日本語解説.pdf)**：授業で使う単電源アンプ回路図（`Schematic.png` / `M98TDA2050-04`）の全15部品の役割・DCオフセット電圧・カットオフ周波数計算シート

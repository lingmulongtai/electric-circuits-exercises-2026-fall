"""
Build a clean, structured Word (.docx) working draft of the
Electric Circuits Exercises (MM334124) Final Technical Report.

Run again after filling experimental data to regenerate the final Word document.
"""

from pathlib import Path
from docx import Document
from docx.shared import Inches, Mm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = Path(__file__).resolve().parent
OUT_DOCX = OUT_DIR / "ECE_2026_Final_Report_Draft.docx"

FIG_S12 = REPO_ROOT / "Session_01_02_OpAmp_PSpice_Simulation" / "Figures"
FIG_S4 = REPO_ROOT / "Session_04_05_PCB_and_Speaker_Test" / "Figures"

NAVY = RGBColor(0x1F, 0x38, 0x64)
SLATE = RGBColor(0x3B, 0x4E, 0x6B)
TEXT_DARK = RGBColor(0x22, 0x22, 0x22)
MUTED = RGBColor(0x55, 0x55, 0x55)
TODO_TEXT = RGBColor(0x7A, 0x4F, 0x01)


def set_cell_shading(cell, fill_hex):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=60, bottom=60, left=100, right=100):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def add_page_number_to_run(run):
    fldChar1 = parse_xml(r'<w:fldChar %s w:fldCharType="begin"/>' % nsdecls("w"))
    instrText = parse_xml(r'<w:instrText %s xml:space="preserve"> PAGE </w:instrText>' % nsdecls("w"))
    fldChar2 = parse_xml(r'<w:fldChar %s w:fldCharType="separate"/>' % nsdecls("w"))
    fldChar3 = parse_xml(r'<w:fldChar %s w:fldCharType="end"/>' % nsdecls("w"))
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)


def add_heading_styled(doc, text, level=1):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(12 if level == 1 else 8)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.bold = True
    run.font.name = "Calibri"
    if level == 1:
        run.font.size = Pt(13.5)
        run.font.color.rgb = NAVY
        # Add subtle bottom border to level-1 headings
        pPr = p._p.get_or_add_pPr()
        pBdr = parse_xml(f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="6" w:space="2" w:color="1F3864"/></w:pBdr>')
        pPr.append(pBdr)
    else:
        run.font.size = Pt(11)
        run.font.color.rgb = SLATE
    return p


def add_body(doc, text, space_after=5):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(10)
    run.font.color.rgb = TEXT_DARK
    return p


def add_bullet(doc, lead, text):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.13
    r1 = p.add_run(lead)
    r1.bold = True
    r1.font.name = "Calibri"
    r1.font.size = Pt(10)
    r1.font.color.rgb = TEXT_DARK
    r2 = p.add_run(text)
    r2.font.name = "Calibri"
    r2.font.size = Pt(10)
    r2.font.color.rgb = TEXT_DARK
    return p


def add_todo_box(doc, title, items):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_shading(cell, "FFF8E1")
    set_cell_margins(cell, top=90, bottom=90, left=140, right=140)
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        '<w:top w:val="single" w:sz="4" w:color="E0A800"/>'
        '<w:bottom w:val="single" w:sz="4" w:color="E0A800"/>'
        '<w:left w:val="single" w:sz="18" w:color="E0A800"/>'
        '<w:right w:val="single" w:sz="4" w:color="E0A800"/>'
        '</w:tcBorders>'
    )
    tcPr.append(borders)

    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    r = p.add_run(title)
    r.bold = True
    r.font.name = "Calibri"
    r.font.size = Pt(9.8)
    r.font.color.rgb = TODO_TEXT

    for item in items:
        pi = cell.add_paragraph()
        pi.paragraph_format.space_before = Pt(0)
        pi.paragraph_format.space_after = Pt(2)
        pi.paragraph_format.left_indent = Mm(4)
        ri = pi.add_run(f"• {item}")
        ri.font.name = "Calibri"
        ri.font.size = Pt(9.3)
        ri.font.color.rgb = TEXT_DARK

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)


def add_styled_table(doc, headers, rows, col_widths_mm=None):
    tbl = doc.add_table(rows=len(rows) + 1, cols=len(headers))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.style = "Table Grid"

    for j, h in enumerate(headers):
        cell = tbl.cell(0, j)
        set_cell_shading(cell, "1F3864")
        set_cell_margins(cell, top=65, bottom=65, left=85, right=85)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        r.bold = True
        r.font.name = "Calibri"
        r.font.size = Pt(9.2)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

    for i, row in enumerate(rows):
        bg = "F4F7FA" if i % 2 == 1 else "FFFFFF"
        for j, val in enumerate(row):
            cell = tbl.cell(i + 1, j)
            set_cell_shading(cell, bg)
            set_cell_margins(cell, top=50, bottom=50, left=85, right=85)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(val)
            r.font.name = "Calibri"
            r.font.size = Pt(9.0)
            r.font.color.rgb = TODO_TEXT if "[TODO]" in val else TEXT_DARK
            if j == 0:
                r.bold = True

    if col_widths_mm:
        for row_obj in tbl.rows:
            for j, w_mm in enumerate(col_widths_mm):
                row_obj.cells[j].width = Mm(w_mm)

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)
    return tbl


def add_figure(doc, img_path, caption, width_in=5.8):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    p.add_run().add_picture(str(img_path), width=Inches(width_in))

    pc = doc.add_paragraph()
    pc.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pc.paragraph_format.space_before = Pt(0)
    pc.paragraph_format.space_after = Pt(7)
    rc = pc.add_run(caption)
    rc.italic = True
    rc.font.name = "Calibri"
    rc.font.size = Pt(8.8)
    rc.font.color.rgb = MUTED


def build_report():
    doc = Document()

    # Page setup: A4, 20 mm margins
    sec = doc.sections[0]
    sec.page_width = Mm(210)
    sec.page_height = Mm(297)
    sec.top_margin = Mm(18)
    sec.bottom_margin = Mm(18)
    sec.left_margin = Mm(18)
    sec.right_margin = Mm(18)
    sec.different_first_page_header_footer = True

    # Running header & footer (pages 2+)
    hdr = sec.header.paragraphs[0]
    hdr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    rh = hdr.add_run("Electric Circuits Exercises (MM334124) — Final Report (Working Draft)")
    rh.font.name = "Calibri"
    rh.font.size = Pt(8.5)
    rh.font.color.rgb = MUTED

    ftr = sec.footer.paragraphs[0]
    ftr.alignment = WD_ALIGN_PARAGRAPH.CENTER
    rf1 = ftr.add_run("Page ")
    rf1.font.name = "Calibri"
    rf1.font.size = Pt(8.5)
    rf1.font.color.rgb = MUTED
    rf2 = ftr.add_run()
    rf2.font.name = "Calibri"
    rf2.font.size = Pt(8.5)
    rf2.font.color.rgb = MUTED
    add_page_number_to_run(rf2)

    # Title Banner
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(2)
    rt = p_title.add_run("Electric Circuits Exercises — Final Technical Report")
    rt.bold = True
    rt.font.name = "Calibri"
    rt.font.size = Pt(18)
    rt.font.color.rgb = NAVY

    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(8)
    rs = p_sub.add_run("Single-Supply TDA2050 Audio Power Amplifier & LM317 Linear Power Supply (Working Draft)")
    rs.font.name = "Calibri"
    rs.font.size = Pt(11.5)
    rs.font.color.rgb = SLATE

    # Metadata box
    add_styled_table(
        doc,
        ["Course / Code", "Instructor", "Team / Members", "Status"],
        [[
            "Electric Circuits Exercises (MM334124)",
            "Alberto Castellazzi",
            "[TODO: Group # / Names / IDs]",
            "Draft (Pre-Lab Measurements)",
        ]],
        col_widths_mm=[50, 34, 52, 38],
    )

    # 1. Project Overview
    add_heading_styled(doc, "1. Project Overview", level=1)
    add_body(
        doc,
        "This project covers the design, simulation, assembly, and testing of a standalone audio amplification "
        "system made of two circuits: (1) a single-supply TDA2050 audio power amplifier driving an 8 Ω dynamic "
        "loudspeaker, and (2) an LM317-based linear voltage regulator providing a stable 10–15 V DC supply. "
        "The work progresses from datasheet analysis and PSpice 9.1 simulation to breadboard verification, "
        "MATLAB test-signal characterization, PCB soldering with heatsinking, and final system integration."
    )

    # 2. Amplifier Design
    add_heading_styled(doc, "2. Audio Amplifier Design (TDA2050 Single-Supply Circuit)", level=1)
    add_body(
        doc,
        "We implemented the single-supply schematic from the TDA2050 datasheet (Figure 3, M98TDA2050-04). "
        "Because the IC is powered from a single positive rail (+Vs to GND), internal nodes are biased at Vs/2 "
        "for DC while AC coupling capacitors block DC from the input source and the loudspeaker load."
    )

    add_styled_table(
        doc,
        ["Component", "Value", "Type", "Circuit Function"],
        [
            ["R1, R2", "22 kΩ each", "Film resistor", "Mid-supply DC divider: V_BIAS = Vs/2 (7.5 V at Vs = 15 V)."],
            ["C2", "100 µF", "Al electrolytic", "Bypasses V_BIAS to AC ground (fc ≈ 0.145 Hz), improving supply ripple rejection (SVR)."],
            ["C1, R3", "2.2 µF, 22 kΩ", "Film / Elec.", "Input DC blocking and 1st-order HPF (fc = 3.29 Hz); sets Zin ≈ 21 kΩ."],
            ["R4, R5", "680 Ω, 22 kΩ", "Film resistor", "Non-inverting closed-loop gain G = 1 + R5/R4 = 33.35 V/V (30.46 dB > 24 dB min)."],
            ["C4", "22 µF", "Al electrolytic", "Sets DC gain to 1 V/V (prevents DC saturation); feedback HPF corner at 10.64 Hz."],
            ["R6, C6", "2.2 Ω, 0.47 µF", "Film + resistor", "Zobel network (fz ≈ 154 kHz) keeping high-frequency load resistive to prevent oscillation."],
            ["C7", "1000 µF", "Al electrolytic", "Blocks Vs/2 DC offset from speaker; output HPF corner 19.9 Hz (8 Ω) / 23.4 Hz (6.8 Ω)."],
            ["C3, C5", "1000 µF || 100 nF", "Elec. + Ceramic", "Wideband supply decoupling: C3 for low-frequency surges, low-ESL C5 for RF noise."],
        ],
        col_widths_mm=[24, 28, 28, 94],
    )

    add_body(
        doc,
        "Volume Control Selection: An audio-taper potentiometer (10–50 kΩ) placed as a voltage divider ahead of C1 "
        "is preferred over varying feedback resistor R5. Changing R5 directly can drop the closed-loop gain below "
        "the TDA2050 stability limit (24 dB) and cannot attenuate the output to zero."
    )

    # 3. Simulation Results
    add_heading_styled(doc, "3. Simulation Results (PSpice 9.1 & MATLAB/Python Analysis)", level=1)

    add_heading_styled(doc, "3.1 Frequency-Domain Response (AC Sweep)", level=2)
    add_bullet(
        doc,
        "Input Filter & C2 Effect: ",
        "With C2 = 100 µF, the input HPF -3 dB corner is 3.37 Hz (theory: 3.29 Hz). Removing C2 drops this corner "
        "to 2.20 Hz (Reff = 33 kΩ) but degrades 100 Hz supply-ripple rejection at the load from -59.7 dB to -9.0 dB."
    )
    add_bullet(
        doc,
        "Passband Gain & -3 dB Bandwidth: ",
        "At 1 kHz (Vs = 15 V, RL = 8 Ω), simulated load gain is 33.24 V/V (30.43 dB) with a -3 dB bandwidth of "
        "24.6 Hz to 79.6 kHz. Using a 6.8 Ω dummy power resistor shifts f_L up to 27.8 Hz while f_H remains ~78.9 kHz."
    )
    add_bullet(
        doc,
        "Role of C4 & Comparison with µA741: ",
        "Shorting C4 drives the output into hard DC saturation (+13.45 V, AC gain -164.6 dB); opening C4 gives unity "
        "gain (0 dB). Replacing TDA2050 with µA741 (GBWP ≈ 1 MHz, Rout ≈ 150 Ω) causes a +5.5 dB resonant peak near "
        "10–12 kHz when R6C6 is attached, showing that the 2.2 Ω / 0.47 µF Zobel network is sized for low-Rout power ICs."
    )

    add_figure(
        doc,
        FIG_S12 / "02_amplifier_bode_comparison.png",
        "Figure 1: PSpice AC Bode comparison (TDA2050_SIMPLE vs. Ideal Op-Amp and C4 shorted/open cases, Vs = 15 V, RL = 8 Ω).",
        width_in=5.7,
    )
    add_figure(
        doc,
        FIG_S12 / "03_r6c6_and_ua741_bode.png",
        "Figure 2: Effect of R6C6 Zobel network on TDA2050 vs. µA741 (resonant peaking caused by µA741 high output impedance).",
        width_in=5.7,
    )

    add_heading_styled(doc, "3.2 Time-Domain Response, Load Power, and Clipping", level=2)
    add_bullet(
        doc,
        "Small-Signal Operation (Vin = 0.10 Vpeak): ",
        "At 1 Hz the output is attenuated to 4.8 mVpeak. At 1 kHz and 10 kHz, the load receives clean sine waves of "
        "3.33 Vpeak and 3.30 Vpeak centered at 0 V. Steady-state average load power at 1 kHz (8 Ω) is 0.69 W (peak 1.38 W), "
        "drawn from the +Vs DC rail while the input source supplies less than 0.5 µW."
    )
    add_bullet(
        doc,
        "Hard Clipping (Vin = 1.0 Vpeak): ",
        "Output saturates at ±5.95 V across the load (Pin 4 limited to 1.55–13.45 V), raising average power to 4.06 W "
        "and generating strong odd-order harmonics (harsh, buzzy distortion). By contrast, µA741 into 8 Ω collapses to "
        "±0.325 V (13.2 mW) due to its ~25 mA output current limit."
    )

    add_figure(
        doc,
        FIG_S12 / "05_transient_power_and_clipping.png",
        "Figure 3: PSpice transient load power (0.10 Vp linear operation) and hard clipping at 1.0 Vp input (Vs = 15 V, RL = 8 Ω).",
        width_in=5.7,
    )

    add_heading_styled(doc, "3.3 Supply Voltage Variation (10–15 V) and MATLAB Test Plan", level=2)
    add_body(
        doc,
        "Changing Vs between 10 V and 15 V does not alter small-signal closed-loop gain, but moves V_BIAS linearly "
        "(5.0 V to 7.5 V) and expands the unclipped peak output from ±3.45 V to ±5.95 V. Because power scales with "
        "voltage squared, maximum unclipped average power triples from 0.74 W to 2.21 W (8 Ω) or 0.88 W to 2.60 W (6.8 Ω). "
        "For lab characterization, 48 kHz / 16-bit WAV files were generated in MATLAB (single tones at 20 Hz, 200 Hz, "
        "2 kHz, 20 kHz; two-tone sums at 1+2 kHz and 200 Hz+2 kHz; and logarithmic frequency sweeps). Since a 48 kHz PC "
        "DAC cuts off before its 24 kHz Nyquist limit, f_L (~25–28 Hz) is measured with the MATLAB sweep while f_H "
        "(~79 kHz) requires a lab signal generator."
    )

    add_figure(
        doc,
        FIG_S4 / "02_supply_voltage_10V_to_15V.png",
        "Figure 4: Predicted impact of supply voltage Vs (10–15 V) on DC bias, headroom, unclipped power, and clipping onset.",
        width_in=6.1,
    )
    add_figure(
        doc,
        FIG_S4 / "04_sweep_bandwidth_prediction.png",
        "Figure 5: Simulated -3 dB bandwidth (8 Ω vs. 6.8 Ω), PC audio measurement window, and low-frequency log sweep envelope.",
        width_in=6.1,
    )

    # 4. Hardware Results (TODO)
    add_heading_styled(doc, "4. Hardware Assembly and Experimental Results (Sessions 3–5)", level=1)
    add_todo_box(
        doc,
        "[TODO] Pending Lab Measurements — Do Not Submit Until Filled",
        [
            "Insert photos of the breadboard prototype and soldered PCB (with heatsink & thermal paste).",
            "Fill the measured DC voltages, 1 kHz gain, and load power table below using DMM & oscilloscope data.",
            "Add exported oscilloscope waveforms for single tones, clipping onset, two-tone sums, and sweep bandwidth.",
            "Compare measured f_L and f_H against simulation (24.7–27.8 Hz / ~79 kHz) and discuss thermal & acoustic results.",
        ],
    )

    add_styled_table(
        doc,
        ["Test Point / Metric", "Expected (Vs = 15 V)", "Breadboard", "PCB", "Notes"],
        [
            ["V_BIAS (no signal)", "7.50 V", "[TODO]", "[TODO]", "Check Vs/2"],
            ["Pin 1 (+IN) / Pin 2 (-IN)", "7.50 V", "[TODO]", "[TODO]", "Virtual short"],
            ["Pin 4 (OUT, before C7)", "7.50 V", "[TODO]", "[TODO]", "DC operating point"],
            ["Load DC voltage (after C7)", "0.00 V", "[TODO]", "[TODO]", "DC blocked by C7"],
            ["1 kHz gain (0.10 Vp input)", "33.2 V/V (30.4 dB)", "[TODO]", "[TODO]", "Linear region"],
            ["Average load power P_avg", "0.69 W (8 Ω) / 0.82 W (6.8 Ω)", "[TODO]", "[TODO]", "Vrms² / RL"],
            ["Measured -3 dB bandwidth", "24.7–27.8 Hz to ~79 kHz", "[TODO]", "[TODO]", "Sweep + SigGen"],
        ],
        col_widths_mm=[44, 42, 26, 24, 38],
    )

    # 5. Linear Power Supply (TODO)
    add_heading_styled(doc, "5. Linear Power Supply Design & Testing — LM317 (Sessions 6–8)", level=1)
    add_todo_box(
        doc,
        "[TODO] Pending Sessions 6–8 Work",
        [
            "Compare switching vs. linear regulator topologies (ripple/EMI vs. efficiency and heat dissipation).",
            "Explain transformer step-down and full-wave bridge rectifier diode ratings (PIV, IF, VF).",
            "Add PSpice feedback regulator simulation (QDarBreakN Darlington + ideal op-amp) across Vin and temperature.",
            "Record measured output regulation, ripple, efficiency, heatsink temperature, and final full-system music test.",
        ],
    )

    # 6. Conclusion (TODO)
    add_heading_styled(doc, "6. Conclusion", level=1)
    add_todo_box(
        doc,
        "[TODO] Finalize After Hardware Integration",
        [
            "Summarize agreement between PSpice predictions and measured hardware performance (gain, bandwidth, power, heat).",
            "Highlight key practical lessons from breadboarding, PCB assembly, heatsinking, and power-supply integration.",
        ],
    )

    doc.save(OUT_DOCX)
    print(f"Saved {OUT_DOCX}")


if __name__ == "__main__":
    build_report()

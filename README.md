# HIRARC / JSA Generator

**Live app:** https://azlan729-source.github.io/hirarc-generator/

A free, open-source web app for writing **HIRARC** (Hazard Identification, Risk Assessment and Risk Control) and **JSA** (Job Safety Analysis) worksheets, built around the 5 x 5 risk matrix in Malaysia's **DOSH Guidelines for HIRARC 2008**.

It is a static site: plain HTML, CSS and JavaScript, no build step, no backend, no tracking. Everything you type stays in your own browser (localStorage). The interface is in **English and Bahasa Melayu**.

> **Disclaimer.** This is a helper tool. A competent person must review and approve every assessment before it is used. The hazard library and legal references are general guidance only and may not fit your site. This tool is not legal advice.

![HIRARC Generator screenshot](docs/screenshot.png)
<!-- Screenshot: replace docs/screenshot.png with your own if you change the design. -->

## Features

- **Project header** in the common Malaysian HIRARC form layout: company and project title, department/section, location, assessment and review dates, prepared by, approved by (name, position, date, signature line on print), reference no. and the activity title.
- **Worksheet rows**: work activity, hazard, hazard classification (physical, chemical, biological, ergonomic, psychosocial), event and consequence, existing controls, likelihood justification, Likelihood (L) x Severity (S), risk score and level, additional risk controls by the hierarchy of controls (elimination, substitution, engineering, administrative, PPE), residual L x S and risk, person in charge and due date, remarks.
- **Risk levels** colour-coded **and** written as text (Low / Medium / High), so they still read on a black-and-white printout.
- **DOSH 5 x 5 matrix reference panel** with the likelihood and severity descriptors and the required action for each risk level.
- **Hazard library** of common hazards (work at height, confined space, hot work, manual handling, electrical, chemicals, slips and trips, noise, vehicles and mobile plant, lifting, excavation and more), in English and BM. Pick one to prefill a row, then edit it to fit your site. Its legal references (Malaysian Acts, regulations and DOSH guidelines) are copied into the Remarks column. Check that they apply to your work. Likelihood and severity are never prefilled: you must assess them.
- Add, delete, duplicate and reorder rows. **Autosave**. Keep **several assessments** and switch between them.
- **Export**: print-friendly A4 landscape layout (use the browser's *Print > Save as PDF*), **CSV** that opens in Excel (UTF-8, BM text safe), and **JSON** export/import for backup or moving to another device.
- **Responsive**: rows turn into cards on a phone, so you can fill it in at the work site.
- **BM / EN toggle**, remembered on your device.

## How to use

1. Fill in the project header.
2. Add rows with **Add row**, or **Add from hazard library** to start from a common hazard.
3. For each row, choose Likelihood and Severity. The risk score (L x S) and level are calculated for you.
4. Add further controls, working down the hierarchy of controls (eliminate first, PPE last), then rate the residual risk.
5. Assign a person in charge and a due date.
6. Print or export. Back up your work with **Export JSON**. Clearing browser data deletes saved assessments.

## Online or offline: two ways to use it

| | Live app | Download (offline) |
|---|---|---|
| How | Open the [live app](https://azlan729-source.github.io/hirarc-generator/) | **Code → Download ZIP**, extract, open `index.html` |
| Install | None | None |
| Internet | Needed to load the page | Not needed at all, good for sites with no signal |
| Updates | Automatic, you always get the latest version | Manual, download again for a new version |
| Customise (logo, wording) | No | Yes, fork or edit the files (MIT licence) |

In both cases your data stays in your own browser. Nothing is sent to the author or to GitHub, and the author cannot see your assessments.

> **Your data does not follow you between the two.** The browser treats the live app and the downloaded copy as separate places, and also keeps data separate per browser (Chrome vs Edge) and per device. If an assessment seems "missing", it is probably saved in the other one. To move it: **Export JSON** where it is saved, then **Import JSON** where you want it. The same works for moving between devices or sending an assessment to a colleague.

## Run locally

No install needed. Download or clone the repository and open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).

```
git clone https://github.com/azlan729-source/hirarc-generator.git
```

Then double-click `index.html`.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose the `main` branch and the `/ (root)` folder, and save.
4. After a minute the site is live at `https://azlan729-source.github.io/hirarc-generator/`.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Risk matrix used

Source: Department of Occupational Safety and Health (DOSH / JKKP), Ministry of Human Resources Malaysia, *Guidelines for Hazard Identification, Risk Assessment and Risk Control (HIRARC)*, 2008 (JKKP DP 127/789/4-47), Tables A to D. BM wording follows the JKKP Bahasa Melayu edition of the same guideline.

**Risk = Likelihood (L) x Severity (S)**

| L \ S | 1 Negligible | 2 Minor | 3 Serious | 4 Fatal | 5 Catastrophic |
|---|---|---|---|---|---|
| **5 Most likely** | 5 M | 10 M | 15 H | 20 H | 25 H |
| **4 Possible** | 4 L | 8 M | 12 M | 16 H | 20 H |
| **3 Conceivable** | 3 L | 6 M | 9 M | 12 M | 15 H |
| **2 Remote** | 2 L | 4 L | 6 M | 8 M | 10 M |
| **1 Inconceivable** | 1 L | 2 L | 3 L | 4 L | 5 M |

| Score | Level | Action (DOSH 2008, Table D, verbatim) |
|---|---|---|
| 15-25 | **High** | A HIGH risk requires immediate action to control the hazard as detailed in the hierarchy of control. Actions taken must be documented on the risk assessment form including date for completion. |
| 5-12 | **Medium** | A MEDIUM risk requires a planned approach to controlling the hazard and applies temporary measure if required. Actions taken must be documented on the risk assessment form including date for completion. |
| 1-4 | **Low** | A risk identified as LOW may be considered as acceptable and further reduction may not be necessary. However, if the risk can be resolved quickly and efficiently, control measures should be implemented and recorded. |

Scores of 13 and 14 cannot occur, so some organisations write the Medium band as 5-14. The result is the same.

All matrix text (descriptors, bands, actions, hierarchy of controls) lives in one file, `js/data/matrix.js`. If your organisation uses its own descriptors or action wording, edit that file. The hazard library is in `js/data/hazards.js`.

## Project structure

```
index.html          App page
css/styles.css      Screen, mobile and print styles
js/data/matrix.js   DOSH 2008 matrix, descriptors, actions (EN + BM)
js/data/hazards.js  Hazard library (EN + BM)
js/i18n.js          Interface text (EN + BM)
js/risk.js          Scoring and risk level logic
js/storage.js       localStorage save/load, JSON import validation
js/export.js        CSV and JSON export
js/app.js           UI wiring
tests/              Logic tests (shared suite, Node runner, browser page)
docs/               Screenshot for this README
```

## Tests

```
node tests/run-tests.js
```

You can also open `tests/test.html` in a browser.

## Privacy

There is no server, account, cookie banner, analytics or tracking, and the page makes no network requests. Assessments are stored only in your browser's localStorage on your device, so anyone using the same browser profile can see them. Exported files go where you save them. Do not commit exported assessments to a public repository: they contain your company and site details.

The code never inserts user or imported text as HTML, and the tests check for unsafe APIs. No Content-Security-Policy meta tag is included, because some browsers handle CSP `'self'` differently for files opened directly from disk. If you host the app on your own server, you can add a CSP header such as `default-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'`.

## Contributing

Issues and pull requests are welcome, especially corrections to the hazard library, BM wording and legal references. Please cite your source for any legal or guideline change.

## License

[MIT](LICENSE)

Built with help from Claude Code.

---

## Bahasa Melayu

**Penjana HIRARC / JSA** ialah aplikasi web percuma dan sumber terbuka untuk menyediakan borang HIRARC (Pengenalpastian Hazard, Penaksiran Risiko dan Kawalan Risiko) dan JSA. Ia menggunakan matriks risiko 5 x 5 daripada *Garis Panduan HIRARC 2008* JKKP.

- Antara muka dalam Bahasa Melayu dan Bahasa Inggeris (butang tukar bahasa).
- Semua data disimpan dalam pelayar anda sahaja (localStorage). Tiada pelayan, tiada penjejakan.
- Pustaka hazard biasa untuk mengisi baris dengan cepat. Kemungkinan (L) dan Keterukan (S) mesti dinilai sendiri.
- Cetak (A4 melintang, simpan sebagai PDF), eksport CSV (Excel) dan eksport/import JSON untuk sandaran.

**Cara guna, pilih satu:**

- **Online:** buka [aplikasi live](https://azlan729-source.github.io/hirarc-generator/). Tiada pemasangan, dan sentiasa versi terkini.
- **Offline:** tekan **Code → Download ZIP**, ekstrak, kemudian buka `index.html`. Tiada internet diperlukan, sesuai untuk tapak tanpa liputan. Muat turun semula untuk dapatkan versi baharu.

Dalam kedua-dua cara, data kekal dalam pelayar anda sahaja. Pembangun tidak dapat melihat penaksiran anda.

> **Data tidak berkongsi antara versi online dan offline**, antara pelayar berbeza (Chrome vs Edge) atau antara peranti. Jika penaksiran seolah-olah "hilang", ia mungkin tersimpan di tempat lain. Untuk memindahkannya, gunakan **Eksport JSON** di tempat asal, kemudian **Import JSON** di tempat baharu.

**Penafian:** Ini hanyalah alat bantuan. Penaksiran mesti disemak dan diluluskan oleh orang yang kompeten sebelum digunakan. Alat ini bukan nasihat undang-undang.

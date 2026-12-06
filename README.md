# HIRARC / JSA Generator

**Try it:** https://azlan729-source.github.io/hirarc-generator/

A free web app for writing **HIRARC** (Hazard Identification, Risk Assessment and Risk Control) and **JSA** worksheets. It uses the 5 x 5 risk matrix from Malaysia's **DOSH HIRARC Guidelines 2008**, works in English or Bahasa Melayu, and runs entirely in your browser.

You don't need to sign up or install anything. What you type stays on your device.

> **Please read:** this tool helps you write an assessment. It doesn't replace one. A competent person still has to review and approve it before it's used. The hazard library and legal references are general starting points and may not fit your site. Nothing here is legal advice.

![HIRARC Generator screenshot](docs/screenshot.png)
<!-- Replace docs/screenshot.png with your own if you change the design. -->

## What it does

- **Follows the usual Malaysian HIRARC form.** The header has the company, department, location, dates, prepared by and approved by, with a signature line on the printout. Each row covers the activity, hazard, classification, consequence, existing controls, L x S, additional controls, residual risk, PIC, due date and remarks.
- **Works out the risk for you.** Pick Likelihood and Severity and the score and level (Low / Medium / High) appear straight away. Levels are shown as words as well as colours, so a black-and-white printout still makes sense.
- **Comes with a hazard library.** Around 40 common hazards are included: work at height, confined space, hot work, lifting, electrical, chemicals and more. Pick one to fill a row, then adjust it for your site. Likelihood and severity are always left for you to decide.
- **Keeps the DOSH matrix close.** A reference panel shows the descriptors and the action needed for each level. When you choose L, its descriptor appears under the justification box as a reminder.
- **Saves as you go.** You can keep several assessments and switch between them.
- **Prints cleanly.** The printout is A4 landscape, so you can save it as a PDF. CSV export opens in Excel, and JSON export lets you back up an assessment or move it somewhere else.
- **Works on a phone.** Rows turn into cards on a small screen, so you can note hazards during a site walk.

## How to use it

1. Fill in the header.
2. Add a row, either blank or from the hazard library.
3. Choose L and S, and write down why you chose that likelihood.
4. Add controls, starting from the top of the hierarchy (eliminate first, PPE last), then rate the residual risk.
5. Assign a PIC and a due date.
6. Print or save as PDF. Use **Export JSON** to keep a backup, because clearing your browser data deletes saved work.

**Saving as PDF:** click **Print / PDF**, choose *Save as PDF* as the printer, and tick **Background graphics** under *More settings*. Without that tick the risk colours won't show.

## Online or offline

| | Live app | Downloaded copy |
|---|---|---|
| How | Open the [live app](https://azlan729-source.github.io/hirarc-generator/) | **Code → Download ZIP**, extract, open `index.html` |
| Internet | Needed to open the page | Not needed, handy for sites with no signal |
| Updates | Automatic | Download again to get the latest version |
| Customise (logo, wording) | No | Yes, edit the files or fork the repo |

Either way, your data stays in your browser. Nothing is sent to me or to GitHub, and I can't see your assessments.

> **Can't find an assessment?** The live app and a downloaded copy keep their data separately. So do different browsers (Chrome and Edge, for example) and different devices. Your assessment is probably saved in one of the others. To move it, use **Export JSON** where it's saved, then **Import JSON** where you want it.

## A note on privacy

There are no accounts, cookies, analytics or tracking, and the page doesn't connect to anything. Assessments are kept in your browser's local storage, and there's no password. That means anyone who uses the same computer, browser and browser profile can open them. On a shared PC, export your work and then delete it from the app.

Exported files contain your company and site details. Don't upload them to a public repository.

## The risk matrix

Source: Department of Occupational Safety and Health (DOSH / JKKP), Ministry of Human Resources Malaysia, *Guidelines for Hazard Identification, Risk Assessment and Risk Control (HIRARC)*, 2008 (JKKP DP 127/789/4-47), Tables A to D. The BM wording follows the JKKP Bahasa Melayu edition of the same guideline.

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

Scores of 13 and 14 can't happen, which is why some companies write the Medium band as 5-14. The result is the same either way.

If your company uses its own descriptors or action wording, change `js/data/matrix.js`. The hazard library lives in `js/data/hazards.js`.

## Contributing

Spotted a wrong legal reference, an awkward BM phrase, or a hazard that's missing? Open an issue or a pull request. For anything legal, please include your source.

## For developers

It's plain HTML, CSS and JavaScript. There's no framework, build step or backend.

```
git clone https://github.com/azlan729-source/hirarc-generator.git
```

Open `index.html` to run it. To run the tests:

```
node tests/run-tests.js
```

You can also open `tests/test.html` in a browser.

```
index.html          App page
css/styles.css      Screen, mobile and print styles
js/data/matrix.js   DOSH 2008 matrix, descriptors, actions (EN + BM)
js/data/hazards.js  Hazard library (EN + BM)
js/i18n.js          Interface text (EN + BM)
js/risk.js          Scoring and risk level logic
js/storage.js       Saving, loading and JSON import checks
js/export.js        CSV and JSON export
js/app.js           UI wiring
tests/              Logic tests (Node runner and browser page)
docs/               Screenshot for this README
```

**Hosting your own copy on GitHub Pages:** go to **Settings > Pages**, set the source to *Deploy from a branch*, choose `main` and `/ (root)`, then save. The empty `.nojekyll` file makes GitHub serve the files as they are.

User text is never inserted as HTML, and the tests check for unsafe APIs. There's no Content-Security-Policy meta tag, because some browsers treat CSP differently when a file is opened straight from disk. If you host it on your own server, you can add a header like `default-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'`.

## License

[MIT](LICENSE). Built with help from Claude Code.

---

## Bahasa Melayu

**Penjana HIRARC / JSA** ialah aplikasi web percuma untuk menyediakan borang HIRARC dan JSA. Ia menggunakan matriks risiko 5 x 5 daripada *Garis Panduan HIRARC 2008* JKKP, dan boleh digunakan dalam BM atau English.

Tak perlu daftar atau pasang apa-apa. Apa yang anda isi kekal dalam peranti anda sendiri.

**Apa yang ada:**

- Format borang HIRARC yang biasa digunakan di Malaysia, termasuk ruang Disediakan Oleh dan Diluluskan Oleh.
- Skor dan tahap risiko dikira sendiri sebaik sahaja anda pilih L dan S.
- Pustaka hazard biasa untuk mengisi baris dengan cepat. Nilai L dan S tetap anda yang tentukan.
- Cetak dalam A4 melintang atau simpan sebagai PDF, eksport CSV untuk Excel, dan eksport/import JSON untuk sandaran.
- Boleh digunakan di telefon.

**Dua cara untuk guna:**

- **Online:** buka [aplikasi live](https://azlan729-source.github.io/hirarc-generator/). Anda sentiasa dapat versi terkini.
- **Offline:** tekan **Code → Download ZIP**, ekstrak, kemudian buka `index.html`. Tak perlu internet, jadi sesuai untuk tapak yang tiada liputan.

**Simpan sebagai PDF:** tekan **Cetak / PDF**, pilih *Save as PDF*, dan tandakan **Background graphics** di bawah *More settings* supaya warna risiko keluar.

> **Penaksiran "hilang"?** Data versi online dan offline disimpan berasingan. Begitu juga data dalam pelayar yang berbeza (contohnya Chrome dan Edge) dan dalam peranti yang berbeza. Untuk memindahkannya, gunakan **Eksport JSON** di tempat asal, kemudian **Import JSON** di tempat baharu.

Data disimpan dalam pelayar tanpa kata laluan. Sesiapa yang menggunakan komputer, pelayar dan profil yang sama boleh melihatnya. Pada komputer yang dikongsi, eksport kerja anda dahulu, kemudian padamkannya daripada aplikasi.

**Penafian:** Ini alat bantuan sahaja. Setiap penaksiran mesti disemak dan diluluskan oleh orang yang kompeten sebelum digunakan. Alat ini bukan nasihat undang-undang.

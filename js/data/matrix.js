/*
 * DOSH 5x5 risk matrix reference data (Likelihood x Severity).
 * EN wording follows Tables A-D and section 5.2 of the DOSH HIRARC Guidelines (2008).
 * BM wording follows the JKKP Bahasa Melayu edition of the same guideline (same ISBN), with
 * two small alignments to the EN text: "mungkin" in the LOW action and "tarikh" in the MEDIUM action.
 * EN Table A typo "Might be occur" is corrected to "Might occur".
 */
var HIRARC_MATRIX = {
  source: {
    en: "Department of Occupational Safety and Health (DOSH/JKKP), Ministry of Human Resources Malaysia. Guidelines for Hazard Identification, Risk Assessment and Risk Control (HIRARC), 2008 (JKKP DP 127/789/4-47). Section 4.3.3: Table A (Likelihood), Table B (Severity), Table C (Risk matrix), Table D (Risk level and action); Section 5.2 (Types of control).",
    ms: "Jabatan Keselamatan dan Kesihatan Pekerjaan (JKKP), Kementerian Sumber Manusia Malaysia. Garis Panduan bagi Pengenalpastian Hazard, Penaksiran Risiko dan Kawalan Risiko (HIRARC), 2008 (JKKP DP 127/789/4-47). Seksyen 4.3.3: Jadual A (Kemungkinan), Jadual B (Keterukan), Jadual C (Matriks risiko), Jadual D (Tahap risiko dan tindakan); Seksyen 5.2 (Jenis kawalan)."
  },

  likelihood: [
    { value: 5, label: { en: "Most likely", ms: "Paling mungkin" },
      description: { en: "The most likely result of the hazard / event being realized", ms: "Hazard/kejadian yang paling mungkin berlaku" } },
    { value: 4, label: { en: "Possible", ms: "Mungkin" },
      description: { en: "Has a good chance of occurring and is not unusual", ms: "Mungkin boleh berlaku dan bukannya luar biasa" } },
    { value: 3, label: { en: "Conceivable", ms: "Dapat dijangka" },
      description: { en: "Might occur at some time in future", ms: "Mungkin berlaku pada masa akan datang" } },
    { value: 2, label: { en: "Remote", ms: "Jarang sekali" },
      description: { en: "Has not been known to occur after many years", ms: "Belum diketahui berlaku selepas beberapa tahun" } },
    { value: 1, label: { en: "Inconceivable", ms: "Tidak dapat dijangka" },
      description: { en: "Is practically impossible and has never occurred", ms: "Boleh dikatakan mustahil dan tidak pernah berlaku" } }
  ],

  severity: [
    { value: 5, label: { en: "Catastrophic", ms: "Mala petaka" },
      description: { en: "Numerous fatalities, irrecoverable property damage and productivity", ms: "Banyak kematian, kerosakan harta benda dan pengeluaran tidak dapat dipulihkan" } },
    { value: 4, label: { en: "Fatal", ms: "Fatal" },
      description: { en: "Approximately one single fatality, major property damage if hazard is realized", ms: "Kira-kira satu kematian, kerosakan besar harta benda jika hazard berlaku" } },
    { value: 3, label: { en: "Serious", ms: "Serius" },
      description: { en: "Non-fatal injury, permanent disability", ms: "Kecederaan yang tidak fatal, hilang upaya kekal" } },
    { value: 2, label: { en: "Minor", ms: "Ringan" },
      description: { en: "Disabling but not permanent injury", ms: "Menyebabkan hilang upaya tetapi bukan kecederaan kekal" } },
    { value: 1, label: { en: "Negligible", ms: "Sedikit sahaja" },
      description: { en: "Minor abrasions, bruises, cuts, first aid type injury", ms: "Sedikit lelasan, lebam, luka, kecederaan jenis rawatan kecemasan" } }
  ],

  levels: [
    { key: "low", min: 1, max: 4,
      label: { en: "Low", ms: "Rendah" },
      action: {
        en: "A risk identified as LOW may be considered as acceptable and further reduction may not be necessary. However, if the risk can be resolved quickly and efficiently, control measures should be implemented and recorded.",
        ms: "Risiko yang dikenal pasti sebagai RENDAH boleh dianggap sebagai boleh diterima dan pengurangan selanjutnya mungkin tidak diperlukan. Walau bagaimanapun, jika risiko tersebut boleh diselesaikan segera secara berkesan, langkah kawalan hendaklah dilaksanakan dan direkodkan."
      } },
    { key: "medium", min: 5, max: 12,
      label: { en: "Medium", ms: "Sederhana" },
      action: {
        en: "A MEDIUM risk requires a planned approach to controlling the hazard and applies temporary measure if required. Actions taken must be documented on the risk assessment form including date for completion.",
        ms: "Risiko SEDERHANA memerlukan pendekatan terancang bagi mengawal hazard dan mengguna pakai langkah sementara jika perlu. Tindakan yang diambil mestilah didokumentasikan dalam borang penaksiran risiko termasuk tarikh siap."
      } },
    { key: "high", min: 15, max: 25,
      label: { en: "High", ms: "Tinggi" },
      action: {
        en: "A HIGH risk requires immediate action to control the hazard as detailed in the hierarchy of control. Actions taken must be documented on the risk assessment form including date for completion.",
        ms: "Risiko TINGGI memerlukan tindakan segera untuk mengawal hazard seperti yang diperincikan dalam hierarki kawalan. Tindakan yang diambil mestilah didokumentasikan dalam borang penaksiran risiko termasuk tarikh siap."
      } }
  ],

  hierarchy: [
    { key: "elimination",
      label: { en: "Elimination", ms: "Penghapusan" },
      hint: { en: "Get rid of the hazardous job, tool, process, machine or substance.", ms: "Hapuskan kerja, alat, proses, mesin atau bahan yang berbahaya." } },
    { key: "substitution",
      label: { en: "Substitution", ms: "Penggantian" },
      hint: { en: "Replace with a less hazardous material, tool or method.", ms: "Gantikan dengan bahan, alat atau kaedah yang kurang berbahaya." } },
    { key: "engineering",
      label: { en: "Engineering controls", ms: "Kawalan kejuruteraan" },
      hint: { en: "Redesign, isolate, guard, automate, ventilate or add barriers.", ms: "Reka bentuk semula, asingkan, lindungi (guarding), automasi, pengudaraan atau pasang penghadang." } },
    { key: "administrative", label: { en: "Administrative controls", ms: "Kawalan pentadbiran" },
      hint: { en: "Safe work procedures, permits, training, supervision, signage, job rotation.", ms: "Prosedur kerja selamat, permit, latihan, penyeliaan, papan tanda, giliran kerja." } },
    { key: "ppe",
      label: { en: "PPE", ms: "Kelengkapan pelindung diri (PPE)" },
      hint: { en: "Last line of defence; use when other controls are not feasible or as additional protection.", ms: "Barisan pertahanan terakhir; digunakan apabila kawalan lain tidak dapat dilaksanakan atau sebagai perlindungan tambahan." } }
  ]
};

if (typeof module !== 'undefined' && module.exports) { module.exports = HIRARC_MATRIX; }

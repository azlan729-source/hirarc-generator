/*
 * Site entry requirements: cards for everyone on site, client / agency passports and entry cards,
 * and task certificates linked to hazards in the library.
 * Source: the maintainer's own research list "Training Cert & Site Passport List REV 01", checked 26 Nov 2026.
 * A guide only. Requirements change; confirm against the contract and the client's latest rules.
 *
 * Every item carries a status (law / guideline / client practice) so users can tell them apart.
 * validFor is null where the source found no published validity; the check note says what to confirm.
 * Task codes (WAH, CRANE, CS ...) are the ids used in the source list.
 *
 * checklist(assessment) builds the three lists the app, the printout and the Excel export show.
 * Browser global: HIRARC_REQUIREMENTS. Node: module.exports.
 */
var HIRARC_REQUIREMENTS = (function () {
  "use strict";

  function t(en, ms) { return { en: en, ms: ms }; }
  function same(s) { return t(s, s); }

  var CHECKED = "2026-11-26";

  /* Status labels. kind drives styling only; the label is always printed as words. */
  function st(kind, en, ms) { return { kind: kind, label: t(en, ms) }; }
  var LAW = st("law", "LAW", "UNDANG-UNDANG");
  var LAW_DUTY = st("law", "LAW (duty)", "UNDANG-UNDANG (tugas)");
  var LAW_DUTY_CARD = st("law", "LAW (duty). Card is CLIENT / INDUSTRY", "UNDANG-UNDANG (tugas). Kad: KLIEN / INDUSTRI");
  var LAW_ROLE = st("law", "LAW (role)", "UNDANG-UNDANG (peranan)");
  var LAW_CIDB = st("law", "LAW (CIDB)", "UNDANG-UNDANG (CIDB)");
  var GUIDE = st("guideline", "DOSH GUIDELINE", "GARIS PANDUAN JKKP");
  var CLIENT = st("client", "CLIENT", "KLIEN");
  var CLIENT_IND = st("client", "CLIENT / INDUSTRY", "KLIEN / INDUSTRI");
  var OPERATOR = st("client", "OPERATOR", "PENGENDALI");

  /* Repeated check notes */
  var CHK_VALID = t("Validity not confirmed. Check with the issuer.", "Tempoh sah belum disahkan. Semak dengan pengeluar.");
  var CHK_OLD = t("Source is secondary, old or not confirmed. Confirm before relying on it.",
                  "Sumber sekunder, lama atau belum disahkan. Sahkan dahulu.");

  /* Repeated text */
  var NIOSH = same("NIOSH");
  var CIDB = same("CIDB");
  var ST = same("Suruhanjaya Tenaga");
  var DOSH_REG = t("DOSH register", "Daftar JKKP");
  var EMPLOYER = t("Employer", "Majikan");
  var EMP_NIOSH = t("Employer / NIOSH", "Majikan / NIOSH");
  var EMP_DOSH = t("Employer; DOSH", "Majikan; JKKP");
  var OPER = t("Operator", "Operator");
  var INSTALLER = t("Installer", "Pemasang");
  var ST_REG = t("ST registration 1 to 5 years", "Pendaftaran ST 1 hingga 5 tahun");
  var ONE_DAY = t("1 day", "1 hari");
  var NOT_SET = t("Not set", "Tidak ditetapkan");
  function third(items) {
    return t("Act 520 s.33A; Third Schedule as replaced by P.U.(A) 49/2017" + (items ? " " + items : ""),
             "Akta 520 sek. 33A; Jadual Ketiga seperti diganti oleh P.U.(A) 49/2017" + (items ? " " + items.replace("items", "butiran").replace("item", "butiran") : ""));
  }

  function item(id, o) {
    return {
      id: id,
      task: o.task || null,          // task-cert items only: the task it covers
      name: o.name,                  // card, certificate or requirement
      who: o.who || null,
      issuedBy: o.issuedBy || null,
      duration: o.duration || null,  // course length, where the source gives it
      validFor: o.validFor || null,  // null = not published / not found
      status: o.status,
      basis: o.basis || null,        // short legal / guideline pointer
      check: o.check || null,        // what to confirm (source flagged CHECK / not found / sources disagree)
      condition: o.condition || null,// when it applies
      plantCf: o.plantCf || null,    // machine certificate of fitness note (P.U.(A) 99/2024)
      foreignOnly: !!o.foreignOnly
    };
  }

  /* ================================================================ 1. Everyone on site */
  var EVERYONE = [
    item("CIDB", {
      name: t("CIDB Green Card (construction personnel registration)", "Kad Hijau CIDB (pendaftaran personel binaan)"),
      who: t("Everyone on a construction site, age 16 and over", "Semua orang di tapak binaan, umur 16 tahun ke atas"),
      issuedBy: CIDB,
      duration: t("Needs SICW / eSICW first", "Perlu SICW / eSICW dahulu"),
      validFor: t("Malaysians 1 to 5 years. Renew from 60 days before expiry", "Warganegara 1 hingga 5 tahun. Boleh diperbaharui 60 hari sebelum tamat"),
      status: LAW,
      basis: t("Act 520 s.33(1), fine up to RM5,000", "Akta 520 sek. 33(1), denda sehingga RM5,000"),
      check: t("Check the card status in CIMS, not the date printed on the card.", "Semak status kad dalam CIMS, bukan tarikh pada kad.")
    }),
    item("CIDBFW", {
      name: t("CIDB Green Card for foreign workers", "Kad Hijau CIDB untuk pekerja asing"),
      who: t("Foreign workers on site", "Pekerja asing di tapak"),
      issuedBy: CIDB,
      validFor: t("Follows the work permit (PLKS)", "Mengikut permit kerja (PLKS)"),
      status: LAW,
      basis: t("Act 520 s.33(1)", "Akta 520 sek. 33(1)"),
      check: t("Check the card status in CIMS, not the date printed on the card.", "Semak status kad dalam CIMS, bukan tarikh pada kad."),
      foreignOnly: true
    }),
    item("FW", {
      name: t("Foreign worker: approval, work pass (PLKS) and FOMEMA medical", "Pekerja asing: kelulusan, pas kerja (PLKS) dan pemeriksaan FOMEMA"),
      who: t("Foreign workers", "Pekerja asing"),
      issuedBy: t("JTKSM, Immigration, FOMEMA", "JTKSM, Imigresen, FOMEMA"),
      validFor: t("PLKS per pass; FOMEMA yearly (reported)", "PLKS ikut pas; FOMEMA setiap tahun (dilaporkan)"),
      status: LAW,
      basis: t("Employment Act 1955 s.60K", "Akta Kerja 1955 sek. 60K"),
      check: t("FOMEMA interval reported, not confirmed. Check with FOMEMA / Immigration.", "Kekerapan FOMEMA dilaporkan, belum disahkan. Semak dengan FOMEMA / Imigresen."),
      foreignOnly: true
    }),
    item("INDUCT", {
      name: t("Site induction", "Taklimat induksi tapak"),
      who: t("Everyone", "Semua orang"),
      issuedBy: t("Principal contractor", "Kontraktor utama"),
      validFor: t("Per site", "Bagi setiap tapak"),
      status: LAW,
      basis: t("CDM 2024 reg 15(2)(e)(i), 17(2)(a)", "CDM 2024 per. 15(2)(e)(i), 17(2)(a)")
    }),
    item("SKILL", {
      name: t("CIDB skilled trade certificate (25 trades)", "Sijil kemahiran CIDB (25 tred)"),
      who: t("Anyone working in a Third Schedule trade", "Sesiapa yang bekerja dalam tred Jadual Ketiga"),
      issuedBy: CIDB,
      duration: t("By trade", "Ikut tred"),
      status: LAW,
      basis: t("Act 520 s.33A; Third Schedule as replaced by P.U.(A) 49/2017. The old 59-trade list no longer applies",
          "Akta 520 sek. 33A; Jadual Ketiga seperti diganti oleh P.U.(A) 49/2017. Senarai lama 59 tred tidak lagi terpakai"),
      check: t("Validity and any later change not confirmed. Task certificates below list the trades your hazards need.",
               "Tempoh sah dan pindaan terkini belum disahkan. Sijil tugas di bawah menyenaraikan tred bagi hazard anda.")
    }),
    item("SUPACC", {
      name: t("CIDB site supervisor accreditation", "Akreditasi penyelia tapak CIDB"),
      who: t("Anyone supervising construction work", "Sesiapa yang menyelia kerja binaan"),
      issuedBy: CIDB,
      status: LAW,
      basis: t("Act 520 s.33A(1), (5), (6)", "Akta 520 sek. 33A(1), (5), (6)"),
      check: CHK_VALID
    }),
    item("SSS", {
      name: t("Site Safety Supervisor (SSS)", "Penyelia Keselamatan Tapak (SSS)"),
      who: t("Principal contractor must appoint one", "Kontraktor utama mesti melantik seorang"),
      issuedBy: t("DOSH registers, NIOSH examines", "JKKP mendaftar, NIOSH memeriksa"),
      duration: t("10 days / 80 h (secondary source)", "10 hari / 80 jam (sumber sekunder)"),
      validFor: t("3 years under s.31D", "3 tahun di bawah sek. 31D"),
      status: LAW,
      basis: t("CDM 2024 reg 39. No contract value in the regulation", "CDM 2024 per. 39. Tiada nilai kontrak dalam peraturan"),
      check: t("Course hours not confirmed.", "Jam kursus belum disahkan.")
    }),
    item("SHO", {
      name: t("Safety and Health Officer (SHO)", "Pegawai Keselamatan dan Kesihatan (SHO)"),
      who: t("Construction contract over RM20 million", "Kontrak binaan melebihi RM20 juta"),
      issuedBy: t("DOSH register, NIOSH exam", "Daftar JKKP, peperiksaan NIOSH"),
      duration: t("3 years OSH experience (route 1)", "3 tahun pengalaman KKP (laluan 1)"),
      validFor: t("3 years, CEP yearly", "3 tahun, CEP setiap tahun"),
      status: LAW,
      basis: t("OSHA s.29; SHO Order 1997; SHO Regulations 1997", "AKKP sek. 29; Perintah SHO 1997; Peraturan SHO 1997"),
      condition: t("Needed if the contract is over RM20 million", "Diperlukan jika kontrak melebihi RM20 juta")
    }),
    item("OSHC", {
      name: t("OSH Coordinator (OSH-C)", "Penyelaras KKP (OSH-C)"),
      who: t("Workplaces with 5 or more workers and no SHO required", "Tempat kerja dengan 5 pekerja atau lebih dan tidak perlu SHO"),
      issuedBy: t("DOSH-registered training centre", "Pusat latihan berdaftar JKKP"),
      duration: t("3 days, 21 hours", "3 hari, 21 jam"),
      validFor: t("No expiry found", "Tiada tarikh tamat dijumpai"),
      status: st("law", "LAW (appointment)", "UNDANG-UNDANG (pelantikan)"),
      basis: t("OSHA s.29A. The SSS course counts (DOSH CDM FAQ Q36)", "AKKP sek. 29A. Kursus SSS diterima (Soalan Lazim CDM JKKP S36)"),
      condition: t("Needed if 5 or more workers and no SHO", "Diperlukan jika 5 pekerja atau lebih dan tiada SHO")
    }),
    item("SHC", {
      name: t("Safety and Health Committee training", "Latihan Jawatankuasa Keselamatan dan Kesihatan"),
      who: t("Committee members", "Ahli jawatankuasa"),
      issuedBy: EMPLOYER,
      validFor: t("None set", "Tiada ditetapkan"),
      status: LAW,
      basis: t("OSHA s.30; SHC Regulations 1996 reg 28, 29", "AKKP sek. 30; Peraturan Jawatankuasa Keselamatan dan Kesihatan 1996 per. 28, 29"),
      condition: t("Needed if 40 or more people on site", "Diperlukan jika 40 orang atau lebih di tapak")
    }),
    item("FIRSTAID", {
      name: t("First aider", "Pemberi pertolongan cemas"),
      who: t("Trained first aiders on every shift", "Pemberi pertolongan cemas terlatih bagi setiap syif"),
      issuedBy: t("Training body listed in the guideline (Appendix 1)", "Badan latihan dalam garis panduan (Lampiran 1)"),
      validFor: t("Retrain every 3 years", "Latihan semula setiap 3 tahun"),
      status: GUIDE,
      basis: t("DOSH First Aid Guidelines 2004 cl.4.1, 4.4", "Garis Panduan Pertolongan Cemas JKKP 2004 fasal 4.1, 4.4"),
      condition: t("Construction: 1 per shift if under 20 workers; 1 per 20 workers if 20 or more; over 400 workers: 2 per 150 plus a nurse or medical assistant",
                   "Binaan: 1 bagi setiap syif jika kurang 20 pekerja; 1 bagi setiap 20 pekerja jika 20 atau lebih; lebih 400 pekerja: 2 bagi setiap 150 serta jururawat atau pembantu perubatan")
    }),
    item("ERT", {
      name: t("Emergency arrangements, drill and ERT", "Pelan kecemasan, latihan kebakaran dan ERT"),
      who: t("Everyone covered", "Meliputi semua orang"),
      issuedBy: t("Contractor", "Kontraktor"),
      validFor: t("Test at suitable intervals", "Diuji pada sela masa yang sesuai"),
      status: st("law", "LAW (arrangement)", "UNDANG-UNDANG (pengaturan)"),
      basis: t("CDM 2024 reg 32. An ERT course is client practice or good practice", "CDM 2024 per. 32. Kursus ERT ialah amalan klien atau amalan baik")
    }),
    item("FIREEQ", {
      name: t("Fire equipment instruction", "Taklimat peralatan pemadam api"),
      who: t("Everyone on site", "Semua orang di tapak"),
      issuedBy: t("Contractor", "Kontraktor"),
      validFor: NOT_SET,
      status: LAW,
      basis: t("CDM 2024 reg 34(5), (6)", "CDM 2024 per. 34(5), (6)")
    }),
    item("TOOLBOX", {
      name: t("Toolbox meeting", "Taklimat toolbox"),
      who: t("Site workers", "Pekerja tapak"),
      issuedBy: EMPLOYER,
      validFor: NOT_SET,
      status: st("guideline", "GUIDELINE", "GARIS PANDUAN"),
      basis: t("Good evidence for OSHA s.15(2)(c)", "Bukti yang baik bagi AKKP sek. 15(2)(c)")
    }),
    item("PTW", {
      name: t("Permit to work: issuer and receiver", "Permit kerja: pengeluar dan penerima"),
      who: t("High-risk work", "Kerja berisiko tinggi"),
      issuedBy: t("Client or contractor permit system", "Sistem permit klien atau kontraktor"),
      validFor: t("Site rule", "Peraturan tapak"),
      status: CLIENT_IND,
      basis: t("No general PTW law found", "Tiada undang-undang am PTW dijumpai"),
      check: CHK_OLD
    }),
    item("CIDBSPE", {
      name: t("CIDB Special Permission to Enter", "Kebenaran Khas Masuk CIDB"),
      who: t("People without a green card who must go in", "Orang tanpa kad hijau yang perlu masuk"),
      issuedBy: CIDB,
      duration: t("14 working days, RM150 (as published)", "14 hari bekerja, RM150 (seperti diterbitkan)"),
      status: st("client", "CIDB SCHEME", "SKIM CIDB"),
      basis: t("CIDB registration page", "Laman pendaftaran CIDB"),
      condition: t("Only for visitors or others without a CIDB card", "Hanya untuk pelawat atau orang lain tanpa kad CIDB")
    }),
    item("SHASSIC", {
      name: t("SHASSIC (project safety assessment)", "SHASSIC (penilaian keselamatan projek)"),
      who: t("The project, not a worker card", "Projek, bukan kad pekerja"),
      issuedBy: CIDB,
      validFor: t("Per project", "Bagi setiap projek"),
      status: st("client", "CLIENT / CIDB SCHEME", "KLIEN / SKIM CIDB"),
      basis: t("CIS 10:2020. No Act section making it compulsory was found", "CIS 10:2020. Tiada seksyen Akta yang mewajibkannya dijumpai"),
      check: t("Claims that it is needed over RM20 million come from a blog. Check your contract.",
               "Dakwaan ia wajib melebihi RM20 juta datang daripada blog. Semak kontrak anda."),
      condition: t("If the client or contract asks for it", "Jika klien atau kontrak memintanya")
    })
  ];

  /* ================================================================ 2. Task certificates (by source code) */
  var TASKS = [
    item("WAH", {
      task: t("Work at height (roof, edge, ladder, harness)", "Kerja di tempat tinggi (bumbung, tepi, tangga, abah-abah)"),
      name: t("WAH training. Common card: NIOSH Working Safely at Height (2 days, exam)", "Latihan WAH. Kad biasa: NIOSH Working Safely at Height (2 hari, peperiksaan)"),
      who: t("Everyone who can fall, plus the supervisor", "Semua yang boleh jatuh, serta penyelia"),
      issuedBy: t("NIOSH or a client-accepted provider", "NIOSH atau penyedia yang diterima klien"),
      validFor: t("NIOSH 3 years (reported)", "NIOSH 3 tahun (dilaporkan)"),
      status: LAW_DUTY_CARD,
      basis: t("OSHA 1994 s.15(2)(c); CDM 2024 reg 17(1)(e). DOSH Falls 2007 asks for training but names no card",
               "AKKP 1994 sek. 15(2)(c); CDM 2024 per. 17(1)(e). Garis Panduan Kejatuhan JKKP 2007 minta latihan tetapi tiada kad dinamakan"),
      check: t("Validity reported, not confirmed. Check whether WAH Regulations have been gazetted.", "Tempoh sah dilaporkan, belum disahkan. Semak sama ada Peraturan WAH sudah diwartakan.")
    }),
    item("HARNESS", {
      task: t("Harness, lifeline, anchor", "Abah-abah, talian hayat, titik sauh"),
      name: t("Harness user training. Lifeline installed by trained people, anchor checked by a competent person",
              "Latihan pengguna abah-abah. Talian hayat dipasang oleh orang terlatih, titik sauh diperiksa oleh orang kompeten"),
      who: t("Wearer, installer, checker", "Pemakai, pemasang, pemeriksa"),
      issuedBy: t("Not named in law", "Tidak dinamakan dalam undang-undang"),
      validFor: t("Not stated", "Tidak dinyatakan"),
      status: GUIDE,
      basis: t("DOSH Falls 2007; OSHA s.15", "Garis Panduan Kejatuhan JKKP 2007; AKKP sek. 15")
    }),
    item("ROPE", {
      task: t("Rope access", "Akses tali"),
      name: t("IRATA Level 1, 2 or 3 (or SPRAT). At least two trained operatives, rescue ready", "IRATA Tahap 1, 2 atau 3 (atau SPRAT). Sekurang-kurangnya dua operator terlatih, sedia untuk menyelamat"),
      who: t("Technician, supervisor", "Juruteknik, penyelia"),
      issuedBy: same("IRATA / SPRAT"),
      validFor: t("IRATA 3 years. SPRAT 3 years (reported)", "IRATA 3 tahun. SPRAT 3 tahun (dilaporkan)"),
      status: CLIENT_IND,
      basis: t("Not named in Malaysian law. DOSH Falls 2007 asks for trained operatives and rescue", "Tidak dinamakan dalam undang-undang Malaysia. Garis Panduan Kejatuhan JKKP 2007 minta operator terlatih dan pelan menyelamat"),
      check: t("SPRAT validity not confirmed.", "Tempoh sah SPRAT belum disahkan.")
    }),
    item("SCAFF", {
      task: t("Scaffold erecting, altering, dismantling", "Memasang, mengubah, membuka perancah"),
      name: t("Pemasang Perancah training certificate: Asas, Pertengahan or Tertinggi (old name: Pengendali Perancah)",
              "Sijil latihan Pemasang Perancah: Asas, Pertengahan atau Tertinggi (nama lama: Pengendali Perancah)"),
      who: t("Scaffolder", "Pemasang perancah"),
      issuedBy: t("DOSH-registered training provider. No longer a DOSH competent person; MyKKP registration stopped",
                  "Penyedia latihan berdaftar JKKP. Bukan lagi orang kompeten JKKP; pendaftaran MyKKP dihentikan"),
      status: GUIDE,
      basis: t("DOSH DG letter July 2024 and DOSH FAQ; CDM reg 17(1)(e)", "Surat KP JKKP Julai 2024 dan Soalan Lazim JKKP; CDM per. 17(1)(e)"),
      check: t("Certificate expiry not confirmed.", "Tarikh tamat sijil belum disahkan.")
    }),
    item("SCAFF2", {
      task: t("Scaffold (construction trade)", "Perancah (tred binaan)"),
      name: t("CIDB skilled certificate: Scaffolder", "Sijil kemahiran CIDB: Pemasang Perancah"),
      who: t("Scaffolder", "Pemasang perancah"),
      issuedBy: CIDB,
      status: LAW,
      basis: third(""),
      check: CHK_VALID
    }),
    item("SCAFFI", {
      task: t("Scaffold supervisor / inspector", "Penyelia / pemeriksa perancah"),
      name: t("Appointed by the employer. Holders under the old rules can carry on until the WAH Regulations come out",
              "Dilantik oleh majikan. Pemegang di bawah peraturan lama boleh meneruskan sehingga Peraturan WAH dikeluarkan"),
      who: t("Supervisor, inspector", "Penyelia, pemeriksa"),
      issuedBy: t("Employer appoints", "Majikan melantik"),
      status: GUIDE,
      basis: t("DOSH transition FAQ B-3", "Soalan Lazim peralihan JKKP B-3")
    }),
    item("MAT", {
      task: t("Mobile scaffold tower", "Menara perancah bergerak"),
      name: t("Trained user. DOSH points to PASMA user level (manager level for supervisors)", "Pengguna terlatih. JKKP merujuk tahap pengguna PASMA (tahap pengurus untuk penyelia)"),
      who: t("Erector, user, supervisor", "Pemasang, pengguna, penyelia"),
      issuedBy: t("PASMA or equivalent", "PASMA atau setara"),
      status: GUIDE,
      basis: t("DOSH Mobile Access Tower Guidance 2023 paras 40 to 41", "Panduan Menara Akses Bergerak JKKP 2023 perenggan 40 hingga 41"),
      check: CHK_VALID
    }),
    item("MEWP", {
      task: t("MEWP / skylift / boom lift", "MEWP / skylift / boom lift"),
      name: t("Operator trained on that type of machine, plus familiarisation. IPAF PAL Card is common", "Operator terlatih bagi jenis mesin itu, serta pengenalan mesin. Kad IPAF PAL biasa digunakan"),
      who: OPER,
      issuedBy: t("Employer or IPAF centre", "Majikan atau pusat IPAF"),
      validFor: t("IPAF 5 years (reported)", "IPAF 5 tahun (dilaporkan)"),
      status: LAW_DUTY_CARD,
      basis: t("OSHA 1994 s.15(2)(c); CDM 2024 reg 17(1)(e). No DOSH licence", "AKKP 1994 sek. 15(2)(c); CDM 2024 per. 17(1)(e). Tiada lesen JKKP"),
      check: t("IPAF validity not confirmed.", "Tempoh sah IPAF belum disahkan."),
      plantCf: t("Machine needs a CF, 15 months (P.U.(A) 99/2024 reg 2, 3(c), 5(6))", "Mesin perlu PMA, 15 bulan (P.U.(A) 99/2024 per. 2, 3(c), 5(6))")
    }),
    item("GONDOLA", {
      task: t("Gondola / suspended access", "Gondola / akses tergantung"),
      name: t("User trained on the equipment. Machine examined every 3 months by a Qualified Person (OYB)", "Pengguna terlatih pada peralatan. Mesin diperiksa setiap 3 bulan oleh Orang Yang Berkelayakan (OYB)"),
      who: t("User, examiner", "Pengguna, pemeriksa"),
      issuedBy: t("Employer; OYB on the DOSH register", "Majikan; OYB dalam daftar JKKP"),
      validFor: t("OYB registration 3 years", "Pendaftaran OYB 3 tahun"),
      status: LAW,
      basis: t("P.U.(A) 99/2024 reg 8(2), 14; OSHA s.31B, 31D", "P.U.(A) 99/2024 per. 8(2), 14; AKKP sek. 31B, 31D"),
      plantCf: t("Machine needs a CF, 15 months, plus a 3-monthly examination by an OYB (reg 8, 14)", "Mesin perlu PMA, 15 bulan, serta pemeriksaan 3 bulan sekali oleh OYB (per. 8, 14)")
    }),
    item("EXC", {
      task: t("Excavation, trench", "Pengorekan, parit"),
      name: t("Designated person checks: each shift, after any event, after any fall of material", "Pemeriksaan oleh orang yang dilantik: setiap syif, selepas sebarang kejadian, selepas bahan runtuh"),
      who: t("Person appointed by the contractor", "Orang yang dilantik oleh kontraktor"),
      issuedBy: t("Contractor appoints", "Kontraktor melantik"),
      status: LAW_ROLE,
      basis: t("CDM 2024 reg 24, 26", "CDM 2024 per. 24, 26"),
      check: t("No course found. The law points to s.31A training but no order was found.", "Tiada kursus dijumpai. Undang-undang merujuk latihan sek. 31A tetapi tiada perintah dijumpai.")
    }),
    item("COFFER", {
      task: t("Cofferdam, caisson", "Empangan koffer, kaison"),
      name: t("Designated person checks each shift and after events", "Pemeriksaan oleh orang yang dilantik setiap syif dan selepas kejadian"),
      who: t("Person appointed by the contractor", "Orang yang dilantik oleh kontraktor"),
      issuedBy: t("Contractor appoints", "Kontraktor melantik"),
      status: LAW_ROLE,
      basis: t("CDM 2024 reg 25, 26", "CDM 2024 per. 25, 26"),
      check: t("No course found, same as excavation.", "Tiada kursus dijumpai, sama seperti pengorekan.")
    }),
    item("PLANT", {
      task: t("Excavator, backhoe, piling rig, other plant", "Jengkaut, backhoe, rig cerucuk, loji lain"),
      name: t("CIDB skilled certificate: Plant operator (excavator and piling rig placed here on our reading of the schedule)", "Sijil kemahiran CIDB: Operator loji (jengkaut dan rig cerucuk diletakkan di sini mengikut tafsiran kami)"),
      who: t("Operator on construction", "Operator di tapak binaan"),
      issuedBy: CIDB,
      status: LAW,
      basis: t("Act 520 s.33A; Third Schedule as replaced by P.U.(A) 49/2017 item 13. No DOSH operator licence", "Akta 520 sek. 33A; Jadual Ketiga seperti diganti oleh P.U.(A) 49/2017 butiran 13. Tiada lesen operator JKKP"),
      check: t("Which machines count is not confirmed. Ask CIDB.", "Mesin yang termasuk belum disahkan. Tanya CIDB."),
      plantCf: t("No CF for excavator, backhoe, crawler piling rig or ground drilling rig (P.U.(A) 99/2024 Third Schedule items 1 to 3)", "Tiada PMA untuk jengkaut, backhoe, rig cerucuk berantai atau rig gerudi tanah (P.U.(A) 99/2024 Jadual Ketiga butiran 1 hingga 3)")
    }),
    item("FORK", {
      task: t("Forklift", "Forklift"),
      name: t("Training and written authority. Common card: NIOSH Safe Handling of Forklift Truck (2 days)", "Latihan dan kebenaran bertulis. Kad biasa: NIOSH Safe Handling of Forklift Truck (2 hari)"),
      who: OPER,
      issuedBy: EMP_NIOSH,
      status: LAW_DUTY_CARD,
      basis: t("OSHA s.15(2)(c). No CF and no DOSH licence (P.U.(A) 99/2024 Third Schedule)", "AKKP sek. 15(2)(c). Tiada PMA dan tiada lesen JKKP (P.U.(A) 99/2024 Jadual Ketiga)"),
      check: t("Validity not confirmed. A JPJ licence is needed if driven on a public road.", "Tempoh sah belum disahkan. Lesen JPJ diperlukan jika dipandu di jalan awam.")
    }),
    item("CS", {
      task: t("Confined space: entrant and standby", "Ruang terkurung: pemasuk dan orang bersedia"),
      name: t("AESP: Authorised Entrant and Standby Person", "AESP: Pemasuk Sah dan Orang Bersedia"),
      who: t("Every entrant and every standby person", "Setiap pemasuk dan setiap orang bersedia"),
      issuedBy: t("NIOSH or a DOSH-registered provider, pass the exam", "NIOSH atau penyedia berdaftar JKKP, lulus peperiksaan"),
      validFor: t("Refresher every 2 years", "Kursus ulangan setiap 2 tahun"),
      status: GUIDE,
      basis: t("ICOP Safe Working in a Confined Space 2010 cl.4.2.8, 12.3.1, 12.4", "Tataamalan Industri Ruang Terkurung 2010 fasal 4.2.8, 12.3.1, 12.4")
    }),
    item("CSG", {
      task: t("Confined space: gas test and entry supervisor", "Ruang terkurung: penguji gas dan penyelia kemasukan"),
      name: t("AGTES: Authorised Gas Tester and Entry Supervisor. DOSH registered, tied to one employer", "AGTES: Penguji Gas Bertauliah dan Penyelia Kemasukan. Berdaftar dengan JKKP, terikat kepada satu majikan"),
      who: t("Gas tester, entry supervisor", "Penguji gas, penyelia kemasukan"),
      issuedBy: t("NIOSH / provider, then the DOSH register", "NIOSH / penyedia, kemudian daftar JKKP"),
      validFor: t("Refresher every 2 years. Registration 3 years (s.31D), but sources disagree", "Kursus ulangan setiap 2 tahun. Pendaftaran 3 tahun (sek. 31D), tetapi sumber bercanggah"),
      status: st("law", "LAW (registered competent person)", "UNDANG-UNDANG (orang kompeten berdaftar)"),
      basis: t("OSHA s.31B, 31C, 31D; ICOP 12.3.2", "AKKP sek. 31B, 31C, 31D; Tataamalan 12.3.2"),
      check: t("Registration period: sources disagree. Check with DOSH.", "Tempoh pendaftaran: sumber bercanggah. Semak dengan JKKP.")
    }),
    item("CSF", {
      task: t("Confined space: fitness", "Ruang terkurung: kecergasan"),
      name: t("Health fitness certificate for the entrant", "Sijil kecergasan kesihatan untuk pemasuk"),
      who: t("Every entrant", "Setiap pemasuk"),
      issuedBy: t("Occupational Health Doctor", "Doktor Kesihatan Pekerjaan"),
      validFor: t("2 years", "2 tahun"),
      status: GUIDE,
      basis: t("ICOP 2010 cl.11.3", "Tataamalan 2010 fasal 11.3")
    }),
    item("CRANE", {
      task: t("Mobile, crawler or tower crane", "Kren bergerak, kren rantai atau kren menara"),
      name: t("Crane Operator, DOSH competent person, for that crane type (tower / mobile wheeled / crawler)", "Operator Kren, orang kompeten JKKP, bagi jenis kren itu (menara / beroda / rantai)"),
      who: OPER,
      issuedBy: DOSH_REG,
      validFor: t("3 years", "3 tahun"),
      status: LAW,
      basis: t("P.U.(A) 99/2024 reg 15; OSHA s.31B to 31D", "P.U.(A) 99/2024 per. 15; AKKP sek. 31B hingga 31D"),
      check: t("The DOSH crane page still says 2 years (out of date). Check the operator on the DOSH register.", "Laman kren JKKP masih menyatakan 2 tahun (lapuk). Semak operator dalam daftar JKKP."),
      plantCf: t("Crane needs a CF, 15 months (P.U.(A) 99/2024 reg 5(6), 15; OSHA s.27D)", "Kren perlu PMA, 15 bulan (P.U.(A) 99/2024 per. 5(6), 15; AKKP sek. 27D)")
    }),
    item("CRANE2", {
      task: t("Crane on construction", "Kren di tapak binaan"),
      name: t("CIDB skilled certificate: Crane operator (on top of the DOSH one)", "Sijil kemahiran CIDB: Operator kren (selain sijil JKKP)"),
      who: OPER,
      issuedBy: CIDB,
      status: LAW,
      basis: third("item 14"),
      check: CHK_VALID
    }),
    item("LORRYC", {
      task: t("Lorry crane / HIAB", "Kren lori / HIAB"),
      name: t("To be safe, use a DOSH-registered mobile crane operator", "Untuk selamat, gunakan operator kren bergerak berdaftar JKKP"),
      who: OPER,
      issuedBy: DOSH_REG,
      validFor: t("3 years", "3 tahun"),
      status: st("unsettled", "NOT SETTLED for knuckle boom", "BELUM MUKTAMAD untuk knuckle boom"),
      basis: t("P.U.(A) 99/2024 reg 2", "P.U.(A) 99/2024 per. 2"),
      check: t("Ask DOSH.", "Tanya JKKP."),
      plantCf: t("CF depends on lattice, telescopic or knuckle boom. Ask DOSH (reg 2)", "PMA bergantung pada boom kekisi, teleskopik atau knuckle. Tanya JKKP (per. 2)")
    }),
    item("RIG", {
      task: t("Rigging and slinging", "Rigging dan slinging"),
      name: t("CIDB skilled certificate: Slinger and rigger. NIOSH Basic Rigging and Slinging (2 days) is common", "Sijil kemahiran CIDB: Slinger dan rigger. NIOSH Basic Rigging and Slinging (2 hari) biasa digunakan"),
      who: t("Rigger", "Rigger"),
      issuedBy: t("CIDB; NIOSH", "CIDB; NIOSH"),
      status: LAW_CIDB,
      basis: third("item 17"),
      check: CHK_VALID
    }),
    item("SIG", {
      task: t("Signalman", "Pemberi isyarat"),
      name: t("Trained, competent signalman. NIOSH Signalman (2 days) is common", "Pemberi isyarat terlatih dan kompeten. NIOSH Signalman (2 hari) biasa digunakan"),
      who: t("Signalman", "Pemberi isyarat"),
      issuedBy: EMP_NIOSH,
      status: GUIDE,
      basis: t("No DOSH register for signalmen", "Tiada daftar JKKP untuk pemberi isyarat"),
      check: CHK_VALID
    }),
    item("LSUP", {
      task: t("Lifting supervisor", "Penyelia pengangkatan"),
      name: t("Competent and able to stop the lift. NIOSH Lifting Supervisor (3 days) is common", "Kompeten dan boleh menghentikan pengangkatan. NIOSH Lifting Supervisor (3 hari) biasa digunakan"),
      who: t("Lifting supervisor", "Penyelia pengangkatan"),
      issuedBy: EMP_NIOSH,
      status: GUIDE,
      basis: t("No DOSH register. The lifting plan itself is LAW (reg 15(2))", "Tiada daftar JKKP. Pelan pengangkatan itu sendiri ialah UNDANG-UNDANG (per. 15(2))"),
      check: CHK_VALID
    }),
    item("OH", {
      task: t("Overhead crane, chain block", "Kren atas, blok rantai"),
      name: t("Train and authorise the user", "Latih dan beri kebenaran kepada pengguna"),
      who: t("User", "Pengguna"),
      issuedBy: EMPLOYER,
      status: LAW_DUTY,
      basis: t("OSHA s.15(2)(c); lifting tackle P.U.(A) 99/2024 reg 16", "AKKP sek. 15(2)(c); alat pengangkat P.U.(A) 99/2024 per. 16"),
      plantCf: t("Manual chain block: no CF, but it must be sound (reg 16, 21(b))", "Blok rantai manual: tiada PMA, tetapi mesti dalam keadaan baik (per. 16, 21(b))")
    }),
    item("DEMO", {
      task: t("Demolition, dismantling", "Perobohan, pembukaan"),
      name: t("No DOSH certificate. Written arrangement, worker competence recorded", "Tiada sijil JKKP. Pengaturan bertulis, kecekapan pekerja direkodkan"),
      who: t("Contractor, workers", "Kontraktor, pekerja"),
      issuedBy: t("Contractor", "Kontraktor"),
      status: st("law", "LAW (written plan)", "UNDANG-UNDANG (pelan bertulis)"),
      basis: t("CDM 2024 reg 22", "CDM 2024 per. 22")
    }),
    item("FORM", {
      task: t("Formwork, falsework", "Acuan, kerja palsu"),
      name: t("CIDB skilled certificate: Formwork system installer or Carpenter", "Sijil kemahiran CIDB: Pemasang sistem acuan atau Tukang kayu"),
      who: INSTALLER,
      issuedBy: CIDB,
      status: LAW,
      basis: third("items 8, 20"),
      check: CHK_VALID
    }),
    item("ROOFT", {
      task: t("Roof truss", "Kekuda bumbung"),
      name: t("CIDB skilled certificate: Roof truss installer", "Sijil kemahiran CIDB: Pemasang kekuda bumbung"),
      who: INSTALLER,
      issuedBy: CIDB,
      status: LAW,
      basis: third("item 6"),
      check: CHK_VALID
    }),
    item("BLAST", {
      task: t("Explosives", "Bahan letupan"),
      name: t("PDRM permit to handle; JMG shotfirer competency", "Permit PDRM untuk mengendali; kecekapan juru letup JMG"),
      who: t("User, shotfirer", "Pengguna, juru letup"),
      issuedBy: same("PDRM, JMG"),
      status: LAW,
      basis: t("Explosives Act 1957; CDM 2024 reg 23. From a DOSH bulletin 2015", "Akta Bahan Letupan 1957; CDM 2024 per. 23. Daripada buletin JKKP 2015"),
      check: t("Licence name and validity not confirmed.", "Nama lesen dan tempoh sah belum disahkan.")
    }),
    item("DIVE", {
      task: t("Diving", "Selaman"),
      name: t("No DOSH licence or code found. Use IMCA-recognised diver and supervisor certificates", "Tiada lesen atau kod JKKP dijumpai. Gunakan sijil penyelam dan penyelia yang diiktiraf IMCA"),
      who: t("Diver, supervisor", "Penyelam, penyelia"),
      issuedBy: t("IMCA schools", "Sekolah IMCA"),
      status: CLIENT_IND,
      basis: t("OSHA s.15(2)(c); CDM reg 13", "AKKP sek. 15(2)(c); CDM per. 13"),
      check: t("Port rules and Marine Department not checked.", "Peraturan pelabuhan dan Jabatan Laut belum disemak.")
    }),
    item("ELW", {
      task: t("Electrical, LV wiring", "Elektrik, pendawaian voltan rendah"),
      name: t("Wireman PW1 to PW6 (PW2 / PW4 / PW6 for testing)", "Pendawai PW1 hingga PW6 (PW2 / PW4 / PW6 untuk ujian)"),
      who: t("Wireman", "Pendawai"),
      issuedBy: ST,
      validFor: ST_REG,
      status: LAW,
      basis: t("P.U.(A) 38/1994; class names from Arahan/ST/No.12/2026", "P.U.(A) 38/1994; nama kelas daripada Arahan/ST/No.12/2026")
    }),
    item("ELC", {
      task: t("Electrical, switching and operating LV / MV", "Elektrik, pensuisan dan pengendalian voltan rendah / sederhana"),
      name: t("Chargeman A0, A1, A4-2, A4-1, A4 (LV); B0-2, B0-1, B0, B1, B4 (11 / 33 kV)", "Penjaga Jentera A0, A1, A4-2, A4-1, A4 (VR); B0-2, B0-1, B0, B1, B4 (11 / 33 kV)"),
      who: t("Chargeman", "Penjaga jentera"),
      issuedBy: ST,
      validFor: ST_REG,
      status: LAW,
      basis: t("P.U.(A) 38/1994; Arahan/ST/No.12/2026", "P.U.(A) 38/1994; Arahan/ST/No.12/2026")
    }),
    item("ELJ", {
      task: t("Cable jointing and termination", "Penyambungan dan penamatan kabel"),
      name: t("Cable Jointer PK1 to PK6", "Penyambung Kabel PK1 hingga PK6"),
      who: t("Jointer", "Penyambung kabel"),
      issuedBy: ST,
      validFor: ST_REG,
      status: LAW,
      basis: t("P.U.(A) 38/1994 reg 23, 51; Arahan/ST/No.12/2026", "P.U.(A) 38/1994 per. 23, 51; Arahan/ST/No.12/2026")
    }),
    item("ELM", {
      task: t("Electrical repair, maintenance, isolation", "Pembaikan, penyelenggaraan, pengasingan elektrik"),
      name: t("Competent person, or work under their control. Written instruction, lock off", "Orang kompeten, atau bekerja di bawah kawalannya. Arahan bertulis, kunci asing"),
      who: t("Anyone working on the installation", "Sesiapa yang bekerja pada pepasangan"),
      issuedBy: ST,
      validFor: t("As the role", "Mengikut peranan"),
      status: LAW,
      basis: t("P.U.(A) 38/1994 reg 111 to 113", "P.U.(A) 38/1994 per. 111 hingga 113")
    }),
    item("ELCIDB", {
      task: t("Electrical trade on construction", "Tred elektrik di tapak binaan"),
      name: t("CIDB skilled certificate: Wireman, Chargeman or Cable jointer (on top of ST)", "Sijil kemahiran CIDB: Pendawai, Penjaga jentera atau Penyambung kabel (selain ST)"),
      who: t("Trade worker", "Pekerja tred"),
      issuedBy: CIDB,
      status: LAW,
      basis: third("items 11, 15, 16"),
      check: CHK_VALID
    }),
    item("SOLD", {
      task: t("Solar PV design", "Reka bentuk solar PV"),
      name: t("SEDA Qualified Person plus ST competent person", "Orang Berkelayakan SEDA serta orang kompeten ST"),
      who: t("Designer", "Pereka bentuk"),
      issuedBy: same("SEDA, ST"),
      validFor: t("SEDA: 8 hours CDP a year", "SEDA: 8 jam CDP setahun"),
      status: st("guideline", "DOSH / ST GUIDELINE", "GARIS PANDUAN JKKP / ST"),
      basis: t("GP/ST/No.60/2025, in force 1.1.2026, Peninsular", "GP/ST/No.60/2025, berkuat kuasa 1.1.2026, Semenanjung"),
      check: t("2026 CDP rule not confirmed.", "Peraturan CDP 2026 belum disahkan.")
    }),
    item("SOLI", {
      task: t("Solar PV install, testing and commissioning", "Pemasangan, ujian dan pentauliahan solar PV"),
      name: t("ST competent person and ST registered contractor. The SEDA course for wireman / chargeman is extra", "Orang kompeten ST dan kontraktor berdaftar ST. Kursus SEDA untuk pendawai / penjaga jentera ialah tambahan"),
      who: INSTALLER,
      issuedBy: same("ST, SEDA"),
      validFor: ST_REG,
      status: LAW,
      basis: t("Act 447; P.U.(A) 38/1994; GP/ST/No.60/2025", "Akta 447; P.U.(A) 38/1994; GP/ST/No.60/2025")
    }),
    item("WELD", {
      task: t("Welding", "Kimpalan"),
      name: t("CIDB skilled certificate: Welder Level 1 to 3. Coded welder (ASME IX, AWS) if the job spec asks", "Sijil kemahiran CIDB: Pengimpal Tahap 1 hingga 3. Pengimpal berkod (ASME IX, AWS) jika spesifikasi kerja meminta"),
      who: t("Welder", "Pengimpal"),
      issuedBy: t("CIDB; test body", "CIDB; badan ujian"),
      status: st("law", "LAW (CIDB). Code is contract", "UNDANG-UNDANG (CIDB). Kod ikut kontrak"),
      basis: third("item 21"),
      check: CHK_VALID
    }),
    item("HOT", {
      task: t("Hot work, fire watch", "Kerja panas, pengawas kebakaran"),
      name: t("Hot work and fire watch training. No statutory card found", "Latihan kerja panas dan pengawas kebakaran. Tiada kad berkanun dijumpai"),
      who: t("Fire watch, permit issuer", "Pengawas kebakaran, pengeluar permit"),
      issuedBy: t("In-house, NIOSH, Bomba provider", "Dalaman, NIOSH, penyedia Bomba"),
      status: CLIENT_IND,
      basis: t("OSHA s.15(2)(c); CDM 2024 reg 34(5), (6): fire-risk work only if instructed", "AKKP sek. 15(2)(c); CDM 2024 per. 34(5), (6): kerja berisiko kebakaran hanya jika diarahkan"),
      check: CHK_OLD
    }),
    item("GASP", {
      task: t("Gas pipe work", "Kerja paip gas"),
      name: t("Gas competent person: Gas Fitter I to III, Supervisor, Engineer", "Orang kompeten gas: Pemasang Gas I hingga III, Penyelia, Jurutera"),
      who: t("Gas contractor staff", "Kakitangan kontraktor gas"),
      issuedBy: ST,
      validFor: t("12 months", "12 bulan"),
      status: LAW,
      basis: t("Gas Supply Act 1993 s.35; Gas Supply Regulations 1997 reg 21", "Akta Bekalan Gas 1993 sek. 35; Peraturan Bekalan Gas 1997 per. 21")
    }),
    item("CHEM", {
      task: t("Chemical use", "Penggunaan bahan kimia"),
      name: t("Workers trained and recorded. CHRA by a DOSH-registered assessor", "Pekerja dilatih dan direkodkan. CHRA oleh penaksir berdaftar JKKP"),
      who: t("Exposed workers; assessor", "Pekerja terdedah; penaksir"),
      issuedBy: EMP_DOSH,
      validFor: t("Training every 2 years; assessor 3 years", "Latihan setiap 2 tahun; penaksir 3 tahun"),
      status: LAW,
      basis: t("USECHH 2000 reg 11, 22; OSHA s.31D", "USECHH 2000 per. 11, 22; AKKP sek. 31D")
    }),
    item("HYG", {
      task: t("Chemical / dust monitoring", "Pemantauan bahan kimia / habuk"),
      name: t("Hygiene Technician; Occupational Health Doctor where health surveillance is needed", "Juruteknik Higien; Doktor Kesihatan Pekerjaan jika pengawasan kesihatan diperlukan"),
      who: t("Technician, doctor", "Juruteknik, doktor"),
      issuedBy: DOSH_REG,
      validFor: t("3 years", "3 tahun"),
      status: LAW,
      basis: t("USECHH reg 26, 27", "USECHH per. 26, 27")
    }),
    item("NOISE", {
      task: t("Noisy work", "Kerja bising"),
      name: t("Yearly noise and hearing protector training if over-exposed. Noise risk assessor; audiometry at an approved centre", "Latihan bising dan pelindung pendengaran setiap tahun jika terlebih dedah. Penaksir risiko bising; audiometri di pusat yang diluluskan"),
      who: t("Exposed workers", "Pekerja terdedah"),
      issuedBy: EMP_DOSH,
      validFor: t("Training yearly; assessor 3 years", "Latihan setiap tahun; penaksir 3 tahun"),
      status: LAW,
      basis: t("P.U.(A) 60/2019 reg 4, 5, 9", "P.U.(A) 60/2019 per. 4, 5, 9"),
      condition: t("If workers are over-exposed to noise", "Jika pekerja terlebih dedah kepada bising")
    }),
    item("ASB", {
      task: t("Asbestos removal", "Penyingkiran asbestos"),
      name: t("Trained removal worker with a medical record. CHRA. DOSH documents 2 weeks before site preparation; notify 3 days before work", "Pekerja penyingkiran terlatih dengan rekod perubatan. CHRA. Dokumen kepada JKKP 2 minggu sebelum persediaan tapak; maklumkan 3 hari sebelum kerja"),
      who: t("Workers, contractor", "Pekerja, kontraktor"),
      issuedBy: EMP_DOSH,
      validFor: t("Training every 2 years", "Latihan setiap 2 tahun"),
      status: st("law", "LAW (CHRA) and DOSH GUIDELINE", "UNDANG-UNDANG (CHRA) dan GARIS PANDUAN JKKP"),
      basis: t("USECHH reg 11; DOSH Asbestos Removal Guidelines 2017", "USECHH per. 11; Garis Panduan Penyingkiran Asbestos JKKP 2017")
    }),
    item("SW", {
      task: t("Scheduled waste", "Buangan terjadual"),
      name: t("Competent person (CePSWaM). Waste handlers trained", "Orang kompeten (CePSWaM). Pengendali buangan dilatih"),
      who: t("Competent person, handlers", "Orang kompeten, pengendali"),
      issuedBy: t("DOE / EiMAS", "JAS / EiMAS"),
      status: LAW,
      basis: t("EQA s.49A; EQ (Scheduled Wastes) Regulations 2005 reg 15", "AKAS sek. 49A; Peraturan KAS (Buangan Terjadual) 2005 per. 15"),
      check: t("s.49A text not read. Confirm with DOE.", "Teks sek. 49A belum dibaca. Sahkan dengan JAS.")
    }),
    item("PEST", {
      task: t("Termite, pesticide, fogging", "Anai-anai, racun perosak, pengasapan"),
      name: t("Pest Control Operator licence; Pesticide Applicator licence holder must be present for termite, commercial and public health jobs", "Lesen Pengendali Kawalan Perosak; pemegang lesen Pengguna Racun Perosak mesti hadir untuk kerja anai-anai, komersial dan kesihatan awam"),
      who: t("Company, applicator", "Syarikat, pengguna racun"),
      issuedBy: t("Pesticides Board (DOA)", "Lembaga Racun Makhluk Perosak (DOA)"),
      validFor: t("2 years", "2 tahun"),
      status: LAW,
      basis: t("Pesticides (PCO) Rules 2004 [P.U.(A) 70/2004]. Your own construction site is not exempt", "Kaedah-Kaedah Racun Makhluk Perosak (PCO) 2004 [P.U.(A) 70/2004]. Tapak binaan sendiri tidak dikecualikan"),
      check: t("Based on the 2004 text; later changes not checked.", "Berdasarkan teks 2004; pindaan terkini belum disemak.")
    }),
    item("BOIL", {
      task: t("Steam boiler", "Dandang stim"),
      name: t("Steam Boiler Operator G1 / G2; engineer by heating surface size", "Operator Dandang Stim G1 / G2; jurutera ikut saiz permukaan pemanasan"),
      who: t("Operator, engineer", "Operator, jurutera"),
      issuedBy: DOSH_REG,
      validFor: t("3 years", "3 tahun"),
      status: LAW,
      basis: t("P.U.(A) 99/2024 reg 12, Twelfth Schedule", "P.U.(A) 99/2024 per. 12, Jadual Kedua Belas"),
      plantCf: t("Boiler needs a CF, 15 months, plus a registered operator (reg 3(a), 12)", "Dandang perlu PMA, 15 bulan, serta operator berdaftar (per. 3(a), 12)")
    }),
    item("HYDRO", {
      task: t("Pressure / hydro test", "Ujian tekanan / hidro"),
      name: t("Competent person supervises the test of repaired CF plant. Other pipes: in-house training", "Orang kompeten menyelia ujian loji PMA yang dibaiki. Paip lain: latihan dalaman"),
      who: t("Supervisor, crew", "Penyelia, krew"),
      issuedBy: t("DOSH; employer", "JKKP; majikan"),
      validFor: t("3 years (DOSH)", "3 tahun (JKKP)"),
      status: st("law", "LAW (CF plant only)", "UNDANG-UNDANG (loji PMA sahaja)"),
      basis: t("P.U.(A) 99/2024 reg 9(3)", "P.U.(A) 99/2024 per. 9(3)"),
      plantCf: t("Pressure vessel (air receiver, compressor) needs a CF, 15 months, unless listed in the Second Schedule (reg 3(b), 21(a))", "Bekas tekanan (penerima udara, pemampat) perlu PMA, 15 bulan, kecuali tersenarai dalam Jadual Kedua (per. 3(b), 21(a))")
    }),
    item("HOTT", {
      task: t("Hot tapping", "Hot tapping"),
      name: t("No Malaysian card found. Trained operator, coded welder, client approval", "Tiada kad Malaysia dijumpai. Operator terlatih, pengimpal berkod, kelulusan klien"),
      who: t("Crew", "Krew"),
      issuedBy: t("Maker / client", "Pengeluar / klien"),
      status: CLIENT_IND,
      basis: t("Gas line: gas competent person (Gas Supply Regulations reg 21)", "Talian gas: orang kompeten gas (Peraturan Bekalan Gas per. 21)"),
      check: CHK_OLD
    }),
    item("WATER", {
      task: t("Water and sewer works", "Kerja air dan pembetungan"),
      name: t("SPAN IPA permit: A plumber, B sewer connection, C build, D maintain, E desludge. Plus CIDB Plumber", "Permit IPA SPAN: A tukang paip, B sambungan pembetung, C bina, D selenggara, E nyahenap cemar. Serta Tukang Paip CIDB"),
      who: t("Company / plumber", "Syarikat / tukang paip"),
      issuedBy: t("SPAN; CIDB", "SPAN; CIDB"),
      validFor: t("IPA 1 to 3 years", "IPA 1 hingga 3 tahun"),
      status: LAW,
      basis: t("Water Services Industry Act 2006 s.50; P.U.(A) 438/2007", "Akta Industri Perkhidmatan Air 2006 sek. 50; P.U.(A) 438/2007"),
      check: t("Based on the 2007 text; later changes not checked.", "Berdasarkan teks 2007; pindaan terkini belum disemak.")
    }),
    item("JOINT", {
      task: t("Pipe jointing (HDPE, DI)", "Penyambungan paip (HDPE, DI)"),
      name: t("No statutory card. Maker or client training", "Tiada kad berkanun. Latihan pengeluar atau klien"),
      who: t("Jointer", "Penyambung paip"),
      issuedBy: t("Maker / client", "Pengeluar / klien"),
      status: CLIENT_IND,
      check: CHK_OLD
    }),
    item("GDL", {
      task: t("Lorry driving", "Memandu lori"),
      name: t("GDL plus a valid CDL", "GDL serta CDL yang sah"),
      who: t("Driver", "Pemandu"),
      issuedBy: same("JPJ"),
      validFor: t("Usually 1 year", "Biasanya 1 tahun"),
      status: LAW,
      basis: t("Road Transport Act 1987 (not read)", "Akta Pengangkutan Jalan 1987 (belum dibaca)"),
      check: t("Section and licence class not confirmed.", "Seksyen dan kelas lesen belum disahkan.")
    }),
    item("TMO", {
      task: t("Road works and traffic control", "Kerja jalan dan kawalan trafik"),
      name: t("CIDB Construction Traffic Management Officer (CTMO). Flagman training", "Pegawai Pengurusan Trafik Binaan CIDB (CTMO). Latihan pemberi isyarat bendera"),
      who: t("Traffic officer, flagman", "Pegawai trafik, pemberi isyarat bendera"),
      issuedBy: t("CIDB; provider", "CIDB; penyedia"),
      status: CLIENT_IND,
      basis: t("Contract rule. No statutory flagman card found. ATJ 2C/85 not read", "Syarat kontrak. Tiada kad berkanun pemberi isyarat dijumpai. ATJ 2C/85 belum dibaca"),
      check: t("JKR / LLM contract wording not confirmed.", "Teks kontrak JKR / LLM belum disahkan.")
    }),
    item("DRONE", {
      task: t("Drone flying", "Menerbangkan dron"),
      name: t("RCoC-B, plus CAAM authorisation to fly", "RCoC-B, serta kebenaran terbang CAAM"),
      who: t("Remote pilot", "Juruterbang jarak jauh"),
      issuedBy: same("CAAM"),
      validFor: t("RCoC 5 years", "RCoC 5 tahun"),
      status: LAW,
      basis: t("CAAM CAC 01/2025, CAD 6011; CAR 2016", "CAAM CAC 01/2025, CAD 6011; CAR 2016"),
      check: t("New drone rules reported. Check with CAAM.", "Peraturan dron baharu dilaporkan. Semak dengan CAAM.")
    }),
    item("RAD", {
      task: t("Radiography / NDT", "Radiografi / NDT"),
      name: t("SKM NDT Radiography Level 2; Radiation Protection Officer; licence", "SKM NDT Radiografi Tahap 2; Pegawai Perlindungan Sinaran; lesen"),
      who: t("Radiographer, company", "Juru radiografi, syarikat"),
      issuedBy: t("JPK; Atomic Energy Licensing (Jabatan Tenaga Atom)", "JPK; Jabatan Tenaga Atom"),
      validFor: t("5 years or SKM validity", "5 tahun atau tempoh sah SKM"),
      status: LAW,
      basis: t("Act 304, renamed by Act A1779 (partly in force 1.12.2025)", "Akta 304, dinamakan semula oleh Akta A1779 (sebahagian berkuat kuasa 1.12.2025)"),
      check: t("Based on a 2014 notice. Recheck.", "Berdasarkan notis 2014. Semak semula.")
    }),
    item("AC", {
      task: t("Aircon, refrigerant", "Penghawa dingin, bahan pendingin"),
      name: t("CIDB air-conditioning trade; DOE refrigerant handling", "Tred penghawa dingin CIDB; pengendalian bahan pendingin JAS"),
      who: t("Technician", "Juruteknik"),
      issuedBy: t("CIDB; DOE", "CIDB; JAS"),
      status: LAW,
      basis: t("Act 520 s.33A; Third Schedule as replaced by P.U.(A) 49/2017; EQ (Refrigerant Management) Regulations 2020", "Akta 520 sek. 33A; Jadual Ketiga seperti diganti oleh P.U.(A) 49/2017; Peraturan KAS (Pengurusan Bahan Pendingin) 2020"),
      check: t("Technician clause not read.", "Fasal juruteknik belum dibaca.")
    }),
    item("PLUMB", {
      task: t("Plumbing trade", "Tred paip"),
      name: t("CIDB Plumber", "Tukang Paip CIDB"),
      who: t("Plumber", "Tukang paip"),
      issuedBy: CIDB,
      status: LAW,
      basis: third("item 24"),
      check: CHK_VALID
    }),
    item("RAIL", {
      task: t("Railway corridor", "Koridor rel"),
      name: t("Operator's track access induction. RAC wayleave for rail land", "Induksi akses landasan pengendali. Kebenaran laluan RAC untuk tanah keretapi"),
      who: t("Everyone near the track", "Semua orang berhampiran landasan"),
      issuedBy: t("KTMB, MRT, LRT operator", "Pengendali KTMB, MRT, LRT"),
      status: CLIENT_IND,
      basis: t("No statutory card found", "Tiada kad berkanun dijumpai"),
      check: t("Ask the operator.", "Tanya pengendali.")
    }),
    item("GRASS", {
      task: t("Grass cutting", "Memotong rumput"),
      name: t("No statutory card. In-house training", "Tiada kad berkanun. Latihan dalaman"),
      who: OPER,
      issuedBy: EMPLOYER,
      status: LAW_DUTY,
      basis: t("OSHA s.15(2)(c)", "AKKP sek. 15(2)(c)"),
      check: CHK_OLD
    }),
    item("ERGO", {
      task: t("Ergonomics assessment", "Penilaian ergonomik"),
      name: t("Ergonomics Trained Person (Initial / Advanced ERA)", "Orang Terlatih Ergonomik (ERA Awal / Lanjutan)"),
      who: t("Assessor", "Penaksir"),
      issuedBy: t("DOSH-registered course", "Kursus berdaftar JKKP"),
      status: GUIDE,
      basis: t("DOSH ERA Guidelines 2017", "Garis Panduan ERA JKKP 2017"),
      check: CHK_VALID
    })
  ];

  /*
   * Library hazard id -> task codes. Every library hazard is listed; [] means no certificate is
   * clearly needed for that hazard alone. Kept conservative: a code is linked only when the hazard
   * plainly involves that task.
   */
  var HAZARD_TASKS = {
    "slip-trip-walkway": [],
    "unstable-stacking": [],
    "work-at-height-roof": ["WAH", "HARNESS"],
    "scaffold-work": ["SCAFF", "SCAFF2", "SCAFFI"],
    "fragile-roof": ["WAH", "HARNESS"],
    "crane-lifting": ["CRANE", "CRANE2", "LSUP", "SIG", "RIG"],
    "rigging-slinging": ["RIG", "SIG"],
    "mobile-plant-blind-spot": [],
    "excavation-trench": ["EXC"],
    "underground-services": [],
    "rebar-impalement": [],
    "concrete-cutting": [],
    "formwork": ["FORM"],
    "circular-saw": [],
    "ceiling-works": [],
    "temporary-electrical": [],
    "electrical-live-work": ["ELM", "ELW", "ELC", "ELCIDB"],
    "overhead-power-line": [],
    "pv-dc-connection": ["SOLI"],
    "pv-module-wind": ["WAH"],
    "pipe-laying": [],
    "pressure-test": ["HYDRO"],
    "work-near-live-traffic": ["TMO"],
    "vehicle-reversing": [],
    "welding-cutting": ["WELD", "HOT"],
    "gas-cylinder": [],
    "grinder-cutting-disc": [],
    "solvent-paint": ["CHEM"],
    "corrosive-chemicals": ["CHEM"],
    "flammable-storage": [],
    "chemical-waste": ["SW"],
    "confined-space-entry": ["CS", "CSG", "CSF"],
    "manhole-chamber": ["CS", "CSG", "CSF"],
    "manual-handling": [],
    "noise-exposure": ["NOISE"],
    "repetitive-work": [],
    "fatigue-long-hours": [],
    "work-pressure-stress": [],
    "lone-working": [],
    "machinery-isolation-loto": [],
    "machine-guarding": [],
    "heat-exposure": [],
    "lightning-storm": [],
    "heavy-rain-flood": [],
    "strong-wind": []
  };

  /* ================================================================ 3. Clients / agencies */
  var WISP = item("WISP", {
    name: t("WiSP: Water Industries Safety Passport (new)", "WiSP: Pasport Keselamatan Industri Air (baharu)"),
    who: t("Contractors, workers, subcontractors (Peninsular and Labuan)", "Kontraktor, pekerja, subkontraktor (Semenanjung dan Labuan)"),
    issuedBy: t("NIOSH with SPAN", "NIOSH bersama SPAN"),
    duration: ONE_DAY,
    validFor: t("Not published", "Belum diterbitkan"),
    status: st("upcoming", "Reported mandatory from 2028", "Dilaporkan wajib mulai 2028"),
    check: t("Not in force yet. How current passports (e.g. ANSP) change over is not published.", "Belum berkuat kuasa. Cara peralihan pasport sedia ada (cth. ANSP) belum diterbitkan.")
  });

  var TNB_ITEMS = [
    item("NTSP", {
      name: t("NTSP: NIOSH-TENAGA Safety Passport, or TSP (ILSAS)", "NTSP: Pasport Keselamatan NIOSH-TENAGA, atau TSP (ILSAS)"),
      who: t("Everyone going in, subcontractors too", "Semua yang masuk, termasuk subkontraktor"),
      issuedBy: t("NIOSH; TNB ILSAS", "NIOSH; TNB ILSAS"),
      duration: ONE_DAY,
      validFor: t("NTSP 3 years (reported)", "NTSP 3 tahun (dilaporkan)"),
      status: st("client", "CLIENT (TNB PO terms 2026)", "KLIEN (terma PO TNB 2026)"),
      check: t("3 years is from a search preview. Whether contractors can use TSP is not confirmed.", "3 tahun daripada pratonton carian. Sama ada kontraktor boleh guna TSP belum disahkan.")
    }),
    item("NTSLP", {
      name: t("NTSLP: NIOSH-Tenaga Safety Leader Passport", "NTSLP: Pasport Pemimpin Keselamatan NIOSH-Tenaga"),
      who: t("Supervisors, engineers, managers, directors, coordinators", "Penyelia, jurutera, pengurus, pengarah, penyelaras"),
      issuedBy: NIOSH,
      duration: ONE_DAY,
      validFor: t("3 years (likely)", "3 tahun (mungkin)"),
      status: CLIENT,
      check: CHK_VALID
    }),
    item("TNBPTW", {
      name: t("Permit to work: the contractor nominates one competent person to receive PTW", "Permit kerja: kontraktor mencalonkan seorang orang kompeten untuk menerima PTW"),
      who: t("1 per contractor", "1 bagi setiap kontraktor"),
      issuedBy: same("TNB"),
      status: CLIENT,
      check: t("AP, CP, SAP scheme not found. Ask TNB.", "Skim AP, CP, SAP tidak dijumpai. Tanya TNB.")
    })
  ];
  var GCQP = item("GCQP", {
    name: t("GCQP: Grid Contractor Qualified Person, and refresher GCQPR", "GCQP: Orang Berkelayakan Kontraktor Grid, dan ulangan GCQPR"),
    who: t("Grid contractors", "Kontraktor grid"),
    issuedBy: same("TNB ILSAS"),
    duration: t("2 days / 1 day", "2 hari / 1 hari"),
    status: CLIENT,
    check: CHK_VALID
  });
  var EOSP = item("EOSP", {
    name: t("EOSP: Expressway Operations Safety Passport", "EOSP: Pasport Keselamatan Operasi Lebuh Raya"),
    who: t("Everyone in the right of way", "Semua orang dalam rizab jalan"),
    issuedBy: NIOSH,
    duration: t("1 day / 8 h", "1 hari / 8 jam"),
    validFor: t("3 years", "3 tahun"),
    status: st("client", "CLIENT / CONCESSION", "KLIEN / KONSESI"),
    check: t("National rule not confirmed. The online EOSP course looks stopped. Ask the concessionaire.", "Peraturan kebangsaan belum disahkan. Kursus EOSP dalam talian nampaknya dihentikan. Tanya syarikat konsesi.")
  });

  function client(id, name, items, note) { return { id: id, name: name, items: items, note: note || null }; }

  var CLIENT_LIST = [
    client("jkr", t("JKR, PKNS, MBPJ, Majlis (government / council projects)", "JKR, PKNS, MBPJ, Majlis (projek kerajaan / majlis)"), [
      item("JKR", {
        name: t("CIDB card and Site Safety Supervisor (both in the list above)", "Kad CIDB dan Penyelia Keselamatan Tapak (kedua-duanya dalam senarai di atas)"),
        who: t("Everyone; SSS", "Semua orang; SSS"),
        issuedBy: t("CIDB, DOSH", "CIDB, JKKP"),
        status: st("law", "LAW (CIDB, SSS)", "UNDANG-UNDANG (CIDB, SSS)"),
        check: t("No client passport found and the contract wording was not found. Read your contract for any extra entry rules.",
                 "Tiada pasport klien dijumpai dan teks kontrak tidak dijumpai. Baca kontrak anda untuk syarat masuk tambahan.")
      })
    ]),

    client("air-selangor", same("Air Selangor"), [
      item("ANSP", {
        name: t("ANSP: Air Selangor-NIOSH Safety Passport", "ANSP: Pasport Keselamatan Air Selangor-NIOSH"),
        who: t("All Air Selangor contractors", "Semua kontraktor Air Selangor"),
        issuedBy: NIOSH,
        duration: ONE_DAY,
        validFor: t("2 years (reported). Re-attend 1 month before expiry", "2 tahun (dilaporkan). Hadir semula 1 bulan sebelum tamat"),
        status: CLIENT,
        check: t("Validity taken from a NIOSH slide copy and a search preview. Confirm with NIOSH / Air Selangor.", "Tempoh sah diambil daripada salinan slaid NIOSH dan pratonton carian. Sahkan dengan NIOSH / Air Selangor.")
      }),
      WISP
    ]),
    client("air-kelantan", same("Air Kelantan"), [
      item("AKSC", {
        name: t("AKSC: Air Kelantan Safety Card", "AKSC: Kad Keselamatan Air Kelantan"),
        who: t("Contractors (assumed)", "Kontraktor (diandaikan)"),
        issuedBy: NIOSH,
        duration: ONE_DAY,
        status: CLIENT,
        check: t("Who needs it and its validity are not confirmed.", "Siapa yang perlu dan tempoh sahnya belum disahkan.")
      }),
      WISP
    ]),
    client("iwk", same("Indah Water (IWK)"), [
      item("IWK", {
        name: t("IWK safety passport", "Pasport keselamatan IWK"),
        issuedBy: same("IWK"),
        status: CLIENT,
        check: t("Who needs it and its validity are not published. Ask IWK.", "Siapa yang perlu dan tempoh sahnya tidak diterbitkan. Tanya IWK.")
      }),
      WISP
    ]),
    client("water-other", t("Other water operators: SAJ, SAINS, PBAPP, PAIP, LAP, SATU, SADA, SAMB", "Pengendali air lain: SAJ, SAINS, PBAPP, PAIP, LAP, SATU, SADA, SAMB"), [
      item("WATEROTH", {
        name: t("No named passport found", "Tiada pasport bernama dijumpai"),
        status: CLIENT,
        check: t("Ask the operator.", "Tanya pengendali.")
      }),
      WISP
    ]),
    client("wisp", t("Water and sewerage, Peninsular and Labuan (general)", "Air dan pembetungan, Semenanjung dan Labuan (umum)"), [WISP],
      t("Check the operator's own passport as well (see the water operators in this list).", "Semak juga pasport pengendali sendiri (lihat pengendali air dalam senarai ini).")),

    client("tnb", t("TNB (all sites)", "TNB (semua tapak)"), TNB_ITEMS),
    client("tnb-grid", same("TNB Grid"), TNB_ITEMS.concat([GCQP])),
    client("sarawak-energy", same("Sarawak Energy"), [
      item("SESP", {
        name: t("SESP: Sarawak Energy Safety Passport", "SESP: Pasport Keselamatan Sarawak Energy"),
        who: t("Employees and contract workers", "Pekerja dan pekerja kontrak"),
        issuedBy: t("NIOSH / Sarawak Energy", "NIOSH / Sarawak Energy"),
        duration: ONE_DAY,
        validFor: t("3 years (reported)", "3 tahun (dilaporkan)"),
        status: CLIENT,
        check: t("3 years is from a search preview. Confirm with Sarawak Energy.", "3 tahun daripada pratonton carian. Sahkan dengan Sarawak Energy.")
      })
    ]),
    client("sesb", same("Sabah Electricity (SESB)"), [
      item("SESB", {
        name: t("Sabah Electricity Safety Passport", "Pasport Keselamatan Sabah Electricity"),
        issuedBy: NIOSH,
        status: CLIENT,
        check: t("Who needs it and validity not found. The CIDB list also uses the code SESP, so use the full name.", "Siapa yang perlu dan tempoh sah tidak dijumpai. Senarai CIDB juga menggunakan kod SESP, jadi gunakan nama penuh.")
      })
    ]),

    client("tm", same("Telekom Malaysia (TM)"), [
      item("NTMSP", {
        name: t("NTMSP: NIOSH-TM Safety Passport", "NTMSP: Pasport Keselamatan NIOSH-TM"),
        who: t("Anyone doing TM work", "Sesiapa yang membuat kerja TM"),
        issuedBy: NIOSH,
        duration: ONE_DAY,
        validFor: t("3 years (reported)", "3 tahun (dilaporkan)"),
        status: CLIENT,
        check: t("Validity is from a search preview. Confirm with NIOSH / TM.", "Tempoh sah daripada pratonton carian. Sahkan dengan NIOSH / TM.")
      })
    ]),
    client("telco-towers", t("Telco towers, DNB", "Menara telekomunikasi, DNB"), [
      item("TELCO", {
        name: t("No card found", "Tiada kad dijumpai"),
        status: CLIENT,
        check: t("Ask the operator.", "Tanya pengendali.")
      })
    ]),

    client("expressway-llm", t("Expressways: PLUS, E22 Senai-Desaru, other LLM highways", "Lebuh raya: PLUS, E22 Senai-Desaru, lebuh raya LLM lain"), [EOSP]),
    client("expressway-other", t("Prolintas, Anih, LITRAK, KESAS", "Prolintas, Anih, LITRAK, KESAS"), [
      item("EOSP2", {
        name: t("EOSP (not confirmed for these concessions)", "EOSP (belum disahkan bagi konsesi ini)"),
        issuedBy: NIOSH,
        status: st("client", "CONCESSION", "KONSESI"),
        check: t("Ask the concessionaire.", "Tanya syarikat konsesi.")
      })
    ]),
    client("lane-closure", t("Any highway or road lane closure", "Sebarang penutupan lorong lebuh raya atau jalan"), [
      item("TMP", {
        name: t("Lane closure / traffic management plan (TMP) approval. A permit, not a card", "Kelulusan penutupan lorong / pelan pengurusan trafik (TMP). Permit, bukan kad"),
        who: t("Contractor", "Kontraktor"),
        issuedBy: t("JKR, concessionaire or council", "JKR, syarikat konsesi atau majlis"),
        duration: t("Per job", "Bagi setiap kerja"),
        validFor: t("Per permit", "Bagi setiap permit"),
        status: st("client", "ROAD AUTHORITY", "PIHAK BERKUASA JALAN"),
        check: CHK_OLD
      })
    ]),
    client("mrt-kvmrt", t("MRT KVMRT (Line 2)", "MRT KVMRT (Laluan 2)"), [
      item("KVMRT", {
        name: t("KVMRT Blue Card", "Kad Biru KVMRT"),
        who: t("Everyone entering", "Semua yang masuk"),
        issuedBy: t("MRT Corp project", "Projek MRT Corp"),
        status: st("client", "PROJECT", "PROJEK"),
        check: t("Line 2 only. MRT3 not confirmed.", "Laluan 2 sahaja. MRT3 belum disahkan.")
      })
    ]),
    client("prasarana", same("Prasarana"), [
      item("NPSP", {
        name: t("NPSP (NIOSH-Prasarana Safety Passport)", "NPSP (Pasport Keselamatan NIOSH-Prasarana)"),
        who: t("Staff and contractors", "Kakitangan dan kontraktor"),
        issuedBy: NIOSH,
        duration: ONE_DAY,
        validFor: t("2 years", "2 tahun"),
        status: CLIENT,
        check: t("Not on the 2026 NIOSH course list, so it may have stopped. Ask Rapid Rail.", "Tiada dalam senarai kursus NIOSH 2026, mungkin sudah dihentikan. Tanya Rapid Rail.")
      })
    ]),
    client("rail-track", t("KTMB, ERL, ECRL, Rapid Rail track", "Landasan KTMB, ERL, ECRL, Rapid Rail"), [
      item("TRACK", {
        name: t("Track access / induction", "Akses landasan / induksi"),
        who: t("Everyone near the track", "Semua orang berhampiran landasan"),
        issuedBy: t("Operator", "Pengendali"),
        status: OPERATOR,
        check: t("Ask the operator.", "Tanya pengendali.")
      })
    ]),

    client("petronas-onshore", t("PETRONAS facilities, oil and gas plants (onshore)", "Fasiliti PETRONAS, loji minyak dan gas (darat)"), [
      item("OGSP", {
        name: t("OGSP: Oil & Gas Safety Passport", "OGSP: Pasport Keselamatan Minyak & Gas"),
        who: t("Contractor workers inside the facility", "Pekerja kontraktor di dalam fasiliti"),
        issuedBy: NIOSH,
        duration: t("1 day (7 or 8 h)", "1 hari (7 atau 8 jam)"),
        validFor: t("3 years. Refresher allowed up to 2 years after expiry", "3 tahun. Kursus ulangan dibenarkan sehingga 2 tahun selepas tamat"),
        status: CLIENT,
        check: t("Based on the 2021 PETRONAS guide. Check for a newer one.", "Berdasarkan panduan PETRONAS 2021. Semak jika ada versi baharu.")
      })
    ]),
    client("petronas-offshore", same("PETRONAS offshore"), [
      item("OFFSHORE", {
        name: t("BOSIET / T-BOSIET, offshore medical, OSP", "BOSIET / T-BOSIET, pemeriksaan perubatan luar pesisir, OSP"),
        who: t("Everyone going offshore", "Semua yang ke luar pesisir"),
        issuedBy: t("OPITO centre; doctor", "Pusat OPITO; doktor"),
        status: CLIENT,
        check: t("Validity not found.", "Tempoh sah tidak dijumpai.")
      })
    ]),
    client("pengerang", t("Pengerang complex", "Kompleks Pengerang"), [
      item("PENGERANG", {
        name: t("Site pass set: briefing, OGSP, CIDB card, insurance, medical", "Set pas tapak: taklimat, OGSP, kad CIDB, insurans, perubatan"),
        who: t("Contractors", "Kontraktor"),
        issuedBy: t("Site owner", "Pemilik tapak"),
        status: CLIENT,
        check: CHK_OLD
      })
    ]),
    client("gas-pipeline", t("Gas pipeline work", "Kerja talian paip gas"), [
      item("GASCON", {
        name: t("ST gas contractor licence plus a gas competent person", "Lesen kontraktor gas ST serta orang kompeten gas"),
        who: t("Gas contractor staff", "Kakitangan kontraktor gas"),
        issuedBy: ST,
        validFor: t("12 months (competent person)", "12 bulan (orang kompeten)"),
        status: LAW,
        check: t("No gas company passport found. Ask the client.", "Tiada pasport syarikat gas dijumpai. Tanya klien.")
      })
    ]),

    client("klia", same("KLIA"), [
      item("KLIA", {
        name: t("Airport pass. Airside Driving Permit (ADP) if you drive airside", "Pas lapangan terbang. Permit Memandu Airside (ADP) jika memandu di airside"),
        who: t("Employees, contractors", "Pekerja, kontraktor"),
        issuedBy: same("Malaysia Airports"),
        duration: t("Briefing and test (ADP)", "Taklimat dan ujian (ADP)"),
        validFor: t("Not stated", "Tidak dinyatakan"),
        status: st("client", "OPERATOR + aviation law", "PENGENDALI + undang-undang penerbangan"),
        check: t("P-licence holders can't apply for an ADP. Other airports not checked.", "Pemegang lesen P tidak boleh memohon ADP. Lapangan terbang lain belum disemak.")
      })
    ]),
    client("ptp", t("Port of Tanjung Pelepas (PTP)", "Pelabuhan Tanjung Pelepas (PTP)"), [
      item("PTP", {
        name: t("HSE induction, then body pass and job permit", "Induksi HSE, kemudian pas diri dan permit kerja"),
        who: t("Everyone entering, visitors too", "Semua yang masuk, termasuk pelawat"),
        issuedBy: same("PTP"),
        duration: t("Kiosk", "Kiosk"),
        validFor: t("2 years (induction, RM50)", "2 tahun (induksi, RM50)"),
        status: OPERATOR
      })
    ]),
    client("johor-port", same("Johor Port"), [
      item("JPORT", {
        name: t("STEP (up to 3 months), AEP (4 to 12 months), induction", "STEP (sehingga 3 bulan), AEP (4 hingga 12 bulan), induksi"),
        who: t("Workers in the operational area", "Pekerja di kawasan operasi"),
        issuedBy: same("Johor Port"),
        validFor: t("As the pass", "Mengikut pas"),
        status: OPERATOR
      })
    ]),
    client("bintulu-port", same("Bintulu Port"), [
      item("BPORT", {
        name: t("Body pass, safety passport, briefing", "Pas diri, pasport keselamatan, taklimat"),
        who: t("Users, contractors", "Pengguna, kontraktor"),
        issuedBy: same("Bintulu Port"),
        validFor: t("Not stated", "Tidak dinyatakan"),
        status: OPERATOR,
        check: t("Briefing not clearly mandatory.", "Taklimat tidak jelas sama ada wajib.")
      })
    ]),
    client("westports-northport", same("Westports, Northport"), [
      item("KLANGPORT", {
        name: t("Port pass and EHS briefing", "Pas pelabuhan dan taklimat EHS"),
        who: t("Contractors", "Kontraktor"),
        issuedBy: t("Port", "Pelabuhan"),
        status: OPERATOR,
        check: t("Westports source is old; Northport not found. Ask the port.", "Sumber Westports lama; Northport tidak dijumpai. Tanya pelabuhan.")
      })
    ]),
    client("port-terminal", t("Port terminal (not named)", "Terminal pelabuhan (tidak dinamakan)"), [
      item("PTSP", {
        name: t("PTSP: Port Terminal Safety Passport", "PTSP: Pasport Keselamatan Terminal Pelabuhan"),
        issuedBy: NIOSH,
        status: CLIENT,
        check: t("Only seen to exist; who needs it and validity not found.", "Hanya diketahui wujud; siapa yang perlu dan tempoh sah tidak dijumpai.")
      })
    ]),

    client("mills", t("Sime Darby, FGV, IOI mills and estates", "Kilang dan ladang Sime Darby, FGV, IOI"), [
      item("MILL", {
        name: t("Client contractor pass (none published)", "Pas kontraktor klien (tiada diterbitkan)"),
        who: t("Contractors", "Kontraktor"),
        issuedBy: t("Client", "Klien"),
        status: CLIENT,
        check: t("Ask the mill.", "Tanya kilang.")
      })
    ]),
    client("plantation", t("Plantation (general)", "Ladang (umum)"), [
      item("PLSP", {
        name: t("PLSP: Plantation Safety Passport", "PLSP: Pasport Keselamatan Perladangan"),
        issuedBy: NIOSH,
        status: CLIENT,
        check: t("Only seen to exist; who needs it and validity not found.", "Hanya diketahui wujud; siapa yang perlu dan tempoh sah tidak dijumpai.")
      })
    ]),
    client("factory", t("Factories and other clients", "Kilang dan klien lain"), [
      item("CSPSAR", {
        name: t("CSPS-AR: Contractor Safety Passport System, All Risks", "CSPS-AR: Sistem Pasport Keselamatan Kontraktor, Semua Risiko"),
        who: t("All workers", "Semua pekerja"),
        issuedBy: NIOSH,
        duration: t("1 day / 7 h", "1 hari / 7 jam"),
        validFor: t("3 years (an older page says 1 year)", "3 tahun (laman lama menyatakan 1 tahun)"),
        status: CLIENT,
        check: t("Sources disagree on validity. Confirm with NIOSH / the client.", "Sumber bercanggah tentang tempoh sah. Sahkan dengan NIOSH / klien.")
      })
    ]),
    client("data-centre", t("Data centre sites", "Tapak pusat data"), [
      item("DC", {
        name: t("CIDB card plus client / main contractor induction", "Kad CIDB serta induksi klien / kontraktor utama"),
        who: t("Everyone", "Semua orang"),
        issuedBy: t("CIDB; client", "CIDB; klien"),
        validFor: t("CIDB 1 to 5 years", "CIDB 1 hingga 5 tahun"),
        status: st("law", "LAW (CIDB) + CLIENT", "UNDANG-UNDANG (CIDB) + KLIEN"),
        check: t("Owner inductions not found. Ask the client.", "Induksi pemilik tidak dijumpai. Tanya klien.")
      })
    ]),

    client("other", t("Other / not listed", "Lain-lain / tiada dalam senarai"), [],
      t("No data for this client. Ask them for their passport, induction and entry card rules before you mobilise.",
        "Tiada data untuk klien ini. Tanya mereka tentang pasport, induksi dan kad masuk sebelum mula kerja."))
  ];

  /* Dropdown groups, in display order. "None" (value "") comes first and is added by the app. */
  var GROUPS = [
    { id: "gov", label: t("Government / JKR", "Kerajaan / JKR"), clients: ["jkr"] },
    { id: "water", label: t("Water & sewerage", "Air & pembetungan"), clients: ["air-selangor", "air-kelantan", "iwk", "water-other", "wisp"] },
    { id: "power", label: t("Power", "Tenaga elektrik"), clients: ["tnb", "tnb-grid", "sarawak-energy", "sesb"] },
    { id: "telco", label: t("Telco", "Telekomunikasi"), clients: ["tm", "telco-towers"] },
    { id: "roads", label: t("Roads & rail", "Jalan raya & rel"), clients: ["expressway-llm", "expressway-other", "lane-closure", "mrt-kvmrt", "prasarana", "rail-track"] },
    { id: "oilgas", label: t("Oil & gas", "Minyak & gas"), clients: ["petronas-onshore", "petronas-offshore", "pengerang", "gas-pipeline"] },
    { id: "ports", label: t("Airports & ports", "Lapangan terbang & pelabuhan"), clients: ["klia", "ptp", "johor-port", "bintulu-port", "westports-northport", "port-terminal"] },
    { id: "plant", label: t("Plantation, factory & data centre", "Ladang, kilang & pusat data"), clients: ["mills", "plantation", "factory", "data-centre"] },
    { id: "other", label: t("Other", "Lain-lain"), clients: ["other"] }
  ];

  var CLIENTS = {};
  CLIENT_LIST.forEach(function (c) { CLIENTS[c.id] = c; });
  var CLIENT_IDS = CLIENT_LIST.map(function (c) { return c.id; });
  var TASK_BY_ID = {};
  TASKS.forEach(function (x) { TASK_BY_ID[x.id] = x; });

  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function isClientId(v) { return typeof v === "string" && hasOwn(CLIENTS, v); }

  /*
   * The checklist for one assessment (pure).
   * { checked, clientId, client, everyone: [item], clientItems: [item], tasks: [{ item, rows: [n] }],
   *   unlinkedRows: [n] }
   * Row numbers are 1-based. Tasks are de-duplicated and ordered by first row that needs them.
   * Rows whose sourceHazardId is not a library hazard (blank rows, older saves) add no tasks and are
   * listed in unlinkedRows.
   */
  function checklist(assessment) {
    var a = assessment || {};
    var h = a.header || {};
    var foreign = h.foreignWorkers === true;
    var everyone = EVERYONE.filter(function (x) { return !x.foreignOnly || foreign; });
    var c = isClientId(h.client) ? CLIENTS[h.client] : null;
    var tasks = [], byCode = {}, unlinked = [];
    (Array.isArray(a.rows) ? a.rows : []).forEach(function (row, i) {
      var src = row && row.sourceHazardId;
      if (typeof src !== "string" || !hasOwn(HAZARD_TASKS, src)) { unlinked.push(i + 1); return; }
      HAZARD_TASKS[src].forEach(function (code) {
        var x = TASK_BY_ID[code];
        if (!x) return;
        if (!byCode[code]) { byCode[code] = { item: x, rows: [] }; tasks.push(byCode[code]); }
        if (byCode[code].rows.indexOf(i + 1) === -1) byCode[code].rows.push(i + 1);
      });
    });
    return {
      checked: CHECKED,
      clientId: c ? c.id : "",
      client: c,
      everyone: everyone,
      clientItems: c ? c.items : [],
      tasks: tasks,
      unlinkedRows: unlinked
    };
  }

  return {
    CHECKED: CHECKED,
    everyone: EVERYONE,
    tasks: TASKS,
    hazardTasks: HAZARD_TASKS,
    clients: CLIENT_LIST,
    groups: GROUPS,
    CLIENT_IDS: CLIENT_IDS,
    isClientId: isClientId,
    taskById: function (id) { return hasOwn(TASK_BY_ID, id) ? TASK_BY_ID[id] : null; },
    clientById: function (id) { return isClientId(id) ? CLIENTS[id] : null; },
    checklist: checklist
  };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HIRARC_REQUIREMENTS; }

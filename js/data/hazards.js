/*
 * Hazard library for the HIRARC / JSA generator.
 * Generic starting-point text only. No likelihood / severity defaults: assess these for your own site.
 * Recommended controls are grouped by the hierarchy of controls (DOSH HIRARC Guidelines 2008, section 5.2):
 * elimination, substitution, engineering, administrative, PPE. An empty string means "not applicable".
 * Classification follows the HIRARC form: physical, chemical, biological, ergonomic, psychosocial.
 * Legal references are short pointers for the user to check against the current law.
 */
var HIRARC_HAZARDS = (function () {
  "use strict";

  function t(en, ms) { return { en: en, ms: ms }; }

  /* Shared category objects (one object per category, reused by every entry in that category). */
  var CAT = {
    site:      t("Site setup & housekeeping", "Persediaan tapak & kekemasan"),
    height:    t("Work at height", "Kerja di tempat tinggi"),
    lifting:   t("Lifting & mobile plant", "Pengangkatan & loji bergerak"),
    excav:     t("Excavation", "Pengorekan"),
    structure: t("Structure & concrete works", "Kerja struktur & konkrit"),
    roofing:   t("Roofing & finishes", "Kerja bumbung & kemasan"),
    elec:      t("Electrical", "Elektrik"),
    solar:     t("Solar PV", "Solar PV"),
    pipe:      t("Pipework & utilities", "Kerja paip & utiliti"),
    road:      t("Road & traffic", "Jalan raya & trafik"),
    hot:       t("Hot work & fire", "Kerja panas & kebakaran"),
    chem:      t("Chemical & waste", "Bahan kimia & buangan"),
    confined:  t("Confined space", "Ruang terkurung"),
    health:    t("Health, ergonomic & psychosocial", "Kesihatan, ergonomik & psikososial"),
    machinery: t("Machinery & isolation", "Jentera & pengasingan tenaga"),
    weather:   t("Environment & weather", "Persekitaran & cuaca")
  };

  /* Legal pointers (short). Each builder returns { en, ms }. */
  var CDM_EN = "CDM Regulations 2024 [P.U.(A) 147/2024] reg ";
  var CDM_MS = "Peraturan-Peraturan KKP (Kerja Pembinaan) (Reka Bentuk dan Pengurusan) 2024 [P.U.(A) 147/2024] per. ";
  function cdm(regs) { return t(CDM_EN + regs, CDM_MS + regs); }
  function osha(sec) { return t("OSHA 1994 (Act 514) s." + sec, "AKKP 1994 (Akta 514) s." + sec); }
  var OSHA_RA = osha("18B");
  var PLANT_EN = "Plant Requiring CF Regulations 2024 [P.U.(A) 99/2024] reg ";
  var PLANT_MS = "Peraturan-Peraturan KKP (Loji yang Menghendaki Perakuan Kelayakan) 2024 [P.U.(A) 99/2024] per. ";
  function plant(regs) { return t(PLANT_EN + regs, PLANT_MS + regs); }
  var NOISE = t("Noise Exposure Regulations 2019 [P.U.(A) 60/2019] reg 4 to 9",
                "Peraturan-Peraturan KKP (Pendedahan Bising) 2019 [P.U.(A) 60/2019] per. 4 hingga 9");
  var USECHH = t("USECHH Regulations 2000 [P.U.(A) 131/2000]",
                 "Peraturan-Peraturan KKP (Penggunaan dan Piawaian Pendedahan Bahan Kimia Berbahaya kepada Kesihatan) 2000 [P.U.(A) 131/2000]");
  var CLASSR = t("CLASS Regulations 2013 [P.U.(A) 310/2013]",
                 "Peraturan-Peraturan KKP (Pengelasan, Pelabelan dan Lembaran Data Keselamatan Bahan Kimia Berbahaya) 2013 [P.U.(A) 310/2013]");
  function elec(regs) {
    return t("Electricity Regulations 1994 [P.U.(A) 38/1994] reg " + regs,
             "Peraturan-Peraturan Elektrik 1994 [P.U.(A) 38/1994] per. " + regs);
  }
  var FALLS = t("DOSH Guidelines for the Prevention of Falls at Workplaces 2007",
                "Garis Panduan JKKP bagi Pencegahan Kejatuhan di Tempat Kerja 2007");
  var ICOP_CS = t("DOSH Industry Code of Practice for Safe Working in a Confined Space 2010",
                  "Tataamalan Industri JKKP Bekerja Selamat di Dalam Ruang Terkurung 2010");
  var ERA = t("DOSH Guidelines on Ergonomics Risk Assessment at Workplace 2017",
              "Garis Panduan JKKP Penilaian Risiko Ergonomik di Tempat Kerja 2017");
  var WASTE = t("EQ (Scheduled Wastes) Regulations 2005 [P.U.(A) 294/2005]",
                "Peraturan-Peraturan Kualiti Alam Sekeliling (Buangan Terjadual) 2005 [P.U.(A) 294/2005]");
  var EMPACT = t("Employment Act 1955 (Act 265) s.60A", "Akta Kerja 1955 (Akta 265) s.60A");

  function refs() {
    var parts = Array.prototype.slice.call(arguments);
    return {
      en: parts.map(function (p) { return p.en; }).join("; "),
      ms: parts.map(function (p) { return p.ms; }).join("; ")
    };
  }

  return [
    /* ---- 01 Site setup & housekeeping ---- */
    {
      id: "slip-trip-walkway",
      category: CAT.site,
      activity: t("General site walking areas and access routes", "Kawasan berjalan dan laluan akses am di tapak"),
      hazard: t("Slippery or uneven surface; loose material and trailing cables", "Permukaan licin atau tidak rata; bahan longgar dan kabel berjuntai"),
      classification: ["physical"],
      effect: t("Slip, trip or fall. Sprains, fractures, minor to moderate injury.", "Tergelincir, tersandung atau jatuh. Terseliuh, patah tulang, kecederaan ringan hingga sederhana."),
      existingControls: t("Walkways kept clean and dry\nLoose material and cables cleared\nAdequate lighting\nDaily housekeeping", "Laluan berjalan dikekalkan bersih dan kering\nBahan longgar dan kabel dialihkan\nPencahayaan mencukupi\nKekemasan harian"),
      recommended: {
        elimination: t("Remove unnecessary materials and cables from walkways", "Alihkan bahan dan kabel yang tidak diperlukan daripada laluan berjalan"),
        substitution: t("", ""),
        engineering: t("Level or surface uneven ground\nFixed walkway or anti-slip mats at wet areas\nAdequate lighting\nRoute cables overhead or use cable covers", "Ratakan atau lapisi permukaan tidak rata\nLaluan tetap atau tikar anti-gelincir di kawasan basah\nPencahayaan mencukupi\nSalurkan kabel di atas atau guna penutup kabel"),
        administrative: t("Daily housekeeping by each team\nInclude walkways in routine inspections\nBarricade and mark hazardous areas", "Kekemasan harian oleh setiap pasukan\nMasukkan laluan berjalan dalam pemeriksaan berkala\nBarikad dan tandakan kawasan berbahaya"),
        ppe: t("Non-slip safety shoes", "Kasut keselamatan anti-gelincir")
      },
      legalRef: refs(cdm("19, 37"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "unstable-stacking",
      category: CAT.site,
      activity: t("Storing and stacking materials", "Penyimpanan dan penyusunan bahan"),
      hazard: t("Unstable stacking of materials", "Susunan bahan yang tidak stabil"),
      classification: ["physical"],
      effect: t("Stack topples. Crush or foot injury.", "Susunan runtuh. Kecederaan hancur atau kaki."),
      existingControls: t("Stack on firm, level ground within a safe height\nChock round items\nKeep access clear", "Susun di atas tanah yang kukuh dan rata pada ketinggian selamat\nGanjal barang bulat\nKekalkan akses bersih"),
      recommended: {
        elimination: t("Reduce stock held at the work area (deliver as needed)", "Kurangkan stok di kawasan kerja (hantar mengikut keperluan)"),
        substitution: t("", ""),
        engineering: t("Level, hard standing\nRacks or pallets for tall or loose stock", "Tapak keras yang rata\nRak atau palet untuk stok tinggi atau longgar"),
        administrative: t("Heavy items at the bottom, limit stack height\nSegregate by type\nInspect stacks after rain or wind", "Barang berat di bawah, hadkan ketinggian susunan\nAsingkan mengikut jenis\nPeriksa susunan selepas hujan atau angin"),
        ppe: t("Safety shoes, gloves, helmet", "Kasut keselamatan, sarung tangan, topi keledar")
      },
      legalRef: refs(cdm("19"), osha("15(2)"), OSHA_RA)
    },

    /* ---- 02 Work at height ---- */
    {
      id: "work-at-height-roof",
      category: CAT.height,
      activity: t("Roof work, edge work or work from a ladder", "Kerja bumbung, kerja di tepi atau kerja dari tangga"),
      hazard: t("Fall from height", "Jatuh dari tempat tinggi"),
      classification: ["physical"],
      effect: t("Worker falls from the roof or edge. Serious injury or death.", "Pekerja jatuh dari bumbung atau tepi. Kecederaan serius atau kematian."),
      existingControls: t("Full body harness with lifeline\nToolbox talk before start\nSupervision at the work area", "Abah-abah badan penuh dengan tali hayat\nCeramah kotak alat sebelum mula\nPenyeliaan di kawasan kerja"),
      recommended: {
        elimination: t("Do the work at ground level (prefabricate) where practicable", "Lakukan kerja di aras tanah (prafabrikasi) jika praktik"),
        substitution: t("Use a MEWP or scaffold platform instead of working directly on the roof or from a ladder", "Guna platform kerja bergerak (MEWP) atau platform perancah menggantikan kerja terus di bumbung atau dari tangga"),
        engineering: t("Edge protection or a rated lifeline with 100% tie-off\nRoof ladder or crawling board on slopes and wet sheets\nBarricade the drop zone below", "Perlindungan tepi atau tali hayat bertaraf dengan pengikatan 100%\nTangga bumbung atau papan merangkak pada cerun dan kepingan basah\nBarikad zon jatuhan di bawah"),
        administrative: t("Work at height permit\nRescue plan, including fast recovery of a suspended worker\nStop work in rain, strong wind or lightning\nTrained, competent workers", "Permit kerja di tempat tinggi\nPelan menyelamat, termasuk menurunkan pekerja yang tergantung dengan segera\nHentikan kerja semasa hujan, angin kuat atau kilat\nPekerja terlatih dan kompeten"),
        ppe: t("Full body harness, inspected before each use\nHelmet with chin strap, non-slip safety shoes", "Abah-abah badan penuh, diperiksa sebelum setiap penggunaan\nTopi keledar dengan tali dagu, kasut keselamatan anti-gelincir")
      },
      legalRef: refs(FALLS, cdm("19"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "scaffold-work",
      category: CAT.height,
      activity: t("Erecting, using and dismantling scaffold", "Mendirikan, menggunakan dan membuka perancah"),
      hazard: t("Unsafe or incomplete scaffold; overloading", "Perancah tidak selamat atau tidak lengkap; beban berlebihan"),
      classification: ["physical"],
      effect: t("Scaffold collapses or worker falls. Several people injured or killed.", "Perancah runtuh atau pekerja jatuh. Beberapa orang cedera atau terbunuh."),
      existingControls: t("Scaffold with platform, guardrails and access ladder\nInspected and tagged before use\nToolbox talk", "Perancah dengan platform, pagar pelindung dan tangga akses\nDiperiksa dan ditag sebelum digunakan\nCeramah kotak alat"),
      recommended: {
        elimination: t("Reduce work at height by prefabricating at ground level", "Kurangkan kerja di tempat tinggi dengan prafabrikasi di aras tanah"),
        substitution: t("Use a MEWP or mobile tower for short-duration work", "Guna MEWP atau menara bergerak untuk kerja jangka pendek"),
        engineering: t("Erected, altered and dismantled by a competent scaffolder only\nBase plates, bracing and ties as designed\nDo not exceed the design load", "Didirikan, diubah dan dibuka oleh pemasang perancah yang kompeten sahaja\nPlat tapak, sokongan dan ikatan seperti reka bentuk\nJangan melebihi beban reka bentuk"),
        administrative: t("Inspect and tag before use, and again after a storm or any change\nDismantle from the top down, lower parts by rope\nBarricade the area below", "Periksa dan tag sebelum digunakan, dan semula selepas ribut atau sebarang perubahan\nBuka dari atas ke bawah, turunkan bahagian dengan tali\nBarikad kawasan di bawah"),
        ppe: t("Harness during erection and dismantling\nHelmet, safety shoes", "Abah-abah semasa pemasangan dan pembukaan\nTopi keledar, kasut keselamatan")
      },
      legalRef: refs(cdm("21"), FALLS, OSHA_RA)
    },
    {
      id: "fragile-roof",
      category: CAT.height,
      activity: t("Work on existing roof sheets and skylights", "Kerja pada kepingan bumbung sedia ada dan tingkap bumbung"),
      hazard: t("Fall through a fragile roof sheet or skylight", "Jatuh menembusi kepingan bumbung atau tingkap bumbung yang rapuh"),
      classification: ["physical"],
      effect: t("Worker steps through the sheet and falls. Death or serious injury.", "Pekerja memijak dan menembusi kepingan lalu jatuh. Kematian atau kecederaan serius."),
      existingControls: t("Treat every existing roof sheet as fragile\nCrawling boards over the sheets\nSkylights covered", "Anggap setiap kepingan bumbung sedia ada sebagai rapuh\nPapan merangkak di atas kepingan\nTingkap bumbung ditutup"),
      recommended: {
        elimination: t("Work from below or from a MEWP so nobody walks on the roof", "Bekerja dari bawah atau dari MEWP supaya tiada orang berjalan di atas bumbung"),
        substitution: t("", ""),
        engineering: t("Walkway along the structural line\nNet under the roof where practicable\nCover or guard every skylight and opening\nLifeline with full tie-off", "Laluan berjalan mengikut garisan struktur\nJaring di bawah bumbung jika praktik\nTutup atau pagar setiap tingkap bumbung dan bukaan\nTali hayat dengan pengikatan penuh"),
        administrative: t("Do not walk directly on sheets\nRescue plan\nPermit to work", "Jangan berjalan terus di atas kepingan\nPelan menyelamat\nPermit kerja"),
        ppe: t("Harness with full tie-off, helmet, safety shoes, gloves", "Abah-abah dengan pengikatan penuh, topi keledar, kasut keselamatan, sarung tangan")
      },
      legalRef: refs(FALLS, cdm("19"), OSHA_RA)
    },

    /* ---- 03 Lifting & mobile plant ---- */
    {
      id: "crane-lifting",
      category: CAT.lifting,
      activity: t("Crane lifting operation", "Operasi pengangkatan menggunakan kren"),
      hazard: t("Falling or swinging load", "Beban jatuh atau berayun"),
      classification: ["physical"],
      effect: t("Load drops or strikes a worker. Crush injury or death.", "Beban jatuh atau menghentam pekerja. Kecederaan hancur atau kematian."),
      existingControls: t("Competent operator, signalman and rigger\nCertified lifting gear\nToolbox talk", "Pengendali, pemberi isyarat dan penali yang kompeten\nPeralatan angkat yang diperakui\nCeramah kotak alat"),
      recommended: {
        elimination: t("Do not lift over people\nPrefabricate to reduce the number of lifts", "Jangan angkat di atas orang\nPrafabrikasi untuk mengurangkan bilangan pengangkatan"),
        substitution: t("", ""),
        engineering: t("Crane has a valid certificate of fitness\nLimit switches and indicators tested before each shift\nCorrect sling angle, outrigger pads on firm ground\nTag line to control the load", "Kren mempunyai perakuan kelayakan yang sah\nSuis had dan penunjuk diuji sebelum setiap syif\nSudut tali sling yang betul, pad outrigger di atas tanah kukuh\nTali kawalan untuk mengawal beban"),
        administrative: t("Approved lifting plan for each lift\nLifting supervisor and exclusion zone\nClear signals (radio or hand)\nStop in strong wind or if anyone enters the zone\nInspect crane, slings, shackles and hooks before use", "Pelan pengangkatan yang diluluskan bagi setiap pengangkatan\nPenyelia pengangkatan dan zon larangan masuk\nIsyarat yang jelas (radio atau tangan)\nBerhenti semasa angin kuat atau jika sesiapa memasuki zon\nPeriksa kren, sling, shackle dan cangkuk sebelum digunakan"),
        ppe: t("Helmet, gloves, safety shoes, high-visibility vest", "Topi keledar, sarung tangan, kasut keselamatan, jaket keterlihatan tinggi")
      },
      legalRef: refs(plant("5(6), 15, 16"), osha("27D"), OSHA_RA)
    },
    {
      id: "rigging-slinging",
      category: CAT.lifting,
      activity: t("Rigging and slinging of loads", "Penalian dan pengaitan beban"),
      hazard: t("Defective lifting gear or improper rigging", "Peralatan angkat rosak atau penalian tidak betul"),
      classification: ["physical"],
      effect: t("Sling, shackle or hook fails or load slips. Load strikes a worker.", "Sling, shackle atau cangkuk gagal atau beban tergelincir. Beban menghentam pekerja."),
      existingControls: t("Competent rigger\nLoad balance checked\nNobody under a suspended load", "Penali yang kompeten\nKeseimbangan beban disemak\nTiada sesiapa di bawah beban tergantung"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Certified lifting gear with valid inspection and colour code\nSelect slings by load weight and sling angle\nFit a tag line before lifting", "Peralatan angkat diperakui dengan pemeriksaan sah dan kod warna\nPilih sling mengikut berat beban dan sudut sling\nPasang tali kawalan sebelum mengangkat"),
        administrative: t("Reject damaged, knotted or twisted slings\nCheck gear before each use\nNever stand under a load\nLifting supervisor and signalman control the lift", "Tolak sling yang rosak, berbuku atau terpiuh\nPeriksa peralatan sebelum setiap penggunaan\nJangan berdiri di bawah beban\nPenyelia pengangkatan dan pemberi isyarat mengawal pengangkatan"),
        ppe: t("Helmet, gloves, safety shoes, high-visibility vest", "Topi keledar, sarung tangan, kasut keselamatan, jaket keterlihatan tinggi")
      },
      legalRef: refs(plant("16"), osha("15(2)(a)"), OSHA_RA)
    },
    {
      id: "mobile-plant-blind-spot",
      category: CAT.lifting,
      activity: t("Operating mobile plant and vehicles on site", "Mengendalikan loji bergerak dan kenderaan di tapak"),
      hazard: t("Blind spots; pedestrians in the plant working area", "Titik buta; pejalan kaki di kawasan kerja loji"),
      classification: ["physical"],
      effect: t("Plant hits or runs over a person, or damages property. Serious injury or death.", "Loji melanggar atau melenyek orang, atau merosakkan harta benda. Kecederaan serius atau kematian."),
      existingControls: t("Plant route and exclusion zone set\nBanksman\nDaily pre-start check", "Laluan loji dan zon larangan masuk ditetapkan\nPenunjuk arah (banksman)\nPemeriksaan harian sebelum mula"),
      recommended: {
        elimination: t("Plan the layout so pedestrians do not need to enter the plant area", "Rancang susun atur supaya pejalan kaki tidak perlu memasuki kawasan loji"),
        substitution: t("", ""),
        engineering: t("Physical barriers between pedestrian walkways and plant routes\nReverse camera, alarm and beacon\nOne-way plant route", "Penghadang fizikal antara laluan pejalan kaki dan laluan loji\nKamera undur, penggera dan lampu amaran\nLaluan loji sehala"),
        administrative: t("Banksman when reversing or in tight space\nAgreed signals between operator and ground workers\nNobody inside the swing radius\nAuthorised, competent operators only", "Penunjuk arah semasa mengundur atau di ruang sempit\nIsyarat dipersetujui antara pengendali dan pekerja di tanah\nTiada sesiapa dalam jejari ayunan\nPengendali yang dibenarkan dan kompeten sahaja"),
        ppe: t("High-visibility vest, helmet, safety shoes", "Jaket keterlihatan tinggi, topi keledar, kasut keselamatan")
      },
      legalRef: refs(cdm("29, 30"), osha("15(2)(a)"), OSHA_RA)
    },

    /* ---- 04 Excavation ---- */
    {
      id: "excavation-trench",
      category: CAT.excav,
      activity: t("Excavation and trenching", "Kerja pengorekan dan parit"),
      hazard: t("Trench collapse; person or plant falling in", "Parit runtuh; orang atau loji jatuh ke dalam"),
      classification: ["physical"],
      effect: t("Trench wall collapses. Worker buried, serious injury or death.", "Dinding parit runtuh. Pekerja tertimbus, kecederaan serius atau kematian."),
      existingControls: t("Excavation permit as per site rules\nSoil checked\nSpoil and plant kept away from the edge\nSafe access and exit", "Permit pengorekan mengikut peraturan tapak\nTanah diperiksa\nTanah korekan dan loji jauh dari tepi\nAkses masuk dan keluar yang selamat"),
      recommended: {
        elimination: t("Dig only as deep as necessary\nUse a trenchless method where practicable", "Gali setakat kedalaman yang perlu\nGuna kaedah tanpa parit jika praktik"),
        substitution: t("", ""),
        engineering: t("Shoring, trench box or battering before anyone enters\nLadder within reach\nDewater the trench\nEdge barrier", "Penyokong, kotak parit atau pencerunan sebelum sesiapa masuk\nTangga dalam jangkauan\nSedut keluar air dari parit\nPenghadang di tepi"),
        administrative: t("Designated person inspects at the start of each shift, after any event affecting stability and after any fall of material\nRecord and report unsafe findings\nStop work if the wall moves\nKeep spoil and plant away from the edge", "Orang yang ditetapkan memeriksa pada permulaan setiap syif, selepas sebarang kejadian yang menjejaskan kestabilan dan selepas sebarang bahan runtuh\nRekod dan laporkan dapatan tidak selamat\nHentikan kerja jika dinding bergerak\nJauhkan tanah korekan dan loji dari tepi"),
        ppe: t("Helmet, high-visibility vest, safety shoes", "Topi keledar, jaket keterlihatan tinggi, kasut keselamatan")
      },
      legalRef: refs(cdm("24, 26"), OSHA_RA)
    },
    {
      id: "underground-services",
      category: CAT.excav,
      activity: t("Excavation near existing underground services", "Pengorekan berhampiran perkhidmatan bawah tanah sedia ada"),
      hazard: t("Striking an underground cable, gas or water line", "Terlanggar kabel, paip gas atau paip air bawah tanah"),
      classification: ["physical"],
      effect: t("Electric shock, gas leak, flooding or loss of service.", "Renjatan elektrik, kebocoran gas, banjir atau gangguan perkhidmatan."),
      existingControls: t("Latest service drawings\nHand digging near known services\nOperator and spotter briefed on the no-go zone", "Lukisan perkhidmatan terkini\nPenggalian tangan berhampiran perkhidmatan yang diketahui\nPengendali dan pemerhati diberi taklimat zon larangan"),
      recommended: {
        elimination: t("Re-route the work to avoid live services where practicable", "Alihkan laluan kerja untuk mengelakkan perkhidmatan yang aktif jika praktik"),
        substitution: t("", ""),
        engineering: t("Scan with a cable and pipe locator\nDig trial pits before using the machine\nHand dig near known services", "Imbas dengan alat pengesan kabel dan paip\nGali lubang percubaan sebelum menggunakan mesin\nGali dengan tangan berhampiran perkhidmatan yang diketahui"),
        administrative: t("Excavation permit\nObtain drawings and notify the service owner\nStop if anything unknown is found\nBrief operator and spotter", "Permit pengorekan\nDapatkan lukisan dan maklumkan pemilik perkhidmatan\nBerhenti jika terjumpa sesuatu yang tidak diketahui\nBeri taklimat kepada pengendali dan pemerhati"),
        ppe: t("Helmet, high-visibility vest, safety shoes, insulated gloves for cable work", "Topi keledar, jaket keterlihatan tinggi, kasut keselamatan, sarung tangan berpenebat untuk kerja kabel")
      },
      legalRef: refs(cdm("27"), OSHA_RA)
    },

    /* ---- 05 Structure & concrete works ---- */
    {
      id: "rebar-impalement",
      category: CAT.structure,
      activity: t("Fixing and working around reinforcement bars", "Memasang dan bekerja di sekitar bar tetulang"),
      hazard: t("Protruding reinforcement steel", "Keluli tetulang yang tersembul"),
      classification: ["physical"],
      effect: t("Fall onto rebar. Impalement or deep cut.", "Jatuh ke atas bar tetulang. Tertusuk atau luka dalam."),
      existingControls: t("Rebar ends capped\nArea barricaded\nCages braced", "Hujung bar tetulang ditutup\nKawasan dibarikad\nSangkar tetulang disokong"),
      recommended: {
        elimination: t("Bend back or cut bar ends where the design allows", "Bengkokkan atau potong hujung bar jika reka bentuk membenarkan"),
        substitution: t("", ""),
        engineering: t("Caps or guards on every exposed end\nBrace cages against toppling\nWalkboards over rebar", "Penutup atau pengadang pada setiap hujung terdedah\nSokong sangkar tetulang supaya tidak tumbang\nPapan lalu di atas tetulang"),
        administrative: t("Check caps every shift\nKeep walkways away from protruding steel", "Periksa penutup setiap syif\nJauhkan laluan berjalan daripada keluli tersembul"),
        ppe: t("Helmet, gloves, safety shoes", "Topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(cdm("19, 20"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "concrete-cutting",
      category: CAT.structure,
      activity: t("Cutting, drilling and coring concrete", "Memotong, menggerudi dan mengorek teras konkrit"),
      hazard: t("Silica dust, noise, hand-arm vibration and flying fragments", "Debu silika, bising, getaran tangan-lengan dan serpihan terbang"),
      classification: ["physical", "chemical"],
      effect: t("Lung disease, hearing loss, hand-arm vibration injury, eye or body injury.", "Penyakit paru-paru, kehilangan pendengaran, kecederaan getaran tangan-lengan, kecederaan mata atau badan."),
      existingControls: t("Wet cutting or dust extraction\nCorrect blade and guard\nMachine checked before use", "Pemotongan basah atau penyedutan debu\nBilah dan pengadang yang betul\nMesin diperiksa sebelum digunakan"),
      recommended: {
        elimination: t("Use precast elements or non-cutting fixing methods where practicable", "Guna elemen pra-tuang atau kaedah pemasangan tanpa pemotongan jika praktik"),
        substitution: t("", ""),
        engineering: t("Wet cutting or on-tool dust extraction\nScan for rebar and live cables before drilling\nBarricade against flying fragments", "Pemotongan basah atau penyedutan debu pada alat\nImbas tetulang dan kabel hidup sebelum menggerudi\nBarikad daripada serpihan terbang"),
        administrative: t("Limit exposure time and rotate workers\nChemical health risk assessment for silica dust\nNoise assessment and hearing protection zone where exposure may exceed the limit\nWorker training", "Hadkan masa pendedahan dan pusingkan pekerja\nPenilaian risiko bahan kimia kepada kesihatan bagi debu silika\nPenilaian bising dan zon perlindungan pendengaran jika pendedahan mungkin melebihi had\nLatihan pekerja"),
        ppe: t("Respirator for silica dust, ear protection, face shield, gloves", "Respirator untuk debu silika, pelindung telinga, perisai muka, sarung tangan")
      },
      legalRef: refs(USECHH, NOISE, OSHA_RA)
    },
    {
      id: "formwork",
      category: CAT.structure,
      activity: t("Erecting and stripping formwork and falsework", "Mendirikan dan membuka acuan serta perancah sokongan"),
      hazard: t("Collapse of formwork or falling components", "Acuan runtuh atau komponen jatuh"),
      classification: ["physical"],
      effect: t("Formwork collapses or a part falls. Crush injury, several casualties.", "Acuan runtuh atau bahagian jatuh. Kecederaan hancur, beberapa mangsa."),
      existingControls: t("Erected to approved drawing\nCompetent person checks before pour\nSafe access", "Didirikan mengikut lukisan yang diluluskan\nOrang kompeten memeriksa sebelum tuangan\nAkses selamat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Bracing and base supports as designed\nSafe access and working platform", "Sokongan dan sokongan tapak seperti reka bentuk\nAkses dan platform kerja yang selamat"),
        administrative: t("Written release by a competent person before pouring\nWatch for movement during the pour\nStrip in the planned sequence, not early without approval\nBarricade the area below", "Kebenaran bertulis daripada orang kompeten sebelum tuangan\nPerhatikan pergerakan semasa tuangan\nBuka mengikut urutan yang dirancang, tidak awal tanpa kelulusan\nBarikad kawasan di bawah"),
        ppe: t("Helmet, gloves, safety shoes", "Topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(cdm("21"), OSHA_RA)
    },

    /* ---- 06 Roofing & finishes ---- */
    {
      id: "circular-saw",
      category: CAT.roofing,
      activity: t("Cutting timber with a circular saw", "Memotong kayu dengan gergaji bulat"),
      hazard: t("Contact with the blade and kickback", "Sentuhan dengan bilah dan hentakan balik"),
      classification: ["physical"],
      effect: t("Cuts or amputation; struck by flying pieces.", "Luka atau terputus anggota; terkena serpihan terbang."),
      existingControls: t("Guard and riving knife in place\nTrained worker only\nPush stick used", "Pengadang dan pisau pembelah dipasang\nPekerja terlatih sahaja\nBatang penolak digunakan"),
      recommended: {
        elimination: t("Order timber cut to size to avoid cutting on site", "Tempah kayu yang dipotong mengikut saiz bagi mengelakkan pemotongan di tapak"),
        substitution: t("", ""),
        engineering: t("Guard and riving knife fitted\nBench saw with dust extraction where practicable", "Pengadang dan pisau pembelah dipasang\nGergaji meja dengan penyedut debu jika praktik"),
        administrative: t("Isolate before changing the blade\nTrained and authorised workers only\nKeep hands clear, use a push stick", "Asingkan tenaga sebelum menukar bilah\nPekerja terlatih dan dibenarkan sahaja\nJauhkan tangan, guna batang penolak"),
        ppe: t("Safety glasses, hearing protection, dust mask, safety shoes", "Cermin mata keselamatan, pelindung pendengaran, topeng debu, kasut keselamatan")
      },
      legalRef: refs(osha("15(2)(a)"), NOISE, OSHA_RA)
    },
    {
      id: "ceiling-works",
      category: CAT.roofing,
      activity: t("Removing or installing ceiling boards and overhead services", "Membuka atau memasang papan siling dan perkhidmatan di atas kepala"),
      hazard: t("Falling boards or tools; dust", "Papan atau alat jatuh; habuk"),
      classification: ["physical"],
      effect: t("Board or tool strikes a worker below. Dust irritation to eyes.", "Papan atau alat menghentam pekerja di bawah. Habuk menyebabkan kerengsaan mata."),
      existingControls: t("Area below kept clear\nHelmet, goggles, dust mask", "Kawasan di bawah dikosongkan\nTopi keledar, goggle, topeng debu"),
      recommended: {
        elimination: t("Lower and work on panels at floor level where practicable", "Turunkan dan kerjakan panel di aras lantai jika praktik"),
        substitution: t("", ""),
        engineering: t("Support panels while fixing\nDebris bags or tool lanyards\nStable mobile tower, not chairs or improvised platforms", "Sokong panel semasa memasang\nBeg serpihan atau tali pengikat alat\nMenara bergerak yang stabil, bukan kerusi atau platform buatan sendiri"),
        administrative: t("Two-person handling\nExclusion zone below\nLower panels carefully", "Pengendalian oleh dua orang\nZon larangan masuk di bawah\nTurunkan panel dengan berhati-hati"),
        ppe: t("Helmet, goggles, dust mask", "Topi keledar, goggle, topeng debu")
      },
      legalRef: refs(cdm("19"), FALLS, OSHA_RA)
    },

    /* ---- 07 Electrical ---- */
    {
      id: "temporary-electrical",
      category: CAT.elec,
      activity: t("Temporary power supply and portable electrical equipment", "Bekalan kuasa sementara dan peralatan elektrik mudah alih"),
      hazard: t("Exposed live parts and damaged cables", "Bahagian hidup terdedah dan kabel rosak"),
      classification: ["physical"],
      effect: t("Electric shock, burn or electrocution.", "Renjatan elektrik, melecur atau terkena arus maut."),
      existingControls: t("Distribution board with RCD and weather cover\nCables, plugs and sockets checked\nDamaged cables removed", "Papan agihan dengan RCD dan penutup cuaca\nKabel, palam dan soket diperiksa\nKabel rosak dialihkan"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use battery or low-voltage tools where practicable", "Guna alat berbateri atau voltan rendah jika praktik"),
        engineering: t("RCD of 30 mA or less, tested regularly\nProtect cables or lift them off the ground\nScan for live cables before drilling into existing structure", "RCD 30 mA atau kurang, diuji secara berkala\nLindungi kabel atau angkat dari tanah\nImbas kabel hidup sebelum menggerudi struktur sedia ada"),
        administrative: t("Competent person checks the installation\nLock off before repair\nRegular inspection with colour-coded tags", "Orang kompeten memeriksa pemasangan\nKunci pengasingan sebelum pembaikan\nPemeriksaan berkala dengan tag berkod warna"),
        ppe: t("Insulated gloves where required, safety shoes, helmet", "Sarung tangan berpenebat jika perlu, kasut keselamatan, topi keledar")
      },
      legalRef: refs(elec("24, 36, 111 to 113"), OSHA_RA)
    },
    {
      id: "electrical-live-work",
      category: CAT.elec,
      activity: t("Electrical maintenance and testing", "Penyelenggaraan dan pengujian elektrik"),
      hazard: t("Contact with live conductors; arc flash", "Sentuhan dengan pengalir hidup; kilat arka"),
      classification: ["physical"],
      effect: t("Shock and arc flash burns. Serious injury or death.", "Renjatan dan lecuran kilat arka. Kecederaan serius atau kematian."),
      existingControls: t("Competent electrical person only\nCalibrated tester\nUnauthorised persons kept out", "Orang elektrik yang kompeten sahaja\nPenguji yang ditentukur\nOrang tanpa kebenaran dijauhkan"),
      recommended: {
        elimination: t("Isolate, lock off and prove dead; no live work unless formally approved", "Asingkan, kunci dan sahkan tiada arus; tiada kerja hidup melainkan diluluskan secara rasmi"),
        substitution: t("", ""),
        engineering: t("Lock-out tag-out with personal locks\nTest, prove, test again\nEarth the section being worked on", "Penguncian dan penandaan (LOTO) dengan kunci peribadi\nUji, sahkan, uji semula\nBumikan bahagian yang dikerjakan"),
        administrative: t("Work permit and switching procedure\nClear communication before re-energising\nStandby person", "Permit kerja dan prosedur pensuisan\nKomunikasi yang jelas sebelum membekalkan tenaga semula\nOrang bersedia (standby)"),
        ppe: t("Arc-rated clothing, insulated gloves and face shield for approved live testing, safety shoes", "Pakaian bertaraf arka, sarung tangan berpenebat dan perisai muka untuk ujian hidup yang diluluskan, kasut keselamatan")
      },
      legalRef: refs(elec("20, 111 to 113"), OSHA_RA)
    },
    {
      id: "overhead-power-line",
      category: CAT.elec,
      activity: t("Work or plant operation near overhead power lines", "Kerja atau operasi loji berhampiran talian kuasa atas"),
      hazard: t("Contact or flashover with an overhead line", "Sentuhan atau pelepasan arka dengan talian atas"),
      classification: ["physical"],
      effect: t("Electrocution or fire.", "Terkena arus maut atau kebakaran."),
      existingControls: t("Line voltage known\nSpotter and warning barrier\nNo plant or ladders near the line without assessment", "Voltan talian diketahui\nPemerhati dan penghadang amaran\nTiada loji atau tangga berhampiran talian tanpa penilaian"),
      recommended: {
        elimination: t("Have the line diverted, or isolated and earthed by the owner", "Minta pemilik mengalihkan talian, atau mengasing dan membumikannya"),
        substitution: t("", ""),
        engineering: t("Goal posts and height limiters\nBarriers to keep plant at a safe distance", "Tiang gol dan pengehad ketinggian\nPenghadang bagi mengekalkan loji pada jarak selamat"),
        administrative: t("Permit to work\nMaintain the safe clearance distance; stop if it cannot be kept\nWarning notices where diversion is not possible", "Permit kerja\nKekalkan jarak kelegaan selamat; berhenti jika tidak dapat dikekalkan\nNotis amaran jika pengalihan tidak mungkin"),
        ppe: t("Helmet, high-visibility vest", "Topi keledar, jaket keterlihatan tinggi")
      },
      legalRef: refs(cdm("27"), OSHA_RA)
    },

    /* ---- 08 Solar PV ---- */
    {
      id: "pv-dc-connection",
      category: CAT.solar,
      activity: t("Connecting and testing PV string DC cabling", "Menyambung dan menguji kabel DC rentetan PV"),
      hazard: t("Live DC voltage and arc flash", "Voltan DC hidup dan kilat arka"),
      classification: ["physical"],
      effect: t("Shock, arc burn or fire from a live string or loose connector.", "Renjatan, lecuran arka atau kebakaran daripada rentetan hidup atau penyambung longgar."),
      existingControls: t("Competent person only\nDC-rated insulated tools and calibrated tester", "Orang kompeten sahaja\nAlat berpenebat bertaraf DC dan penguji yang ditentukur"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Cover modules to reduce output where practicable\nCover or tape open connector ends\nLock connectors fully; do not disconnect under load", "Tutup modul bagi mengurangkan keluaran jika praktik\nTutup atau lekatkan pita pada hujung penyambung terbuka\nKunci penyambung sepenuhnya; jangan putuskan semasa berbeban"),
        administrative: t("Treat every string as live\nCheck polarity before connecting\nLock-out tag-out where possible\nStandby person", "Anggap setiap rentetan sebagai hidup\nSemak kekutuban sebelum menyambung\nPenguncian dan penandaan (LOTO) jika boleh\nOrang bersedia (standby)"),
        ppe: t("Insulated gloves, face shield, helmet, safety shoes", "Sarung tangan berpenebat, perisai muka, topi keledar, kasut keselamatan")
      },
      legalRef: refs(elec("111 to 113"), OSHA_RA)
    },
    {
      id: "pv-module-wind",
      category: CAT.solar,
      activity: t("Carrying and placing PV modules on a roof", "Membawa dan meletakkan modul PV di bumbung"),
      hazard: t("Module blown by wind; fall from the roof", "Modul ditiup angin; jatuh dari bumbung"),
      classification: ["physical"],
      effect: t("Module strikes a worker or throws them off balance. Fall from height.", "Modul menghentam pekerja atau menyebabkan hilang imbangan. Jatuh dari tempat tinggi."),
      existingControls: t("Two-person carry\nModules held firmly", "Dibawa oleh dua orang\nModul dipegang dengan kukuh"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Edge protection and lifeline\nLimit the number of modules carried at one time", "Perlindungan tepi dan tali hayat\nHadkan bilangan modul yang dibawa pada satu masa"),
        administrative: t("Set and enforce a wind limit in the permit\nTwo-person carry\nTrained workers", "Tetapkan dan kuat kuasakan had angin dalam permit\nDibawa oleh dua orang\nPekerja terlatih"),
        ppe: t("Harness, helmet, gloves", "Abah-abah, topi keledar, sarung tangan")
      },
      legalRef: refs(FALLS, cdm("36"), osha("26A"))
    },

    /* ---- 09 Pipework & utilities ---- */
    {
      id: "pipe-laying",
      category: CAT.pipe,
      activity: t("Laying and lowering pipes or culverts into a trench", "Meletakkan dan menurunkan paip atau pembetung ke dalam parit"),
      hazard: t("Crushing between pipe sections or against the trench wall; falling load", "Terhimpit antara bahagian paip atau dinding parit; beban jatuh"),
      classification: ["physical"],
      effect: t("Hand or body crushed. Pipe falls into the trench.", "Tangan atau badan terhimpit. Paip jatuh ke dalam parit."),
      existingControls: t("Certified slings and approved lifting plan\nWorkers clear of the suspended pipe and trench side\nGuide with tools or tag line only", "Sling diperakui dan pelan pengangkatan diluluskan\nPekerja jauh dari paip tergantung dan tepi parit\nPandu dengan alat atau tali kawalan sahaja"),
      recommended: {
        elimination: t("Lay from outside the trench using a pipe handler where practicable", "Letakkan dari luar parit menggunakan pengendali paip jika praktik"),
        substitution: t("", ""),
        engineering: t("Shoring or battering before anyone enters\nLifting equipment in sound condition, with a valid certificate of fitness where required", "Penyokong atau pencerunan sebelum sesiapa masuk\nPeralatan angkat dalam keadaan baik, dengan perakuan kelayakan yang sah jika diperlukan"),
        administrative: t("Banksman controls plant and lift\nKeep hands away from joints\nTrench rescue plan", "Penunjuk arah mengawal loji dan pengangkatan\nJauhkan tangan dari sambungan\nPelan menyelamat parit"),
        ppe: t("Helmet, gloves, safety shoes, high-visibility vest", "Topi keledar, sarung tangan, kasut keselamatan, jaket keterlihatan tinggi")
      },
      legalRef: refs(cdm("24"), plant("15, 16"), OSHA_RA)
    },
    {
      id: "pressure-test",
      category: CAT.pipe,
      activity: t("Pressure or hydrostatic testing of pipes or systems", "Ujian tekanan atau hidrostatik paip atau sistem"),
      hazard: t("Pipe burst or sudden release of pressure", "Paip pecah atau pelepasan tekanan secara tiba-tiba"),
      classification: ["physical"],
      effect: t("Parts fly off or fluid is released. Impact or injection injury.", "Bahagian terpelanting atau bendalir terlepas. Kecederaan hentaman atau suntikan bendalir."),
      existingControls: t("Test pressure not exceeded\nCalibrated gauge\nEnd caps and thrust blocks secured\nCompetent person only", "Tekanan ujian tidak dilebihi\nPenolok ditentukur\nTutup hujung dan blok tujah dikukuhkan\nOrang kompeten sahaja"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("End caps and thrust blocks designed for the test pressure\nPressurise and release slowly\nCalibrated gauge and relief valve", "Tutup hujung dan blok tujah direka untuk tekanan ujian\nTekan dan lepaskan tekanan perlahan-lahan\nPenolok ditentukur dan injap pelepas"),
        administrative: t("Barricade the test area and keep people at a safe distance\nAgree test pressure against the pipe specification\nCompetent person supervises the test", "Barikad kawasan ujian dan jauhkan orang pada jarak selamat\nPersetujui tekanan ujian berdasarkan spesifikasi paip\nOrang kompeten menyelia ujian"),
        ppe: t("Helmet, safety glasses, gloves, safety shoes", "Topi keledar, cermin mata keselamatan, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(osha("15(2)"), OSHA_RA)
    },

    /* ---- 10 Road & traffic ---- */
    {
      id: "work-near-live-traffic",
      category: CAT.road,
      activity: t("Work next to live public road traffic", "Kerja bersebelahan trafik jalan awam yang aktif"),
      hazard: t("Struck by a moving vehicle", "Dilanggar kenderaan bergerak"),
      classification: ["physical"],
      effect: t("Worker hit by a passing vehicle. Serious injury or death.", "Pekerja dilanggar kenderaan yang lalu. Kecederaan serius atau kematian."),
      existingControls: t("Approved traffic management plan\nSigns, cones, barriers and traffic marshal\nWorkers kept inside the protected zone", "Pelan pengurusan trafik yang diluluskan\nPapan tanda, kon, penghadang dan pengawal trafik\nPekerja kekal dalam zon terlindung"),
      recommended: {
        elimination: t("Close the lane or divert traffic with authority approval", "Tutup lorong atau lencongkan trafik dengan kelulusan pihak berkuasa"),
        substitution: t("", ""),
        engineering: t("Barrier or crash cushion between workers and traffic\nWarning lights and blinkers at night", "Penghadang atau kusyen pelanggaran antara pekerja dan trafik\nLampu amaran dan lampu berkelip pada waktu malam"),
        administrative: t("Lane closure only with authority permission\nTraffic marshal\nKeep workers inside the protected zone", "Penutupan lorong hanya dengan kebenaran pihak berkuasa\nPengawal trafik\nKekalkan pekerja dalam zon terlindung"),
        ppe: t("High-visibility vest, helmet, safety shoes", "Jaket keterlihatan tinggi, topi keledar, kasut keselamatan")
      },
      legalRef: refs(cdm("29, 30"), OSHA_RA)
    },
    {
      id: "vehicle-reversing",
      category: CAT.road,
      activity: t("Reversing site vehicles", "Mengundurkan kenderaan tapak"),
      hazard: t("Poor visibility when reversing", "Penglihatan terhad semasa mengundur"),
      classification: ["physical"],
      effect: t("Vehicle hits a person, structure or equipment.", "Kenderaan melanggar orang, struktur atau peralatan."),
      existingControls: t("Banksman in tight areas\nWorking reverse alarm\nSeparate pedestrian walkway\nGood lighting", "Penunjuk arah di kawasan sempit\nPenggera undur berfungsi\nLaluan pejalan kaki berasingan\nPencahayaan baik"),
      recommended: {
        elimination: t("One-way route so vehicles do not need to reverse", "Laluan sehala supaya kenderaan tidak perlu mengundur"),
        substitution: t("", ""),
        engineering: t("Reverse camera, alarm and beacon\nLighting on access roads", "Kamera undur, penggera dan lampu amaran\nPencahayaan di jalan akses"),
        administrative: t("Banksman for all reversing near people\nSeparate walkways from vehicle routes", "Penunjuk arah bagi semua pengunduran berhampiran orang\nAsingkan laluan berjalan daripada laluan kenderaan"),
        ppe: t("High-visibility vest, helmet, safety shoes", "Jaket keterlihatan tinggi, topi keledar, kasut keselamatan")
      },
      legalRef: refs(cdm("29, 30"), OSHA_RA)
    },

    /* ---- 11 Hot work & fire ---- */
    {
      id: "welding-cutting",
      category: CAT.hot,
      activity: t("Welding and flame cutting", "Kimpalan dan pemotongan api"),
      hazard: t("Sparks, hot metal and fire; arc radiation and fume", "Percikan api, logam panas dan kebakaran; sinaran arka dan wasap"),
      classification: ["physical", "chemical"],
      effect: t("Burns, eye injury, fire; fume inhalation.", "Lecuran, kecederaan mata, kebakaran; penyedutan wasap."),
      existingControls: t("Equipment, cable and earth clamp checked\nFlammables removed\nFire blanket\nCompetent welder", "Peralatan, kabel dan pengapit bumi diperiksa\nBahan mudah terbakar dialihkan\nSelimut api\nPengimpal yang kompeten"),
      recommended: {
        elimination: t("Use cold methods or prefabricate in a designated safe area", "Guna kaedah sejuk atau prafabrikasi di kawasan selamat yang ditetapkan"),
        substitution: t("", ""),
        engineering: t("Fire blanket or screens to catch sparks\nClear combustible dust and materials\nVentilation or fume extraction", "Selimut api atau skrin untuk menahan percikan\nBersihkan habuk dan bahan mudah terbakar\nPengudaraan atau penyedutan wasap"),
        administrative: t("Hot work permit\nFire watch during and after the work\nFire extinguisher at hand\nScreen the arc from others", "Permit kerja panas\nPengawas api semasa dan selepas kerja\nPemadam api sedia ada\nTabir arka daripada orang lain"),
        ppe: t("Welding helmet, flame-resistant long-sleeved clothing, gloves, apron, respirator where required", "Topeng kimpalan, pakaian lengan panjang tahan api, sarung tangan, apron, respirator jika perlu")
      },
      legalRef: refs(cdm("31, 34"), USECHH, OSHA_RA)
    },
    {
      id: "gas-cylinder",
      category: CAT.hot,
      activity: t("Handling and storing compressed gas cylinders", "Mengendali dan menyimpan silinder gas termampat"),
      hazard: t("Cylinder falling, valve damage or leak", "Silinder jatuh, kerosakan injap atau kebocoran"),
      classification: ["physical", "chemical"],
      effect: t("Leak, fire, explosion or cylinder becoming a projectile. Severe injury.", "Kebocoran, kebakaran, letupan atau silinder menjadi objek terpelanting. Kecederaan teruk."),
      existingControls: t("Cylinders upright and secured\nCaps on when not in use\nOxygen and fuel gas kept apart\nTrained worker", "Silinder tegak dan diikat\nTutup dipasang apabila tidak digunakan\nOksigen dan gas bahan api diasingkan\nPekerja terlatih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Cylinder trolley and secure racks\nFlashback arrestors; regulators checked\nStore oxygen and fuel gas apart with a barrier", "Troli silinder dan rak yang selamat\nPenahan nyalaan balik; pengatur tekanan diperiksa\nSimpan oksigen dan gas bahan api berasingan dengan penghadang"),
        administrative: t("Keep away from heat\nMove only on a trolley\nClose valves when not in use\nLeak test with soapy water", "Jauhkan daripada haba\nPindahkan dengan troli sahaja\nTutup injap apabila tidak digunakan\nUji kebocoran dengan air sabun"),
        ppe: t("Gloves, safety shoes, eye protection", "Sarung tangan, kasut keselamatan, pelindung mata")
      },
      legalRef: refs(CLASSR, osha("15(2)(b)"), OSHA_RA)
    },
    {
      id: "grinder-cutting-disc",
      category: CAT.hot,
      activity: t("Using angle grinders and cutting discs", "Menggunakan pengisar sudut dan cakera pemotong"),
      hazard: t("Flying particles and contact with the disc", "Zarah terbang dan sentuhan dengan cakera"),
      classification: ["physical"],
      effect: t("Eye injury, cuts, serious hand injury.", "Kecederaan mata, luka, kecederaan tangan yang serius."),
      existingControls: t("Correct disc and guard fitted\nMachine checked before use\nBoth hands on the tool", "Cakera dan pengadang yang betul dipasang\nMesin diperiksa sebelum digunakan\nKedua-dua tangan pada alat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Disc rated for the machine speed, checked for cracks\nGuard and side handle fitted\nClamp the workpiece", "Cakera bertaraf untuk kelajuan mesin, diperiksa untuk retak\nPengadang dan pemegang sisi dipasang\nPengapit bahan kerja"),
        administrative: t("Trained operator only\nScreen the area and keep others clear\nIsolate before changing the disc", "Pengendali terlatih sahaja\nTabir kawasan dan jauhkan orang lain\nAsingkan tenaga sebelum menukar cakera"),
        ppe: t("Face shield over safety glasses, gloves, hearing protection", "Perisai muka di atas cermin mata keselamatan, sarung tangan, pelindung pendengaran")
      },
      legalRef: refs(osha("15(2)(a)"), NOISE, OSHA_RA)
    },

    /* ---- 12 Chemical & waste ---- */
    {
      id: "solvent-paint",
      category: CAT.chem,
      activity: t("Applying paint, thinner or solvent-based products", "Menggunakan cat, pencair atau produk berasaskan pelarut"),
      hazard: t("Solvent vapour exposure", "Pendedahan kepada wap pelarut"),
      classification: ["chemical"],
      effect: t("Dizziness, headache, skin irritation; fire if vapours ignite.", "Pening, sakit kepala, kerengsaan kulit; kebakaran jika wap tersulut."),
      existingControls: t("SDS read before use\nVentilated area\nLid kept on\nIgnition sources removed", "SDS dibaca sebelum digunakan\nKawasan berpengudaraan\nTutup dikekalkan\nPunca penyalaan dialihkan"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use water-based or low-VOC products", "Guna produk berasaskan air atau VOC rendah"),
        engineering: t("Mechanical or natural ventilation\nKeep the quantity in use small", "Pengudaraan mekanikal atau semula jadi\nKekalkan kuantiti yang digunakan pada tahap kecil"),
        administrative: t("Chemical health risk assessment kept on site\nWorker training on SDS and labels\nLabel and store properly", "Penilaian risiko bahan kimia kepada kesihatan disimpan di tapak\nLatihan pekerja mengenai SDS dan label\nLabel dan simpan dengan betul"),
        ppe: t("Chemical-resistant gloves, goggles, respirator as the SDS specifies", "Sarung tangan tahan bahan kimia, goggle, respirator seperti ditetapkan dalam SDS")
      },
      legalRef: refs(CLASSR, USECHH, OSHA_RA)
    },
    {
      id: "corrosive-chemicals",
      category: CAT.chem,
      activity: t("Handling acids and corrosive chemicals", "Mengendali asid dan bahan kimia mengakis"),
      hazard: t("Chemical splash", "Percikan bahan kimia"),
      classification: ["physical", "chemical"],
      effect: t("Severe eye and skin burns.", "Lecuran teruk pada mata dan kulit."),
      existingControls: t("SDS read\nCorrect containers\nCareful decanting\nFace shield and chemical gloves", "SDS dibaca\nBekas yang betul\nPemindahan dengan berhati-hati\nPerisai muka dan sarung tangan kimia"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use a weaker or less hazardous product where practicable", "Guna produk yang lebih lemah atau kurang berbahaya jika praktik"),
        engineering: t("Pump or dispenser instead of pouring\nEye wash and neutralising material at the work point", "Pam atau pengagih menggantikan penuangan\nPencuci mata dan bahan peneutral di tempat kerja"),
        administrative: t("Do not overfill containers\nChemical health risk assessment\nMedical surveillance where the assessment requires it\nTraining", "Jangan isi bekas terlalu penuh\nPenilaian risiko bahan kimia kepada kesihatan\nPengawasan perubatan jika penilaian memerlukan\nLatihan"),
        ppe: t("Face shield, chemical-resistant gloves and apron, safety shoes", "Perisai muka, sarung tangan dan apron tahan bahan kimia, kasut keselamatan")
      },
      legalRef: refs(CLASSR, USECHH, OSHA_RA)
    },
    {
      id: "flammable-storage",
      category: CAT.chem,
      activity: t("Storing flammable liquids and gases", "Menyimpan cecair dan gas mudah terbakar"),
      hazard: t("Improper storage of flammable materials", "Penyimpanan bahan mudah terbakar yang tidak betul"),
      classification: ["physical", "chemical"],
      effect: t("Fire or explosion. Injury and damage.", "Kebakaran atau letupan. Kecederaan dan kerosakan."),
      existingControls: t("Labelled, ventilated store\nNo-smoking signs\nExtinguisher nearby", "Stor berlabel dan berpengudaraan\nTanda dilarang merokok\nPemadam api berdekatan"),
      recommended: {
        elimination: t("Keep only one shift of stock at the work area", "Simpan stok untuk satu syif sahaja di kawasan kerja"),
        substitution: t("", ""),
        engineering: t("Bunded, ventilated, lockable store or cabinet away from ignition sources", "Stor atau kabinet berparit, berpengudaraan dan berkunci, jauh dari punca penyalaan"),
        administrative: t("Label and SDS for every product\nChemical register\nEnforce no smoking", "Label dan SDS bagi setiap produk\nDaftar bahan kimia\nKuat kuasakan larangan merokok"),
        ppe: t("Gloves, safety shoes", "Sarung tangan, kasut keselamatan")
      },
      legalRef: refs(CLASSR, USECHH, cdm("31"), OSHA_RA)
    },
    {
      id: "chemical-waste",
      category: CAT.chem,
      activity: t("Collecting and storing chemical and scheduled waste", "Mengumpul dan menyimpan buangan kimia dan buangan terjadual"),
      hazard: t("Improper handling or disposal of chemical waste", "Pengendalian atau pelupusan buangan kimia yang tidak betul"),
      classification: ["chemical"],
      effect: t("Worker exposure and environmental contamination.", "Pendedahan pekerja dan pencemaran alam sekitar."),
      existingControls: t("Waste containers labelled\nDesignated storage area\nIncompatible waste not mixed", "Bekas buangan berlabel\nKawasan simpanan yang ditetapkan\nBuangan tidak serasi tidak dicampur"),
      recommended: {
        elimination: t("Reduce waste at source", "Kurangkan buangan di punca"),
        substitution: t("", ""),
        engineering: t("Separate, labelled, sealed and covered containers", "Bekas berasingan, berlabel, bertutup rapat dan berbumbung"),
        administrative: t("Label with date and waste code\nKeep an inventory\nCollection by a licensed contractor only\nObserve storage time and quantity limits for scheduled waste", "Label dengan tarikh dan kod buangan\nSimpan inventori\nPengumpulan oleh kontraktor berlesen sahaja\nPatuhi had tempoh dan kuantiti simpanan buangan terjadual"),
        ppe: t("Gloves, mask, safety shoes", "Sarung tangan, topeng, kasut keselamatan")
      },
      legalRef: refs(WASTE, t("EQA 1974 (Act 127)", "AKAS 1974 (Akta 127)"), OSHA_RA)
    },

    /* ---- 13 Confined space ---- */
    {
      id: "confined-space-entry",
      category: CAT.confined,
      activity: t("Entry into tanks, pits, vessels or other confined spaces", "Memasuki tangki, lubang, bekas atau ruang terkurung lain"),
      hazard: t("Oxygen deficiency, toxic or flammable atmosphere", "Kekurangan oksigen, atmosfera toksik atau mudah terbakar"),
      classification: ["physical", "chemical"],
      effect: t("Worker loses consciousness or dies. Rescuer also at risk.", "Pekerja pengsan atau mati. Penyelamat turut berisiko."),
      existingControls: t("Confined space permit\nGas test before and during entry\nTrained, authorised entrants only\nStandby person outside", "Permit ruang terkurung\nUjian gas sebelum dan semasa masuk\nPekerja masuk yang terlatih dan dibenarkan sahaja\nOrang bersedia (standby) di luar"),
      recommended: {
        elimination: t("Do the job from outside where practicable (camera, long-reach tools)", "Lakukan kerja dari luar jika praktik (kamera, alat berjangkauan panjang)"),
        substitution: t("", ""),
        engineering: t("Forced ventilation\nContinuous gas monitoring\nRetrieval tripod, harness and lifeline\nCommunication line", "Pengudaraan paksa\nPemantauan gas berterusan\nTripod penyelamat, abah-abah dan tali hayat\nTalian komunikasi"),
        administrative: t("Standby person stays at the entry\nRescue plan rehearsed before the job\nTrained and medically fit entrants\nNo rescue entry without breathing apparatus", "Orang bersedia kekal di pintu masuk\nPelan menyelamat dilatih sebelum kerja\nPekerja masuk terlatih dan sihat dari segi perubatan\nTiada kemasukan menyelamat tanpa alat bantuan pernafasan"),
        ppe: t("Personal gas detector, respiratory protection as required, harness, helmet, gloves, safety shoes", "Pengesan gas peribadi, perlindungan pernafasan jika perlu, abah-abah, topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(ICOP_CS, cdm("31, 35"), OSHA_RA)
    },
    {
      id: "manhole-chamber",
      category: CAT.confined,
      activity: t("Work in manholes, chambers and pits", "Kerja di dalam lurang, kebuk dan lubang"),
      hazard: t("Poor access, engulfment and entrapment", "Akses sukar, terbenam dan terperangkap"),
      classification: ["physical"],
      effect: t("Worker is trapped, falls or cannot be rescued quickly.", "Pekerja terperangkap, jatuh atau tidak dapat diselamatkan dengan segera."),
      existingControls: t("Entry point controlled\nAccess ladder\nAir tested\nNo lone working", "Pintu masuk dikawal\nTangga akses\nUdara diuji\nTiada kerja bersendirian"),
      recommended: {
        elimination: t("Inspect from the surface by camera or pole where practicable", "Periksa dari permukaan menggunakan kamera atau galah jika praktik"),
        substitution: t("", ""),
        engineering: t("Fixed ladder, retrieval line, forced ventilation\nBarrier around the opening", "Tangga tetap, tali penyelamat, pengudaraan paksa\nPenghadang di sekeliling bukaan"),
        administrative: t("Permit based on the confined space assessment\nTest air before and during entry\nStandby person at the entry at all times\nRescue plan in place", "Permit berdasarkan penilaian ruang terkurung\nUji udara sebelum dan semasa masuk\nOrang bersedia di pintu masuk pada setiap masa\nPelan menyelamat disediakan"),
        ppe: t("Helmet, gloves, safety shoes, respiratory protection if required", "Topi keledar, sarung tangan, kasut keselamatan, perlindungan pernafasan jika perlu")
      },
      legalRef: refs(ICOP_CS, cdm("31, 35"), OSHA_RA)
    },

    /* ---- 14 Health, ergonomic & psychosocial ---- */
    {
      id: "manual-handling",
      category: CAT.health,
      activity: t("Manual handling of materials and equipment", "Pengendalian manual bahan dan peralatan"),
      hazard: t("Heavy, awkward or repetitive lifting", "Pengangkatan berat, janggal atau berulang"),
      classification: ["ergonomic"],
      effect: t("Back strain, muscle and hand injuries.", "Ketegangan belakang, kecederaan otot dan tangan."),
      existingControls: t("Correct lifting technique\nTeam lift for bulky items\nGloves, safety shoes", "Teknik mengangkat yang betul\nAngkatan berpasukan untuk barang besar\nSarung tangan, kasut keselamatan"),
      recommended: {
        elimination: t("Use mechanical handling (forklift, crane) instead of carrying where practicable", "Guna pengendalian mekanikal (forklift, kren) menggantikan pengangkutan manual jika praktik"),
        substitution: t("Use smaller or lighter units (for example lighter pack sizes)", "Guna unit lebih kecil atau lebih ringan (contohnya saiz bungkusan lebih ringan)"),
        engineering: t("Provide lifting aids (trolleys, hoists)\nKeep the route level and clear", "Sediakan alat bantu angkat (troli, hoist)\nKekalkan laluan rata dan bersih"),
        administrative: t("Plan the route first\nTeam lift for long or heavy items\nAvoid twisting while carrying\nRotate tasks\nManual handling training", "Rancang laluan terlebih dahulu\nAngkatan berpasukan untuk barang panjang atau berat\nElakkan memusing badan semasa membawa\nPusingkan tugas\nLatihan pengendalian manual"),
        ppe: t("Gloves, safety shoes", "Sarung tangan, kasut keselamatan")
      },
      legalRef: refs(osha("15(2)"), ERA, OSHA_RA)
    },
    {
      id: "noise-exposure",
      category: CAT.health,
      activity: t("Work with noisy machinery or power tools", "Kerja dengan jentera atau alat kuasa yang bising"),
      hazard: t("Noise exposure", "Pendedahan kepada bising"),
      classification: ["physical"],
      effect: t("Temporary or permanent hearing loss, fatigue.", "Kehilangan pendengaran sementara atau kekal, keletihan."),
      existingControls: t("Machines maintained\nHearing protection\nNoise signs", "Mesin diselenggara\nPelindung pendengaran\nTanda amaran bising"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use quieter equipment or methods", "Guna peralatan atau kaedah yang lebih senyap"),
        engineering: t("Maintain machines; fit silencers, enclosures or barriers", "Selenggara mesin; pasang penyenyap, kurungan atau penghadang"),
        administrative: t("Noise monitoring and risk assessment where exposure may exceed the limit\nMark hearing protection zones\nLimit exposure time\nHearing tests and training as required", "Pemantauan bising dan penilaian risiko jika pendedahan mungkin melebihi had\nTandakan zon perlindungan pendengaran\nHadkan masa pendedahan\nUjian pendengaran dan latihan seperti dikehendaki"),
        ppe: t("Ear plugs or ear muffs", "Penyumbat telinga atau penutup telinga")
      },
      legalRef: refs(NOISE, OSHA_RA)
    },
    {
      id: "repetitive-work",
      category: CAT.health,
      activity: t("Repetitive hand tool or fixing work", "Kerja alat tangan atau pemasangan berulang"),
      hazard: t("Repetitive movement and awkward posture", "Pergerakan berulang dan postur janggal"),
      classification: ["ergonomic"],
      effect: t("Wrist, hand or arm pain. Reduced work ability.", "Sakit pergelangan tangan, tangan atau lengan. Keupayaan bekerja menurun."),
      existingControls: t("Task rotation\nShort rest breaks\nTools with suitable grip", "Pusingan tugas\nRehat singkat\nAlat dengan pegangan yang sesuai"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use powered or ergonomic tools instead of manual tools", "Guna alat berkuasa atau ergonomik menggantikan alat manual"),
        engineering: t("Adjust the work height and provide supports to avoid awkward posture", "Laraskan ketinggian kerja dan sediakan sokongan bagi mengelakkan postur janggal"),
        administrative: t("Rotate tasks\nScheduled short breaks\nAvoid long forceful movements without rest\nErgonomics awareness training", "Pusingkan tugas\nRehat singkat berjadual\nElakkan pergerakan berdaya lama tanpa rehat\nLatihan kesedaran ergonomik"),
        ppe: t("Gloves", "Sarung tangan")
      },
      legalRef: refs(ERA, osha("15(2)"), OSHA_RA)
    },
    {
      id: "fatigue-long-hours",
      category: CAT.health,
      activity: t("Extended working hours, overtime or shift work", "Waktu bekerja yang panjang, kerja lebih masa atau kerja syif"),
      hazard: t("Worker fatigue", "Keletihan pekerja"),
      classification: ["psychosocial"],
      effect: t("Errors and poor decisions leading to incidents.", "Kesilapan dan keputusan yang lemah membawa kepada insiden."),
      existingControls: t("Shifts planned to limit overtime\nRest breaks\nSupervisor watches for tired workers", "Syif dirancang untuk mengehadkan kerja lebih masa\nWaktu rehat\nPenyelia memerhati pekerja yang letih"),
      recommended: {
        elimination: t("Plan the programme so overtime is not routine", "Rancang program supaya kerja lebih masa bukan rutin"),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Adequate rest between shifts\nRotate manpower\nKeep tired workers off high-risk tasks (lifting, driving, electrical)\nMonitor hours worked", "Rehat mencukupi antara syif\nPusingkan tenaga kerja\nJauhkan pekerja letih daripada tugas berisiko tinggi (pengangkatan, memandu, elektrik)\nPantau jam bekerja"),
        ppe: t("", "")
      },
      legalRef: refs(EMPACT, osha("15(2)"), OSHA_RA)
    },
    {
      id: "work-pressure-stress",
      category: CAT.health,
      activity: t("Work under tight deadlines or heavy workload", "Kerja di bawah tarikh akhir yang ketat atau beban kerja berat"),
      hazard: t("High work pressure and stress", "Tekanan kerja tinggi dan tekanan perasaan"),
      classification: ["psychosocial"],
      effect: t("Stressed, tired workers take shortcuts or make errors.", "Pekerja yang tertekan dan letih mengambil jalan pintas atau melakukan kesilapan."),
      existingControls: t("Planned breaks\nToolbox talk", "Waktu rehat dirancang\nCeramah kotak alat"),
      recommended: {
        elimination: t("Set a realistic programme", "Tetapkan program yang realistik"),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Enough manpower\nRest breaks\nAllow workers to refuse unsafe shortcuts\nSupervisor watches for stress and fatigue\nListen to workers' concerns", "Tenaga kerja mencukupi\nWaktu rehat\nBenarkan pekerja menolak jalan pintas yang tidak selamat\nPenyelia memerhati tanda tekanan dan keletihan\nDengar kebimbangan pekerja"),
        ppe: t("", "")
      },
      legalRef: refs(osha("15(2)"), EMPACT, OSHA_RA)
    },
    {
      id: "lone-working",
      category: CAT.health,
      activity: t("Working alone in an isolated area", "Bekerja bersendirian di kawasan terpencil"),
      hazard: t("Delayed help after an incident", "Bantuan lewat selepas kejadian"),
      classification: ["psychosocial"],
      effect: t("Injury worsens because help arrives late.", "Kecederaan bertambah teruk kerana bantuan lewat tiba."),
      existingControls: t("Avoid lone work on high-risk tasks\nPhone or radio\nAgreed check-in time", "Elakkan kerja bersendirian bagi tugas berisiko tinggi\nTelefon atau radio\nMasa lapor diri dipersetujui"),
      recommended: {
        elimination: t("No lone work on high-risk tasks; use a buddy", "Tiada kerja bersendirian bagi tugas berisiko tinggi; guna rakan sekerja"),
        substitution: t("", ""),
        engineering: t("Lone worker alarm or man-down device", "Penggera pekerja bersendirian atau peranti man-down"),
        administrative: t("Permit for lone work\nCheck-in times\nSupervisor knows the location and expected duration\nMissed check-in triggers a search", "Permit bagi kerja bersendirian\nMasa lapor diri\nPenyelia tahu lokasi dan anggaran tempoh kerja\nLapor diri terlepas mencetuskan pencarian"),
        ppe: t("", "")
      },
      legalRef: refs(cdm("32"), osha("15(2)(f)"), OSHA_RA)
    },

    /* ---- 15 Machinery & isolation ---- */
    {
      id: "machinery-isolation-loto",
      category: CAT.machinery,
      activity: t("Isolating machinery or conveyors before work", "Mengasingkan jentera atau penghantar sebelum kerja"),
      hazard: t("Unexpected start-up and stored energy", "Permulaan tidak dijangka dan tenaga tersimpan"),
      classification: ["physical"],
      effect: t("Machine starts or moves unexpectedly. Entanglement, crush or death.", "Mesin bermula atau bergerak secara tidak dijangka. Terbelit, terhimpit atau kematian."),
      existingControls: t("Personal lock for each worker\nTry-start test after isolation\nAuthorised person controls the isolation and permit", "Kunci peribadi bagi setiap pekerja\nUjian cuba-mula selepas pengasingan\nOrang yang dibenarkan mengawal pengasingan dan permit"),
      recommended: {
        elimination: t("Shut the plant down before work", "Matikan loji sebelum kerja"),
        substitution: t("", ""),
        engineering: t("Lock out electrical, mechanical and stored energy sources\nRelease belt tension and block against movement", "Kunci semua sumber tenaga elektrik, mekanikal dan tenaga tersimpan\nLepaskan ketegangan tali sawat dan sekat daripada bergerak"),
        administrative: t("Authorised person controls the isolation and permit\nTry-start test after isolation\nNo guard removal unless isolated", "Orang yang dibenarkan mengawal pengasingan dan permit\nUjian cuba-mula selepas pengasingan\nJangan tanggalkan pengadang melainkan telah diasingkan"),
        ppe: t("Helmet, gloves, safety shoes", "Topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(osha("15(2)(a)"), elec("111 to 113"), OSHA_RA)
    },
    {
      id: "machine-guarding",
      category: CAT.machinery,
      activity: t("Operating machinery with rotating parts or nip points", "Mengendalikan jentera dengan bahagian berputar atau titik himpit"),
      hazard: t("Entanglement and unguarded machinery", "Terbelit dan jentera tanpa pengadang"),
      classification: ["physical"],
      effect: t("Hand or body drawn in. Amputation or crushing.", "Tangan atau badan tertarik masuk. Terputus anggota atau hancur."),
      existingControls: t("Guards and emergency stop in place\nAuthorised operators only\nNo loose clothing or jewellery\nWarning signs", "Pengadang dan butang henti kecemasan dipasang\nPengendali yang dibenarkan sahaja\nTiada pakaian longgar atau barang kemas\nTanda amaran"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Fixed guards\nInterlocks and emergency stops tested", "Pengadang tetap\nPengunci dan butang henti kecemasan diuji"),
        administrative: t("Stop and isolate before cleaning, adjusting or clearing blockages\nAuthorised, trained operators only", "Hentikan dan asingkan sebelum membersih, melaras atau membersihkan sumbatan\nPengendali terlatih dan dibenarkan sahaja"),
        ppe: t("Safety shoes, safety glasses; gloves only where they cannot be caught in the machine", "Kasut keselamatan, cermin mata keselamatan; sarung tangan hanya jika tidak boleh tersangkut pada mesin")
      },
      legalRef: refs(osha("15(2)(a)"), OSHA_RA)
    },

    /* ---- 16 Environment & weather ---- */
    {
      id: "heat-exposure",
      category: CAT.weather,
      activity: t("Outdoor work in hot weather", "Kerja luar semasa cuaca panas"),
      hazard: t("Heat exposure", "Pendedahan kepada haba"),
      classification: ["physical"],
      effect: t("Heat stress, dehydration, fainting.", "Tekanan haba, dehidrasi, pengsan."),
      existingControls: t("Heavy work in cooler hours\nDrinking water and shaded rest area\nRegular breaks", "Kerja berat pada waktu lebih sejuk\nAir minuman dan kawasan rehat berteduh\nRehat berkala"),
      recommended: {
        elimination: t("Reschedule heavy work to cooler hours", "Jadualkan semula kerja berat pada waktu lebih sejuk"),
        substitution: t("", ""),
        engineering: t("Shaded rest area with cool water and fans", "Kawasan rehat berteduh dengan air sejuk dan kipas"),
        administrative: t("Scheduled rest breaks\nRotate workers on heavy tasks\nAcclimatise new workers\nSupervisor and buddy watch for symptoms\nCool and treat anyone showing symptoms", "Rehat berjadual\nPusingkan pekerja bagi tugas berat\nBiasakan pekerja baharu dengan cuaca\nPenyelia dan rakan sekerja memerhati simptom\nSejukkan dan rawat sesiapa yang menunjukkan simptom"),
        ppe: t("Light long-sleeved clothing, helmet", "Pakaian lengan panjang yang ringan, topi keledar")
      },
      legalRef: refs(cdm("36"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "lightning-storm",
      category: CAT.weather,
      activity: t("Outdoor work during thunderstorms", "Kerja luar semasa ribut petir"),
      hazard: t("Lightning strike", "Panahan petir"),
      classification: ["physical"],
      effect: t("Electrocution or death.", "Terkena arus maut atau kematian."),
      existingControls: t("Stop outdoor work at a lightning alert or thunder\nShelter\nStay away from metal structures and tall plant", "Hentikan kerja luar apabila amaran petir atau guruh\nBerteduh\nJauhi struktur logam dan loji tinggi"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Lightning detector with alarm for roof or crane work", "Pengesan petir dengan penggera bagi kerja bumbung atau kren"),
        administrative: t("Written stop-work and restart rule\nShelter in a building or vehicle, not under trees, scaffold or open steel\nHeadcount afterwards\nWorkers may leave imminent danger after informing the employer", "Peraturan bertulis untuk berhenti dan memulakan semula kerja\nBerlindung dalam bangunan atau kenderaan, bukan di bawah pokok, perancah atau keluli terbuka\nKira kehadiran selepas itu\nPekerja boleh meninggalkan bahaya yang akan berlaku selepas memaklumkan majikan"),
        ppe: t("", "")
      },
      legalRef: refs(osha("26A"), cdm("36"))
    }
  ];
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HIRARC_HAZARDS; }

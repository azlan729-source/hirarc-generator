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
  function osha(sec) { return t("OSHA 1994 (Act 514) s." + sec, "AKKP 1994 (Akta 514) sek. " + sec); }
  var OSHA_RA = osha("18B");
  var PLANT_EN = "Plant Requiring CF Regulations 2024 [P.U.(A) 99/2024] reg ";
  var PLANT_MS = "Peraturan-Peraturan KKP (Loji yang Menghendaki Perakuan Kelayakan) 2024 [P.U.(A) 99/2024] per. ";
  function plant(regs) { return t(PLANT_EN + regs, PLANT_MS + regs); }
  var NOISE = t("Noise Exposure Regulations 2019 [P.U.(A) 60/2019]",
                "Peraturan-Peraturan KKP (Pendedahan Bising) 2019 [P.U.(A) 60/2019]");
  var USECHH = t("USECHH Regulations 2000 [P.U.(A) 131/2000]",
                 "Peraturan-Peraturan KKP (Penggunaan dan Piawaian Pendedahan Bahan Kimia Berbahaya kepada Kesihatan) 2000 [P.U.(A) 131/2000]");
  var CLASSR = t("CLASS Regulations 2013 [P.U.(A) 310/2013]",
                 "Peraturan-Peraturan KKP (Pengelasan, Pelabelan dan Lembaran Data Keselamatan Bahan Kimia Berbahaya) 2013 [P.U.(A) 310/2013]");
  var ELEC = t("Electricity Regulations 1994 [P.U.(A) 38/1994]",
               "Peraturan-Peraturan Elektrik 1994 [P.U.(A) 38/1994]");
  var FALLS = t("DOSH Guidelines for the Prevention of Falls at Workplaces 2007",
                "Garis Panduan JKKP bagi Pencegahan Kejatuhan di Tempat Kerja 2007");
  var ICOP_CS = t("DOSH Industry Code of Practice for Safe Working in a Confined Space 2010",
                  "Tataamalan Industri JKKP Bekerja Selamat di Dalam Ruang Terkurung 2010");
  var ERA = t("DOSH Guidelines on Ergonomics Risk Assessment at Workplace 2017",
              "Garis Panduan JKKP Penilaian Risiko Ergonomik di Tempat Kerja 2017");
  var WASTE = t("EQ (Scheduled Wastes) Regulations 2005 [P.U.(A) 294/2005]",
                "Peraturan-Peraturan Kualiti Alam Sekeliling (Buangan Terjadual) 2005 [P.U.(A) 294/2005]");
  var EMPACT = t("Employment Act 1955 (Act 265) s.60A", "Akta Kerja 1955 (Akta 265) sek. 60A");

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
        elimination: t("Plan deliveries and cable routes so materials and cables do not cross walkways", "Rancang penghantaran dan laluan kabel supaya bahan dan kabel tidak melintasi laluan berjalan"),
        substitution: t("", ""),
        engineering: t("Level or surface uneven ground\nFixed walkway or anti-slip mats at wet areas\nFixed or temporary lighting at stairs, access routes and night-work areas, with emergency backup\nRoute cables overhead or use cable covers", "Ratakan atau lapisi permukaan tidak rata\nLaluan tetap atau tikar anti-gelincir di kawasan basah\nPencahayaan tetap atau sementara di tangga, laluan akses dan kawasan kerja malam, dengan lampu kecemasan sandaran\nSalurkan kabel di atas atau guna penutup kabel"),
        administrative: t("Assign housekeeping to each team and check at the end of the shift\nInclude walkways in routine inspections\nBarricade and mark hazardous areas", "Tetapkan kekemasan kepada setiap pasukan dan semak pada akhir syif\nMasukkan laluan berjalan dalam pemeriksaan berkala\nBarikad dan tandakan kawasan berbahaya"),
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
      effect: t("Stack topples. Crush or foot injury.", "Susunan runtuh. Kecederaan himpitan atau kaki."),
      existingControls: t("Stack on firm, level ground within a safe height\nChock round items\nKeep access clear", "Susun di atas tanah yang kukuh dan rata pada ketinggian selamat\nGanjal barang bulat\nKekalkan akses bersih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Level, hard standing\nRacks or pallets for tall or loose stock", "Tapak keras yang rata\nRak atau palet untuk stok tinggi atau longgar"),
        administrative: t("Reduce stock held at the work area (deliver as needed)\nHeavy items at the bottom, limit stack height\nSegregate by type\nInspect stacks after rain or wind", "Kurangkan stok di kawasan kerja (hantar mengikut keperluan)\nBarang berat di bawah, hadkan ketinggian susunan\nAsingkan mengikut jenis\nPeriksa susunan selepas hujan atau angin"),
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
      existingControls: t("Full body harness with lifeline\nToolbox talk before start\nSupervision at the work area", "Abah-abah badan penuh dengan tali hayat\nTaklimat keselamatan (toolbox talk) sebelum mula\nPenyeliaan di kawasan kerja"),
      recommended: {
        elimination: t("Do the work at ground level (prefabricate) where practicable", "Lakukan kerja di aras tanah (prafabrikasi) jika praktikal"),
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
      existingControls: t("Scaffold with platform, guardrails and access ladder\nInspected and tagged before use\nToolbox talk", "Perancah dengan platform, pagar pelindung dan tangga akses\nDiperiksa dan ditag sebelum digunakan\nTaklimat keselamatan (toolbox talk)"),
      recommended: {
        elimination: t("Reduce work at height by prefabricating at ground level", "Kurangkan kerja di tempat tinggi dengan prafabrikasi di aras tanah"),
        substitution: t("Use a MEWP or mobile tower for short-duration work", "Guna MEWP atau menara bergerak untuk kerja jangka pendek"),
        engineering: t("Erected, altered and dismantled by a competent scaffolder only\nBase plates, bracing and ties as designed\nDo not exceed the design load", "Didirikan, diubah dan dibuka oleh pemasang perancah yang kompeten sahaja\nPlat tapak, sokongan dan ikatan seperti reka bentuk\nJangan melebihi beban reka bentuk"),
        administrative: t("Re-inspect and re-tag after a storm, impact or any alteration\nDismantle from the top down, lower parts by rope\nBarricade the area below", "Periksa semula dan tag semula selepas ribut, hentaman atau sebarang pengubahsuaian\nBuka dari atas ke bawah, turunkan bahagian dengan tali\nBarikad kawasan di bawah"),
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
        engineering: t("Walkway along the structural line\nNet under the roof where practicable\nCover or guard every skylight and opening\nLifeline with full tie-off", "Laluan berjalan mengikut garisan struktur\nJaring di bawah bumbung jika praktikal\nTutup atau pagar setiap tingkap bumbung dan bukaan\nTali hayat dengan pengikatan penuh"),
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
      effect: t("Load drops or strikes a worker. Crush injury or death.", "Beban jatuh atau menghentam pekerja. Kecederaan himpitan atau kematian."),
      existingControls: t("Competent operator, signalman and rigger\nCertified lifting gear\nToolbox talk", "Pengendali, pemberi isyarat dan penali yang kompeten\nPeralatan angkat yang diperakui\nTaklimat keselamatan (toolbox talk)"),
      recommended: {
        elimination: t("Prefabricate to reduce the number of lifts", "Prafabrikasi untuk mengurangkan bilangan pengangkatan"),
        substitution: t("", ""),
        engineering: t("Rated capacity indicator and limit switches fitted and working\nOutrigger pads on firm ground, fully extended and levelled\nTag line to control the load", "Penunjuk kapasiti terkadar dan suis had dipasang dan berfungsi\nPad outrigger di atas tanah kukuh, dipanjangkan sepenuhnya dan diratakan\nTali kawalan untuk mengawal beban"),
        administrative: t("Confirm the crane has a valid certificate of fitness before use\nTest limit switches and indicators before each shift\nApproved lifting plan for each lift, with the correct sling angle\nLifting supervisor and exclusion zone; never lift over people\nClear signals (radio or hand)\nStop in strong wind or if anyone enters the zone\nInspect crane, slings, shackles and hooks before use", "Sahkan kren mempunyai perakuan kelayakan yang sah sebelum digunakan\nUji suis had dan penunjuk sebelum setiap syif\nPelan pengangkatan yang diluluskan bagi setiap pengangkatan, dengan sudut sling yang betul\nPenyelia pengangkatan dan zon larangan masuk; jangan angkat di atas orang\nIsyarat yang jelas (radio atau tangan)\nBerhenti semasa angin kuat atau jika sesiapa memasuki zon\nPeriksa kren, sling, shackle dan cangkuk sebelum digunakan"),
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
        engineering: t("Lifting beam, spreader bar or purpose-made lifting points to keep sling angles within limits\nFit a tag line before lifting", "Rasuk pengangkat, bar penyebar atau titik angkat khas bagi mengekalkan sudut sling dalam had\nPasang tali kawalan sebelum mengangkat"),
        administrative: t("Use only certified lifting gear with a valid inspection and colour code\nSelect slings by load weight and sling angle\nReject damaged, knotted or twisted slings\nCheck gear before each use\nNever stand under a load\nLifting supervisor and signalman control the lift", "Guna hanya peralatan angkat diperakui dengan pemeriksaan sah dan kod warna\nPilih sling mengikut berat beban dan sudut sling\nTolak sling yang rosak, berbuku atau terpiuh\nPeriksa peralatan sebelum setiap penggunaan\nJangan berdiri di bawah beban\nPenyelia pengangkatan dan pemberi isyarat mengawal pengangkatan"),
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
        administrative: t("Agreed signals between operator and ground workers\nNobody inside the swing radius\nAuthorised, competent operators only\nReview the traffic and plant plan whenever the site layout changes", "Isyarat dipersetujui antara pengendali dan pekerja di tanah\nTiada sesiapa dalam jejari ayunan\nPengendali yang dibenarkan dan kompeten sahaja\nKaji semula pelan trafik dan loji setiap kali susun atur tapak berubah"),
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
        elimination: t("Dig only as deep as necessary\nUse a trenchless method where practicable", "Gali setakat kedalaman yang perlu\nGuna kaedah tanpa parit jika praktikal"),
        substitution: t("", ""),
        engineering: t("Shoring, trench box or battering before anyone enters\nLadder within reach\nDewater the trench\nEdge barrier", "Penyokong, kotak parit atau pencerunan sebelum sesiapa masuk\nTangga dalam jangkauan\nSedut keluar air dari parit\nPenghadang di tepi"),
        administrative: t("Designated person inspects at the start of each shift, after any event affecting stability and after any fall of material\nRecord and report unsafe findings\nStop work if the wall moves\nSet and mark a minimum stand-off distance for spoil, plant and vehicle traffic", "Orang yang ditetapkan memeriksa pada permulaan setiap syif, selepas sebarang kejadian yang menjejaskan kestabilan dan selepas sebarang bahan runtuh\nRekod dan laporkan dapatan tidak selamat\nHentikan kerja jika dinding bergerak\nTetapkan dan tandakan jarak minimum bagi tanah korekan, loji dan lalu lintas kenderaan dari tepi"),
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
        elimination: t("Re-route the work to avoid live services where practicable", "Alihkan laluan kerja untuk mengelakkan perkhidmatan yang aktif jika praktikal"),
        substitution: t("Use vacuum or hydro excavation near known services where practicable", "Guna pengorekan vakum atau hidro berhampiran perkhidmatan yang diketahui jika praktikal"),
        engineering: t("Fence off the located service route to keep machines out of the no-go zone", "Pagar laluan perkhidmatan yang telah dikesan bagi menghalang mesin daripada zon larangan masuk"),
        administrative: t("Scan with a cable and pipe locator and mark the results before digging\nDig trial pits to confirm service positions before using the machine\nExcavation permit\nObtain drawings and notify the service owner\nStop if anything unknown is found\nBrief operator and spotter", "Imbas dengan alat pengesan kabel dan paip dan tandakan hasilnya sebelum menggali\nGali lubang percubaan untuk mengesahkan kedudukan perkhidmatan sebelum menggunakan mesin\nPermit pengorekan\nDapatkan lukisan dan maklumkan pemilik perkhidmatan\nBerhenti jika terjumpa sesuatu yang tidak diketahui\nBeri taklimat kepada pengendali dan pemerhati"),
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
        engineering: t("Impact-rated caps or guards on every exposed end, not improvised caps\nTemporary stays or guys to hold tall cages against toppling and wind\nWalkboards over rebar", "Penutup atau pengadang bertaraf hentaman pada setiap hujung terdedah, bukan penutup buatan sendiri\nStay atau tali sauh sementara untuk menahan sangkar tinggi daripada tumbang dan angin\nPapan lalu di atas tetulang"),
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
        elimination: t("Use precast elements or non-cutting fixing methods where practicable", "Guna elemen pra-tuang atau kaedah pemasangan tanpa pemotongan jika praktikal"),
        substitution: t("", ""),
        engineering: t("Enclose or screen the cutting area to contain dust and noise\nScan for rebar and live cables before drilling\nBarricade against flying fragments", "Kurung atau tabir kawasan pemotongan bagi menahan debu dan bising\nImbas tetulang dan kabel hidup sebelum menggerudi\nBarikad daripada serpihan terbang"),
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
      effect: t("Formwork collapses or a part falls. Crush injury, several casualties.", "Acuan runtuh atau bahagian jatuh. Kecederaan himpitan, beberapa mangsa."),
      existingControls: t("Erected to approved drawing\nCompetent person checks before pour\nSafe access", "Didirikan mengikut lukisan yang diluluskan\nOrang kompeten memeriksa sebelum tuangan\nAkses selamat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Bracing and base supports as designed\nWorking platform with guardrails and toe boards", "Sokongan rasuk dan penyokong tapak seperti reka bentuk\nPlatform kerja dengan pagar pelindung dan papan tapak"),
        administrative: t("Record the competent person's release in writing before each pour\nWatch for movement during the pour\nStrip in the planned sequence, not early without approval\nBarricade the area below", "Rekodkan kebenaran orang kompeten secara bertulis sebelum setiap tuangan\nPerhatikan pergerakan semasa tuangan\nBuka mengikut urutan yang dirancang, tidak awal tanpa kelulusan\nBarikad kawasan di bawah"),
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
        engineering: t("Fence or jig to hold the timber so hands stay clear of the blade\nBench saw with dust extraction where practicable", "Pagar atau jig untuk memegang kayu supaya tangan jauh daripada bilah\nGergaji meja dengan penyedut debu jika praktikal"),
        administrative: t("Isolate before changing the blade\nInspect the blade for damage or dull teeth before each use\nKeep the work area clear of offcuts", "Asingkan tenaga sebelum menukar bilah\nPeriksa bilah untuk kerosakan atau gigi tumpul sebelum setiap penggunaan\nKekalkan kawasan kerja bebas daripada potongan sisa"),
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
        elimination: t("Lower and work on panels at floor level where practicable", "Turunkan dan kerjakan panel di aras lantai jika praktikal"),
        substitution: t("", ""),
        engineering: t("Support panels while fixing\nDebris bags or tool lanyards\nStable mobile tower, not chairs or improvised platforms", "Sokong panel semasa memasang\nBeg serpihan atau tali pengikat alat\nMenara bergerak yang stabil, bukan kerusi atau platform buatan sendiri"),
        administrative: t("Two-person handling\nBarricade and sign the exclusion zone below\nLower panels carefully", "Pengendalian oleh dua orang\nBarikad dan pasang tanda pada zon larangan masuk di bawah\nTurunkan panel dengan berhati-hati"),
        ppe: t("Helmet, sealed goggles, particulate respirator suitable for the dust, gloves", "Topi keledar, goggle tertutup, respirator zarah yang sesuai untuk debu, sarung tangan")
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
        substitution: t("Use battery or low-voltage tools where practicable", "Guna alat berbateri atau voltan rendah jika praktikal"),
        engineering: t("RCD of 30 mA or less, tested regularly\nProtect cables or lift them off the ground", "RCD 30 mA atau kurang, diuji secara berkala\nLindungi kabel atau angkat dari tanah"),
        administrative: t("Competent person checks the installation\nLock off before repair\nRegular inspection with colour-coded tags\nScan for live cables before drilling into existing structure", "Orang kompeten memeriksa pemasangan\nKunci pengasingan sebelum pembaikan\nPemeriksaan berkala dengan tag berkod warna\nImbas kabel hidup sebelum menggerudi struktur sedia ada"),
        ppe: t("Insulated gloves where required, safety shoes, helmet", "Sarung tangan berpenebat jika perlu, kasut keselamatan, topi keledar")
      },
      legalRef: refs(ELEC, OSHA_RA)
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
      legalRef: refs(ELEC, OSHA_RA)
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
        engineering: t("Goal posts and height limiters\nFixed stand-off barriers set at the safe clearance distance from the line", "Tiang gol dan pengehad ketinggian\nPenghadang jarak tetap ditetapkan pada jarak kelegaan selamat dari talian"),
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
        engineering: t("Cover modules to reduce output where practicable\nCover or tape open connector ends\nLock connectors fully; do not disconnect under load", "Tutup modul bagi mengurangkan keluaran jika praktikal\nTutup atau lekatkan pita pada hujung penyambung terbuka\nKunci penyambung sepenuhnya; jangan putuskan semasa berbeban"),
        administrative: t("Treat every string as live\nCheck polarity before connecting\nLock-out tag-out where possible\nStandby person", "Anggap setiap rentetan sebagai hidup\nSemak kekutuban sebelum menyambung\nPenguncian dan penandaan (LOTO) jika boleh\nOrang bersedia (standby)"),
        ppe: t("Insulated gloves, face shield, helmet, safety shoes", "Sarung tangan berpenebat, perisai muka, topi keledar, kasut keselamatan")
      },
      legalRef: refs(ELEC, OSHA_RA)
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
        engineering: t("Edge protection and lifeline", "Perlindungan tepi dan tali hayat"),
        administrative: t("Set and enforce a wind limit in the permit; stop carrying when it is exceeded\nLimit the number of modules carried at one time\nTrained workers", "Tetapkan dan kuat kuasakan had angin dalam permit; berhenti membawa modul apabila had dilebihi\nHadkan bilangan modul yang dibawa pada satu masa\nPekerja terlatih"),
        ppe: t("Harness, helmet, gloves", "Abah-abah, topi keledar, sarung tangan")
      },
      legalRef: refs(FALLS, cdm("36"), OSHA_RA)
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
        elimination: t("Lay from outside the trench using a pipe handler where practicable", "Letakkan dari luar parit menggunakan pengendali paip jika praktikal"),
        substitution: t("", ""),
        engineering: t("Shoring or battering before anyone enters\nPipe guides or stop blocks at the joint so sections cannot swing into the trench wall", "Penyokong atau pencerunan sebelum sesiapa masuk\nPemandu paip atau blok henti di sambungan supaya bahagian paip tidak berayun ke dinding parit"),
        administrative: t("Confirm lifting equipment is in sound condition, with a valid certificate of fitness where required\nBanksman controls plant and lift\nKeep hands away from joints\nTrench rescue plan", "Sahkan peralatan angkat dalam keadaan baik, dengan perakuan kelayakan yang sah jika diperlukan\nPenunjuk arah mengawal loji dan pengangkatan\nJauhkan tangan dari sambungan\nPelan menyelamat parit"),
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
        engineering: t("End caps and thrust blocks designed for the test pressure\nPressurise and release slowly\nRelief valve set at the approved test pressure", "Tutup hujung dan blok tujah direka untuk tekanan ujian\nTekan dan lepaskan tekanan perlahan-lahan\nInjap pelepas ditetapkan pada tekanan ujian yang diluluskan"),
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
        administrative: t("Lane closure only with authority permission\nBrief all workers on the traffic plan at the start of each shift and when it changes\nCheck signs, cones and lights each shift, and at night", "Penutupan lorong hanya dengan kebenaran pihak berkuasa\nBeri taklimat kepada semua pekerja tentang pelan trafik pada permulaan setiap syif dan apabila ia berubah\nPeriksa papan tanda, kon dan lampu setiap syif, dan pada waktu malam"),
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
        engineering: t("Reverse camera, proximity sensors and beacon\nPhysical barriers between walkways and vehicle routes", "Kamera undur, penderia jarak dan lampu amaran\nPenghadang fizikal antara laluan berjalan dan laluan kenderaan"),
        administrative: t("Agree signals between driver and banksman; driver stops if the banksman is out of view\nPre-start check of mirrors, camera and alarm\nSpeed limit on site routes", "Persetujui isyarat antara pemandu dan penunjuk arah; pemandu berhenti jika penunjuk arah tidak kelihatan\nPemeriksaan sebelum mula bagi cermin, kamera dan penggera\nHad laju di laluan tapak"),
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
        elimination: t("Prefabricate in a designated safe area to avoid hot work at the point of use", "Prafabrikasi di kawasan selamat yang ditetapkan bagi mengelakkan kerja panas di tempat penggunaan"),
        substitution: t("Use cold methods (mechanical fixing, cold cutting) instead of hot work where practicable", "Guna kaedah sejuk (pemasangan mekanikal, pemotongan sejuk) menggantikan kerja panas jika praktikal"),
        engineering: t("Screens or curtains that catch sparks and shield others from arc radiation\nClear combustible dust and materials\nVentilation or fume extraction", "Skrin atau langsir yang menahan percikan dan melindungi orang lain daripada sinaran arka\nBersihkan habuk dan bahan mudah terbakar\nPengudaraan atau penyedutan wasap"),
        administrative: t("Hot work permit\nFire watch during and after the work\nFire extinguisher at hand", "Permit kerja panas\nPengawas api semasa dan selepas kerja\nPemadam api sedia ada"),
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
        engineering: t("Cylinder trolley and secure racks\nFlashback arrestors; regulators checked\nDedicated locked cylinder store with fuel gas and oxygen in separate bays", "Troli silinder dan rak yang selamat\nPenahan nyalaan balik; pengatur tekanan diperiksa\nStor silinder khas berkunci dengan gas bahan api dan oksigen dalam petak berasingan"),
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
        engineering: t("Disc rated for the machine speed, checked for cracks\nSide handle and a dead-man (no lock-on) switch fitted\nClamp the workpiece\nScreens or curtains to contain sparks and fragments from others", "Cakera bertaraf untuk kelajuan mesin, diperiksa untuk retak\nPemegang sisi dan suis dead-man (tanpa kunci hidup) dipasang\nPengapit bahan kerja\nSkrin atau langsir bagi menahan percikan dan serpihan daripada orang lain"),
        administrative: t("Trained operator only\nKeep others clear of the work area\nIsolate before changing the disc", "Pengendali terlatih sahaja\nJauhkan orang lain daripada kawasan kerja\nAsingkan tenaga sebelum menukar cakera"),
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
        engineering: t("Mechanical ventilation or local exhaust at the work point where natural ventilation is not enough\nKeep the quantity in use small", "Pengudaraan mekanikal atau sedutan setempat di tempat kerja jika pengudaraan semula jadi tidak mencukupi\nKekalkan kuantiti yang digunakan pada tahap kecil"),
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
        substitution: t("Use a weaker or less hazardous product where practicable", "Guna produk yang lebih lemah atau kurang berbahaya jika praktikal"),
        engineering: t("Pump or dispenser instead of pouring\nEye wash and neutralising material at the work point", "Pam atau pengagih menggantikan penuangan\nPencuci mata dan bahan peneutral di tempat kerja"),
        administrative: t("Do not overfill containers\nChemical health risk assessment\nMedical surveillance where the assessment requires it\nTraining", "Jangan isi bekas terlalu penuh\nPenilaian risiko bahan kimia kepada kesihatan\nPengawasan perubatan jika penilaian memerlukan\nLatihan"),
        ppe: t("Splash goggles under the face shield, chemical-resistant apron and boots; confirm glove material against the SDS", "Goggle percikan di bawah perisai muka, apron dan but tahan bahan kimia; sahkan bahan sarung tangan berdasarkan SDS")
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
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Bunded, lockable flammables cabinet or store, kept away from ignition sources", "Stor atau kabinet bahan mudah terbakar berbenteng dan berkunci, jauh dari punca penyalaan"),
        administrative: t("Keep only one shift of stock at the work area\nSDS available at the store for every product\nChemical register\nEnforce no smoking", "Simpan stok untuk satu syif sahaja di kawasan kerja\nSDS tersedia di stor bagi setiap produk\nDaftar bahan kimia\nKuat kuasakan larangan merokok"),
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
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Separate, sealed containers with spill containment (bunded tray or secondary container)", "Bekas berasingan dan bertutup rapat dengan pembendungan tumpahan (dulang berbenteng atau bekas sekunder)"),
        administrative: t("Order only the quantity needed, to reduce waste at source\nLabel with date and waste code\nKeep an inventory\nCollection by a licensed contractor only\nObserve storage time and quantity limits for scheduled waste", "Pesan kuantiti yang diperlukan sahaja bagi mengurangkan buangan di punca\nLabel dengan tarikh dan kod buangan\nSimpan inventori\nPengumpulan oleh kontraktor berlesen sahaja\nPatuhi had tempoh dan kuantiti simpanan buangan terjadual"),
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
        elimination: t("Do the job from outside where practicable (camera, long-reach tools)", "Lakukan kerja dari luar jika praktikal (kamera, alat berjangkauan panjang)"),
        substitution: t("", ""),
        engineering: t("Forced ventilation\nContinuous gas monitoring with alarms, calibrated before use\nRetrieval tripod, harness and lifeline\nCommunication line", "Pengudaraan paksa\nPemantauan gas berterusan dengan penggera, ditentukur sebelum digunakan\nTripod penyelamat, abah-abah dan tali hayat\nTalian komunikasi"),
        administrative: t("Standby person has no other duties, keeps continuous contact and never enters to rescue\nRescue plan rehearsed before the job\nMedical fitness check for entrants\nNo rescue entry without breathing apparatus", "Orang bersedia tidak mempunyai tugas lain, sentiasa berhubung dan tidak sekali-kali masuk untuk menyelamat\nPelan menyelamat dilatih sebelum kerja\nPemeriksaan kesihatan bagi pekerja masuk\nTiada kemasukan menyelamat tanpa alat bantuan pernafasan"),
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
        elimination: t("Inspect from the surface by camera or pole where practicable", "Periksa dari permukaan menggunakan kamera atau galah jika praktikal"),
        substitution: t("", ""),
        engineering: t("Retrieval line or tripod, forced ventilation\nBarrier around the opening", "Tali penyelamat atau tripod, pengudaraan paksa\nPenghadang di sekeliling bukaan"),
        administrative: t("Permit based on the confined space assessment\nRecord gas test results on the permit\nStandby person at the entry at all times\nRescue plan in place", "Permit berdasarkan penilaian ruang terkurung\nRekod keputusan ujian gas pada permit\nOrang bersedia di pintu masuk pada setiap masa\nPelan menyelamat disediakan"),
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
        elimination: t("Use mechanical handling (forklift, crane) instead of carrying where practicable", "Guna pengendalian mekanikal (forklift, kren) menggantikan pengangkutan manual jika praktikal"),
        substitution: t("Use smaller or lighter units (for example lighter pack sizes)", "Guna unit lebih kecil atau lebih ringan (contohnya saiz bungkusan lebih ringan)"),
        engineering: t("Provide lifting aids (trolleys, hoists)\nKeep the route level and clear", "Sediakan alat bantu angkat (troli, hoist)\nKekalkan laluan rata dan bersih"),
        administrative: t("Plan the route and drop-off point first\nSet a maximum weight per person using the ergonomics risk assessment\nAvoid twisting while carrying\nRotate tasks\nManual handling training", "Rancang laluan dan tempat letak terlebih dahulu\nTetapkan berat maksimum bagi setiap orang menggunakan penilaian risiko ergonomik\nElakkan memusing badan semasa membawa\nPusingkan tugas\nLatihan pengendalian manual"),
        ppe: t("", "")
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
        engineering: t("Fit silencers, enclosures or barriers\nPrefer low-noise tools and place noisy plant away from workers", "Pasang penyenyap, kurungan atau penghadang\nUtamakan alat bising rendah dan letakkan loji bising jauh daripada pekerja"),
        administrative: t("Noise monitoring and risk assessment where exposure may exceed the limit\nMark hearing protection zones\nLimit exposure time\nHearing tests and training as required", "Pemantauan bising dan penilaian risiko jika pendedahan mungkin melebihi had\nTandakan zon perlindungan pendengaran\nHadkan masa pendedahan\nUjian pendengaran dan latihan seperti dikehendaki"),
        ppe: t("Ear plugs or ear muffs rated for the measured noise level, fitted and worn correctly", "Penyumbat telinga atau penutup telinga bertaraf untuk tahap bising yang diukur, dipasang dan dipakai dengan betul")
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
        administrative: t("Schedule micro-breaks and stretching at set intervals\nAvoid long forceful movements without rest\nErgonomics awareness training\nReport early symptoms to the supervisor", "Jadualkan rehat mikro dan regangan pada selang tetap\nElakkan pergerakan berdaya lama tanpa rehat\nLatihan kesedaran ergonomik\nLaporkan simptom awal kepada penyelia"),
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
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Plan the programme so overtime is not routine\nAdequate rest between shifts\nRotate manpower\nKeep tired workers off high-risk tasks (lifting, driving, electrical)\nMonitor hours worked", "Rancang program supaya kerja lebih masa bukan rutin\nRehat mencukupi antara syif\nPusingkan tenaga kerja\nJauhkan pekerja letih daripada tugas berisiko tinggi (pengangkatan, memandu, elektrik)\nPantau jam bekerja"),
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
      existingControls: t("Planned breaks\nToolbox talk", "Waktu rehat dirancang\nTaklimat keselamatan (toolbox talk)"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Set a realistic programme and review it when the workload changes\nEnough manpower\nAllow workers to refuse unsafe shortcuts\nSupervisor watches for stress and fatigue\nListen to workers' concerns", "Tetapkan program yang realistik dan kaji semula apabila beban kerja berubah\nTenaga kerja mencukupi\nBenarkan pekerja menolak jalan pintas yang tidak selamat\nPenyelia memerhati tanda tekanan dan keletihan\nDengar kebimbangan pekerja"),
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
        elimination: t("Re-plan the task so it is done by two people, or when others are present", "Rancang semula tugas supaya dilakukan oleh dua orang, atau apabila orang lain berada di tempat kerja"),
        substitution: t("", ""),
        engineering: t("Lone worker alarm or man-down device", "Penggera pekerja bersendirian atau peranti man-down"),
        administrative: t("Permit for lone work\nSupervisor knows the location and expected duration\nMissed check-in triggers an agreed search and emergency response\nLone-worker risk assessment, including medical fitness", "Permit bagi kerja bersendirian\nPenyelia tahu lokasi dan anggaran tempoh kerja\nLapor diri terlepas mencetuskan pencarian dan tindak balas kecemasan yang dipersetujui\nPenilaian risiko pekerja bersendirian, termasuk kesihatan"),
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
        administrative: t("Written lock-out tag-out procedure for the machine, with a group lock box where several workers are involved\nHandover record when an isolation passes between shifts\nNo guard removal unless isolated", "Prosedur penguncian dan penandaan (LOTO) bertulis bagi mesin, dengan kotak kunci kumpulan jika melibatkan beberapa pekerja\nRekod serah tugas apabila pengasingan berpindah antara syif\nJangan tanggalkan pengadang melainkan telah diasingkan"),
        ppe: t("Helmet, gloves, safety shoes", "Topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(osha("15(2)(a)"), OSHA_RA)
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
        engineering: t("Interlocked guards where regular access is needed\nEmergency stops tested", "Pengadang berpengunci di tempat akses kerap diperlukan\nButang henti kecemasan diuji"),
        administrative: t("Stop and isolate before cleaning, adjusting or clearing blockages\nTraining on the machine's hazards and the emergency stop locations", "Hentikan dan asingkan sebelum membersih, melaras atau membersihkan sumbatan\nLatihan mengenai bahaya mesin dan lokasi butang henti kecemasan"),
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
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Fans or cooling at the rest area, and shade over fixed work points", "Kipas atau penyejukan di kawasan rehat, dan teduhan di atas titik kerja tetap"),
        administrative: t("Adjust work-rest cycles to the heat stress level found in the assessment\nRotate workers on heavy tasks\nAcclimatise new workers\nSupervisor and buddy watch for symptoms\nCool and treat anyone showing symptoms", "Laraskan kitaran kerja-rehat mengikut tahap tekanan haba yang ditemui dalam penilaian\nPusingkan pekerja bagi tugas berat\nBiasakan pekerja baharu dengan cuaca\nPenyelia dan rakan sekerja memerhati simptom\nSejukkan dan rawat sesiapa yang menunjukkan simptom"),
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
        administrative: t("Written restart rule, with a waiting period after the last lightning or thunder set in the site rules\nShelter in a building or vehicle, not under trees, scaffold or open steel\nHeadcount afterwards\nWorkers may leave a position of imminent danger after informing the employer, where the employer fails to act to remove the danger", "Peraturan bertulis untuk memulakan semula kerja, dengan tempoh menunggu selepas kilat atau guruh terakhir ditetapkan dalam peraturan tapak\nBerlindung dalam bangunan atau kenderaan, bukan di bawah pokok, perancah atau keluli terbuka\nKira kehadiran selepas itu\nPekerja boleh meninggalkan tempat yang menghadapi bahaya yang hampir berlaku selepas memaklumkan majikan, jika majikan gagal mengambil tindakan untuk menghapuskan bahaya itu"),
        ppe: t("", "")
      },
      legalRef: refs(osha("26A"), cdm("36"), OSHA_RA)
    },
    {
      id: "heavy-rain-flood",
      category: CAT.weather,
      activity: t("Outdoor and site work during heavy rain or monsoon season", "Kerja luar dan kerja tapak semasa hujan lebat atau musim tengkujuh"),
      hazard: t("Heavy rain, flash flood and waterlogged ground", "Hujan lebat, banjir kilat dan tanah bertakung air"),
      classification: ["physical"],
      effect: t("Slips and falls on wet surfaces, workers swept away by floodwater, excavation collapse or flooding, electric shock from wet equipment, vehicle accidents due to poor visibility.", "Tergelincir dan jatuh di permukaan basah, pekerja dihanyutkan air banjir, pengorekan runtuh atau dinaiki air, kejutan elektrik daripada peralatan basah, kemalangan kenderaan akibat jarak penglihatan rendah."),
      existingControls: t("Check weather warnings\nStop outdoor work during heavy rain\nSite drains kept clear", "Semak amaran cuaca\nHentikan kerja luar semasa hujan lebat\nLongkang tapak sentiasa bersih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Site drainage, sumps and pumps sized for heavy rain\nDistribution boards covered and raised above flood level, with RCD/ELCB on all temporary supply\nShoring or battering, and edge bunds to keep run-off out of excavations\nMaterials, chemicals and fuel stored on high ground", "Saliran tapak, takungan dan pam yang mencukupi untuk hujan lebat\nPapan agihan elektrik ditutup dan dinaikkan melebihi paras banjir, dengan RCD/ELCB pada semua bekalan sementara\nSokongan tebing atau cerun landai, dan ban tepi supaya air larian tidak masuk ke pengorekan\nBahan, bahan kimia dan bahan api disimpan di kawasan tinggi"),
        administrative: t("Check MetMalaysia warnings every day and before high-risk work\nSet clear stop-work and restart rules for heavy rain\nInspect excavations, scaffolds, access routes and electrical equipment after rain before restarting\nFlood evacuation route and assembly point on high ground, briefed in toolbox talks\nNo entry into floodwater, fast-flowing drains or flooded excavations\nSuspend lifting and work at height on wet, slippery surfaces", "Semak amaran MetMalaysia setiap hari dan sebelum kerja berisiko tinggi\nTetapkan peraturan jelas untuk berhenti dan mula semula kerja semasa hujan lebat\nPeriksa pengorekan, perancah, laluan akses dan peralatan elektrik selepas hujan sebelum kerja dimulakan semula\nLaluan pemindahan banjir dan tempat berkumpul di kawasan tinggi, dimaklumkan dalam taklimat keselamatan\nDilarang masuk ke air banjir, longkang yang deras atau pengorekan yang dinaiki air\nTangguhkan kerja mengangkat dan kerja di tempat tinggi di atas permukaan basah dan licin"),
        ppe: t("Raincoat, safety boots with slip-resistant soles, high-visibility vest", "Baju hujan, kasut keselamatan bertapak anti-gelincir, jaket keterlihatan tinggi")
      },
      legalRef: refs(cdm("36"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "strong-wind",
      category: CAT.weather,
      activity: t("Lifting, work at height and roof work in strong wind", "Kerja mengangkat, kerja di tempat tinggi dan kerja bumbung semasa angin kencang"),
      hazard: t("Strong wind and sudden gusts", "Angin kencang dan tiupan angin mengejut"),
      classification: ["physical"],
      effect: t("Falls from height, suspended loads swinging or dropping, crane or MEWP overturning, flying roofing sheets and debris, collapse of hoarding, scaffold sheeting or trees.", "Jatuh dari tempat tinggi, beban tergantung berayun atau terjatuh, kren atau MEWP terbalik, kepingan bumbung dan serpihan berterbangan, hoarding, kain perancah atau pokok tumbang."),
      existingControls: t("Stop lifting when wind is above the crane manufacturer's limit\nLoose materials tied down", "Hentikan kerja mengangkat apabila angin melebihi had pengeluar kren\nBahan longgar diikat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Anemometer on the crane or at the highest work point, with a readout for the operator\nRoof sheets, panels and stored materials tied down or weighted at the end of each shift\nHoarding, scaffold sheeting and netting designed and checked for wind load", "Anemometer pada kren atau di titik kerja tertinggi, dengan paparan untuk operator\nKepingan bumbung, panel dan bahan simpanan diikat atau diberatkan pada setiap akhir syif\nHoarding, kain perancah dan jaring direka dan diperiksa untuk beban angin"),
        administrative: t("Wind speed limits for lifting, MEWP and roof work written in the lift plan and site rules, following manufacturer's limits\nCheck the forecast before planned lifts and work at height\nStop work and secure the site before a storm arrives\nUse tag lines to control suspended loads\nInspect scaffolds, hoarding and temporary structures after a storm before reuse", "Had kelajuan angin bagi kerja mengangkat, MEWP dan kerja bumbung ditulis dalam pelan angkat dan peraturan tapak, mengikut had pengeluar\nSemak ramalan cuaca sebelum kerja mengangkat dan kerja di tempat tinggi yang dirancang\nHentikan kerja dan amankan tapak sebelum ribut tiba\nGunakan tali panduan (tag line) untuk mengawal beban tergantung\nPeriksa perancah, hoarding dan struktur sementara selepas ribut sebelum digunakan semula"),
        ppe: t("Safety helmet with chin strap, full body harness when working at height, safety glasses", "Topi keselamatan bertali dagu, abah-abah badan penuh semasa kerja di tempat tinggi, cermin mata keselamatan")
      },
      legalRef: refs(cdm("36"), FALLS, OSHA_RA)
    }
  ];
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HIRARC_HAZARDS; }

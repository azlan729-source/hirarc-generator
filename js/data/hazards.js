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
      activity: t("Walking areas and access routes", "Kawasan berjalan dan laluan akses di tapak"),
      hazard: t("Slippery or uneven ground, loose material, trailing cables", "Permukaan licin atau tidak rata, bahan bersepah, kabel berjuntai"),
      classification: ["physical"],
      effect: t("Slips, trips and falls. Sprains, broken bones, minor to moderate injury.", "Tergelincir, tersandung, jatuh. Terseliuh, patah tulang, cedera ringan hingga sederhana."),
      existingControls: t("Keep walkways clean and dry\nClear loose material and cables\nLight the walkways\nHousekeeping every day", "Kekalkan laluan bersih dan kering\nAlihkan bahan dan kabel yang bersepah\nPasang lampu di laluan\nKemas tapak setiap hari"),
      recommended: {
        elimination: t("Plan deliveries and cable runs so nothing crosses a walkway", "Rancang penghantaran dan laluan kabel supaya tiada yang melintasi laluan berjalan"),
        substitution: t("", ""),
        engineering: t("Level or surface uneven ground\nFixed walkway or anti-slip mats at wet areas\nFit fixed or temporary lights at stairs, access routes and night-work areas, with emergency backup lights\nRun cables overhead or use cable covers", "Ratakan atau lapis tanah yang tidak rata\nLaluan tetap atau tikar anti-gelincir di kawasan basah\nPasang lampu tetap atau sementara di tangga, laluan akses dan kawasan kerja malam, dengan lampu kecemasan sandaran\nSalurkan kabel di atas atau guna penutup kabel"),
        administrative: t("Give each team an area to keep tidy and check it at the end of the shift\nCheck walkways in routine inspections\nBarricade and mark hazard areas", "Beri setiap pasukan kawasan untuk dikemas dan semak pada akhir syif\nSemak laluan dalam pemeriksaan berkala\nBarikad dan tandakan kawasan berbahaya"),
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
      effect: t("Stack falls over. Crushed or foot injury.", "Susunan tumbang. Terhimpit atau kaki cedera."),
      existingControls: t("Stack on firm, level ground, within a safe height\nChock round items\nKeep access open", "Susun di atas tanah keras dan rata, pada ketinggian selamat\nGanjal barang bulat\nBiar akses sentiasa terbuka"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Level hard standing\nRacks or pallets for tall or loose stock", "Tapak keras yang rata\nRak atau palet untuk stok tinggi atau longgar"),
        administrative: t("Hold less stock at the work area; deliver as needed\nPut heavy items at the bottom and limit stack height\nSeparate by type\nCheck stacks after rain or wind", "Kurangkan stok di kawasan kerja; hantar bila perlu\nLetak barang berat di bawah dan hadkan ketinggian susunan\nAsingkan ikut jenis\nPeriksa susunan selepas hujan atau angin"),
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
      effect: t("Falls off the roof or edge. Dead or badly hurt.", "Jatuh dari bumbung atau tepi. Maut atau cedera parah."),
      existingControls: t("Wear a full body harness with lifeline\nToolbox talk before starting\nSupervisor at the work area", "Pakai abah-abah badan penuh dengan tali hayat\nToolbox talk sebelum mula\nPenyelia berada di kawasan kerja"),
      recommended: {
        elimination: t("Do the work at ground level (prefabricate)", "Buat kerja di aras tanah (prafabrikasi)"),
        substitution: t("Use a MEWP or scaffold platform, not the roof or a ladder", "Guna MEWP atau platform perancah, bukan terus di bumbung atau tangga"),
        engineering: t("Edge protection, or a rated lifeline with 100% tie-off\nRoof ladder or crawling board on slopes and wet sheets\nBarricade the drop zone below", "Pasang perlindungan tepi, atau tali hayat bertaraf dengan pengikatan 100%\nTangga bumbung atau papan merangkak di cerun dan kepingan basah\nBarikad zon jatuhan di bawah"),
        administrative: t("Work at height permit\nRescue plan, including how to bring a suspended worker down fast\nStop work in rain, strong wind or lightning\nUse trained, competent workers", "Permit kerja di tempat tinggi\nPelan menyelamat, termasuk cara menurunkan pekerja yang tergantung dengan cepat\nHentikan kerja semasa hujan, angin kuat atau kilat\nGuna pekerja yang terlatih dan kompeten"),
        ppe: t("Full body harness, checked before every use\nHelmet with chin strap, non-slip safety shoes", "Abah-abah badan penuh, periksa sebelum setiap kali guna\nTopi keledar bertali dagu, kasut keselamatan anti-gelincir")
      },
      legalRef: refs(FALLS, cdm("19"), osha("15(2)"), OSHA_RA)
    },
    {
      id: "scaffold-work",
      category: CAT.height,
      activity: t("Erecting, using and dismantling scaffold", "Mendirikan, menggunakan dan membuka perancah"),
      hazard: t("Unsafe or incomplete scaffold; overloading", "Perancah tidak selamat atau tidak lengkap; beban berlebihan"),
      classification: ["physical"],
      effect: t("Scaffold collapses or a worker falls. Several people hurt or killed.", "Perancah runtuh atau pekerja jatuh. Beberapa orang cedera atau maut."),
      existingControls: t("Scaffold with platform, guardrails and access ladder\nInspect and tag before use\nToolbox talk", "Perancah ada platform, pagar pelindung dan tangga akses\nPeriksa dan tag sebelum guna\nToolbox talk"),
      recommended: {
        elimination: t("Prefabricate at ground level to cut work at height", "Prafabrikasi di aras tanah untuk kurangkan kerja di tempat tinggi"),
        substitution: t("Use a MEWP or mobile tower for short jobs", "Guna MEWP atau menara bergerak untuk kerja singkat"),
        engineering: t("Let only a competent scaffolder erect, alter or dismantle it\nBase plates, bracing and ties as designed\nDo not go over the design load", "Hanya pemasang perancah yang kompeten boleh mendirikan, mengubah atau membuka\nPlat tapak, sokongan dan ikatan ikut reka bentuk\nJangan lebihi beban reka bentuk"),
        administrative: t("Re-inspect and re-tag after a storm, a knock or any alteration\nDismantle from the top down and lower parts by rope\nBarricade the area below", "Periksa dan tag semula selepas ribut, hentaman atau sebarang ubah suai\nBuka dari atas ke bawah, turunkan bahagian dengan tali\nBarikad kawasan di bawah"),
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
      effect: t("Steps through the sheet and falls. Dead or badly hurt.", "Memijak kepingan, tembus lalu jatuh. Maut atau cedera parah."),
      existingControls: t("Treat every existing roof sheet as fragile\nPut crawling boards over the sheets\nCover skylights", "Anggap semua kepingan bumbung sedia ada rapuh\nLetak papan merangkak di atas kepingan\nTutup tingkap bumbung"),
      recommended: {
        elimination: t("Work from below or from a MEWP so nobody walks on the roof", "Kerja dari bawah atau dari MEWP supaya tiada orang berjalan di atas bumbung"),
        substitution: t("", ""),
        engineering: t("Lay a walkway along the structural line\nFit a net under the roof\nCover or guard every skylight and opening\nLifeline with full tie-off", "Pasang laluan mengikut garisan struktur\nPasang jaring di bawah bumbung\nTutup atau pagar setiap tingkap bumbung dan bukaan\nTali hayat dengan pengikatan penuh"),
        administrative: t("Do not walk directly on the sheets\nRescue plan\nPermit to work", "Jangan jalan terus di atas kepingan\nPelan menyelamat\nPermit kerja"),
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
      effect: t("Load drops or swings into a worker. Crushed or killed.", "Beban jatuh atau berayun mengenai pekerja. Terhimpit atau maut."),
      existingControls: t("Competent operator, signalman and rigger\nCertified lifting gear\nToolbox talk", "Pengendali, pemberi isyarat dan penali yang kompeten\nPeralatan angkat diperakui\nToolbox talk"),
      recommended: {
        elimination: t("Prefabricate to cut the number of lifts", "Prafabrikasi untuk kurangkan bilangan pengangkatan"),
        substitution: t("", ""),
        engineering: t("Fit a rated capacity indicator and limit switches, and keep them working\nSet outrigger pads on firm ground, fully extended and levelled\nUse a tag line to control the load", "Pasang penunjuk kapasiti terkadar dan suis had, pastikan berfungsi\nLetak pad outrigger di atas tanah keras, panjangkan penuh dan ratakan\nGuna tag line untuk kawal beban"),
        administrative: t("Check the crane has a valid certificate of fitness before use\nTest limit switches and indicators before each shift\nGet an approved lifting plan for every lift, with the right sling angle\nLifting supervisor and exclusion zone. Never lift over people\nUse clear signals (radio or hand)\nStop in strong wind or if anyone enters the zone\nInspect crane, slings, shackles and hooks before use", "Semak kren ada perakuan kelayakan yang sah sebelum guna\nUji suis had dan penunjuk sebelum setiap syif\nDapatkan pelan pengangkatan yang diluluskan untuk setiap angkatan, dengan sudut sling yang betul\nLantik penyelia pengangkatan dan tetapkan zon larangan masuk. Jangan angkat di atas orang\nGuna isyarat yang jelas (radio atau tangan)\nBerhenti bila angin kuat atau ada orang masuk zon\nPeriksa kren, sling, shackle dan cangkuk sebelum guna"),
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
      effect: t("Sling, shackle or hook fails, or the load slips. Load hits a worker.", "Sling, shackle atau cangkuk putus, atau beban tergelincir. Beban kena pekerja."),
      existingControls: t("Competent rigger\nCheck the load balance\nKeep everyone out from under a suspended load", "Penali yang kompeten\nSemak keseimbangan beban\nJangan sesiapa berdiri di bawah beban tergantung"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Use a lifting beam, spreader bar or purpose-made lifting points to keep sling angles within limits\nFit a tag line before lifting", "Guna rasuk pengangkat, bar penyebar atau titik angkat khas untuk jaga sudut sling dalam had\nPasang tag line sebelum angkat"),
        administrative: t("Use only certified lifting gear with a valid inspection and colour code\nChoose slings by load weight and sling angle\nReject damaged, knotted or twisted slings\nCheck gear before every use\nNever stand under a load\nLifting supervisor and signalman control the lift", "Guna hanya peralatan angkat diperakui, dengan pemeriksaan sah dan kod warna\nPilih sling ikut berat beban dan sudut sling\nTolak sling yang rosak, berbuku atau terpiuh\nPeriksa peralatan sebelum setiap kali guna\nJangan berdiri di bawah beban\nPenyelia pengangkatan dan pemberi isyarat kawal pengangkatan"),
        ppe: t("Helmet, gloves, safety shoes, high-visibility vest", "Topi keledar, sarung tangan, kasut keselamatan, jaket keterlihatan tinggi")
      },
      legalRef: refs(plant("16"), osha("15(2)(a)"), OSHA_RA)
    },
    {
      id: "mobile-plant-blind-spot",
      category: CAT.lifting,
      activity: t("Operating mobile plant and vehicles on site", "Mengendalikan loji bergerak dan kenderaan di tapak"),
      hazard: t("Blind spots, pedestrians in the plant area", "Titik buta, pejalan kaki dalam kawasan kerja loji"),
      classification: ["physical"],
      effect: t("Plant hits or runs over someone, or damages property. Serious injury or death.", "Loji langgar atau lenyek orang, atau rosakkan harta benda. Cedera serius atau maut."),
      existingControls: t("Set the plant route and exclusion zone\nBanksman\nPre-start check every day", "Tetapkan laluan loji dan zon larangan masuk\nBanksman\nPemeriksaan sebelum mula setiap hari"),
      recommended: {
        elimination: t("Plan the layout so pedestrians do not need to enter the plant area", "Rancang susun atur supaya pejalan kaki tidak perlu memasuki kawasan loji"),
        substitution: t("", ""),
        engineering: t("Physical barriers between walkways and plant routes\nReverse camera, alarm and beacon\nOne-way plant route", "Penghadang fizikal antara laluan pejalan kaki dan laluan loji\nKamera undur, penggera dan lampu amaran\nLaluan loji sehala"),
        administrative: t("Agree signals between operator and ground workers\nKeep everyone out of the swing radius\nLet only authorised, competent operators drive\nReview the traffic and plant plan when the site layout changes", "Setuju isyarat antara pengendali dan pekerja di tanah\nJangan sesiapa berada dalam jejari ayunan\nHanya pengendali yang dibenarkan dan kompeten boleh memandu\nKaji semula pelan trafik dan loji bila susun atur tapak berubah"),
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
      effect: t("Trench wall collapses. Worker buried, badly hurt or killed.", "Dinding parit runtuh. Pekerja tertimbus, cedera parah atau maut."),
      existingControls: t("Excavation permit per site rules\nCheck the soil\nKeep spoil and plant away from the edge\nSafe way in and out", "Permit pengorekan ikut peraturan tapak\nPeriksa tanah\nJauhkan tanah korekan dan loji dari tepi\nAkses masuk dan keluar yang selamat"),
      recommended: {
        elimination: t("Dig only as deep as needed\nUse a trenchless method", "Gali setakat kedalaman yang perlu\nGuna kaedah tanpa parit"),
        substitution: t("", ""),
        engineering: t("Shoring, trench box or battering before anyone enters\nLadder within reach\nPump the water out of the trench\nEdge barrier", "Pasang penyokong, kotak parit atau cerun sebelum sesiapa masuk\nTangga dalam jangkauan\nSedut air keluar dari parit\nPenghadang di tepi"),
        administrative: t("A designated person inspects at the start of each shift, after anything that could affect stability, and after any fall of material\nRecord and report unsafe findings\nStop work if the wall moves\nSet and mark a minimum stand-off distance from the edge for spoil, plant and vehicles", "Orang yang ditetapkan memeriksa pada permulaan setiap syif, selepas apa-apa yang boleh menjejaskan kestabilan, dan selepas tanah atau bahan runtuh\nRekod dan laporkan dapatan tidak selamat\nHentikan kerja jika dinding bergerak\nTetapkan dan tandakan jarak minimum dari tepi untuk tanah korekan, loji dan kenderaan"),
        ppe: t("Helmet, high-visibility vest, safety shoes", "Topi keledar, jaket keterlihatan tinggi, kasut keselamatan")
      },
      legalRef: refs(cdm("24, 26"), OSHA_RA)
    },
    {
      id: "underground-services",
      category: CAT.excav,
      activity: t("Excavation near existing underground services", "Pengorekan berhampiran perkhidmatan bawah tanah sedia ada"),
      hazard: t("Hitting an underground cable, gas line or water line", "Terlanggar kabel, paip gas atau paip air bawah tanah"),
      classification: ["physical"],
      effect: t("Electric shock, gas leak, flooding or loss of service.", "Renjatan elektrik, kebocoran gas, banjir atau gangguan perkhidmatan."),
      existingControls: t("Use the latest service drawings\nHand dig near known services\nBrief operator and spotter on the no-go zone", "Guna lukisan perkhidmatan terkini\nGali dengan tangan berhampiran perkhidmatan yang diketahui\nBeri taklimat zon larangan kepada pengendali dan pemerhati"),
      recommended: {
        elimination: t("Re-route the work to stay clear of live services", "Alihkan laluan kerja supaya jauh dari perkhidmatan yang aktif"),
        substitution: t("Use vacuum or hydro excavation near known services", "Guna pengorekan vakum atau hidro berhampiran perkhidmatan yang diketahui"),
        engineering: t("Fence off the located service route to keep machines out of the no-go zone", "Pagar laluan perkhidmatan yang dikesan supaya mesin tidak masuk zon larangan"),
        administrative: t("Scan with a cable and pipe locator and mark the results before digging\nDig trial pits to confirm service positions before using the machine\nExcavation permit\nGet drawings and tell the service owner\nStop if you find anything unknown\nBrief operator and spotter", "Imbas dengan pengesan kabel dan paip, tandakan hasilnya sebelum menggali\nGali lubang percubaan untuk sahkan kedudukan perkhidmatan sebelum guna mesin\nPermit pengorekan\nDapatkan lukisan dan maklumkan pemilik perkhidmatan\nBerhenti jika jumpa sesuatu yang tidak dikenali\nBeri taklimat kepada pengendali dan pemerhati"),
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
      effect: t("Falls onto rebar. Impaled or deep cut.", "Jatuh atas bar tetulang. Tertusuk atau luka dalam."),
      existingControls: t("Cap the rebar ends\nBarricade the area\nBrace the cages", "Tutup hujung bar tetulang\nBarikad kawasan\nSokong sangkar tetulang"),
      recommended: {
        elimination: t("Bend back or cut bar ends where the design allows", "Bengkokkan atau potong hujung bar jika reka bentuk membenarkan"),
        substitution: t("", ""),
        engineering: t("Put impact-rated caps or guards on every exposed end. No homemade caps\nUse temporary stays or guys to hold tall cages against toppling and wind\nLay walkboards over the rebar", "Pasang penutup atau pengadang bertaraf hentaman pada setiap hujung terdedah. Jangan guna penutup buatan sendiri\nGuna stay atau tali sauh sementara untuk tahan sangkar tinggi daripada tumbang dan angin\nLetak papan lalu di atas tetulang"),
        administrative: t("Check the caps every shift\nKeep walkways away from protruding steel", "Periksa penutup setiap syif\nJauhkan laluan berjalan dari keluli tersembul"),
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
      existingControls: t("Wet cutting or dust extraction\nCorrect blade and guard\nCheck the machine before use", "Pemotongan basah atau penyedut debu\nBilah dan pengadang yang betul\nPeriksa mesin sebelum guna"),
      recommended: {
        elimination: t("Use precast elements or fixing methods that need no cutting", "Guna elemen pra-tuang atau kaedah pemasangan tanpa pemotongan"),
        substitution: t("", ""),
        engineering: t("Enclose or screen the cutting area to hold in dust and noise\nScan for rebar and live cables before drilling\nBarricade against flying fragments", "Kurung atau tabir kawasan pemotongan untuk tahan debu dan bising\nImbas tetulang dan kabel hidup sebelum menggerudi\nBarikad daripada serpihan terbang"),
        administrative: t("Limit exposure time and rotate workers\nChemical health risk assessment for silica dust\nNoise assessment, and a hearing protection zone where exposure may go over the limit\nTrain workers", "Hadkan masa pendedahan dan pusingkan pekerja\nPenilaian risiko bahan kimia kepada kesihatan bagi debu silika\nPenilaian bising dan zon perlindungan pendengaran jika pendedahan boleh melebihi had\nLatih pekerja"),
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
      effect: t("Formwork collapses or a part falls. Crush injuries, several casualties.", "Acuan runtuh atau ada bahagian jatuh. Terhimpit, beberapa mangsa."),
      existingControls: t("Erect to the approved drawing\nCompetent person checks before the pour\nSafe access", "Dirikan ikut lukisan yang diluluskan\nOrang kompeten periksa sebelum tuangan\nAkses selamat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Bracing and base supports as designed\nWorking platform with guardrails and toe boards", "Penggaga dan penyokong tapak ikut reka bentuk\nPlatform kerja dengan pagar pelindung dan papan tapak"),
        administrative: t("Get the competent person's release in writing before each pour\nWatch for movement during the pour\nStrip in the planned sequence; never early without approval\nBarricade the area below", "Dapatkan kebenaran bertulis orang kompeten sebelum setiap tuangan\nPerhatikan pergerakan semasa tuangan\nBuka ikut urutan yang dirancang; jangan buka awal tanpa kelulusan\nBarikad kawasan di bawah"),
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
      existingControls: t("Guard and riving knife in place\nTrained worker only\nUse a push stick", "Pengadang dan pisau pembelah dipasang\nPekerja terlatih sahaja\nGuna batang penolak"),
      recommended: {
        elimination: t("Order timber cut to size so nothing is cut on site", "Tempah kayu siap potong ikut saiz supaya tiada pemotongan di tapak"),
        substitution: t("", ""),
        engineering: t("Use a fence or jig to hold the timber so hands stay clear of the blade\nBench saw with dust extraction", "Guna pagar atau jig untuk pegang kayu supaya tangan jauh dari bilah\nGergaji meja dengan penyedut debu"),
        administrative: t("Isolate before changing the blade\nCheck the blade for damage or dull teeth before every use\nKeep the work area clear of offcuts", "Asingkan tenaga sebelum tukar bilah\nPeriksa bilah untuk kerosakan atau gigi tumpul sebelum setiap kali guna\nPastikan kawasan kerja bebas dari kayu sisa"),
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
      effect: t("Board or tool hits a worker below. Dust irritates the eyes.", "Papan atau alat menghentam pekerja di bawah. Habuk merengsa mata."),
      existingControls: t("Keep the area below clear\nHelmet, goggles, dust mask", "Kosongkan kawasan di bawah\nTopi keledar, goggle, topeng debu"),
      recommended: {
        elimination: t("Lower the panels and work on them at floor level", "Turunkan panel dan kerjakan di aras lantai"),
        substitution: t("", ""),
        engineering: t("Hold panels up while fixing\nUse debris bags or tool lanyards\nUse a stable mobile tower, not chairs or homemade platforms", "Sokong panel semasa memasang\nGuna beg serpihan atau tali pengikat alat\nGuna menara bergerak yang stabil, bukan kerusi atau platform buatan sendiri"),
        administrative: t("Two people handle each panel\nBarricade and sign the exclusion zone below\nLower panels carefully", "Dua orang kendali setiap panel\nBarikad dan pasang tanda zon larangan masuk di bawah\nTurunkan panel dengan berhati-hati"),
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
      existingControls: t("Distribution board with RCD and weather cover\nCheck cables, plugs and sockets\nRemove damaged cables", "Papan agihan dengan RCD dan penutup cuaca\nPeriksa kabel, palam dan soket\nAlihkan kabel rosak"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use battery or low-voltage tools", "Guna alat berbateri atau voltan rendah"),
        engineering: t("RCD of 30 mA or less, tested regularly\nProtect cables or lift them off the ground", "RCD 30 mA atau kurang, diuji berkala\nLindungi kabel atau angkat dari tanah"),
        administrative: t("A competent person checks the installation\nLock off before repair\nInspect regularly and use colour-coded tags\nScan for live cables before drilling into existing structure", "Orang kompeten periksa pemasangan\nKunci pengasingan sebelum baiki\nPeriksa berkala dengan tag berkod warna\nImbas kabel hidup sebelum menggerudi struktur sedia ada"),
        ppe: t("Insulated gloves when needed, safety shoes, helmet", "Sarung tangan berpenebat bila perlu, kasut keselamatan, topi keledar")
      },
      legalRef: refs(ELEC, OSHA_RA)
    },
    {
      id: "electrical-live-work",
      category: CAT.elec,
      activity: t("Electrical maintenance and testing", "Penyelenggaraan dan pengujian elektrik"),
      hazard: t("Contact with live conductors; arc flash", "Sentuhan dengan pengalir hidup; kilat arka"),
      classification: ["physical"],
      effect: t("Shock and arc flash burns. Serious injury or death.", "Renjatan dan lecuran kilat arka. Cedera serius atau maut."),
      existingControls: t("Competent electrical person only\nCalibrated tester\nKeep unauthorised people out", "Orang elektrik yang kompeten sahaja\nPenguji yang ditentukur\nJauhkan orang tanpa kebenaran"),
      recommended: {
        elimination: t("Isolate, lock off and prove dead. No live work unless formally approved", "Asingkan, kunci dan sahkan tiada arus. Tiada kerja hidup melainkan diluluskan secara rasmi"),
        substitution: t("", ""),
        engineering: t("Lock-out tag-out with personal locks\nTest, prove, test again\nEarth the section being worked on", "Penguncian dan penandaan (LOTO) dengan kunci peribadi\nUji, sahkan, uji semula\nBumikan bahagian yang dikerjakan"),
        administrative: t("Work permit and switching procedure\nTell everyone clearly before re-energising\nStandby person", "Permit kerja dan prosedur pensuisan\nMaklumkan semua orang dengan jelas sebelum bekalan dihidupkan semula\nOrang standby"),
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
      existingControls: t("Know the line voltage\nSpotter and warning barrier\nNo plant or ladders near the line without assessment", "Tahu voltan talian\nPemerhati dan penghadang amaran\nTiada loji atau tangga berhampiran talian tanpa penilaian"),
      recommended: {
        elimination: t("Have the owner divert the line, or isolate and earth it", "Minta pemilik alihkan talian, atau asing dan bumikannya"),
        substitution: t("", ""),
        engineering: t("Goal posts and height limiters\nFixed barriers at the safe clearance distance from the line", "Tiang gol dan pengehad ketinggian\nPenghadang tetap pada jarak kelegaan selamat dari talian"),
        administrative: t("Permit to work\nKeep the safe clearance distance; stop if you cannot\nPut up warning notices where the line cannot be diverted", "Permit kerja\nKekalkan jarak kelegaan selamat; berhenti jika tidak dapat\nPasang notis amaran jika talian tidak boleh dialihkan"),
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
        engineering: t("Cover modules to cut output\nCover or tape open connector ends\nLock connectors fully; do not disconnect under load", "Tutup modul untuk kurangkan keluaran\nTutup atau lekat pita pada hujung penyambung terbuka\nKunci penyambung sepenuhnya; jangan cabut semasa berbeban"),
        administrative: t("Treat every string as live\nCheck polarity before connecting\nUse lock-out tag-out where you can\nStandby person", "Anggap setiap rentetan hidup\nSemak kekutuban sebelum menyambung\nGuna penguncian dan penandaan (LOTO) jika boleh\nOrang standby"),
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
      effect: t("Module hits a worker or throws them off balance. Fall from height.", "Modul menghentam pekerja atau buat dia hilang imbangan. Jatuh dari tempat tinggi."),
      existingControls: t("Two people carry each module\nHold modules firmly", "Dua orang bawa setiap modul\nPegang modul dengan kukuh"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Edge protection and lifeline", "Perlindungan tepi dan tali hayat"),
        administrative: t("Set a wind limit in the permit and enforce it; stop carrying when it is exceeded\nLimit how many modules are carried at once\nTrained workers", "Tetapkan had angin dalam permit dan kuat kuasakannya; berhenti bawa modul bila had dilebihi\nHadkan bilangan modul yang dibawa sekali gus\nPekerja terlatih"),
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
      existingControls: t("Certified slings and approved lifting plan\nKeep workers clear of the suspended pipe and trench side\nGuide with tools or tag line only", "Sling diperakui dan pelan pengangkatan diluluskan\nJauhkan pekerja dari paip tergantung dan tepi parit\nPandu guna alat atau tag line sahaja"),
      recommended: {
        elimination: t("Lay from outside the trench with a pipe handler", "Letak dari luar parit guna pengendali paip"),
        substitution: t("", ""),
        engineering: t("Shoring or battering before anyone enters\nPipe guides or stop blocks at the joint so sections cannot swing into the trench wall", "Pasang penyokong atau cerun sebelum sesiapa masuk\nPemandu paip atau blok henti di sambungan supaya paip tidak berayun ke dinding parit"),
        administrative: t("Check the lifting equipment is in sound condition, with a valid certificate of fitness where required\nBanksman controls plant and lift\nKeep hands away from joints\nTrench rescue plan", "Semak peralatan angkat dalam keadaan baik, dengan perakuan kelayakan yang sah jika diperlukan\nBanksman kawal loji dan pengangkatan\nJauhkan tangan dari sambungan\nPelan menyelamat parit"),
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
      existingControls: t("Stay within test pressure\nCalibrated gauge\nSecure end caps and thrust blocks\nCompetent person only", "Jangan lebihi tekanan ujian\nPenolok ditentukur\nKukuhkan tutup hujung dan blok tujah\nOrang kompeten sahaja"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("End caps and thrust blocks designed for the test pressure\nPressurise and release slowly\nRelief valve set at the approved test pressure", "Tutup hujung dan blok tujah direka untuk tekanan ujian\nTekan dan lepaskan tekanan perlahan-lahan\nInjap pelepas ditetapkan pada tekanan ujian yang diluluskan"),
        administrative: t("Barricade the test area and keep people at a safe distance\nAgree the test pressure against the pipe specification\nCompetent person supervises the test", "Barikad kawasan ujian dan jauhkan orang pada jarak selamat\nSetuju tekanan ujian berdasarkan spesifikasi paip\nOrang kompeten menyelia ujian"),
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
      effect: t("Worker hit by a passing vehicle. Serious injury or death.", "Pekerja dilanggar kenderaan yang lalu. Cedera serius atau maut."),
      existingControls: t("Approved traffic management plan\nSigns, cones, barriers and traffic marshal\nKeep workers inside the protected zone", "Pelan pengurusan trafik yang diluluskan\nPapan tanda, kon, penghadang dan pengawal trafik\nPekerja kekal dalam zon terlindung"),
      recommended: {
        elimination: t("Close the lane or divert traffic with authority approval", "Tutup lorong atau lencongkan trafik dengan kelulusan pihak berkuasa"),
        substitution: t("", ""),
        engineering: t("Barrier or crash cushion between workers and traffic\nWarning lights and blinkers at night", "Penghadang atau kusyen pelanggaran antara pekerja dan trafik\nLampu amaran dan lampu berkelip pada waktu malam"),
        administrative: t("Close a lane only with the authority's permission\nBrief all workers on the traffic plan at the start of each shift and whenever it changes\nCheck signs, cones and lights each shift, and at night", "Tutup lorong hanya dengan kebenaran pihak berkuasa\nBeri taklimat pelan trafik kepada semua pekerja pada permulaan setiap syif dan setiap kali ia berubah\nPeriksa papan tanda, kon dan lampu setiap syif, dan pada waktu malam"),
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
      existingControls: t("Use a banksman in tight areas\nKeep the reverse alarm working\nSeparate pedestrian walkway\nLight the area well", "Guna banksman di kawasan sempit\nPastikan penggera undur berfungsi\nLaluan pejalan kaki berasingan\nPasang pencahayaan yang baik"),
      recommended: {
        elimination: t("Make the route one-way so vehicles do not need to reverse", "Buat laluan sehala supaya kenderaan tidak perlu mengundur"),
        substitution: t("", ""),
        engineering: t("Reverse camera, proximity sensors and beacon\nPhysical barriers between walkways and vehicle routes", "Kamera undur, penderia jarak dan lampu amaran\nPenghadang fizikal antara laluan berjalan dan laluan kenderaan"),
        administrative: t("Agree signals between driver and banksman; driver stops if the banksman is out of view\nCheck mirrors, camera and alarm before starting\nSet a speed limit on site routes", "Setuju isyarat antara pemandu dan banksman; pemandu berhenti jika banksman tidak kelihatan\nPeriksa cermin, kamera dan penggera sebelum mula\nTetapkan had laju di laluan tapak"),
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
      existingControls: t("Check the equipment, cable and earth clamp\nRemove flammables\nFire blanket\nCompetent welder", "Periksa peralatan, kabel dan pengapit bumi\nAlihkan bahan mudah terbakar\nSelimut api\nPengimpal kompeten"),
      recommended: {
        elimination: t("Prefabricate in a designated safe area so there is no hot work at the point of use", "Prafabrikasi di kawasan selamat yang ditetapkan supaya tiada kerja panas di tempat guna"),
        substitution: t("Use cold methods (mechanical fixing, cold cutting) instead of hot work", "Guna kaedah sejuk (pemasangan mekanikal, pemotongan sejuk) ganti kerja panas"),
        engineering: t("Screens or curtains to catch sparks and shield others from arc radiation\nClear combustible dust and materials\nVentilation or fume extraction", "Skrin atau langsir untuk tahan percikan dan lindungi orang lain dari sinaran arka\nBersihkan habuk dan bahan mudah terbakar\nPengudaraan atau penyedut wasap"),
        administrative: t("Hot work permit\nFire watch during and after the work\nKeep a fire extinguisher at hand", "Permit kerja panas\nPengawas api semasa dan selepas kerja\nSediakan pemadam api berdekatan"),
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
      effect: t("Leak, fire, explosion, or the cylinder turns into a projectile. Severe injury.", "Bocor, terbakar, meletup atau silinder terpelanting. Cedera teruk."),
      existingControls: t("Keep cylinders upright and secured\nCaps on when not in use\nKeep oxygen and fuel gas apart\nTrained worker", "Silinder tegak dan diikat\nPasang tutup bila tidak digunakan\nAsingkan oksigen dan gas bahan api\nPekerja terlatih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Cylinder trolley and secure racks\nFlashback arrestors; check regulators\nLocked cylinder store with fuel gas and oxygen in separate bays", "Troli silinder dan rak yang selamat\nPenahan nyalaan balik; periksa pengatur tekanan\nStor silinder khas berkunci, gas bahan api dan oksigen dalam petak berasingan"),
        administrative: t("Keep away from heat\nMove only on a trolley\nClose valves when not in use\nLeak test with soapy water", "Jauhkan dari haba\nPindah guna troli sahaja\nTutup injap bila tidak digunakan\nUji kebocoran dengan air sabun"),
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
      existingControls: t("Fit the correct disc and guard\nCheck the machine before use\nKeep both hands on the tool", "Pasang cakera dan pengadang yang betul\nPeriksa mesin sebelum guna\nKedua-dua tangan pada alat"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Disc rated for the machine speed, checked for cracks\nSide handle and a dead-man (no lock-on) switch fitted\nClamp the workpiece\nScreens or curtains to keep sparks and fragments off others", "Cakera bertaraf untuk kelajuan mesin, periksa retak\nPasang pemegang sisi dan suis dead-man (tanpa kunci hidup)\nApit bahan kerja\nSkrin atau langsir supaya percikan dan serpihan tidak kena orang lain"),
        administrative: t("Trained operator only\nKeep others clear of the work area\nIsolate before changing the disc", "Pengendali terlatih sahaja\nJauhkan orang lain dari kawasan kerja\nAsingkan tenaga sebelum tukar cakera"),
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
      effect: t("Dizziness, headache, skin irritation. Fire if the vapour ignites.", "Pening, sakit kepala, kulit merengsa. Terbakar jika wap tersulut."),
      existingControls: t("Read the SDS before use\nWork in a ventilated area\nKeep the lid on\nRemove ignition sources", "Baca SDS sebelum guna\nKerja di kawasan berpengudaraan\nSentiasa tutup bekas\nAlihkan punca api"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use water-based or low-VOC products", "Guna produk berasaskan air atau VOC rendah"),
        engineering: t("Mechanical ventilation or local exhaust at the work point when natural ventilation is not enough\nKeep the quantity in use small", "Pengudaraan mekanikal atau sedutan setempat di tempat kerja bila pengudaraan semula jadi tidak cukup\nGuna kuantiti yang sedikit sahaja"),
        administrative: t("Keep the chemical health risk assessment on site\nTrain workers on SDS and labels\nLabel and store chemicals correctly", "Simpan penilaian risiko bahan kimia kepada kesihatan di tapak\nLatih pekerja tentang SDS dan label\nLabel dan simpan dengan betul"),
        ppe: t("Chemical-resistant gloves, goggles, respirator as the SDS says", "Sarung tangan tahan bahan kimia, goggle, respirator seperti dalam SDS")
      },
      legalRef: refs(CLASSR, USECHH, OSHA_RA)
    },
    {
      id: "corrosive-chemicals",
      category: CAT.chem,
      activity: t("Handling acids and corrosive chemicals", "Mengendali asid dan bahan kimia mengakis"),
      hazard: t("Chemical splash", "Percikan bahan kimia"),
      classification: ["physical", "chemical"],
      effect: t("Severe burns to eyes and skin.", "Mata dan kulit melecur teruk."),
      existingControls: t("Read the SDS\nUse the correct containers\nDecant carefully\nFace shield and chemical gloves", "Baca SDS\nGuna bekas yang betul\nPindah bahan dengan berhati-hati\nPerisai muka dan sarung tangan kimia"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use a weaker or less hazardous product", "Guna produk yang lebih lemah atau kurang berbahaya"),
        engineering: t("Use a pump or dispenser instead of pouring\nEye wash and neutralising material at the work point", "Guna pam atau pengagih ganti menuang\nSediakan pencuci mata dan bahan peneutral di tempat kerja"),
        administrative: t("Do not overfill containers\nChemical health risk assessment\nMedical surveillance where the assessment calls for it\nTrain workers", "Jangan isi bekas terlalu penuh\nPenilaian risiko bahan kimia kepada kesihatan\nPengawasan perubatan jika penilaian memerlukan\nLatih pekerja"),
        ppe: t("Splash goggles under the face shield, chemical-resistant apron and boots; check glove material against the SDS", "Goggle percikan di bawah perisai muka, apron dan but tahan bahan kimia; semak bahan sarung tangan berdasarkan SDS")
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
        engineering: t("Bunded, lockable flammables cabinet or store, away from ignition sources", "Kabinet atau stor bahan mudah terbakar berbenteng dan berkunci, jauh dari punca api"),
        administrative: t("Keep one shift of stock at most at the work area\nHave the SDS at the store for every product\nKeep a chemical register\nEnforce no smoking", "Simpan stok untuk satu syif sahaja di kawasan kerja\nSediakan SDS di stor untuk setiap produk\nSimpan daftar bahan kimia\nKuat kuasakan larangan merokok"),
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
      effect: t("Workers exposed and the environment contaminated.", "Pekerja terdedah dan alam sekitar tercemar."),
      existingControls: t("Label waste containers\nUse a designated storage area\nDo not mix incompatible waste", "Label bekas buangan\nGuna kawasan simpanan yang ditetapkan\nJangan campur buangan yang tidak serasi"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Separate sealed containers with spill containment (bunded tray or secondary container)", "Bekas berasingan yang ditutup rapat dengan pembendung tumpahan (dulang berbenteng atau bekas sekunder)"),
        administrative: t("Order only the quantity you need, to cut waste at source\nLabel with date and waste code\nKeep an inventory\nUse a licensed contractor only to collect it\nKeep to the storage time and quantity limits for scheduled waste", "Pesan kuantiti yang diperlukan sahaja untuk kurangkan buangan di punca\nLabel dengan tarikh dan kod buangan\nSimpan inventori\nGuna kontraktor berlesen sahaja untuk pengumpulan\nPatuhi had tempoh dan kuantiti simpanan buangan terjadual"),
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
      effect: t("Worker passes out or dies. The rescuer is at risk too.", "Pekerja pengsan atau mati. Penyelamat pun berisiko."),
      existingControls: t("Confined space permit\nGas test before and during entry\nOnly trained, authorised people go in\nStandby person outside", "Permit ruang terkurung\nUji gas sebelum dan semasa masuk\nHanya pekerja terlatih dan dibenarkan boleh masuk\nOrang standby di luar"),
      recommended: {
        elimination: t("Do the job from outside (camera, long-reach tools)", "Buat kerja dari luar (kamera, alat berjangkauan panjang)"),
        substitution: t("", ""),
        engineering: t("Forced ventilation\nContinuous gas monitoring with alarms, calibrated before use\nRetrieval tripod, harness and lifeline\nCommunication line", "Pengudaraan paksa\nPemantauan gas berterusan dengan penggera, ditentukur sebelum guna\nTripod penyelamat, abah-abah dan tali hayat\nTalian komunikasi"),
        administrative: t("Standby person has no other duties, stays in contact the whole time and never goes in to rescue\nRehearse the rescue plan before the job\nMedical fitness check for entrants\nNo rescue entry without breathing apparatus", "Orang standby tiada tugas lain, sentiasa berhubung dan tidak sekali-kali masuk untuk menyelamat\nLatih pelan menyelamat sebelum kerja\nPemeriksaan kesihatan untuk pekerja yang masuk\nJangan masuk menyelamat tanpa alat bantuan pernafasan"),
        ppe: t("Personal gas detector, respiratory protection if needed, harness, helmet, gloves, safety shoes", "Pengesan gas peribadi, perlindungan pernafasan jika perlu, abah-abah, topi keledar, sarung tangan, kasut keselamatan")
      },
      legalRef: refs(ICOP_CS, cdm("31, 35"), OSHA_RA)
    },
    {
      id: "manhole-chamber",
      category: CAT.confined,
      activity: t("Work in manholes, chambers and pits", "Kerja di dalam lurang, kebuk dan lubang"),
      hazard: t("Poor access, engulfment and entrapment", "Akses sukar, terbenam dan terperangkap"),
      classification: ["physical"],
      effect: t("Worker gets trapped, falls, or cannot be rescued quickly.", "Pekerja terperangkap, jatuh atau tidak dapat diselamatkan dengan cepat."),
      existingControls: t("Control the entry point\nAccess ladder\nTest the air\nNo lone working", "Kawal pintu masuk\nTangga akses\nUji udara\nJangan kerja bersendirian"),
      recommended: {
        elimination: t("Inspect from the surface with a camera or pole", "Periksa dari permukaan guna kamera atau galah"),
        substitution: t("", ""),
        engineering: t("Retrieval line or tripod, forced ventilation\nBarrier around the opening", "Tali penyelamat atau tripod, pengudaraan paksa\nPenghadang di sekeliling bukaan"),
        administrative: t("Permit based on the confined space assessment\nRecord gas test results on the permit\nStandby person at the entry at all times\nHave a rescue plan in place", "Permit berdasarkan penilaian ruang terkurung\nRekod keputusan ujian gas pada permit\nOrang standby di pintu masuk sepanjang masa\nSediakan pelan menyelamat"),
        ppe: t("Helmet, gloves, safety shoes, respiratory protection if needed", "Topi keledar, sarung tangan, kasut keselamatan, perlindungan pernafasan jika perlu")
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
      existingControls: t("Use the correct lifting technique\nTeam lift bulky items\nGloves, safety shoes", "Guna teknik mengangkat yang betul\nAngkat berpasukan untuk barang besar\nSarung tangan, kasut keselamatan"),
      recommended: {
        elimination: t("Use a forklift or crane instead of carrying", "Guna forklift atau kren ganti mengangkat manual"),
        substitution: t("Use smaller or lighter units (for example lighter pack sizes)", "Guna unit lebih kecil atau lebih ringan (contohnya saiz bungkusan lebih ringan)"),
        engineering: t("Provide lifting aids (trolleys, hoists)\nKeep the route level and clear", "Sediakan alat bantu angkat (troli, hoist)\nKekalkan laluan rata dan bersih"),
        administrative: t("Plan the route and drop-off point first\nSet a maximum weight per person using the ergonomics risk assessment\nAvoid twisting while carrying\nRotate tasks\nTrain workers in manual handling", "Rancang laluan dan tempat letak dahulu\nTetapkan berat maksimum seorang berdasarkan penilaian risiko ergonomik\nElakkan memusing badan semasa membawa\nPusingkan tugas\nLatih pekerja dalam pengendalian manual"),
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
      existingControls: t("Maintain machines\nProvide hearing protection\nPut up noise signs", "Selenggara mesin\nSediakan pelindung pendengaran\nPasang tanda amaran bising"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use quieter equipment or methods", "Guna peralatan atau kaedah yang lebih senyap"),
        engineering: t("Fit silencers, enclosures or barriers\nPrefer low-noise tools and place noisy plant away from workers", "Pasang penyenyap, kurungan atau penghadang\nPilih alat bising rendah dan letak loji bising jauh dari pekerja"),
        administrative: t("Monitor noise and assess the risk where exposure may go over the limit\nMark hearing protection zones\nLimit exposure time\nHearing tests and training when the noise assessment calls for it", "Pantau bising dan nilai risiko jika pendedahan boleh melebihi had\nTandakan zon perlindungan pendengaran\nHadkan masa pendedahan\nUjian pendengaran dan latihan bila penilaian bising memerlukannya"),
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
      existingControls: t("Rotate tasks\nShort rest breaks\nTools with a suitable grip", "Pusing tugas\nRehat singkat\nAlat dengan pegangan yang sesuai"),
      recommended: {
        elimination: t("", ""),
        substitution: t("Use powered or ergonomic tools instead of manual tools", "Guna alat berkuasa atau ergonomik menggantikan alat manual"),
        engineering: t("Adjust work height and add supports to avoid awkward posture", "Laraskan ketinggian kerja dan sediakan sokongan supaya tidak berpostur janggal"),
        administrative: t("Schedule micro-breaks and stretching at set intervals\nAvoid long forceful movements without rest\nTrain workers on ergonomics\nTell the supervisor about early symptoms", "Jadualkan rehat mikro dan regangan pada selang tetap\nElakkan pergerakan berdaya yang lama tanpa rehat\nLatih pekerja tentang ergonomik\nLaporkan simptom awal kepada penyelia"),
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
      effect: t("Mistakes and bad decisions lead to incidents.", "Silap dan keputusan yang lemah membawa kepada insiden."),
      existingControls: t("Plan shifts to limit overtime\nRest breaks\nSupervisor watches for tired workers", "Rancang syif untuk hadkan kerja lebih masa\nWaktu rehat\nPenyelia perhati pekerja yang letih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Plan the programme so overtime is not routine\nGive enough rest between shifts\nRotate manpower\nKeep tired workers off high-risk tasks (lifting, driving, electrical)\nMonitor hours worked", "Rancang program supaya kerja lebih masa bukan rutin\nBeri rehat yang cukup antara syif\nPusingkan tenaga kerja\nJauhkan pekerja letih dari tugas berisiko tinggi (mengangkat, memandu, elektrik)\nPantau jam bekerja"),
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
      effect: t("Stressed, tired workers take shortcuts or make mistakes.", "Pekerja yang tertekan dan letih ambil jalan pintas atau buat silap."),
      existingControls: t("Plan breaks\nToolbox talk", "Rancang waktu rehat\nToolbox talk"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("", ""),
        administrative: t("Set a realistic programme and review it when the workload changes\nHave enough manpower\nLet workers refuse unsafe shortcuts\nSupervisor watches for stress and fatigue\nListen to workers' concerns", "Tetapkan program yang realistik dan kaji semula bila beban kerja berubah\nSediakan tenaga kerja yang cukup\nBenarkan pekerja menolak jalan pintas yang tidak selamat\nPenyelia perhati tanda tekanan dan keletihan\nDengar kebimbangan pekerja"),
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
      effect: t("Injury gets worse because help comes late.", "Kecederaan bertambah teruk kerana bantuan lewat sampai."),
      existingControls: t("Avoid lone work on high-risk tasks\nPhone or radio\nAgreed check-in time", "Elakkan kerja bersendirian untuk tugas berisiko tinggi\nTelefon atau radio\nMasa lapor diri yang dipersetujui"),
      recommended: {
        elimination: t("Re-plan the task so two people do it, or others are around", "Rancang semula tugas supaya dibuat oleh dua orang, atau ada orang lain di tempat kerja"),
        substitution: t("", ""),
        engineering: t("Lone worker alarm or man-down device", "Penggera pekerja bersendirian atau peranti man-down"),
        administrative: t("Permit for lone work\nSupervisor knows the location and how long the job will take\nA missed check-in triggers the agreed search and emergency response\nLone-worker risk assessment, including medical fitness", "Permit untuk kerja bersendirian\nPenyelia tahu lokasi dan anggaran tempoh kerja\nLapor diri terlepas mencetuskan pencarian dan tindak balas kecemasan yang dipersetujui\nPenilaian risiko pekerja bersendirian, termasuk kesihatan"),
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
      effect: t("Machine starts or moves without warning. Caught in it, crushed or killed.", "Mesin hidup atau bergerak tanpa amaran. Terbelit, terhimpit atau maut."),
      existingControls: t("Personal lock for each worker\nTry-start test after isolation\nAuthorised person controls the isolation and permit", "Kunci peribadi bagi setiap pekerja\nUjian cuba-mula selepas pengasingan\nOrang yang dibenarkan mengawal pengasingan dan permit"),
      recommended: {
        elimination: t("Shut the plant down before work", "Matikan loji sebelum kerja"),
        substitution: t("", ""),
        engineering: t("Lock out electrical, mechanical and stored energy sources\nRelease belt tension and block against movement", "Kunci semua sumber tenaga elektrik, mekanikal dan tenaga tersimpan\nLepaskan ketegangan tali sawat dan sekat supaya tidak bergerak"),
        administrative: t("Written lock-out tag-out procedure for the machine, with a group lock box where several workers are involved\nHandover record when an isolation passes between shifts\nDo not remove a guard unless isolated", "Prosedur penguncian dan penandaan (LOTO) bertulis untuk mesin, dengan kotak kunci kumpulan jika ramai pekerja terlibat\nRekod serah tugas bila pengasingan bertukar antara syif\nJangan tanggalkan pengadang kecuali telah diasingkan"),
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
      effect: t("Hand or body pulled in. Amputation or crushed.", "Tangan atau badan tertarik masuk. Terputus anggota atau hancur."),
      existingControls: t("Guards and emergency stop in place\nAuthorised operators only\nNo loose clothing or jewellery\nWarning signs", "Pengadang dan butang henti kecemasan dipasang\nPengendali yang dibenarkan sahaja\nTiada pakaian longgar atau barang kemas\nTanda amaran"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Interlocked guards where regular access is needed\nTest the emergency stops", "Pengadang berpengunci di tempat yang kerap diakses\nUji butang henti kecemasan"),
        administrative: t("Stop and isolate before cleaning, adjusting or clearing blockages\nTrain workers on the machine's hazards and where the emergency stops are", "Hentikan dan asingkan sebelum membersih, melaras atau membersihkan sumbatan\nLatih pekerja tentang bahaya mesin dan lokasi butang henti kecemasan"),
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
      existingControls: t("Do heavy work in the cooler hours\nDrinking water and a shaded rest area\nRegular breaks", "Buat kerja berat waktu lebih sejuk\nAir minuman dan kawasan rehat berteduh\nRehat berkala"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Fans or cooling at the rest area, and shade over fixed work points", "Kipas atau penyejukan di kawasan rehat, dan teduhan di atas titik kerja tetap"),
        administrative: t("Adjust work-rest cycles to the heat stress level found in the assessment\nRotate workers on heavy tasks\nAcclimatise new workers\nSupervisor and buddy watch for symptoms\nCool down and treat anyone showing symptoms", "Laraskan kitaran kerja-rehat mengikut tahap tekanan haba dalam penilaian\nPusingkan pekerja untuk tugas berat\nBiasakan pekerja baharu dengan cuaca\nPenyelia dan rakan sekerja perhati simptom\nSejukkan dan rawat sesiapa yang tunjuk simptom"),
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
      existingControls: t("Stop outdoor work at a lightning alert or thunder\nTake shelter\nStay away from metal structures and tall plant", "Hentikan kerja luar bila ada amaran petir atau guruh\nBerteduh\nJauhi struktur logam dan loji tinggi"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Lightning detector with alarm for roof or crane work", "Pengesan petir dengan penggera bagi kerja bumbung atau kren"),
        administrative: t("Write a restart rule, with the waiting time after the last lightning or thunder set in the site rules\nShelter in a building or vehicle, not under trees, scaffold or open steel\nDo a headcount afterwards\nWorkers may leave a place of imminent danger after telling the employer, if the employer does not act to remove the danger", "Tulis peraturan mula semula kerja, dengan tempoh menunggu selepas kilat atau guruh terakhir ditetapkan dalam peraturan tapak\nBerlindung dalam bangunan atau kenderaan, bukan di bawah pokok, perancah atau keluli terbuka\nKira kehadiran selepas itu\nPekerja boleh tinggalkan tempat yang bahaya hampir berlaku selepas maklumkan majikan, jika majikan tidak bertindak menghapuskan bahaya itu"),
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
      effect: t("Slips and falls on wet surfaces, workers swept away by floodwater, excavation collapse or flooding, electric shock from wet equipment, vehicle accidents in poor visibility.", "Tergelincir dan jatuh di permukaan basah, pekerja dihanyutkan air banjir, pengorekan runtuh atau dinaiki air, renjatan elektrik daripada peralatan basah, kemalangan kenderaan kerana penglihatan terhad."),
      existingControls: t("Check weather warnings\nStop outdoor work in heavy rain\nKeep site drains clear", "Semak amaran cuaca\nHentikan kerja luar semasa hujan lebat\nPastikan longkang tapak sentiasa bersih"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Site drainage, sumps and pumps sized for heavy rain\nCover distribution boards and raise them above flood level, with RCD/ELCB on all temporary supply\nShoring or battering, and edge bunds to keep run-off out of excavations\nStore materials, chemicals and fuel on high ground", "Saliran tapak, takungan dan pam yang cukup untuk hujan lebat\nTutup papan agihan dan naikkan melebihi paras banjir, dengan RCD/ELCB pada semua bekalan sementara\nPasang penyokong atau cerun, dan ban tepi supaya air larian tidak masuk pengorekan\nSimpan bahan, bahan kimia dan bahan api di kawasan tinggi"),
        administrative: t("Check MetMalaysia warnings every day and before high-risk work\nSet clear stop-work and restart rules for heavy rain\nAfter rain, inspect excavations, scaffolds, access routes and electrical equipment before restarting\nSet a flood evacuation route and assembly point on high ground, and brief it in toolbox talks\nNo entry into floodwater, fast-flowing drains or flooded excavations\nSuspend lifting and work at height on wet, slippery surfaces", "Semak amaran MetMalaysia setiap hari dan sebelum kerja berisiko tinggi\nTetapkan peraturan jelas untuk berhenti dan mula semula kerja semasa hujan lebat\nSelepas hujan, periksa pengorekan, perancah, laluan akses dan peralatan elektrik sebelum mula semula\nTetapkan laluan pemindahan banjir dan tempat berkumpul di kawasan tinggi, beri taklimat dalam toolbox talk\nDilarang masuk air banjir, longkang yang deras atau pengorekan yang dinaiki air\nTangguhkan kerja mengangkat dan kerja di tempat tinggi di permukaan basah dan licin"),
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
      effect: t("Falls from height, suspended loads swinging or dropping, crane or MEWP overturning, roofing sheets and debris blown about, hoarding, scaffold sheeting or trees collapsing.", "Jatuh dari tempat tinggi, beban tergantung berayun atau jatuh, kren atau MEWP terbalik, kepingan bumbung dan serpihan berterbangan, hoarding, kain perancah atau pokok tumbang."),
      existingControls: t("Stop lifting when wind goes over the crane manufacturer's limit\nTie down loose materials", "Hentikan kerja mengangkat bila angin melebihi had pengeluar kren\nIkat bahan yang longgar"),
      recommended: {
        elimination: t("", ""),
        substitution: t("", ""),
        engineering: t("Anemometer on the crane or at the highest work point, with a readout for the operator\nTie down or weigh down roof sheets, panels and stored materials at the end of each shift\nDesign hoarding, scaffold sheeting and netting for wind load and check them", "Anemometer pada kren atau di titik kerja tertinggi, dengan paparan untuk operator\nIkat atau beratkan kepingan bumbung, panel dan bahan simpanan pada setiap akhir syif\nReka dan periksa hoarding, kain perancah dan jaring untuk beban angin"),
        administrative: t("Write wind speed limits for lifting, MEWP and roof work into the lift plan and site rules, following the manufacturer's limits\nCheck the forecast before planned lifts and work at height\nStop work and secure the site before a storm arrives\nUse tag lines to control suspended loads\nInspect scaffolds, hoarding and temporary structures after a storm before reuse", "Tulis had kelajuan angin untuk kerja mengangkat, MEWP dan bumbung dalam pelan angkat dan peraturan tapak, ikut had pengeluar\nSemak ramalan cuaca sebelum kerja mengangkat dan kerja di tempat tinggi yang dirancang\nHentikan kerja dan amankan tapak sebelum ribut tiba\nGuna tag line untuk kawal beban tergantung\nPeriksa perancah, hoarding dan struktur sementara selepas ribut sebelum guna semula"),
        ppe: t("Safety helmet with chin strap, full body harness when working at height, safety glasses", "Topi keselamatan bertali dagu, abah-abah badan penuh semasa kerja di tempat tinggi, cermin mata keselamatan")
      },
      legalRef: refs(cdm("36"), FALLS, OSHA_RA)
    }
  ];
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HIRARC_HAZARDS; }

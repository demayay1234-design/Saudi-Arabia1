// ---------- بيانات التذاكر ----------
const TICKETS = {
  "riyadh": {
    name: "الرياض",
    img1: "https://i.imgur.com/LeiXW2y_d.png?maxwidth=1347&fidelity=high",
    img2: "https://i.imgur.com/kxGmiQR_d.png?maxwidth=1875&fidelity=high",
    url: "https://gwwzbtjvdp-jpg.github.io/deemah/"
  },
  "jeddah": {
    name: "جدة",
    img1: "https://i.imgur.com/LZ59xqk_d.png?maxwidth=1855&fidelity=high",
    img2: "https://i.imgur.com/giWmX0F_d.png?maxwidth=1862&fidelity=high",
    url: "https://6938c633efd7c1e6bf0ccde2--jolly-kitsune-510e69.netlify.app/"
  },
  "arar": {
    name: "عرعر",
    img1: "https://i.imgur.com/cfw4t9L_d.png?maxwidth=1838&fidelity=high",
    img2: "https://i.imgur.com/nATIeuT_d.png?maxwidth=1877&fidelity=high",
    url: "https://roomalibb-ai.github.io/Arar.html/"
  },
  "abha": {
    name: "أبها",
    img1: "https://i.imgur.com/825ApnG_d.png?maxwidth=1837&fidelity=high",
    img2: "https://i.imgur.com/2zm5Esh_d.png?maxwidth=1870&fidelity=high",
    url: "https://abhacety.oneapp.dev"
  },
  "alhasa": {
    name: "الأحساء",
    img1: "https://i.imgur.com/hIumDyU_d.png?maxwidth=1846&fidelity=high",
    img2: "https://i.imgur.com/ARudh7q_d.png?maxwidth=1874&fidelity=high",
    url: "https://akalsulami2020-hue.github.io/test/"
  },
  "alula": {
    name: "العلا",
    img1: "https://i.imgur.com/0QFuE9p_d.png?maxwidth=1844&fidelity=high",
    img2: "https://i.imgur.com/XZFHiJ5_d.png?maxwidth=1866&fidelity=high",
    url: "https://luminous-mochi-5c0031.netlify.app/"
  },
  "alkharj": {
    name: "الخرج",
    img1: "https://i.imgur.com/n43dHGK_d.png?maxwidth=1838&fidelity=high",
    img2: "https://i.imgur.com/6bA5It1_d.png?maxwidth=1864&fidelity=high",
    url: "https://8265.oneapp.dev/"
  },
  "makkah": {
    name: "مكة",
    img1: "https://i.imgur.com/kFSyxmn_d.png?maxwidth=1840&fidelity=high",
    img2: "https://i.imgur.com/2JxPklC_d.png?maxwidth=1856&fidelity=high",
    url: "https://glowing-salamander-968ff3.netlify.app/"
  },
  "madinah": {
    name: "المدينة",
    img1: "https://i.imgur.com/76M48JY_d.png?maxwidth=1821&fidelity=high",
    img2: "https://i.imgur.com/3hKAbVp_d.png?maxwidth=1873&fidelity=high",
    url: "https://sparkly-custard-d11642.netlify.app/"
  },
  "taif": {
    name: "الطائف",
    img1: "https://i.imgur.com/jpItO3x_d.png?maxwidth=1837&fidelity=high",
    img2: "https://i.imgur.com/i8eyQ9P_d.png?maxwidth=1848&fidelity=high",
    url: "https://69397e9d5c8b69c19010ae72--rose-city-taif.netlify.app"
  },
  "dammam": {
    name: "الدمام",
    img1: "https://i.imgur.com/KtPMhoo_d.png?maxwidth=1830&fidelity=high",
    img2: "https://i.imgur.com/Fi2d4e8_d.png?maxwidth=1862&fidelity=high",
    url: "https://aldammam.oneapp.dev/"
  },
  "aljouf": {
    name: "الجوف",
    img1: "https://i.imgur.com/fph5VnS_d.png?maxwidth=1829&fidelity=high",
    img2: "https://i.imgur.com/GTR1Zy4_d.png?maxwidth=1858&fidelity=high",
    url: "https://aljowf.oneapp.dev/"
  },
  "hail": {
    name: "حائل",
    img1: "https://i.imgur.com/wRY3vka_d.png?maxwidth=1825&fidelity=high",
    img2: "https://i.imgur.com/0J2RQ3F_d.png?maxwidth=1862&fidelity=high",
    url: "https://hail.oneapp.dev"
  },
  "khobar": {
    name: "الخبر",
    img1: "https://i.imgur.com/TyRihUl_d.png?maxwidth=1814&fidelity=high",
    img2: "https://i.imgur.com/c6BWZel_d.png?maxwidth=1862&fidelity=high",
    url: "https://neon-malasada-66e233.netlify.app"
  },
  "asir": {
    name: "عسير",
    img1: "https://i.imgur.com/jF82eX6_d.png?maxwidth=1844&fidelity=high",
    img2: "https://i.imgur.com/2WKGIlJ_d.png?maxwidth=1860&fidelity=high",
    url: "https://6034.oneapp.dev/"
  },
  "najran": {
    name: "نجران",
    img1: "https://i.imgur.com/tdBFVwX_d.png?maxwidth=1843&fidelity=high",
    img2: "https://i.imgur.com/199zhZI_d.png?maxwidth=1871&fidelity=high",
    url: "https://alakotemp-debug.github.io/Najran/"
  },
  "rijalAlmaa": {
    name: "رجال المع",
    img1: "https://i.imgur.com/7QcMlyQ_d.png?maxwidth=1846&fidelity=high",
    img2: "https://i.imgur.com/RtTlH85_d.png?maxwidth=1867&fidelity=high",
    url: "https://sunny-dasik-1ff936.netlify.app/"
  },
  "tabuk": {
    name: "تبوك",
    img1: "https://i.imgur.com/YzrByzK_d.png?maxwidth=1836&fidelity=high",
    img2: "https://i.imgur.com/nMMXrd0_d.png?maxwidth=1867&fidelity=high",
    url: "https://share.google/n4k18e9uhF6qM0giJ"
  },
  "qassim": {
    name: "القصيم",
    img1: "https://i.imgur.com/CS4sSoi_d.png?maxwidth=1852&fidelity=high",
    img2: "https://i.imgur.com/f7JYHOQ_d.png?maxwidth=1858&fidelity=high",
    url: "https://mzjajyrytal-sudo.github.io/AL-Qaseem-HTML/"
  },
  "baha": {
    name: "الباحه",
    img1: "https://i.imgur.com/a3Y1tR9_d.png?maxwidth=1845&fidelity=high",
    img2: "https://i.imgur.com/ywbtkTl_d.png?maxwidth=1876&fidelity=high",
    url: "https://rose2010kfa-bit.github.io/Bahah.html/"
  },
  "mahd_aldhahab": {
    name: "مهد الذهب",
    img1: "https://i.imgur.com/Lhd7N7E_d.png?maxwidth=1859&fidelity=high",
    img2: "https://i.imgur.com/y6gFBHP_d.png?maxwidth=1858&fidelity=high",
    url: "https://shiny-sundae-1eff7e.netlify.app/"
  },
  "jazan": {
    name: "جازان",
    img1: "https://i.imgur.com/V93n5MK_d.png?maxwidth=1836&fidelity=high",
    img2: "https://i.imgur.com/hwxrxVx_d.png?maxwidth=1853&fidelity=high",
    url: "https://saraprojects.oneapp.dev/"
  },
  "badr": {
    name: "بدر",
    img1: "https://i.imgur.com/3E2BWoK_d.png?maxwidth=1848&fidelity=high",
    img2: "https://i.imgur.com/TQluKrP_d.png?maxwidth=1868&fidelity=high",
    url: "https://ixcvni-crypto.github.io/BADR/"
  },
  "yanbu": {
    name: "ينبع",
    img1: "https://i.imgur.com/iR6pwRF_d.png?maxwidth=1844&fidelity=high",
    img2: "https://i.imgur.com/rFTAHMh_d.png?maxwidth=1864&fidelity=high",
    url: "https://ixcvni-crypto.github.io/Yunbu/"
  },
  "buraydah": {
    name: "بريده",
    img1: "https://i.imgur.com/nKjTB19_d.png?maxwidth=1993&fidelity=high",
    img2: "https://i.imgur.com/LYVwvXT_d.png?maxwidth=1876&fidelity=high",
    url: "https://buraydah.oneapp.dev"
  },
  "Amlaj": {
    name: "املج",
    img1: "https://i.imgur.com/KmZEcUl_d.png?maxwidth=1861&fidelity=high",
    img2: "https://i.imgur.com/E3nNhuG_d.png?maxwidth=1856&fidelity=high",
    url: "https://gxnz4zbg75-dot.github.io/Umluj-/"
  },
  "Neom": {
    name: "نيوم",
    img1: "https://i.imgur.com/mGSQB1c_d.png?maxwidth=1847&fidelity=high",
    img2: "https://i.imgur.com/GRi5NDs_d.png?maxwidth=1863&fidelity=high",
    url: "https://4654574765756.oneapp.dev/"
  },
  "Jubail": {
    name: "الجبيل",
    img1: "https://i.imgur.com/ZL5Hwiq_d.png?maxwidth=1838&fidelity=high",
    img2: "https://i.imgur.com/LYLR5tb_d.png?maxwidth=1851&fidelity=high",
    url: "https://additional-gold-naj40ifp6q.edgeone.dev"
  }
};
data.js
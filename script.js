// ---------- عناصر DOM ----------
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".section");
const startBtn = document.getElementById("startBtn");
const ticketsGrid = document.getElementById("ticketsGrid");
const ticketDetail = document.getElementById("ticketDetail");
const ticketImage = document.getElementById("ticketImage");
const ticketName = document.getElementById("ticketName");
const openJourney = document.getElementById("openJourney");
const backToTickets = document.getElementById("backToTickets");
const scrollTopBtn = document.getElementById("scrollTop");
const colorToggle = document.getElementById("colorToggle");
const starsCanvas = document.getElementById("stars");
const newsText = document.getElementById("newsText");
const visitorCount = document.getElementById("visitorCount");
const bookingCount = document.getElementById("bookingCount");
const langSelect = document.getElementById("langSelect");
const clickSound = document.getElementById("clickSound");

let currentJourneyUrl = "#";
let currentTicketKey = null;

// ---------- صوت الضغط (إضافة فقط) ----------
document.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" || e.target.tagName === "A") {
    clickSound.currentTime = 0;
    clickSound.play();
  }
});

// ---------- التنقل ----------
navItems.forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();
    showSection(item.dataset.target);
  });
});

startBtn.addEventListener("click", () => showSection("home"));

function showSection(id) {
  sections.forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- إنشاء التذاكر ----------
function loadTickets() {
  ticketsGrid.innerHTML = "";
  for (const key in TICKETS) {
    const ticket = TICKETS[key];
    const card = document.createElement("div");
    card.className = "ticket-card";
    card.innerHTML = `<img src="${ticket.img1}" alt="${ticket.name}">`;
    card.addEventListener("click", () => showTicketDetail(key));
    ticketsGrid.appendChild(card);
  }
}
loadTickets();

// ---------- تفاصيل التذكرة ----------
function showTicketDetail(key) {
  const ticket = TICKETS[key];
  currentTicketKey = key;
  ticketName.textContent = ticket.name;
  ticketImage.src = ticket.img2;
  currentJourneyUrl = ticket.url;
  showSection("ticketDetail");
  window.location.hash = `ticket-${key}`;
}

// ---------- زر ابدأ الرحلة ----------
openJourney.addEventListener("click", () => {
  if (currentJourneyUrl && currentJourneyUrl !== "#") {
    window.location.href = currentJourneyUrl;
  }
});

// ---------- زر اختر وجهتك التالية ----------
backToTickets.addEventListener("click", () => {
  window.location.hash = "";
  showSection("tickets");
});

// ---------- Scroll to top ----------
window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
scrollTopBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// ---------- تغيير ألوان الموقع ----------
const colors = [
  { bg: "#000", text: "#fff", panel: "#0f0f10", accent: "#ffcc00" },
  { bg: "#fff", text: "#000", panel: "#ddd", accent: "#ff4500" },
  { bg: "#ffc0cb", text: "#000", panel: "#ffb6c1", accent: "#ff69b4" },
  { bg: "#00ff7f", text: "#000", panel: "#0f3", accent: "#008000" },
  { bg: "#00ffff", text: "#000", panel: "#0ff", accent: "#009999" },
  { bg: "#ffff00", text: "#000", panel: "#ff0", accent: "#ff8800" }
];

let colorIndex = 0;
colorToggle.addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % colors.length;
  const c = colors[colorIndex];
  document.documentElement.style.setProperty("--bg", c.bg);
  document.documentElement.style.setProperty("--text", c.text);
  document.documentElement.style.setProperty("--panel", c.panel);
  document.documentElement.style.setProperty("--accent", c.accent);
});

// ---------- Light Trail ----------
const ctx = starsCanvas.getContext("2d");
starsCanvas.width = window.innerWidth;
starsCanvas.height = window.innerHeight;

const stars = [];
starsCanvas.addEventListener("mousemove", e => {
  stars.push({
    x: e.clientX,
    y: e.clientY,
    r: Math.random() * 3 + 1,
    alpha: 1
  });
});

function animateStars() {
  ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.fill();
    s.alpha -= 0.02;
    if (s.alpha <= 0) stars.splice(i, 1);
  }
  requestAnimationFrame(animateStars);
}
animateStars();

window.addEventListener("resize", () => {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
});

// ---------- الأخبار المتحركة ----------
const newsArray = [
  "📢 تم فتح حجز تذاكر الرياض!",
  "🎟️ تذاكر جدة متاحة الآن.",
  "⚡ خصم خاص على تذاكر مكة لمدة 24 ساعة.",
  "🚌 حجز رحلات الطائف أصبح أسهل من أي وقت.",
  "🌟 اكتشف وجهات الأحساء الجديدة!"
];

let newsIndex = 0;
let newsPos = window.innerWidth;

function animateNews() {
  newsText.textContent = newsArray[newsIndex];
  newsPos -= 2;
  newsText.style.left = newsPos + "px";

  if (newsPos < -newsText.offsetWidth) {
    newsPos = window.innerWidth;
    newsIndex = (newsIndex + 1) % newsArray.length;
  }
  requestAnimationFrame(animateNews);
}
animateNews();

// ---------- عدادات وهمية ----------
let visitors = 1200;
let bookings = 340;

setInterval(() => {
  visitors += Math.floor(Math.random() * 5);
  bookings += Math.floor(Math.random() * 2);
  visitorCount.textContent = visitors;
  bookingCount.textContent = bookings;
}, 1000);

// ---------- تغيير اللغة ----------
const langData = {
  ar: {
    heroTitle: "اختر وجهتك وابدأ رحلتك المدهشة ✈️🌟",
    homeTitle: "مرحباً بكم في موقع حجز التذاكر الرسمي 🎉",
    homeLead: "اكتشفوا وجهات السعودية المدهشة :",
    homeDesc:
      "نحن هنا في موقعنا المخصص لحجز التذاكر، حيث نقدم لكم تجربة فريدة تسلط الضوء على أفضل الوجهات السياحية داخل المملكة العربية السعودية. 🌴🏖️",
    ticketsTitle: "اختر تذكرتك الآن 🎫",
    aboutTitle: "عن الموقع 🏢",
    contactTitle: "تواصل معنا ✉️",
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني",
    msgLabel: "الرسالة",
    sendBtn: "إرسال"
  },
  en: {
    heroTitle: "Choose your destination and start your amazing journey ✈️🌟",
    homeTitle: "Welcome to the Official Ticket Booking Website 🎉",
    homeLead: "Discover amazing Saudi destinations:",
    homeDesc:
      "We provide a unique booking experience highlighting the best destinations in Saudi Arabia. 🌴🏖️",
    ticketsTitle: "Choose your ticket 🎫",
    aboutTitle: "About Us 🏢",
    contactTitle: "Contact Us ✉️",
    nameLabel: "Name",
    emailLabel: "Email",
    msgLabel: "Message",
    sendBtn: "Send"
  },
  cn: {
    heroTitle: "选择您的目的地并开始精彩旅程 ✈️🌟",
    homeTitle: "欢迎来到官方购票网站 🎉",
    homeLead: "发现沙特的精彩目的地：",
    homeDesc:
      "我们提供独特的购票体验，展示沙特最好的旅游景点。 🌴🏖️",
    ticketsTitle: "选择您的票 🎫",
    aboutTitle: "关于我们 🏢",
    contactTitle: "联系我们 ✉️",
    nameLabel: "姓名",
    emailLabel: "电子邮件",
    msgLabel: "留言",
    sendBtn: "发送"
  }
};

langSelect.addEventListener("change", e => {
  const d = langData[e.target.value];
  document.getElementById("heroTitle").textContent = d.heroTitle;
  document.getElementById("homeTitle").textContent = d.homeTitle;
  document.getElementById("homeLead").textContent = d.homeLead;
  document.getElementById("homeDesc").textContent = d.homeDesc;
  document.getElementById("ticketsTitle").textContent = d.ticketsTitle;
  document.getElementById("aboutTitle").textContent = d.aboutTitle;
  document.getElementById("contactTitle").textContent = d.contactTitle;

  const labels = document.querySelectorAll(".contact-form label span");
  labels[0].textContent = d.nameLabel;
  labels[1].textContent = d.emailLabel;
  labels[2].textContent = d.msgLabel;
  document.getElementById("sendBtn").textContent = d.sendBtn;
});
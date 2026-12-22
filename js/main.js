/* ==========================================================
   Özel Ders Çayyolu — etkileşimler
   Saat, takvim, hava durumu, galeri, dosya filtresi, formlar
   ========================================================== */
(function () {
  "use strict";

  var PHONE_DISPLAY = "(0553) 328 50 68";
  var PHONE_WA = "905533285068";

  var TR_DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var TR_MONTHS = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];
  var TR_DAYS_SHORT = ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"];

  /* ---------- Mobil menü ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var navList = document.querySelector(".nav ul");
  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      navList.classList.toggle("open");
    });
  }

  /* ---------- Saat (analog + dijital) ---------- */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function tickClock() {
    var now = new Date();
    var h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds();
    var hourHand = document.getElementById("hand-hour");
    var minHand = document.getElementById("hand-minute");
    var secHand = document.getElementById("hand-second");
    if (hourHand) hourHand.style.transform = "rotate(" + (h * 30 + m * 0.5) + "deg)";
    if (minHand) minHand.style.transform = "rotate(" + (m * 6 + s * 0.1) + "deg)";
    if (secHand) secHand.style.transform = "rotate(" + (s * 6) + "deg)";

    var digital = document.getElementById("digital-clock");
    if (digital) digital.textContent = pad(now.getHours()) + ":" + pad(m) + ":" + pad(s);

    var dateEl = document.getElementById("clock-date");
    if (dateEl) {
      dateEl.textContent = now.getDate() + " " + TR_MONTHS[now.getMonth()] + " " +
        now.getFullYear() + " " + TR_DAYS[now.getDay()];
    }
  }

  /* ---------- Takvim ---------- */
  var calMonth = null, calYear = null; // null = içinde bulunulan ay

  function renderCalendar() {
    var table = document.getElementById("calendar-table");
    var title = document.getElementById("cal-title");
    if (!table) return;

    var today = new Date();
    if (calMonth === null) { calMonth = today.getMonth(); calYear = today.getFullYear(); }
    if (title) title.textContent = TR_MONTHS[calMonth] + " " + calYear;

    var first = new Date(calYear, calMonth, 1).getDay(); // 0=Pazar
    var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    var html = "<tr>";
    for (var d = 0; d < 7; d++) html += "<th>" + TR_DAYS_SHORT[d] + "</th>";
    html += "</tr><tr>";

    var totalCells = Math.ceil((first + daysInMonth) / 7) * 7;
    for (var pos = 0; pos < totalCells; pos++) {
      var dayNum = pos - first + 1;
      if (pos % 7 === 0 && pos !== 0) html += "</tr><tr>";
      if (pos < first || dayNum > daysInMonth) {
        html += "<td></td>";
      } else {
        var isToday = dayNum === today.getDate() &&
          calMonth === today.getMonth() && calYear === today.getFullYear();
        html += '<td class="' + (isToday ? "today" : "") + '"><a href="#">' + dayNum + "</a></td>";
      }
    }
    html += "</tr>";
    table.innerHTML = html;
  }

  function shiftMonth(delta) {
    calMonth += delta;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar();
  }

  var calPrev = document.getElementById("cal-prev");
  var calNext = document.getElementById("cal-next");
  if (calPrev) calPrev.addEventListener("click", function () { shiftMonth(-1); });
  if (calNext) calNext.addEventListener("click", function () { shiftMonth(1); });

  /* ---------- Hava durumu (Open-Meteo — Çayyolu / Ankara) ---------- */
  var WMO = {
    0: ["Açık", "☀️"], 1: ["Açık", "🌤️"], 2: ["Parçalı bulutlu", "⛅"], 3: ["Kapalı", "☁️"],
    45: ["Sisli", "🌫️"], 48: ["Kırağılı sis", "🌫️"],
    51: ["Çisenti", "🌦️"], 53: ["Çisenti", "🌦️"], 55: ["Çisenti", "🌧️"],
    61: ["Yağmurlu", "🌧️"], 63: ["Yağmurlu", "🌧️"], 65: ["Kuvvetli yağmur", "🌧️"],
    71: ["Kar yağışlı", "🌨️"], 73: ["Kar yağışlı", "🌨️"], 75: ["Yoğun kar", "❄️"],
    80: ["Sağanak", "🌦️"], 81: ["Sağanak", "🌧️"], 82: ["Kuvvetli sağanak", "⛈️"],
    95: ["Gök gürültülü", "⛈️"], 96: ["Dolulu", "⛈️"], 99: ["Dolulu", "⛈️"]
  };

  function loadWeather() {
    var box = document.getElementById("weather-body");
    if (!box) return;
    var url = "https://api.open-meteo.com/v1/forecast" +
      "?latitude=39.8875&longitude=32.6930&current_weather=true";
    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var cw = data.current_weather;
        if (!cw) throw new Error("yok");
        var info = WMO[cw.weathercode] || ["—", "🌡️"];
        box.innerHTML =
          '<div class="weather">' +
          '<div class="wicon">' + info[1] + "</div>" +
          '<div><div class="temp">' + Math.round(cw.temperature) + "°C</div>" +
          '<div class="wdesc">' + info[0] + " — Çayyolu/Ankara</div></div>" +
          "</div>";
      })
      .catch(function () {
        box.innerHTML = '<div class="wdesc">Hava durumu şu an yüklenemedi.</div>';
      });
  }

  /* ---------- Galeri lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector(".lb-cap");
    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        var img = item.querySelector("img");
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        if (lbCap) lbCap.textContent = img.alt;
        lightbox.classList.add("open");
      });
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target !== lbImg) lightbox.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lightbox.classList.remove("open");
    });
  }

  /* ---------- Dosya filtresi ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-cat");
      document.querySelectorAll("table.files tbody tr").forEach(function (row) {
        row.style.display = (cat === "all" || row.getAttribute("data-cat") === cat) ? "" : "none";
      });
    });
  });

  /* ---------- Ziyaretçi defteri → WhatsApp ---------- */
  var gbForm = document.getElementById("gb-form");
  if (gbForm) {
    gbForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("gb-name").value.trim();
      var msg = document.getElementById("gb-msg").value.trim();
      if (!name || !msg) return;
      var text = "Ziyaretçi Defteri mesajı —\nAd Soyad: " + name + "\n\n" + msg;
      window.open("https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
    });
  }

  /* ---------- İletişim formu → WhatsApp ---------- */
  var ctForm = document.getElementById("contact-form");
  if (ctForm) {
    ctForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("ct-name").value.trim();
      var subject = document.getElementById("ct-subject").value;
      var msg = document.getElementById("ct-msg").value.trim();
      var text = "Web sitesi başvurusu —\nAd Soyad: " + name + "\nKonu: " + subject + "\n\n" + msg;
      window.open("https://wa.me/" + PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
    });
  }

  /* ---------- Yıl ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Başlat ---------- */
  if (document.getElementById("hand-hour") || document.getElementById("digital-clock")) {
    tickClock();
    setInterval(tickClock, 1000);
  }
  renderCalendar();
  loadWeather();
})();

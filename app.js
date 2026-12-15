
/* =========================================
   SANAD - منصة الخدمات المجتمعية السودانية
   الإصدار V2.1
   ========================================= */

// =========================================
// 
// =========================================
// اتصال قاعدة بيانات SANAD - Supabase
// =========================================

const SUPABASE_URL = "https://pufcxtxtxabbgpoughmo.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_u4DJw9p7ULwmWOKD_Q6XzA_SXwH9XdD";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
// =========================================
// 1. قائمة الخدمات
// =========================================
const services = [
  {icon:"🏥",name:"الصحة",desc:"المراكز والخدمات الصحية"},
  {icon:"💧",name:"المياه",desc:"نقاط المياه والخدمات"},
  {icon:"🤝",name:"المساعدات",desc:"معلومات الدعم الإنساني"},
  {icon:"🎓",name:"التعليم",desc:"المنح والدورات التدريبية"},
  {icon:"💼",name:"الوظائف",desc:"فرص العمل والتطوع"},
  {icon:"🛒",name:"السوق",desc:"بيع وشراء المنتجات"},
  {icon:"📰",name:"الأخبار",desc:"أخبار المجتمع السوداني"},
  {icon:"📢",name:"المجتمع",desc:"الشكاوى والمبادرات"},
  {icon:"🚨",name:"الطوارئ",desc:"جهات الاتصال المهمة"},
  {icon:"🏛️",name:"الخدمات العامة",desc:"الخدمات والوثائق"}
];

// =========================================
// 2. بيانات نقاط المياه - 30 نقطة
// =========================================

const waterPoints = [
  {number:1,lat:15.140741,lng:22.148613,elevation:960.27},
  {number:2,lat:15.139321,lng:22.146695,elevation:952.97},
  {number:3,lat:15.137752,lng:22.144501,elevation:951.08},
  {number:4,lat:15.136455,lng:22.142335,elevation:951.28},
  {number:5,lat:15.135247,lng:22.140250,elevation:951.38},
  {number:6,lat:15.134478,lng:22.138098,elevation:950.99},
  {number:7,lat:15.138132,lng:22.138206,elevation:949.89},
  {number:8,lat:15.138121,lng:22.140105,elevation:951.38},
  {number:9,lat:15.139490,lng:22.143958,elevation:951.08},
  {number:10,lat:15.139895,lng:22.145342,elevation:950.78},
  {number:11,lat:15.136477,lng:22.138050,elevation:949.89},
  {number:12,lat:15.138540,lng:22.145958,elevation:951.08},
  {number:13,lat:15.136490,lng:22.147350,elevation:990.38},
  {number:14,lat:15.138122,lng:22.148254,elevation:960.17},
  {number:15,lat:15.135338,lng:22.148373,elevation:949.88},
  {number:16,lat:15.135140,lng:22.143691,elevation:947.38},
  {number:17,lat:15.132633,lng:22.151712,elevation:949.88},
  {number:18,lat:15.130948,lng:22.151573,elevation:939.38},
  {number:19,lat:15.131933,lng:22.152887,elevation:955.17},
  {number:20,lat:15.131930,lng:22.155391,elevation:951.07},
  {number:21,lat:15.132410,lng:22.156898,elevation:951.17},
  {number:22,lat:15.133746,lng:22.157968,elevation:947.37},
  {number:23,lat:15.133492,lng:22.154589,elevation:948.17},
  {number:24,lat:15.135338,lng:22.154415,elevation:960.30},
  {number:25,lat:15.134456,lng:22.156268,elevation:954.47},
  {number:26,lat:15.135803,lng:22.158349,elevation:953.07},
  {number:27,lat:15.136880,lng:22.159869,elevation:957.07},
  {number:28,lat:15.137685,lng:22.160636,elevation:960.26},
  {number:29,lat:15.136547,lng:22.157473,elevation:952.36},
  {number:30,lat:15.136804,lng:22.155952,elevation:952.86}
];

let waterMap = null;

// =========================================
// 3. الأدوات العامة
// =========================================

function getElement(id) {
  return document.getElementById(id);
}

function showModal() {
  const modal = getElement("modal");
  if (modal) modal.style.display = "flex";
}

function closeModal() {
  const modal = getElement("modal");
  if (modal) modal.style.display = "none";

  if (waterMap) {
    waterMap.remove();
    waterMap = null;
  }
}

function escapeWaterText(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// =========================================
// 4. عرض الخدمات
// =========================================

function renderServices(list = services) {
  const container = getElement("services");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(service => {
    const item = document.createElement("button");
    item.className = "service";

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = service.icon;

    const title = document.createElement("h4");
    title.textContent = service.name;

    const desc = document.createElement("p");
    desc.textContent = service.desc;

    item.append(emoji, title, desc);
    item.onclick = () => openService(service.name);

    container.appendChild(item);
  });
}

// =========================================
// 5. فتح الأقسام
// =========================================

function openService(name) {
  if (name === "المياه") {
    showWaterPage();
    return;
  }

  if (name === "الصحة") {
    showHealthPage();
    return;
  }

  getElement("modalBody").innerHTML = `
    <div class="service-page">
      <h2>${escapeWaterText(name)}</h2>
      <p>مرحباً بك في قسم ${escapeWaterText(name)} بمنصة سند.</p>
      <p>سيتم إضافة الخدمات والمعلومات الموثوقة لهذا القسم قريباً.</p>
    </div>
  `;

  showModal();
}

// =========================================
// 6. إدارة بيانات المياه
// =========================================

function getWaterRecords() {
  try {
    return JSON.parse(
      localStorage.getItem("sanad_water_records") || "{}"
    );
  } catch (error) {
    return {};
  }
}

function saveWaterRecords(records) {
  try {
    localStorage.setItem(
      "sanad_water_records",
      JSON.stringify(records)
    );
    return true;
  } catch (error) {
    alert("تعذر حفظ بيانات المياه.");
    return false;
  }
}

function getWaterStatus(number) {
  const records = getWaterRecords();

  return records[number] || {
    status: "غير محددة",
    responsible: "",
    notes: "",
    updated: "",
    maintenance: []
  };
}

function getWaterStats() {
  const records = getWaterRecords();

  return {
    working: waterPoints.filter(p =>
      records[p.number]?.status === "تعمل"
    ).length,

    stopped: waterPoints.filter(p =>
      records[p.number]?.status === "متوقفة"
    ).length,

    maintenance: waterPoints.filter(p =>
      records[p.number]?.status === "تحتاج صيانة"
    ).length,

    unknown: waterPoints.filter(p =>
      !records[p.number] ||
      records[p.number].status === "غير محددة"
    ).length
  };
}

// =========================================
// 7. صفحة المياه
// =========================================

function showWaterPage() {
  if (waterMap) {
    waterMap.remove();
    waterMap = null;
  }

  const stats = getWaterStats();

  getElement("modalBody").innerHTML = `
    <div class="service-page water-page" dir="rtl">

      <div class="page-icon">💧</div>

      <h2>إدارة نقاط المياه</h2>
      <p class="page-subtitle">معسكر Goudrane - تشاد</p>

      <div class="info-card water-stats">
        <h3>📊 إحصائيات المياه</h3>

        <p>إجمالي النقاط:
          <strong>${waterPoints.length}</strong>
        </p>

        <p>🟢 تعمل: <strong>${stats.working}</strong></p>
        <p>🔴 متوقفة: <strong>${stats.stopped}</strong></p>
        <p>🟠 تحتاج صيانة: <strong>${stats.maintenance}</strong></p>
        <p>⚪ غير محددة: <strong>${stats.unknown}</strong></p>
      </div>

      <div class="map-legend">
        🟢 تعمل | 🔴 متوقفة | 🟠 صيانة | ⚪ غير محددة
      </div>

      <div id="waterMap">
        جاري تجهيز الخريطة...
      </div>

      <div class="info-card">
        <h3>📍 قائمة نقاط المياه</h3>

        <input
          id="waterSearch"
          placeholder="ابحث برقم نقطة المياه..."
          oninput="renderWaterPointList(this.value)"
        >

        <div id="waterPointList"></div>
      </div>

      <div class="notice">
        الخريطة تعتمد على OpenStreetMap.
        يلزم الاتصال بالإنترنت لتحميل الخرائط.
      </div>

      <button class="action-button"
        onclick="showServiceForm('المياه')">
        🔧 الإبلاغ عن عطل مياه
      </button>

    </div>
  `;

  showModal();

  setTimeout(() => {
    if (!getElement("waterMap")) return;
    initWaterMap();
    renderWaterPointList();
  }, 400);
}

// =========================================
// 8. إنشاء خريطة المياه
// =========================================

function initWaterMap() {
  const mapElement = getElement("waterMap");
  if (!mapElement) return;

  if (typeof L === "undefined") {
    mapElement.innerHTML =
      "تعذر تحميل الخريطة. تحقق من الإنترنت ومكتبة Leaflet.";
    return;
  }

  waterMap = L.map("waterMap", {
    zoomControl: true
  });

  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }
  ).addTo(waterMap);

  const markers = [];

  waterPoints.forEach(point => {
    const record = getWaterStatus(point.number);

    let color = "#808080";

    if (record.status === "تعمل") color = "#16a34a";
    if (record.status === "متوقفة") color = "#dc2626";
    if (record.status === "تحتاج صيانة") color = "#f59e0b";

    const marker = L.circleMarker(
      [point.lat, point.lng],
      {
        radius: 9,
        color: color,
        fillColor: color,
        fillOpacity: 0.85,
        weight: 2
      }
    ).addTo(waterMap);

    marker.bindPopup(`
      <div dir="rtl">
        <h3>💧 BF N°${point.number}</h3>
        <p>المعسكر: Goudrane</p>
        <p>الحالة: ${escapeWaterText(record.status)}</p>
        <p>المسؤول: ${escapeWaterText(record.responsible || "غير مسجل")}</p>
        <p>Latitude: ${point.lat}</p>
        <p>Longitude: ${point.lng}</p>
        <p>Elevation: ${point.elevation} m</p>
        <button onclick="editWaterPoint(${point.number})">
          إدارة النقطة
        </button>
      </div>
    `);

    markers.push(marker);
  });

  if (markers.length) {
    const group = L.featureGroup(markers);

    waterMap.fitBounds(group.getBounds(), {
      padding: [25, 25]
    });
  }

  setTimeout(() => {
    if (waterMap) waterMap.invalidateSize();
  }, 300);
}

// =========================================
// 9. قائمة وبحث نقاط المياه
// =========================================

function renderWaterPointList(query = "") {
  const container = getElement("waterPointList");
  if (!container) return;

  container.innerHTML = "";

  const filtered = waterPoints.filter(point =>
    String(point.number).includes(String(query).trim())
  );

  if (!filtered.length) {
    container.textContent = "لا توجد نقطة بهذا الرقم.";
    return;
  }

  filtered.forEach(point => {
    const record = getWaterStatus(point.number);

    const item = document.createElement("button");
    item.className = "water-point-item";

    const title = document.createElement("strong");
    title.textContent = `💧 BF N°${point.number}`;

    const status = document.createElement("span");
    status.textContent = " - " + record.status;

    const responsible = document.createElement("small");
    responsible.textContent = record.responsible
      ? "المسؤول: " + record.responsible
      : "لا يوجد مسؤول مسجل";

    item.append(title, status, responsible);

    item.onclick = () => editWaterPoint(point.number);

    container.appendChild(item);
  });
}

// =========================================
// 10. إدارة نقطة المياه
// =========================================

function editWaterPoint(number) {
  const point = waterPoints.find(p => p.number === number);
  if (!point) return;

  const record = getWaterStatus(number);

  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <div class="page-icon">💧</div>
      <h2>إدارة نقطة المياه BF N°${number}</h2>

      <div class="info-card">
        <p>خط العرض: ${point.lat}</p>
        <p>خط الطول: ${point.lng}</p>
        <p>الارتفاع: ${point.elevation} متر</p>
      </div>

      <form id="waterManageForm">

        <label>حالة نقطة المياه</label>

        <select id="waterStatus" required>
          <option value="غير محددة"
            ${record.status === "غير محددة" ? "selected" : ""}>
            غير محددة
          </option>

          <option value="تعمل"
            ${record.status === "تعمل" ? "selected" : ""}>
            تعمل
          </option>

          <option value="متوقفة"
            ${record.status === "متوقفة" ? "selected" : ""}>
            متوقفة
          </option>

          <option value="تحتاج صيانة"
            ${record.status === "تحتاج صيانة" ? "selected" : ""}>
            تحتاج صيانة
          </option>
        </select>

        <label>اسم المسؤول عن النقطة</label>

        <input id="waterResponsible"
          maxlength="100"
          value="${escapeWaterText(record.responsible)}"
          placeholder="اسم المسؤول">

        <label>ملاحظات</label>

        <textarea id="waterNotes"
          maxlength="1000"
          placeholder="اكتب الملاحظات">${escapeWaterText(record.notes)}</textarea>

        <button class="submit" type="submit">
          💾 حفظ البيانات
        </button>

      </form>

      <button class="action-button"
        onclick="showWaterMaintenance(${number})">
        🔧 سجل الصيانة
      </button>

      <button class="action-button"
        onclick="showWaterPage()">
        ↩ العودة إلى خريطة المياه
      </button>

    </div>
  `;

  getElement("waterManageForm").onsubmit = function(e) {
    e.preventDefault();

    const records = getWaterRecords();

    const old = records[number] || {
      maintenance: []
    };

    records[number] = {
      ...old,
      status: getElement("waterStatus").value,
      responsible: getElement("waterResponsible").value.trim(),
      notes: getElement("waterNotes").value.trim(),
      updated: new Date().toLocaleString("ar")
    };

    if (!saveWaterRecords(records)) return;

    alert("تم تحديث بيانات نقطة المياه بنجاح.");
    showWaterPage();
  };
}

// =========================================
// 11. سجل الصيانة
// =========================================

function showWaterMaintenance(number) {
  const record = getWaterStatus(number);

  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <h2>🔧 سجل صيانة BF N°${number}</h2>

      <form id="maintenanceForm">

        <label>تفاصيل أعمال الصيانة</label>

        <textarea id="maintenanceText"
          required maxlength="1000"
          placeholder="اكتب تفاصيل الصيانة"></textarea>

        <label>اسم الفني أو المسؤول</label>

        <input id="maintenancePerson"
          maxlength="100"
          placeholder="اسم المسؤول">

        <button class="submit" type="submit">
          حفظ سجل الصيانة
        </button>

      </form>

      <div class="info-card">
        <h3>سجل الأعمال السابقة</h3>

        ${
          (record.maintenance || []).length
          ? record.maintenance.map(item => `
            <div class="report-item">
              <strong>${escapeWaterText(item.date)}</strong>
              <p>${escapeWaterText(item.text)}</p>
              <small>${escapeWaterText(item.person)}</small>
            </div>
          `).join("")
          : "<p>لا توجد أعمال صيانة مسجلة.</p>"
        }
      </div>

      <button class="action-button"
        onclick="editWaterPoint(${number})">
        ↩ العودة إلى بيانات النقطة
      </button>

    </div>
  `;

  getElement("maintenanceForm").onsubmit = function(e) {
    e.preventDefault();

    const records = getWaterRecords();

    if (!records[number]) {
      records[number] = {
        status: "غير محددة",
        responsible: "",
        notes: "",
        updated: "",
        maintenance: []
      };
    }

    records[number].maintenance ||= [];

    records[number].maintenance.unshift({
      text: getElement("maintenanceText").value.trim(),
      person: getElement("maintenancePerson").value.trim(),
      date: new Date().toLocaleString("ar")
    });

    if (!saveWaterRecords(records)) return;

    alert("تم حفظ سجل الصيانة.");
    showWaterMaintenance(number);
  };
}

// =========================================
// 12. قسم الصحة
// =========================================

function showHealthPage() {
  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <div class="page-icon">🏥</div>

      <h2>قسم الصحة</h2>
      <p>المعلومات والخدمات الصحية للمجتمع.</p>

      <div class="info-card">
        <h3>🏥 المراكز الصحية</h3>
        <p>
          سيتم إضافة أسماء المراكز الصحية وعناوينها
          وأرقام الاتصال بعد التحقق من المعلومات.
        </p>
        <span class="status">الدليل قيد الإعداد</span>
      </div>

      <div class="info-card">
        <h3>🩺 المعلومات الصحية</h3>
        <p>
          مساحة لنشر التوعية الصحية والمعلومات
          والإرشادات من مصادر موثوقة.
        </p>
      </div>

      <div class="info-card">
        <h3>📩 طلب معلومات صحية</h3>
        <p>يمكنك إرسال استفسار أو الإبلاغ عن نقص في الخدمات الصحية.</p>

        <button class="action-button"
          onclick="showServiceForm('الصحة')">
          إرسال طلب
        </button>
      </div>

      <div class="notice">
        هذه المنصة ليست خدمة طوارئ أو بديلاً عن الطبيب.
        في الحالات العاجلة توجه إلى أقرب مرفق صحي.
      </div>

    </div>
  `;

  showModal();
}

// =========================================
// 13. نماذج بلاغات الصحة والمياه
// =========================================

function showServiceForm(category) {
  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <h3>إرسال بلاغ - ${category}</h3>

      <form id="serviceForm">

        <label>نوع البلاغ</label>

        <select id="serviceType" required>
          ${
            category === "المياه"
            ? `
              <option>عطل في نقطة مياه</option>
              <option>عطل في بئر</option>
              <option>نقص المياه</option>
              <option>مشكلة أخرى</option>
            `
            : `
              <option>نقص الخدمات الصحية</option>
              <option>استفسار صحي</option>
              <option>مشكلة في مركز صحي</option>
              <option>مشكلة أخرى</option>
            `
          }
        </select>

        <label>الموقع أو المنطقة</label>

        <input id="serviceLocation"
          maxlength="100"
          placeholder="اسم المعسكر أو المنطقة">

        <label>عنوان البلاغ</label>

        <input id="serviceTitle"
          required maxlength="80"
          placeholder="اكتب عنوان البلاغ">

        <label>التفاصيل</label>

        <textarea id="serviceText"
          required maxlength="1000"
          placeholder="اشرح المشكلة بالتفصيل"></textarea>

        <button class="submit" type="submit">
          حفظ البلاغ
        </button>

      </form>

      <p class="notice">
        البلاغ سيُحفظ محلياً على جهازك فقط في هذه النسخة.
      </p>

    </div>
  `;

  getElement("serviceForm").onsubmit = function(e) {
    e.preventDefault();

    const report = {
      category,
      type: getElement("serviceType").value,
      location: getElement("serviceLocation").value.trim(),
      title: getElement("serviceTitle").value.trim(),
      text: getElement("serviceText").value.trim(),
      date: new Date().toLocaleDateString("ar")
    };

    if (!report.title || !report.text) return;

    if (!saveReport(report)) return;

    closeModal();
    renderReports();

    alert("تم حفظ البلاغ على هذا الجهاز بنجاح.");
  };
}

// =========================================
// 14. نظام حفظ المشاركات والبلاغات
// =========================================

function getReports() {
  try {
    return JSON.parse(
      localStorage.getItem("sanad_reports") || "[]"
    );
  } catch (error) {
    return [];
  }
}

function saveReport(report) {
  try {
    const reports = getReports();
    reports.unshift(report);

    localStorage.setItem(
      "sanad_reports",
      JSON.stringify(reports)
    );

    return true;
  } catch (error) {
    alert("تعذر حفظ المشاركة.");
    return false;
  }
}

// =========================================
// 15. المشاركة المجتمعية
// =========================================

function openReport() {
  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <h3>مشاركة مجتمعية</h3>

      <form id="reportForm">

        <label>نوع المشاركة</label>

        <select id="reportType" required>
          <option value="مقترح">مقترح</option>
          <option value="شكوى">شكوى</option>
          <option value="مبادرة">مبادرة</option>
          <option value="طلب معلومات">طلب معلومات</option>
        </select>

        <label>عنوان المشاركة</label>

        <input id="reportTitle"
          required maxlength="80"
          placeholder="اكتب العنوان">

        <label>التفاصيل</label>

        <textarea id="reportText"
          required maxlength="1000"
          placeholder="اكتب التفاصيل"></textarea>

        <button class="submit" type="submit">
          إرسال
        </button>

      </form>

    </div>
  `;

  showModal();

  getElement("reportForm").onsubmit = function(e) {
    e.preventDefault();

    const report = {
      type: getElement("reportType").value,
      title: getElement("reportTitle").value.trim(),
      text: getElement("reportText").value.trim(),
      date: new Date().toLocaleDateString("ar")
    };

    if (!report.title || !report.text) return;

    if (!saveReport(report)) return;

    closeModal();
    renderReports();

    alert("تم حفظ مشاركتك بنجاح.");
  };
}

// =========================================
// 16. عرض آخر المشاركات
// =========================================

function renderReports() {
  const container = getElement("reports");
  if (!container) return;

  const reports = getReports();
  container.innerHTML = "";

  if (!reports.length) {
    container.innerHTML =
      '<p class="empty">لا توجد مشاركات حتى الآن.</p>';
    return;
  }

  reports.forEach(report => {
    const item = document.createElement("div");
    item.className = "report-item";

    const title = document.createElement("h4");
    title.textContent = report.title;

    const type = document.createElement("small");
    type.textContent =
      (report.category ? report.category + " - " : "") +
      report.type + " | " + report.date;

    const content = document.createElement("p");
    content.textContent = report.text;

    item.append(title, type, content);

    if (report.location) {
      const location = document.createElement("p");
      location.textContent = "الموقع: " + report.location;
      item.appendChild(location);
    }

    container.appendChild(item);
  });
}

// =========================================
// 17. الصفحة الرئيسية
// =========================================

function goHome() {
  const search = getElement("searchInput");

  if (search) search.value = "";

  renderServices();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function showAll() {
  renderServices();

  const section = document.querySelector(".section");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }
}

// =========================================
// 18. عن منصة سند
// =========================================

function showAbout() {
  getElement("modalBody").innerHTML = `
    <div class="service-page" dir="rtl">

      <div class="page-icon">🤝</div>

      <h2>عن منصة سند SANAD</h2>

      <p>
        منصة مجتمعية تهدف إلى تسهيل وصول السودانيين
        داخل السودان وخارجه إلى المعلومات والخدمات والفرص.
      </p>

      <h3>رؤيتنا</h3>

      <p>
        بناء مجتمع مترابط يحصل أفراده على المعلومات
        والخدمات والفرص بسهولة وشفافية.
      </p>

      <h3>معاً لخدمة الإنسان ❤️</h3>

    </div>
  `;

  showModal();
}

// =========================================
// 19. البحث عن الخدمات
// =========================================

function searchServices() {
  const search = getElement("searchInput");
  if (!search) return;

  const query = search.value.trim().toLowerCase();

  const results = services.filter(service =>
    (service.name + " " + service.desc)
      .toLowerCase()
      .includes(query)
  );

  renderServices(results);

  const container = getElement("services");

  if (container) {
    container.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

// =========================================
// 20. تغيير اللغة
// =========================================

function changeLanguage() {
  alert("سيتم إضافة الإنجليزية والفرنسية في المرحلة القادمة.");
}

// =========================================
// 21. تشغيل التطبيق
// =========================================
// =========================================
// اختبار الاتصال بقاعدة بيانات SANAD
// =========================================

async function testSupabaseConnection() {
  const { data, error } = await supabaseClient
    .from("water_points")
    .select("id")
    .limit(1);

  if (error) {
    alert("فشل الاتصال بـ Supabase: " + error.message);
    console.error(error);
    return;
  }

  alert("نجح الاتصال بقاعدة بيانات SANAD!");
  console.log("Supabase connected:", data);
}
      .from("water_points")
      .select("id")
      .limit(1);

    if (error) throw error;

    console.log("SANAD: Supabase connected successfully", data);

  } catch (error) {
    console.error("SANAD: Supabase connection failed:", error.message);
  }
}
function initSanad() {
  renderServices();
  renderReports();
  testSupabaseConnection();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("SW:", error));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSanad);
} else {
  initSanad();
}
  

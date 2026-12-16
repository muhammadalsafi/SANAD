
async function showWaterPage() {
  if (waterMap) {
    waterMap.remove();
    waterMap = null;
  }

  const modalBody = getElement("modalBody");

  if (!modalBody) {
    alert("لم يتم العثور على نافذة العرض.");
    return;
  }

  modalBody.innerHTML = `
    <div class="service-page water-page" dir="rtl">
      <div class="page-icon">💧</div>
      <h2>نقاط المياه</h2>
      <p class="page-subtitle">معسكر Goudrane - تشاد</p>
      <p>جاري تحميل البيانات...</p>
    </div>
  `;

  showModal();

  try {
    await checkAdminStatus();
    await loadWaterData();
  } catch (error) {
    modalBody.innerHTML = `
      <div class="service-page" dir="rtl">
        <h2>تعذر تحميل نقاط المياه</h2>
        <p>${escapeWaterText(error.message)}</p>
        <button onclick="showWaterPage()">إعادة المحاولة</button>
      </div>
    `;
    return;
  }

  const stats = getWaterStats();

  modalBody.innerHTML = `
    <div class="service-page water-page" dir="rtl">

      <div class="page-icon">💧</div>
      <h2>نقاط المياه</h2>
      <p class="page-subtitle">معسكر Goudrane - تشاد</p>

      <div class="info-card">
        <h3>📊 إحصائيات المياه</h3>
        <p>إجمالي النقاط: <strong>${waterPoints.length}</strong></p>
        <p>🟢 تعمل: <strong>${stats.working}</strong></p>
        <p>🔴 متوقفة: <strong>${stats.stopped}</strong></p>
        <p>🟠 تحتاج صيانة: <strong>${stats.maintenance}</strong></p>
        <p>⚪ غير محددة: <strong>${stats.unknown}</strong></p>
      </div>

      <div id="sanadAdminBox"
        class="info-card"
        style="display:block!important;visibility:visible!important;opacity:1!important;">

        <h3>🔐 حساب الإدارة</h3>

        ${
          isSanadAdmin
          ? `
            <p>مرحباً بك، تم تسجيل دخول المدير.</p>
            <button id="sanadLogout"
              type="button"
              style="display:block!important;width:100%;padding:14px;margin:10px 0;">
              تسجيل خروج المدير
            </button>
          `
          : `
            <p>لإدارة نقاط المياه، سجل دخولك بحساب المدير.</p>
            <button id="sanadLogin"
              type="button"
              style="display:block!important;visibility:visible!important;opacity:1!important;width:100%;padding:14px;margin:10px 0;background:#145B46;color:white;border:0;border-radius:8px;font-size:17px;">
              🔐 دخول المدير
            </button>
          `
        }
      </div>

      <div class="map-legend">
        🟢 تعمل | 🔴 متوقفة | 🟠 صيانة | ⚪ غير محددة
      </div>

      <div id="waterMap">جاري تجهيز الخريطة...</div>

      <div class="info-card">
        <h3>📍 قائمة نقاط المياه</h3>
        <input id="waterSearch"
          placeholder="ابحث برقم نقطة المياه..."
          oninput="renderWaterPointList(this.value)">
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

  const loginButton = getElement("sanadLogin");
  const logoutButton = getElement("sanadLogout");

  if (loginButton) {
    loginButton.addEventListener("click", adminLogin);
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", adminLogout);
  }

  setTimeout(() => {
    if (!getElement("waterMap")) return;
    initWaterMap();
    renderWaterPointList();
  }, 350);
}

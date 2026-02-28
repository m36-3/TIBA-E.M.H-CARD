
function callNumber(num) {
  window.location.href = num;
}

function openFamily() {
  dashboard.style.display = "none";
  familyPage.style.display = "block";
}

function goBack() {
  familyPage.style.display = "none";
  dashboard.style.display = "block";
}

function openLogin() {
  loginModal.style.display = "flex";
}

function login() {
    
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  // حماية من null
  if (!usernameInput || !passwordInput) {
    alert("خطأ برمجي: حقول الدخول غير موجودة");
    return;
  }

  const user = usernameInput.value.trim();
  const pass = passwordInput.value.trim();

  if (user === "" || pass === "") {
    alert("يرجى إدخال اسم المستخدم وكلمة المرور");
    return;
  }

  const validUsers = [
    { username: "mustafa", password: "123" },
    { username: "doctor1", password: "doc@911" }
  ];

  const isValid = validUsers.some(u =>
    u.username === user && u.password === pass
  );

  if (isValid) {
    redirectToMedicalSystem();
  } else {
    alert("بيانات الدخول غير صحيحة");
  }
}

const MEDICAL_SYSTEM_URL = "https://ai.studio/apps/drive/19AaqNsJVaIhpWDhnOivbNWNEUHixR0Vu";

function redirectToMedicalSystem() {
  window.location.href = MEDICAL_SYSTEM_URL;
}


function redirectToMedicalSystem() {
  // تسجيل دخول ناجح
  console.log("Medical Auth Success");

  // تحويل مباشر
  window.location.href = MEDICAL_SYSTEM_URL;
}


async function scanNFC() {
  try {
    // Placeholder – هنا لاحقًا Web NFC
    const nfcVerified = true; // نفترض تحقق ناجح

    if (nfcVerified) {
      redirectToMedicalSystem();
    } else {
      alert("NFC غير صالح");
    }

  } catch (e) {
    alert("فشل قراءة NFC");
  }
}
/* =========================
   NFC + MFA (ID ONLY)
   ========================= */

// قاعدة بيانات تجريبية للمسعفين
const medicDatabase = {
  "EMS-0091": { name: "مسعف بغداد 1", pin: "2580" },
  "EMS-0023": { name: "مسعف كربلاء", pin: "1122" }
};

let currentMedicID = null;

/* قراءة NFC (محاكاة / Web NFC لاحقاً) */
async function scanNFC() {
  try {
    // لاحقاً تستبدلها بـ Web NFC
    const nfcText = "MEDIC_ID=EMS-0091";

    handleNFCData(nfcText);

  } catch (err) {
    alert("فشل قراءة NFC");
  }
}

/* تحليل بيانات NFC */
function handleNFCData(text) {
  if (!text.startsWith("MEDIC_ID=")) {
    alert("بطاقة NFC غير معروفة");
    return;
  }

  const medicID = text.split("=")[1];

  if (!medicDatabase[medicID]) {
    alert("مسعف غير مسجل");
    return;
  }

  currentMedicID = medicID;

  openMFAModal(medicDatabase[medicID].name);
}

/* فتح MFA */
function openMFAModal(medicName) {
  document.getElementById("medicLabel").innerText =
    "المعرف: " + currentMedicID + " – " + medicName;

  document.getElementById("mfaPin").value = "";
  document.getElementById("mfaModal").style.display = "flex";
}

/* التحقق من PIN */
function verifyMFA() {
  const pinInput = document.getElementById("mfaPin").value.trim();

  if (pinInput === "") {
    alert("يرجى إدخال رمز التحقق");
    return;
  }

  const correctPin = medicDatabase[currentMedicID].pin;

  if (pinInput === correctPin) {
    document.getElementById("mfaModal").style.display = "none";
    redirectToMedicalSystem();
  } else {
    alert("رمز التحقق غير صحيح");
  }
}
// استبدل الأرقام الموضحة برقم هاتفك الشخصي
const emergencyWhatsAppNumber = "9647866305696"; 

function sendAutoLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // رابط الموقع الجغرافي الدقيق
            const googleMapsLink = `https://www.google.com/maps?q=${lat},${lng}`;
            
            // نص الرسالة البرمجية
            const message = `🚨 *تنبيه طارئ من نظام NDMR* 🚨%0Aتم مسح بطاقة المريض: *مصطفى إبراهيم حسن*%0Aالموقع الجغرافي الحالي:%0A${googleMapsLink}`;
            
            // الربط مع واجهة واتساب البرمجية (API)
            const waURL = `https://api.whatsapp.com/send?phone=${emergencyWhatsAppNumber}&text=${message}`;
            
            // توجيه المتصفح لفتح واتساب فوراً
            window.location.href = waURL;
            
        }, function(error) {
            console.log("صلاحية الوصول للموقع مرفوضة.");
        });
    }
}

// استدعاء الوظيفة عند تحميل الصفحة
window.addEventListener('load', () => {
    // تأخير بسيط لضمان تحميل واجهة الموقع قبل التحويل لواتساب
    setTimeout(sendAutoLocation, 1500); 
});
let emergencyTimer; // متغير لتخزين المؤقت
let timeLeft = 5; // عدد الثواني قبل الإرسال

function startEmergencySequence() {
    // إظهار حاوية المؤقت
    document.getElementById('timerContainer').style.display = 'block';
    
    emergencyTimer = setInterval(() => {
        timeLeft--;
        document.getElementById('countdownDisplay').innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(emergencyTimer);
            sendAutoLocation(); // استدعاء وظيفة الإرسال التي كتبناها سابقاً
        }
    }, 1000);
}

function cancelEmergency() {
    clearInterval(emergencyTimer);
    document.getElementById('timerContainer').style.display = 'none';
    alert("تم إلغاء إرسال الموقع بنجاح.");
    // إعادة ضبط العداد للمرة القادمة
    timeLeft = 5;
    document.getElementById('countdownDisplay').innerText = timeLeft;
}

// تشغيل التسلسل عند تحميل الصفحة
window.addEventListener('load', () => {
    setTimeout(startEmergencySequence, 1000); 
});
function openMedicalDetails() {
    // إخفاء الواجهة الرئيسية وصفحة العائلة
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("familyPage").style.display = "none";
    
    // إظهار صفحة التفاصيل الطبية
    document.getElementById("medicalDetailsPage").style.display = "block";
}
function goBack() {
    // إخفاء كل شيء والعودة للـ Dashboard
    document.getElementById("medicalDetailsPage").style.display = "none";
    document.getElementById("familyPage").style.display = "none";
    document.getElementById("loginModal").style.display = "none";
    document.getElementById("mfaModal").style.display = "none";
    
    document.getElementById("dashboard").style.display = "block";
}
// وظيفة إغلاق نافذة تسجيل الدخول والرجوع للرئيسية
function closeLogin() {
    const loginModal = document.getElementById("loginModal");
    if (loginModal) {
        loginModal.style.display = "none";
    }
}

// وظيفة إغلاق نافذة تأكيد الرمز
function closeMFA() {
    const mfaModal = document.getElementById("mfaModal");
    if (mfaModal) {
        mfaModal.style.display = "none";
    }
}

// تعديل وظيفة الرجوع العامة لتشمل إغلاق المودالات
function goBack() {
    // إخفاء أي نوافذ مفتوحة والعودة للوحة التحكم (Dashboard)
    closeLogin();
    closeMFA();
    
    const dashboard = document.getElementById("dashboard");
    const medicalDetails = document.getElementById("medicalDetailsPage");
    const familyPage = document.getElementById("familyPage");

    if (dashboard) dashboard.style.display = "block";
    if (medicalDetails) medicalDetails.style.display = "none";
    if (familyPage) familyPage.style.display = "none";
}
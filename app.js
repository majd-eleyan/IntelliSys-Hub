// (الأعوام الدراسية ومساقات التخصص)
const CURRICULUM_DATABASE = {
  level1: {
    name: "المستوى الأول (السنة الأولى)",
    semesters: {
      sem1: {
        name: "الفصل الدراسي الأول",
        courses: [
          { code: "ITCS1313", name: "رياضيات منفصلة", hours: 3 },
          { code: "ARAB1206", name: "اللغة العربية 1", hours: 2 },
          { code: "ENGS1202", name: "الرسم الهندسي", hours: 2 },
          { code: "ITCS1312", name: "أساسيات البرمجة", hours: 3 },
          { code: "MATH1411", name: "تفاضل وتكامل 1", hours: 4 },
          { code: "PHYS1301", name: "فيزياء للهندسة", hours: 3 }
        ]
      },
      sem2: {
        name: "الفصل الدراسي الثاني",
        courses: [
          { code: "ENGS1305", name: "تصميم المنطق الرقمي", hours: 3 },
          { code: "ENGS2302", name: "دوائر كهربائية", hours: 3 },
          { code: "ITCS1315", name: "لغة برمجة 1", hours: 3 },
          { code: "ENGL1207", name: "اللغة الانجليزية 1", hours: 2 },
          { code: "CHEM1304", name: "كيمياء للهندسة", hours: 3 },
          { code: "MATH1412", name: "تفاضل وتكامل 2", hours: 4 }
        ]
      }
    }
  },
  level2: {
    name: "المستوى الثاني (السنة الثانية)",
    semesters: {
      sem1: {
        name: "الفصل الدراسي الأول",
        courses: [
          { code: "ENGS1303", name: "دوائر إلكترونية", hours: 3 },
          { code: "ENGS2301", name: "رياضيات للهندسة", hours: 3 },
          { code: "ENGS2303", name: "لغة برمجة متقدمة", hours: 3 },
          { code: "ENGS2305", name: "تنظيم وعمارة الحاسوب", hours: 3 },
          { code: "ITCS2321", name: "تراكيب البيانات وتحليل الخوارزميات", hours: 3 },
          { code: "HIST1201", name: "القضية الفلسطينية", hours: 2 }
        ]
      },
      sem2: {
        name: "الفصل الدراسي الثاني",
        courses: [
          { code: "ENGS2304", name: "دوائر كهربائية وإلكترونية متقدمة", hours: 3 },
          { code: "ENGS2306", name: "نظم التشغيل للأنظمة الذكية", hours: 3 },
          { code: "ENGS2307", name: "الذكاء الاصطناعي", hours: 3 },
          { code: "ENGS2308", name: "علم البيانات", hours: 3 },
          { code: "ITCS2322", name: "نظم قواعد البيانات", hours: 3 },
          { code: "ISLM1201", name: "القرآن الكريم", hours: 2 },
          { code: "MATH2305", name: "نظرية الاحصاء والاحتمالات", hours: 3 }
        ]
      }
    }
  },
  level3: {
    name: "المستوى الثالث (السنة الثالثة)",
    semesters: {
      sem1: {
        name: "الفصل الدراسي الأول",
        courses: [
          { code: "ENGS3302", name: "معالجة الأنماط", hours: 3 },
          { code: "ENGS3304", name: "برمجة وتطوير الويب 1", hours: 3 },
          { code: "ENGS3307", name: "هندسة برمجيات", hours: 3 },
          { code: "ENGS3308", name: "أنظمة الاتصالات والاشارات الرقمية", hours: 3 },
          { code: "ITNM2312", name: "شبكات الحاسوب وتراسل البيانات", hours: 3 },
          { code: "ENGS3316", name: "برمجة وتطوير الويب 2", hours: 3 },
          { code: "ISLM1204", name: "العقيدة الاسلامية", hours: 2 }
        ]
      },
      sem2: {
        name: "الفصل الدراسي الثاني",
        courses: [
          { code: "ENGS3200", name: "التدريب ميداني", hours: 2 },
          { code: "ENGS3301", name: "برمجة الهواتف الذكية 1", hours: 3 },
          { code: "ENGS3303", name: "التعلم الآلي", hours: 3 },
          { code: "ENGS3305", name: "الاتصالات اللاسلكية", hours: 3 },
          { code: "ENGS3306", name: "أنظمة التحكم الآلي", hours: 3 },
          { code: "ITNM3319", name: "أمن البيانات والانظمة المحوسبة", hours: 3 },
          { code: "ENGS3315", name: "برمجة الهواتف الذكية 2", hours: 3 },
          { code: "ITCS1201", name: "الحاسوب والإنترنت", hours: 2 }
        ]
      }
    }
  },
  level4: {
    name: "المستوى الرابع (السنة الرابعة)",
    semesters: {
      sem1: {
        name: "الفصل الدراسي الأول",
        courses: [
          { code: "ENGS4305", name: "برمجة الأنظمة المتضمنة", hours: 3 },
          { code: "ENGS4315", name: "التعلم العميق", hours: 3 },
          { code: "ENGS4323", name: "مشروع التخرج 1", hours: 3 },
          { code: "ENGS4318", name: "معالجة اللغات الطبيعية", hours: 3 },
          { code: "ENGS4325", name: "انترنت الأشياء", hours: 3 },
          { code: "ITNM4313", name: "الأنظمة الموزعة والسحابية", hours: 3 },
          { code: "ITNM4321", name: "الأمن السيبراني", hours: 3 }
        ]
      },
      sem2: {
        name: "الفصل الدراسي الثاني",
        courses: [
          { code: "ENGS4207", name: "ريادة الأعمال الهندسية", hours: 2 },
          { code: "ENGS4316", name: "تنقيب البيانات وتحليلها", hours: 3 },
          { code: "ENGS4324", name: "مشروع التخرج 2", hours: 3 },
          { code: "ENGS4307", name: "روبوت", hours: 3 },
          { code: "ENGS4326", name: "الانظمة والمدن الذكية", hours: 3 }
        ]
      }
    }
  }
};


// (إدارة حالة التطبيق)
// --------------------------------------------------
// (أدوات مساعدة: Google Drive / فلاتر الملفات / البحث داخل المساق)
// --------------------------------------------------
// بيانات المحاكاة لوضع Demo (كانت مستخدمة في الكود لكنها غير معرّفة، وهذا كان يسبب ReferenceError)
const MOCK_DRIVE_DATA = {};

const FOLDER_MIME = "application/vnd.google-apps.folder";
const DRIVE_CACHE_TTL_MS = 5 * 60 * 1000; // مدة حفظ قوائم المجلدات مؤقتاً داخل الجلسة
const DRIVE_PAGE_SIZE = 1000;             // أقصى حجم صفحة في Drive API (الافتراضي 100 كان يقطع الملفات)
const INDEX_MAX_FOLDERS = 250;            // سقف عدد المجلدات التي يفحصها البحث داخل المساق
const INDEX_CONCURRENCY = 4;              // عدد طلبات Drive المتوازية أثناء الفحص

// الكلمات المفتاحية لكل فلتر. تتم المطابقة بعد توحيد الحروف العربية (أ/إ/آ، ة/ه، ى/ي، التشكيل).
// الكلمة التي تبدأ بـ "=" تُطابق ككلمة كاملة فقط (مع أو بدون "ال").
const CATEGORY_KEYWORDS = {
  chapters: ["شباتر", "شابتر", "شبتر", "محاضر", "ملخص", "سلايد", "شرائح", "lecture", "chapter", "slide", "summar"],
  exams: ["نماذج", "نموذج", "امتحان", "اختبار", "كويز", "exam", "midterm", "final", "quiz"],
  homeworks: ["واجب", "حلول", "=حل", "homework", "assignment", "solution"],
  book: ["كتاب", "مرجع", "book", "reference"]
};

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function isDemoMode() {
  const cfg = AppState.config || {};
  const key = cfg.googleDriveApiKey || "";
  return Boolean(cfg.demoMode) || !key || key.includes("YourMockApiKey");
}

function matchesCategoryText(text, category) {
  const keywords = CATEGORY_KEYWORDS[category];
  if (!keywords) return false;
  const normalized = normalizeArabicText(text || "");
  const words = normalized.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return keywords.some(raw => {
    const exactWord = raw.startsWith("=");
    const keyword = normalizeArabicText(exactWord ? raw.slice(1) : raw);
    if (exactWord) return words.some(word => word === keyword || word === "ال" + keyword);
    return normalized.includes(keyword);
  });
}

// تطابق عنصر واحد (اسمه فقط) مع فلتر معيّن، مع قاعدة الحجم القديمة لـ "كتاب المساق"
function matchesCategoryItem(item, category) {
  const isFolder = item.mimeType === FOLDER_MIME;
  if (category === "book" && !isFolder && Number(item.size) > 15 * 1024 * 1024) return true;
  return matchesCategoryText(item.name || "", category);
}

// تطابق عنصر مع فلتر حسب اسمه أو اسم أي مجلد في مساره (يُستخدم مع فهرس المساق)
function matchesCategoryPath(item, category) {
  if (matchesCategoryItem(item, category)) return true;
  return (item._path || []).some(node => matchesCategoryText(node.name, category));
}

function matchesSearchWords(item, words) {
  if (!words.length) return false;
  const haystack = normalizeArabicText([item.name, ...(item._path || []).map(node => node.name)].join(" "));
  return words.every(word => haystack.includes(word));
}

function courseMatchesQuery(course, rawQuery) {
  const query = normalizeArabicText(rawQuery || "");
  if (!query) return true;
  return [course.name, course.code, course.levelName, course.semesterName]
    .some(value => normalizeArabicText(value || "").includes(query));
}

// رقم عملية العرض: يمنع نتيجة قديمة (وصلت متأخرة) من استبدال نتيجة أحدث
function beginRender() {
  AppState.renderToken += 1;
  return AppState.renderToken;
}

function isStaleRender(token) {
  return token !== AppState.renderToken || AppState.activeView !== "explorer" || !AppState.currentCourseCode;
}

function setActiveCategoryUI(category) {
  AppState.activeCategory = category;
  document.querySelectorAll(".category-tab").forEach(tab => {
    tab.classList.toggle("active", tab.getAttribute("data-type") === category);
  });
}

function clearFileSearchInput() {
  AppState.searchQuery = "";
  const input = document.getElementById("fileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  if (input) input.value = "";
  if (clearBtn) clearBtn.style.display = "none";
}

function getDownloadUrl(item) {
  if (isDemoMode()) return "#";
  const id = encodeURIComponent(item.id);
  // ملفات Google Docs/Slides/Sheets الأصلية لا تُحمّل بالرابط العادي، فتُصدَّر
  switch (item.mimeType) {
    case "application/vnd.google-apps.document":
      return `https://docs.google.com/document/d/${id}/export?format=pdf`;
    case "application/vnd.google-apps.presentation":
      return `https://docs.google.com/presentation/d/${id}/export/pdf`;
    case "application/vnd.google-apps.spreadsheet":
      return `https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx`;
    default:
      return `https://docs.google.com/uc?export=download&id=${item.id}`;
  }
}

// جلب محتوى مجلد واحد (مع كل الصفحات + فحص الأخطاء + تخزين مؤقت قصير)
async function listFolder(folderId, { force = false } = {}) {
  const key = String(folderId);

  if (isDemoMode()) {
    return (MOCK_DRIVE_DATA[key] || []).map(item => ({ ...item }));
  }

  const cached = AppState.folderCache.get(key);
  if (!force && cached && Date.now() - cached.time < DRIVE_CACHE_TTL_MS) {
    return cached.items.map(item => ({ ...item }));
  }

  const apiKey = AppState.config.googleDriveApiKey;
  const query = `'${folderId}' in parents and trashed=false`;
  let items = [];
  let pageToken = "";

  do {
    const url = "https://www.googleapis.com/drive/v3/files"
      + "?q=" + encodeURIComponent(query)
      + "&fields=" + encodeURIComponent("nextPageToken,files(id,name,mimeType,size,modifiedTime)")
      + "&orderBy=" + encodeURIComponent("folder,name")
      + "&pageSize=" + DRIVE_PAGE_SIZE
      + (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : "")
      + "&key=" + encodeURIComponent(apiKey);

    const response = await fetch(url);
    let data = null;
    try { data = await response.json(); } catch (error) { data = null; }

    if (!response.ok || !data || data.error) {
      const message = (data && data.error && data.error.message) || `HTTP ${response.status}`;
      throw new Error("Google Drive API error: " + message);
    }

    items = items.concat(data.files || []);
    pageToken = data.nextPageToken || "";
  } while (pageToken);

  AppState.folderCache.set(key, { time: Date.now(), items });
  return items.map(item => ({ ...item }));
}

// فهرس ملفات المساق كاملاً (كل المجلدات الفرعية)، يُبنى مرة واحدة عند أول بحث ويُحفظ مؤقتاً
function getCourseIndex(courseCode, onUpdate) {
  const courseConfig = getCourseConfig(courseCode);
  const rootId = String((courseConfig && courseConfig.folderId) || "").trim();
  let index = AppState.courseIndexes[courseCode];
  const fresh = index && !index.error && Date.now() - index.time < DRIVE_CACHE_TTL_MS;

  if (!fresh) {
    index = { time: Date.now(), items: [], scanned: 0, done: false, error: null, lastError: null, truncated: false, listeners: new Set() };
    AppState.courseIndexes[courseCode] = index;
    crawlCourse(index, rootId);
  }

  if (onUpdate) index.listeners.add(onUpdate);
  return index;
}

async function crawlCourse(index, rootId) {
  const queue = [{ id: rootId, path: [] }];
  let scanned = 0;
  let active = 0;

  const notify = () => {
    index.listeners.forEach(listener => {
      try { listener(index); } catch (error) { console.warn("index listener failed", error); }
    });
  };

  const worker = async () => {
    while (true) {
      if (scanned >= INDEX_MAX_FOLDERS) break;
      const node = queue.shift();
      if (!node) {
        if (active === 0) break;
        await new Promise(resolve => setTimeout(resolve, 25));
        continue;
      }
      active += 1;
      scanned += 1;
      try {
        const children = await listFolder(node.id);
        children.forEach(child => {
          index.items.push({ ...child, _path: node.path });
          if (child.mimeType === FOLDER_MIME) {
            queue.push({ id: child.id, path: [...node.path, { id: child.id, name: child.name }] });
          }
        });
      } catch (error) {
        index.lastError = error;
        console.error("Course index: failed to read a folder", error);
      } finally {
        active -= 1;
      }
      index.scanned = scanned;
      notify();
    }
  };

  await Promise.all(Array.from({ length: INDEX_CONCURRENCY }, worker));
  if (queue.length > 0) {
    index.truncated = true;
    console.warn("Course index stopped at the folder limit; some subfolders were not scanned.");
  }
  if (index.items.length === 0 && index.lastError) index.error = index.lastError;
  index.done = true;
  notify();
}

function goToCourseRoot() {
  const courseCode = AppState.currentCourseCode;
  const courseConfig = getCourseConfig(courseCode);
  const courseDetails = getCourseDetails(courseCode);
  if (!courseConfig || !String(courseConfig.folderId || "").trim()) return;
  AppState.explorerFolderPath = [];
  fetchFolderItems(String(courseConfig.folderId).trim(), (courseDetails.course && courseDetails.course.name) || courseCode);
  updateBackButtonVisibility();
}

// --------------------------------------------------
// (تسريع التحميل + تتبع الأحداث)
// --------------------------------------------------
// نبدأ تحميل ملفات الإعدادات فوراً وبالتوازي (وبدأ تحميلها مسبقاً من index.html عبر preload)
const configRequest = fetch("config.json").catch(error => ({ __error: error }));
const siteDataRequest = fetch("site-data.json").catch(error => ({ __error: error }));

function debounce(fn, wait = 120) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

// أحداث Microsoft Clarity (لا نرسل أسماء الملفات ولا نصوص البحث)
function trackEvent(name) {
  try {
    if (typeof window.clarity === "function") window.clarity("event", name);
  } catch (error) { /* التتبع اختياري */ }
}

function trackTag(key, value) {
  try {
    if (typeof window.clarity === "function") window.clarity("set", key, String(value));
  } catch (error) { /* التتبع اختياري */ }
}

// الصفحات المخفية تُبنى مرة واحدة: بعد ظهور الصفحة الأولى، أو فوراً عند فتحها
let dashboardRendered = false;
let facultyRendered = false;
let facultyRenderToken = 0;

function ensureDashboardRendered() {
  if (dashboardRendered) return;
  dashboardRendered = true;
  renderDashboard();
}

function ensureFacultyRendered() {
  if (facultyRendered) return;
  const input = document.getElementById("facultySearchInput");
  renderFacultyContacts(input ? input.value : "");
}

const renderHomeCoursesDebounced = debounce(() => renderHomeCoursesList(), 120);

const AppState = {
  config: null,
  activeView: "home",
  currentCourseCode: null,
  currentFolderId: null,
  navigationHistory: ["home"], // For back button functionality (page navigation)
  explorerFolderPath: [], // For folder navigation within explorer (separate from page history)
  searchQuery: "",
  activeCategory: "level1",
  availableCourseFiles: [], // Cache of files in current course
  googleDriveFoldersMap: {}, // Store resolved names and IDs
  siteData: null,
  folderCache: new Map(), // قوائم المجلدات المحفوظة مؤقتاً (Google Drive)
  courseIndexes: {},      // فهرس ملفات كل مساق (للبحث داخل المساق)
  renderToken: 0,         // رقم آخر عملية عرض (لتجاهل النتائج القديمة)
  folderLoadToken: 0      // رقم عملية تحميل المجلد الجارية (0 = لا يوجد)
};

// --------------------------------------------------
// (بدء تشغيل التطبيق وقراءة الإعدادات)
// --------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  setupEventListeners();
  setupGlobalSearch();
  setupHeaderScrollBehavior();
  
  try {
    const response = await configRequest;
    if (response.__error) throw response.__error;
    if (!response.ok) throw new Error("Failed to load config.json");
    AppState.config = await response.json();
  } catch (error) {
    console.warn("Could not read config.json, running in default fallback demo mode", error);
    // Use fallback local state config
    AppState.config = {
      googleDriveApiKey: "",
      demoMode: true,
      courses: {
        "ITCS1313": { "folderId": "1a_mock_discrete_math_folder_id", "tips": "الرياضيات المنفصلة هي لغة التفكير المنطقي للحاسوب. ركز جداً على المنطق ونظرية المجموعات." },
        "ITCS1312": { "folderId": "1d_mock_fundamentals_programming_folder_id", "tips": "أساسيات البرمجة تحتاج تطبيقاً عملياً مستمراً. اكتب الكود بيدك ولا تنسى حل المسائل البرمجية." },
        "MATH1411": { "folderId": "1e_mock_calculus_1_folder_id", "tips": "تفاضل وتكامل 1 هو حجر الأساس للرياضيات الهندسية. ركز على النهايات والمشتقات والتكاملات." },
        "PHYS1301": { "folderId": "1f_mock_physics_eng_folder_id", "tips": "الفيزياء الهندسية تركز على الميكانيكا والحركة. يوصى بمشاهدة شرح قنوات يوتيوب وحل مسائل الكتاب." },
        "ENGS1303": { "folderId": "", "tips": "مادة دوائر إلكترونية أساسية لفهم الإلكترونيات الرقمية والتماثلية. ركز على الدوائر الأساسية والعمل على الرسوم والتطبيقات العملية." },
        "ENGS2301": { "folderId": "", "tips": "رياضيات للهندسة تربط المفاهيم الرياضية مع التطبيقات الهندسية. راجع المتجهات، المعادلات التفاضلية الأساسية والتمثيلات الرياضية." },
        "ENGS2303": { "folderId": "", "tips": "لغة برمجة متقدمة تعزز قدرات البرمجة باستخدام مفاهيم OOP وJava/C++. حاول حل تمارين تطبيقية باستمرار." },
        "ENGS2305": { "folderId": "", "tips": "تنظيم وعمارة الحاسوب تعطيك أساساً قوياً في بنية المعالج والذاكرة. ركز على السجلات، التعليمات، والتعامل مع الأوامر." },
        "ITCS2321": { "folderId": "", "tips": "تراكيب البيانات والخوارزميات ضرورية لبناء حل فعّال للمشكلات. راجع الجداول، المكدسات، قوائم الانتظار والشجرات." },
        "HIST1201": { "folderId": "", "tips": "المادة تتطلب فهماً للواقع التاريخي الفلسطيني. راجع المراجع الأساسية وحاول تلخيص النقاط المهمة." }
      }
    };
  }

  // Load editable public state exported from admin.html
  try {
    const siteDataResponse = await siteDataRequest;
    if (siteDataResponse.__error) throw siteDataResponse.__error;
    if (siteDataResponse.ok) {
      AppState.siteData = await siteDataResponse.json();
      AppState.config = {
        ...AppState.config,
        courses: { ...(AppState.config.courses || {}), ...(AppState.siteData.courses || {}) },
        faculty: Array.isArray(AppState.siteData.faculty) ? AppState.siteData.faculty : [],
        catalog: Array.isArray(AppState.siteData.catalog) ? AppState.siteData.catalog : AppState.config.catalog
      };
    }
  } catch (error) {
    console.warn("Could not read site-data.json; using config.json only", error);
  }

  // Populate active courses dropdown in toolbar
  populateCoursesDropdown();
  setupFacultySearch();

  // Prepare home page and explorer interactions (الصفحة الرئيسية أولاً)
  setupHomePageActions();

  // Initial Router Check
  handleNavigationFromHash();

  // الصفحات المخفية (الخطة الدراسية + الدكاترة) تُبنى عند أول فتح لها فقط (داخل navigateToView)
  // حتى لا تزيد عمل المتصفح أثناء تحميل الصفحة الرئيسية.
});

// --------------------------------------------------
// (التحكم بالوضع الداكن والفاتح)
// --------------------------------------------------
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "light") {
    document.body.classList.remove("dark-theme");
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark-theme");
  }
}

// --------------------------------------------------
//  (خانة البحث العامة في الـ Header)
// --------------------------------------------------
function setupGlobalSearch() {
  const globalSearchInput = document.getElementById("globalSearchInput");
  const clearGlobalSearchBtn = document.getElementById("clearGlobalSearchBtn");
  const searchResultsDropdown = document.getElementById("searchResultsDropdown");
  const searchResultsList = document.getElementById("searchResultsList");

  if (!globalSearchInput) return;

  globalSearchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim();
    clearGlobalSearchBtn.style.display = query ? "flex" : "none";

    if (query.length > 0) {
      // Show search results dropdown
      const allCourses = getAllCourseEntries();
      const normalizedQuery = normalizeArabicText(query);
      const filteredCourses = allCourses.filter(course => {
        return normalizeArabicText(course.name).includes(normalizedQuery)
          || course.code.toLowerCase().includes(query.toLowerCase());
      }).slice(0, 8); // Limit to 8 results

      if (filteredCourses.length > 0) {
        searchResultsList.innerHTML = "";
        filteredCourses.forEach(course => {
          const resultItem = document.createElement("div");
          resultItem.className = `search-result-item ${course.available ? "available" : "unavailable"}`;
          resultItem.innerHTML = `
            <div class="result-icon">
              <i class="fa-solid ${course.available ? "fa-check-circle" : "fa-lock"}"></i>
            </div>
            <div class="result-content">
              <div class="result-name">${escapeHTML(course.name)}</div>
              <div class="result-code">${escapeHTML(course.code)} • ${escapeHTML(course.levelName)}</div>
            </div>
          `;
          if (course.available) {
            resultItem.style.cursor = "pointer";
            resultItem.addEventListener("click", () => {
              loadCourseInExplorer(course.code);
              globalSearchInput.value = "";
              clearGlobalSearchBtn.style.display = "none";
              searchResultsDropdown.style.display = "none";
            });
          }
          searchResultsList.appendChild(resultItem);
        });
        searchResultsDropdown.style.display = "block";
      } else {
        searchResultsList.innerHTML = `<div class="search-no-results">لا توجد نتائج</div>`;
        searchResultsDropdown.style.display = "block";
      }
    } else {
      searchResultsDropdown.style.display = "none";
    }

    // داخل صفحة المساق: بحث الملفات صار من صندوق "ابحث عن ملف" الخاص بالمساق،
    // فشريط الرأس يبقى للبحث عن المواد فقط.
    if (AppState.activeView === "explorer" && AppState.currentCourseCode) {
      // لا شيء
    }
    // If in home, apply course search
    else if (AppState.activeView === "home") {
      document.getElementById("homeSearchInput").value = query;
      renderHomeCoursesDebounced();
    }
  });

  clearGlobalSearchBtn.addEventListener("click", () => {
    globalSearchInput.value = "";
    clearGlobalSearchBtn.style.display = "none";
    searchResultsDropdown.style.display = "none";
    
    if (AppState.activeView === "explorer" && AppState.currentCourseCode) {
      // لا شيء (بحث الملفات منفصل عن شريط الرأس)
    } else if (AppState.activeView === "home") {
      document.getElementById("homeSearchInput").value = "";
      renderHomeCoursesList();
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".header-search-wrapper")) {
      searchResultsDropdown.style.display = "none";
    }
  });
}

// --------------------------------------------------
// (دليل الهيئة الأكاديمية والبحث العربي الفوري)
// --------------------------------------------------
function normalizeArabicText(value = "") {
  return String(value)
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase()
    .trim();
}

function getFacultyEntries() {
  const entries = Array.isArray(AppState.config?.faculty) ? AppState.config.faculty : [];
  return entries
    .filter(entry => entry && entry.visible !== false)
    .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
}

function makeElement(tag, className, text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderFacultyPhone(phone) {
  const wrapper = makeElement("div", "faculty-phone-row");
  const normalizedPhone = String(phone || "").trim();
  if (!normalizedPhone) {
    wrapper.appendChild(makeElement("span", "faculty-phone-empty", "سيتم الإضافة لاحقاً"));
    return wrapper;
  }

  const phoneLink = makeElement("a", "faculty-phone-link", normalizedPhone);
  phoneLink.href = `tel:${normalizedPhone.replace(/[^+\d]/g, "")}`;
  phoneLink.dir = "ltr";
  const copyButton = makeElement("button", "faculty-copy-btn");
  copyButton.type = "button";
  copyButton.title = "نسخ الرقم";
  copyButton.setAttribute("aria-label", `نسخ رقم ${normalizedPhone}`);
  copyButton.innerHTML = '<i class="fa-regular fa-copy"></i>';
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(normalizedPhone);
      copyButton.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => { copyButton.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 1200);
    } catch {
      window.prompt("انسخ الرقم:", normalizedPhone);
    }
  });
  wrapper.append(phoneLink, copyButton);
  return wrapper;
}

function createFacultyCard(entry) {
  const card = makeElement("article", "faculty-card");
  card.id = entry.id || `faculty-${normalizeArabicText(entry.name).replace(/\s+/g, "-")}`;
  const header = makeElement("div", "faculty-card-header");
  const avatar = makeElement("div", "faculty-avatar");
  avatar.innerHTML = '<i class="fa-solid fa-user-tie"></i>';
  const meta = makeElement("div", "faculty-card-meta");
  meta.append(
    makeElement("h3", "faculty-name", entry.name || "بدون اسم"),
    makeElement("span", "faculty-role", entry.role || "الهيئة الأكاديمية للتخصص")
  );
  header.append(avatar, meta);

  const details = makeElement("div", "faculty-card-details");
  details.append(renderFacultyPhone(entry.phone));
  if (entry.note) details.append(makeElement("p", "faculty-note", entry.note));
  card.append(header, details);
  return card;
}

function renderFacultySuggestions(query) {
  const suggestions = document.getElementById("facultySearchSuggestions");
  if (!suggestions) return;
  suggestions.replaceChildren();
  const normalizedQuery = normalizeArabicText(query);
  if (!normalizedQuery) {
    suggestions.style.display = "none";
    return;
  }

  const matches = getFacultyEntries()
    .filter(entry => normalizeArabicText(`${entry.name} ${entry.role || ""} ${entry.phone || ""}`).includes(normalizedQuery))
    .slice(0, 8);
  if (!matches.length) {
    suggestions.appendChild(makeElement("div", "faculty-suggestion-empty", "لا توجد نتائج مطابقة"));
  } else {
    matches.forEach(entry => {
      const item = makeElement("button", "faculty-suggestion-item");
      item.type = "button";
      item.setAttribute("role", "option");
      const text = makeElement("span", "faculty-suggestion-text");
      text.append(makeElement("strong", "faculty-suggestion-name", entry.name || "بدون اسم"), makeElement("small", "faculty-suggestion-role", entry.role || "الهيئة الأكاديمية"));
      item.append(text, makeElement("span", "faculty-suggestion-phone", entry.phone || "بدون رقم"));
      item.addEventListener("click", () => {
        const input = document.getElementById("facultySearchInput");
        if (input) input.value = entry.name || "";
        suggestions.style.display = "none";
        renderFacultyContacts(entry.name || "");
        requestAnimationFrame(() => document.getElementById(entry.id)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      });
      suggestions.appendChild(item);
    });
  }
  suggestions.style.display = "block";
}

function renderFacultyContacts(query = "") {
  facultyRendered = true;
  const grid = document.getElementById("facultyGrid");
  const count = document.getElementById("facultyResultsCount");
  if (!grid) return;
  const normalizedQuery = normalizeArabicText(query);
  const entries = getFacultyEntries().filter(entry => {
    if (!normalizedQuery) return true;
    return normalizeArabicText(`${entry.name} ${entry.role || ""} ${entry.department || ""} ${entry.phone || ""}`).includes(normalizedQuery);
  });

  if (count) count.textContent = `${entries.length} من ${getFacultyEntries().length} جهة أكاديمية`;
  grid.replaceChildren();
  if (!entries.length) {
    const empty = makeElement("div", "empty-state");
    empty.append(makeElement("i", "fa-solid fa-magnifying-glass state-icon-huge"), makeElement("h4", "state-title", "لا توجد نتائج"), makeElement("p", "state-subtitle", "جرّب كتابة الاسم بطريقة مختلفة."));
    grid.appendChild(empty);
    return;
  }
  // نرسم البطاقات على دفعات صغيرة حتى لا يتجمد المتصفح (123 بطاقة دفعة واحدة)
  const token = ++facultyRenderToken;
  const CHUNK = 24;
  let index = 0;
  const renderChunk = () => {
    if (token !== facultyRenderToken) return; // بحث/عرض أحدث ألغى هذه الدفعات
    const fragment = document.createDocumentFragment();
    const end = Math.min(index + CHUNK, entries.length);
    for (; index < end; index += 1) fragment.appendChild(createFacultyCard(entries[index]));
    grid.appendChild(fragment);
    if (index < entries.length) {
      (window.requestAnimationFrame || setTimeout)(renderChunk);
    }
  };
  renderChunk();
}

function setupFacultySearch() {
  const input = document.getElementById("facultySearchInput");
  const clearButton = document.getElementById("clearFacultySearchBtn");
  if (!input || !clearButton) return;
  let facultySearchTracked = false;
  const renderFacultyDebounced = debounce(query => {
    renderFacultySuggestions(query);
    renderFacultyContacts(query);
  }, 120);
  input.addEventListener("input", event => {
    const query = event.target.value;
    clearButton.style.display = query.trim() ? "flex" : "none";
    if (!facultySearchTracked) {
      facultySearchTracked = true;
      trackEvent("contacts_search");
    }
    renderFacultyDebounced(query);
  });
  clearButton.addEventListener("click", () => {
    input.value = "";
    clearButton.style.display = "none";
    renderFacultySuggestions("");
    renderFacultyContacts("");
    input.focus();
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".faculty-search-box")) {
      const suggestions = document.getElementById("facultySearchSuggestions");
      if (suggestions) suggestions.style.display = "none";
    }
  });
}

// --------------------------------------------------
// (تصغير Header عند التمرير على الجوال)
// --------------------------------------------------
function setupHeaderScrollBehavior() {
  const header = document.getElementById("appHeader");
  let lastScrollTop = 0;
  let scrollTimeout;

  window.addEventListener("scroll", () => {
    if (window.innerWidth > 768) return;

    clearTimeout(scrollTimeout);
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop && currentScroll > 100) {
      // Scrolling down
      header.classList.add("compact");
    } else {
      // Scrolling up
      header.classList.remove("compact");
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

    scrollTimeout = setTimeout(() => {
      header.classList.remove("compact");
    }, 2000);
  }, { passive: true });
}

function toggleTheme() {
  if (document.body.classList.contains("dark-theme")) {
    document.body.classList.remove("dark-theme");
    document.body.classList.add("light-theme");
    localStorage.setItem("theme", "light");
  } else {
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark-theme");
    localStorage.setItem("theme", "dark");
  }
}

// --------------------------------------------------
//  (أدوات التحكم بالقائمة الجانبية المتقدمة)
// --------------------------------------------------
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;

  if (window.innerWidth <= 768) {
    // Mobile drawer toggle.
    const isOpen = sidebar.classList.toggle("active-mobile");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    mobileMenuBtn?.setAttribute("aria-expanded", String(isOpen));
    return;
  }

  // Desktop collapse toggle: keep the button inside the collapsed sidebar so it can always reopen it.
  const toggleBtn = document.getElementById("toggleSidebarBtn");
  const toggleIcon = toggleBtn?.querySelector(".toggle-icon");
  const isCollapsed = !sidebar.classList.contains("collapsed");
  sidebar.classList.toggle("collapsed", isCollapsed);
  toggleBtn?.setAttribute("aria-expanded", String(!isCollapsed));
  if (toggleIcon) toggleIcon.style.transform = isCollapsed ? "rotate(180deg)" : "rotate(0deg)";
}

// Add Back Button Handler
function setupBackButton() {
  const backBtn = document.getElementById("backBtn");
  if (!backBtn) return;
  
  backBtn.addEventListener("click", () => {
    goBack();
  });
}

function goBack() {
  // داخل المستكشف: الرجوع خطوة واحدة في مسار المجلدات قبل مغادرة المادة.
  if (AppState.activeView === "explorer" && AppState.currentCourseCode && AppState.explorerFolderPath.length > 0) {
    AppState.explorerFolderPath.pop();
    if (AppState.explorerFolderPath.length === 0) setActiveCategoryUI("all");
    const courseDetails = getCourseDetails(AppState.currentCourseCode);
    const courseConfig = getCourseConfig(AppState.currentCourseCode);
    const parentNode = AppState.explorerFolderPath[AppState.explorerFolderPath.length - 1];
    const parentId = parentNode?.id || courseConfig?.folderId;
    const parentName = parentNode?.name || courseDetails.course?.name || "المجلد الرئيسي";
    if (parentId) fetchFolderItems(parentId, parentName);
    updateBackButtonVisibility();
    return;
  }

  // بعد الوصول إلى جذر المادة، استخدم تاريخ الصفحات خطوة واحدة فقط.
  if (AppState.navigationHistory.length > 1) {
    AppState.navigationHistory.pop();
    const previousView = AppState.navigationHistory[AppState.navigationHistory.length - 1];
    navigateToView(previousView, { clearCourse: true, skipHistory: true });
    return;
  }

  if (AppState.currentCourseCode) {
    AppState.currentCourseCode = null;
    AppState.currentFolderId = null;
    AppState.explorerFolderPath = [];
    updateExplorerDisplay();
    updateBackButtonVisibility();
  }
}

function updateBackButtonVisibility() {
  const backBtn = document.getElementById("backBtn");
  if (!backBtn) return;
  
  const showBack = AppState.navigationHistory.length > 1 || AppState.currentCourseCode;
  backBtn.style.display = showBack ? "inline-flex" : "none";
}

// --------------------------------------------------
//(محرك التنقل وحالة الصفحات)
// --------------------------------------------------
function setupEventListeners() {
  // Sidebar Toggle
  const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  
  if (toggleSidebarBtn) {
    toggleSidebarBtn.setAttribute("aria-expanded", "true");
    toggleSidebarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSidebar();
    });
  }
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSidebar();
    });
  }
  
  // Theme Toggle
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  // Back Button
  setupBackButton();

  // Sidebar Menu buttons
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");
      
      const targetView = item.getAttribute("data-view");
      navigateToView(targetView);
      
      // Close mobile sidebar if clicked
      const sidebar = document.getElementById("sidebar");
      if (sidebar && window.innerWidth <= 768) {
        sidebar.classList.remove("active-mobile");
      }
    });
  });

  // Breadcrumbs Base node click
  document.querySelectorAll(".breadcrumb-item[data-target]").forEach(node => {
    node.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToView(node.getAttribute("data-target"));
    });
  });

  // Course Selector Dropdown in Toolbar
  const courseDropdown = document.getElementById("courseSelectDropdown");
  if (courseDropdown) {
    courseDropdown.addEventListener("change", (e) => {
      const courseCode = e.target.value;
      if (courseCode) {
        loadCourseInExplorer(courseCode);
      }
    });
  }

  // Category Quick Filter buttons
  const catTabs = document.querySelectorAll(".category-tab");
  catTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const previousCategory = AppState.activeCategory;
      setActiveCategoryUI(tab.getAttribute("data-type"));
      if (AppState.activeCategory !== "all") trackEvent("filter_" + AppState.activeCategory);

      // "الكل" بعد ما كنا داخل فلتر (مجلد) = العودة لجذر المساق
      if (AppState.activeCategory === "all" && previousCategory !== "all" && !AppState.searchQuery && AppState.currentCourseCode) {
        goToCourseRoot();
        return;
      }
      applyFiltersAndSearch();
    });
  });

  // File Search bar: يبحث في ملفات المساق الحالي كلها (بما فيها المجلدات الفرعية)
  const searchInput = document.getElementById("fileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  let fileSearchTimer = null;

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      AppState.searchQuery = e.target.value.trim().toLowerCase();

      if (AppState.searchQuery.length > 0) {
        clearBtn.style.display = "flex";
      } else {
        clearBtn.style.display = "none";
      }

      if (AppState.currentCourseCode) {
        clearTimeout(fileSearchTimer);
        fileSearchTimer = setTimeout(applyFiltersAndSearch, 150);
      } else {
        renderExplorerCourseBrowser();
      }
    });

    clearBtn.addEventListener("click", () => {
      clearTimeout(fileSearchTimer);
      searchInput.value = "";
      AppState.searchQuery = "";
      clearBtn.style.display = "none";
      if (AppState.currentCourseCode) {
        applyFiltersAndSearch();
      } else {
        renderExplorerCourseBrowser();
      }
      searchInput.focus();
    });
  }

  // Inline Preview Modal Controls
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const previewModal = document.getElementById("previewModal");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }
  if (previewModal) {
    previewModal.addEventListener("click", (e) => {
      if (e.target.id === "previewModal") {
        closeModal();
      }
    });
  }

  // إغلاق نافذة المعاينة بزر Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("previewModal");
      if (modal && modal.classList.contains("active")) closeModal();
    }
  });

  // Close mobile sidebar when clicking on main content area
  const mainLayout = document.querySelector(".main-layout");
  if (mainLayout) {
    mainLayout.addEventListener("click", () => {
      const sidebar = document.getElementById("sidebar");
      if (sidebar && sidebar.classList.contains("active-mobile")) {
        sidebar.classList.remove("active-mobile");
      }
    });
  }

  // Handle window resize to clean up mobile sidebar state
  window.addEventListener("resize", () => {
    const sidebar = document.getElementById("sidebar");
    if (window.innerWidth > 768 && sidebar.classList.contains("active-mobile")) {
      sidebar.classList.remove("active-mobile");
    }
  });

  // Hash-based router listener (for back/forward buttons support)
  window.addEventListener("hashchange", handleNavigationFromHash);
}

function navigateToView(viewName, options = {}) {
  AppState.activeView = viewName;

  // بناء الصفحات المؤجلة عند فتحها لأول مرة + تتبع الصفحة
  if (viewName === "dashboard") ensureDashboardRendered();
  if (viewName === "faculty") ensureFacultyRendered();
  trackEvent("view_" + viewName);

  if (viewName === "explorer" && options.clearCourse !== false) {
    AppState.currentCourseCode = null;
  }
  
  // Keep a sequential page history; duplicate consecutive clicks are ignored only.
  const lastView = AppState.navigationHistory[AppState.navigationHistory.length - 1];
  if (!options.skipHistory && lastView !== viewName) {
    AppState.navigationHistory.push(viewName);
  }
  
  // Hide all screens
  const sections = document.querySelectorAll(".view-section");
  sections.forEach(section => section.classList.remove("active"));
  
  // Show target screen
  const targetSection = document.getElementById(`view-${viewName}`);
  if (targetSection) {
    targetSection.classList.add("active");
  }

  // Sync sidebar active status
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    if (item.getAttribute("data-view") === viewName) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Update hash (يمكن تخطيه عندما يضبط المستدعي رابط المساق بنفسه)
  if (!options.skipHash) {
    window.location.hash = `#/${viewName}`;
  }
  
  updateExplorerDisplay();
  updateBackButtonVisibility();
  
  // Scroll to top of viewport (فقط لو الصفحة ليست بالأعلى أصلاً: الاستدعاء كان يجبر المتصفح على حساب التخطيط عند أول فتح)
  if (window.pageYOffset > 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function handleNavigationFromHash() {
  const hash = window.location.hash || "#/home";
  
  if (hash.startsWith("#/explorer/course/")) {
    const courseCode = hash.replace("#/explorer/course/", "");
    // Only load if it's different from currently loaded course
    if (AppState.currentCourseCode !== courseCode) {
      loadCourseInExplorer(courseCode);
    } else if (AppState.activeView !== "explorer") {
      // نفس المساق لكن الواجهة على صفحة أخرى (مثلاً بعد زر الرجوع/التقدم في المتصفح)
      navigateToView("explorer", { clearCourse: false, skipHistory: true, skipHash: true });
    }
  } else {
    const viewName = hash.replace("#/", "");
    if (["home", "dashboard", "explorer", "contacts", "faculty"].includes(viewName)) {
      navigateToView(viewName, { skipHistory: true });
    } else {
      navigateToView("home");
    }
  }
}

// --------------------------------------------------
// (تعبئة القوائم وعناصر الاختيار)
// --------------------------------------------------
function getEffectiveCurriculum() {
  const curriculum = JSON.parse(JSON.stringify(CURRICULUM_DATABASE));
  const customCatalog = Array.isArray(AppState.config?.catalog) ? AppState.config.catalog : [];
  customCatalog.forEach(course => {
    if (!course?.code || !course?.levelKey || !course?.semesterKey) return;
    const level = curriculum[course.levelKey] || {
      name: course.levelName || course.levelKey,
      semesters: {}
    };
    const semester = level.semesters[course.semesterKey] || {
      name: course.semesterName || course.semesterKey,
      courses: []
    };
    if (!semester.courses.some(existing => existing.code === course.code)) {
      semester.courses.push({ code: course.code, name: course.name || course.code, hours: Number(course.hours) || 0 });
    }
    level.semesters[course.semesterKey] = semester;
    curriculum[course.levelKey] = level;
  });
  return curriculum;
}

function getCourseConfig(courseCode) {
  return AppState.config?.courses?.[courseCode] || null;
}

function isCourseAvailable(courseCode) {
  const courseConfig = getCourseConfig(courseCode);
  return Boolean(courseConfig && courseConfig.available !== false && String(courseConfig.folderId || "").trim());
}

function populateCoursesDropdown() {
  const dropdown = document.getElementById("courseSelectDropdown");
  dropdown.innerHTML = '<option value="disabled selected">-- اختر مادة لتصفح ملفاتها --</option>';
  const curriculum = getEffectiveCurriculum();
  
  Object.keys(curriculum).forEach(levelKey => {
    const semesters = curriculum[levelKey].semesters;
    Object.keys(semesters).forEach(semKey => {
      semesters[semKey].courses.forEach(course => {
        const isAvailable = isCourseAvailable(course.code);
        const option = document.createElement("option");
        option.value = course.code;
        option.textContent = `${course.name} (${course.code})${isAvailable ? "" : " - غير متوفر"}`;
        if (!isAvailable) {
          option.disabled = true;
        }
        dropdown.appendChild(option);
      });
    });
  });
}

function getAllCourseEntries() {
  const entries = [];
  const curriculum = getEffectiveCurriculum();
  Object.keys(curriculum).forEach(levelKey => {
    const levelData = curriculum[levelKey];
    Object.keys(levelData.semesters).forEach(semKey => {
      const semData = levelData.semesters[semKey];
      semData.courses.forEach(course => {
        entries.push({
          code: course.code,
          name: course.name,
          hours: course.hours,
          levelKey,
          levelName: levelData.name,
          semesterKey: semKey,
          semesterName: semData.name,
          available: isCourseAvailable(course.code)
        });
      });
    });
  });
  return entries;
}

function renderHomeCoursesList() {
  const container = document.getElementById("homeCoursesResults");
  const query = document.getElementById("homeSearchInput").value.trim().toLowerCase();
  const levelFilter = document.getElementById("homeLevelFilter").value;
  const sortBy = document.getElementById("homeSortSelect").value;

  let courses = getAllCourseEntries();

  if (levelFilter !== "all") {
    courses = courses.filter(course => course.levelKey === levelFilter);
  }

  if (query) {
    courses = courses.filter(course => courseMatchesQuery(course, query));
  }

  if (sortBy === "name") {
    courses.sort((a, b) => a.name.localeCompare(b.name, "ar"));
  } else if (sortBy === "level") {
    courses.sort((a, b) => {
      const levelOrder = ["level1", "level2", "level3", "level4"];
      const delta = levelOrder.indexOf(a.levelKey) - levelOrder.indexOf(b.levelKey);
      return delta !== 0 ? delta : a.name.localeCompare(b.name, "ar");
    });
  } else {
    courses.sort((a, b) => {
      const levelOrder = ["level1", "level2", "level3", "level4"];
      const delta = levelOrder.indexOf(a.levelKey) - levelOrder.indexOf(b.levelKey);
      if (delta !== 0) return delta;
      if (a.semesterKey !== b.semesterKey) return a.semesterKey.localeCompare(b.semesterKey);
      return a.name.localeCompare(b.name, "ar");
    });
  }

  if (courses.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass state-icon-huge"></i>
        <h4 class="state-title">لا يوجد مساق مطابق</h4>
        <p class="state-subtitle">حاول تعديل مصطلح البحث أو اختيار سنة أخرى.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `course-search-card ${course.available ? "active-course" : "locked-course"}`;
    card.innerHTML = `
      <div class="course-search-card-main">
        <div>
          <span class="course-code-tag">${escapeHTML(course.code)}</span>
          <h4>${escapeHTML(course.name)}</h4>
          <p>${escapeHTML(course.levelName)} - ${escapeHTML(course.semesterName)}</p>
        </div>
        <span class="course-hours-badge-small">${course.hours} ساعات</span>
      </div>
      <div class="course-search-card-foot">
        <span>${course.available ? "متاح في المستكشف" : "غير متوفر حالياً"}</span>
      </div>
    `;

    if (course.available) {
      card.addEventListener("click", () => loadCourseInExplorer(course.code));
    }
    container.appendChild(card);
  });
}

function renderExplorerCourseBrowser() {
  const browserList = document.getElementById("explorerCourseList");
  const query = AppState.searchQuery.trim().toLowerCase();
  let courses = getAllCourseEntries();

  if (query) {
    courses = courses.filter(course => courseMatchesQuery(course, query));
  }

  courses.sort((a, b) => {
    const levelOrder = ["level1", "level2", "level3", "level4"];
    const delta = levelOrder.indexOf(a.levelKey) - levelOrder.indexOf(b.levelKey);
    if (delta !== 0) return delta;
    if (a.semesterKey !== b.semesterKey) return a.semesterKey.localeCompare(b.semesterKey);
    return a.name.localeCompare(b.name, "ar");
  });

  if (courses.length === 0) {
    browserList.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-ban state-icon-huge"></i>
        <h4 class="state-title">غير موجود</h4>
        <p class="state-subtitle">لم يتم العثور على مساق مطابق لاسم البحث.</p>
      </div>
    `;
    return;
  }

  browserList.innerHTML = "";
  courses.forEach(course => {
    const courseCard = document.createElement("button");
    courseCard.type = "button";
    courseCard.className = `course-browser-card ${course.available ? "active-course" : "locked-course"}`;
    courseCard.innerHTML = `
      <div class="course-browser-card-meta">
        <div>
          <span class="course-code-tag">${escapeHTML(course.code)}</span>
          <h4>${escapeHTML(course.name)}</h4>
          <small>${escapeHTML(course.levelName)} - ${escapeHTML(course.semesterName)}</small>
        </div>
        <span class="course-status-badge">${course.available ? "افتح المستكشف" : "غير متوفر"}</span>
      </div>
    `;
    if (course.available) {
      courseCard.addEventListener("click", () => loadCourseInExplorer(course.code));
    }
    browserList.appendChild(courseCard);
  });
}

function setupHomePageActions() {
  const homeSearchInput = document.getElementById("homeSearchInput");
  const homeSortSelect = document.getElementById("homeSortSelect");
  const homeLevelFilter = document.getElementById("homeLevelFilter");
  const quickButtons = document.querySelectorAll(".quick-link-btn");

  if (homeSearchInput) {
    homeSearchInput.addEventListener("input", () => renderHomeCoursesDebounced());
  }
  if (homeSortSelect) {
    homeSortSelect.addEventListener("change", () => renderHomeCoursesList());
  }
  if (homeLevelFilter) {
    homeLevelFilter.addEventListener("change", () => renderHomeCoursesList());
  }

  quickButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetView = button.dataset.targetView;
      const targetLevel = button.dataset.level;
      const targetSemester = button.dataset.semester;

      if (targetView === "dashboard") {
        navigateToView("dashboard");
        if (targetLevel) {
          const levelRow = document.getElementById(`level-${targetLevel}`);
          if (levelRow) {
            levelRow.classList.remove("collapsed");
            levelRow.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
        if (targetSemester) {
          const semSection = Array.from(document.querySelectorAll(".semester-column")).find(column => column.textContent.includes(targetSemester === "sem1" ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني"));
          if (semSection) {
            semSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      } else {
        navigateToView(targetView);
      }
    });
  });

  renderHomeCoursesList();
}

function updateExplorerDisplay() {
  const browserWrapper = document.getElementById("explorerCourseBrowser");
  const toolbar = document.getElementById("explorerToolbar");
  const categoryTabs = document.getElementById("categoryTabs");
  const filesWrapper = document.getElementById("explorerFilesWrapper");
  const courseHeader = document.getElementById("courseHeaderBanner");
  const peerAdvice = document.getElementById("peerAdviceCard");
  const searchInput = document.getElementById("fileSearchInput");

  const hasCourseSelected = Boolean(AppState.currentCourseCode);

  browserWrapper.style.display = hasCourseSelected ? "none" : "block";
  toolbar.style.display = "flex";
  categoryTabs.style.display = hasCourseSelected ? "flex" : "none";
  filesWrapper.style.display = hasCourseSelected ? "block" : "none";
  courseHeader.style.display = hasCourseSelected ? "flex" : "none";
  peerAdvice.style.display = hasCourseSelected ? "flex" : "none";

  if (searchInput) {
    searchInput.placeholder = hasCourseSelected ? "ابحث عن ملف باسمه..." : "ابحث عن مساق بالاسم...";
  }

  if (hasCourseSelected) {
    if (AppState.activeView === "explorer") applyFiltersAndSearch();
  } else {
    renderExplorerCourseBrowser();
  }
}

// --------------------------------------------------
// ( الخطة الدراسية )
// --------------------------------------------------
function renderDashboard() {
  const levelsGrid = document.getElementById("levelsGrid");
  levelsGrid.innerHTML = ""; // Clear loader
  const curriculum = getEffectiveCurriculum();
  
  Object.keys(curriculum).forEach((levelKey, index) => {
    const levelData = curriculum[levelKey];
    
    // Create level card container
    const levelRow = document.createElement("div");
    levelRow.className = `level-row ${index > 0 ? "collapsed" : ""}`; // Expand Level 1 by default
    levelRow.id = `level-${levelKey}`;

    // Level Header details
    const levelHeader = document.createElement("div");
    levelHeader.className = "level-row-header";
    levelHeader.addEventListener("click", () => {
      levelRow.classList.toggle("collapsed");
    });

    levelHeader.innerHTML = `
      <div class="level-title-wrapper">
        <div class="level-number-badge">${index + 1}</div>
        <h3 class="level-title-text">${levelData.name}</h3>
      </div>
      <div class="level-collapse-icon"><i class="fa-solid fa-chevron-down"></i></div>
    `;

    // Level body containing two semesters
    const levelBody = document.createElement("div");
    levelBody.className = "level-row-body";

    // Semester 1 & 2
    Object.keys(levelData.semesters).forEach(semKey => {
      const semData = levelData.semesters[semKey];
      
      const semColumn = document.createElement("div");
      semColumn.className = "semester-column";
      
      semColumn.innerHTML = `
        <h4 class="semester-title">
          <i class="fa-solid fa-calendar-day"></i>
          <span>${semData.name}</span>
        </h4>
      `;

      const coursesGridList = document.createElement("div");
      coursesGridList.className = "courses-grid-list";

      semData.courses.forEach(course => {
        const isCourseActive = isCourseAvailable(course.code);
        const courseCard = document.createElement("a");
        
        if (isCourseActive) {
          courseCard.className = "course-card active-course";
          courseCard.href = `#/explorer/course/${course.code}`;
          
          courseCard.innerHTML = `
            <div class="course-info-group">
              <span class="course-code-tag">${escapeHTML(course.code)}</span>
              <span class="course-name-label">${escapeHTML(course.name)}</span>
              <span class="course-hours-badge-small">${course.hours} ساعات</span>
            </div>
            <div class="course-card-actions">
              <span class="action-status-badge">عرض الملفات</span>
              <i class="fa-solid fa-arrow-left-long course-card-arrow"></i>
            </div>
          `;
          
          courseCard.addEventListener("click", (e) => {
            e.preventDefault();
            loadCourseInExplorer(course.code);
          });
        } else {
          // Locked Course Card
          courseCard.className = "course-card locked-course tooltip-container";
          courseCard.innerHTML = `
            <div class="course-info-group">
              <span class="course-code-tag">${escapeHTML(course.code)}</span>
              <span class="course-name-label">${escapeHTML(course.name)}</span>
              <span class="course-hours-badge-small">${course.hours} ساعات</span>
            </div>
            <div class="course-card-actions">
              <span class="action-status-badge"><i class="fa-solid fa-lock"></i></span>
            </div>
            <span class="tooltip-text">سيتم توفير المساق فور دراستها وتحديثها.</span>
          `;
        }
        coursesGridList.appendChild(courseCard);
      });

      semColumn.appendChild(coursesGridList);
      levelBody.appendChild(semColumn);
    });

    levelRow.appendChild(levelHeader);
    levelRow.appendChild(levelBody);
    levelsGrid.appendChild(levelRow);
  });
}

// --------------------------------------------------
//  (مستكشف المساق ونظام الملفات)
// --------------------------------------------------
function getCourseDetails(courseCode) {
  let matchedCourse = null;
  let matchedLevel = null;
  let matchedSem = null;
  const curriculum = getEffectiveCurriculum();

  Object.keys(curriculum).forEach(levelKey => {
    const semesters = curriculum[levelKey].semesters;
    Object.keys(semesters).forEach(semKey => {
      const course = semesters[semKey].courses.find(c => c.code === courseCode);
      if (course) {
        matchedCourse = course;
        matchedLevel = curriculum[levelKey].name;
        matchedSem = semesters[semKey].name;
      }
    });
  });

  return { course: matchedCourse, level: matchedLevel, semester: matchedSem };
}

function loadCourseInExplorer(courseCode) {
  const courseDetails = getCourseDetails(courseCode);
  if (!courseDetails.course || !isCourseAvailable(courseCode)) {
    navigateToView("dashboard");
    return;
  }

  AppState.currentCourseCode = courseCode;
  AppState.searchQuery = "";
  AppState.explorerFolderPath = []; // Reset folder navigation when loading new course
  AppState.availableCourseFiles = [];
  setActiveCategoryUI("all");  // يرجع الفلتر المظلل إلى "الكل" عند تغيير المساق
  clearFileSearchInput();      // ويمسح نص البحث القديم
  AppState.searchTracked = false;
  trackEvent("open_course");
  trackTag("course", courseCode);

  // Set dropdown to selected course
  const courseDropdown = document.getElementById("courseSelectDropdown");
  if (courseDropdown) {
    courseDropdown.value = courseCode;
  }

  // Render course banner details
  document.getElementById("explorerCourseCode").textContent = courseCode;
  document.getElementById("explorerCourseName").textContent = courseDetails.course.name;
  document.getElementById("explorerCourseHours").textContent = courseDetails.course.hours;

  // Set peer advice content
  const courseConfig = AppState.config.courses[courseCode];
  const adviceTextElement = document.getElementById("peerAdviceText");
  const adviceCard = document.getElementById("peerAdviceCard");
  
  if (courseConfig && courseConfig.tips) {
    adviceTextElement.textContent = courseConfig.tips;
    adviceCard.style.display = "flex";
  } else {
    adviceCard.style.display = "none";
  }

  // Update view and hash (سجل واحد فقط في تاريخ المتصفح)
  AppState.activeView = "explorer";
  navigateToView("explorer", { clearCourse: false, skipHash: true });
  window.location.hash = `#/explorer/course/${courseCode}`;

  // Load root folder (بعد تجهيز الصفحة حتى لا تُمسح رسالة التحميل أو الرسالة الخاصة)
  if (!courseConfig || !courseConfig.folderId || !String(courseConfig.folderId).trim()) {
    AppState.currentFolderId = null;
    AppState.availableCourseFiles = [];
    document.getElementById("demoAlertBanner").style.display = "none";
    showEmptyState("لا يوجد مجلد مرتبط بهذه المادة بعد", "يمكنك ربط مجلد Google Drive لهذه المادة من ملف config.json ثم ستظهر الملفات هنا.");
  } else {
    AppState.currentFolderId = String(courseConfig.folderId).trim();
    fetchFolderItems(AppState.currentFolderId, courseDetails.course.name);
  }

  updateBackButtonVisibility();
}

// Fetch files from real API or mock fallback
async function fetchFolderItems(folderId, folderName) {
  const token = beginRender();
  AppState.folderLoadToken = token;
  AppState.currentFolderId = folderId;
  showLoadingInExplorer();

  // Update GDrive folders mapping for breadcrumbs
  AppState.googleDriveFoldersMap[folderId] = folderName;

  // Render dynamic breadcrumbs path
  renderBreadcrumbs(folderId);

  const demo = isDemoMode();
  const demoBanner = document.getElementById("demoAlertBanner");
  if (demoBanner) demoBanner.style.display = demo ? "flex" : "none";

  try {
    // Simulate API delay for premium feel (Demo Mode فقط)
    if (demo) await new Promise(resolve => setTimeout(resolve, 450));

    const items = await listFolder(folderId);
    if (isStaleRender(token)) return;

    AppState.availableCourseFiles = items;
    renderExplorerItems(items);
  } catch (error) {
    if (isStaleRender(token)) return;
    console.error("API error fetching Google Drive files:", error);
    renderErrorState("فشل جلب الملفات   ", " تحقق من الاتصال بالإنترنت.");
  } finally {
    if (AppState.folderLoadToken === token) AppState.folderLoadToken = 0;
  }
}

// Render folder hierarchy breadcrumbs path (RTL)
function renderBreadcrumbs(currentFolderId) {
  const nav = document.getElementById("breadcrumbsNav");
  nav.innerHTML = "";

  // Add Dashboard Root link
  const rootLink = document.createElement("a");
  rootLink.className = "breadcrumb-item";
  rootLink.href = "#/dashboard";
  rootLink.textContent = "الرئيسية";
  rootLink.addEventListener("click", (e) => {
    e.preventDefault();
    navigateToView("dashboard");
  });
  nav.appendChild(rootLink);

  // Add Level node info
  const courseDetails = getCourseDetails(AppState.currentCourseCode);
  if (courseDetails.level) {
    addBreadcrumbSeparator(nav);
    const levelNode = document.createElement("span");
    levelNode.className = "breadcrumb-item";
    levelNode.textContent = courseDetails.level;
    nav.appendChild(levelNode);
  }

  // Add Semester node info
  if (courseDetails.semester) {
    addBreadcrumbSeparator(nav);
    const semNode = document.createElement("span");
    semNode.className = "breadcrumb-item";
    semNode.textContent = courseDetails.semester;
    nav.appendChild(semNode);
  }

  // Add Course Node or subfolders
  addBreadcrumbSeparator(nav);
  const courseRootConfig = AppState.config.courses[AppState.currentCourseCode];
  
  if (currentFolderId === courseRootConfig.folderId) {
    const activeNode = document.createElement("span");
    activeNode.className = "breadcrumb-item active";
    activeNode.textContent = courseDetails.course.name;
    nav.appendChild(activeNode);
  } else {
    // We are inside a subfolder, add course root as link
    const courseRootLink = document.createElement("a");
    courseRootLink.className = "breadcrumb-item";
    courseRootLink.href = `#`;
    courseRootLink.textContent = courseDetails.course.name;
    courseRootLink.addEventListener("click", (e) => {
      e.preventDefault();
      AppState.explorerFolderPath = [];
      setActiveCategoryUI("all");
      fetchFolderItems(courseRootConfig.folderId, courseDetails.course.name);
    });
    nav.appendChild(courseRootLink);

    // Build subfolder crumbs trace using explorerFolderPath
    AppState.explorerFolderPath.forEach((historyNode, idx) => {
      addBreadcrumbSeparator(nav);
      
      if (idx === AppState.explorerFolderPath.length - 1) {
        const activeNode = document.createElement("span");
        activeNode.className = "breadcrumb-item active";
        activeNode.textContent = historyNode.name;
        nav.appendChild(activeNode);
      } else {
        const crumbLink = document.createElement("a");
        crumbLink.className = "breadcrumb-item";
        crumbLink.href = `#`;
        crumbLink.textContent = historyNode.name;
        crumbLink.addEventListener("click", (e) => {
          e.preventDefault();
          // Trim history to clicked node
          AppState.explorerFolderPath = AppState.explorerFolderPath.slice(0, idx + 1);
          fetchFolderItems(historyNode.id, historyNode.name);
        });
        nav.appendChild(crumbLink);
      }
    });
  }
}

function addBreadcrumbSeparator(parent) {
  const sep = document.createElement("span");
  sep.className = "breadcrumb-separator";
  sep.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
  parent.appendChild(sep);
}

// --------------------------------------------------
// (التحقق من المجلدات وحجب الفارغ)
// --------------------------------------------------
function checkHomeworksTabVisibility(items) {
  const homeworkTab = document.getElementById("homeworkFilterTab");
  if (!homeworkTab) return;
  
  // Identify if a "حلول الواجبات والأسئلة" folder exists (مطابقة بالكلمات المفتاحية بدل الاسم الحرفي)
  const hwFolder = items.find(item => item.mimeType === FOLDER_MIME && matchesCategoryText(item.name, "homeworks"));
  
  if (!hwFolder) {
    // Hide homework tab if not present
    homeworkTab.style.display = "none";
    return;
  }

  // نتحقق هل المجلد فيه ملفات: إذا كان فارغاً نخفي التبويب ونخفي المجلد من القائمة
  const courseCode = AppState.currentCourseCode;
  listFolder(hwFolder.id)
    .then(children => {
      if (AppState.currentCourseCode !== courseCode) return;
      if (children.length > 0) {
        homeworkTab.style.display = "inline-flex";
        return;
      }
      homeworkTab.style.display = "none";
      const listContainer = document.getElementById("explorerItemsList");
      const row = Array.from(listContainer.querySelectorAll(".explorer-row-item"))
        .find(node => node.dataset.itemId === hwFolder.id);
      if (row) {
        row.remove();
        if (!listContainer.querySelector(".explorer-row-item")) showEmptyState();
      }
    })
    .catch(() => {
      // Fallback hide
      homeworkTab.style.display = "none";
    });
}

// Apply quick category tabs & search box filters
function applyFiltersAndSearch() {
  if (!AppState.currentCourseCode) return;

  // أثناء تحميل مجلد لا نستبدل شاشة التحميل بقائمة قديمة
  if (AppState.folderLoadToken !== 0 && !AppState.searchQuery && AppState.activeCategory === "all") return;

  const token = beginRender();

  // 1) بحث داخل ملفات المساق كلها
  if (AppState.searchQuery) {
    runCourseSearch(token);
    return;
  }

  // 2) "الكل": محتوى المجلد الحالي كما هو
  if (AppState.activeCategory === "all") {
    renderExplorerItems([...AppState.availableCourseFiles]);
    return;
  }

  // 3) فلتر (شباتر / نماذج / واجبات / كتاب): عرض محتوى المجلد المطابق
  showCategoryView(AppState.activeCategory, token);
}

// فلتر الفئة: يعرض "محتوى" المجلد المطابق للكلمات المفتاحية (وليس اسم المجلد نفسه)
async function showCategoryView(category, token) {
  const courseCode = AppState.currentCourseCode;
  const courseConfig = getCourseConfig(courseCode);
  const rootId = String((courseConfig && courseConfig.folderId) || "").trim();
  if (!rootId) {
    showEmptyState();
    return;
  }

  showLoadingInExplorer();

  try {
    const rootItems = await listFolder(rootId);
    if (isStaleRender(token)) return;

    const matchedFolders = rootItems.filter(item => item.mimeType === FOLDER_MIME && matchesCategoryText(item.name, category));
    const rootFiles = rootItems.filter(item => item.mimeType !== FOLDER_MIME && matchesCategoryItem(item, category));

    // مجلد واحد مطابق فقط: ندخل إليه كأننا فتحناه (مع مسار الرجوع)
    if (matchedFolders.length === 1 && rootFiles.length === 0) {
      const folder = matchedFolders[0];
      AppState.explorerFolderPath = [{ id: folder.id, name: folder.name }];
      fetchFolderItems(folder.id, folder.name);
      updateBackButtonVisibility();
      return;
    }

    // عدة مجلدات و/أو ملفات مطابقة: نعرضها معاً مع مسار كل عنصر
    if (matchedFolders.length > 0 || rootFiles.length > 0) {
      const merged = rootFiles.map(item => ({ ...item }));
      const lists = await Promise.all(matchedFolders.map(async folder => {
        const children = await listFolder(folder.id);
        return children.map(child => ({ ...child, _path: [{ id: folder.id, name: folder.name }] }));
      }));
      if (isStaleRender(token)) return;
      lists.forEach(list => merged.push(...list));

      AppState.explorerFolderPath = [];
      AppState.currentFolderId = rootId;
      renderBreadcrumbs(rootId);
      renderExplorerItems(merged, { showPath: true, categoryView: true });
      updateBackButtonVisibility();
      return;
    }

    // لا يوجد شيء في الجذر: نبحث في كل مجلدات المساق (مثلاً داخل "نظري"/"عملي")
    runCategoryIndexView(category, token);
  } catch (error) {
    if (isStaleRender(token)) return;
    console.error("API error fetching Google Drive files:", error);
    renderErrorState("فشل جلب الملفات   ", " تحقق من الاتصال بالإنترنت.");
  }
}

function runCategoryIndexView(category, token) {
  const courseCode = AppState.currentCourseCode;

  const render = (index) => {
    const stale = isStaleRender(token) || AppState.currentCourseCode !== courseCode;
    if (stale || index.done) index.listeners.delete(render);
    if (stale) return;

    const results = index.items
      .filter(item => item.mimeType !== FOLDER_MIME && matchesCategoryPath(item, category))
      .slice(0, 300);

    if (index.done && results.length === 0 && index.items.length === 0 && index.lastError) {
      renderErrorState("فشل جلب الملفات   ", " تحقق من الاتصال بالإنترنت.");
      return;
    }

    renderExplorerItems(results, {
      showPath: true,
      indexView: true,
      loading: !index.done,
      loadingText: `جاري البحث في مجلدات المساق ... (تم فحص ${index.scanned} مجلد)`,
      emptyTitle: "لا توجد ملفات في هذا القسم",
      emptySubtitle: "لم نجد ملفات مطابقة لهذا الفلتر داخل المساق."
    });
  };

  render(getCourseIndex(courseCode, render));
}

// بحث داخل ملفات المساق الحالي فقط (يشمل المجلدات الفرعية) ويعرض مسار كل نتيجة
function runCourseSearch(token) {
  if (!AppState.searchTracked) {
    AppState.searchTracked = true;
    trackEvent("course_search");
  }
  const courseCode = AppState.currentCourseCode;
  const query = AppState.searchQuery;
  const category = AppState.activeCategory;
  const words = normalizeArabicText(query).split(/\s+/).filter(Boolean);

  const nameHit = (item) => {
    const name = normalizeArabicText(item.name);
    return words.every(word => name.includes(word)) ? 0 : 1;
  };

  const render = (index) => {
    const stale = isStaleRender(token) || AppState.searchQuery !== query || AppState.currentCourseCode !== courseCode;
    if (stale || index.done) index.listeners.delete(render);
    if (stale) return;

    let results = index.items.filter(item => matchesSearchWords(item, words));
    if (category !== "all") {
      results = results.filter(item => matchesCategoryPath(item, category));
    }
    results.sort((a, b) => {
      const byName = nameHit(a) - nameHit(b);
      if (byName !== 0) return byName;
      const folderA = a.mimeType === FOLDER_MIME ? 0 : 1;
      const folderB = b.mimeType === FOLDER_MIME ? 0 : 1;
      if (folderA !== folderB) return folderA - folderB;
      return a.name.localeCompare(b.name, "ar");
    });
    results = results.slice(0, 300);

    if (index.done && results.length === 0 && index.items.length === 0 && index.lastError) {
      renderErrorState("فشل البحث في ملفات المساق", " تحقق من الاتصال بالإنترنت.");
      return;
    }

    renderExplorerItems(results, {
      showPath: true,
      indexView: true,
      preserveOrder: true,
      loading: !index.done,
      loadingText: `جاري البحث في ملفات المساق ... (تم فحص ${index.scanned} مجلد)`,
      emptyTitle: "لا توجد نتائج مطابقة",
      emptySubtitle: "جرّب كلمات أخرى، أو غيّر الفلتر المحدد."
    });
  };

  render(getCourseIndex(courseCode, render));
}

// --------------------------------------------------
// (بناء عناصر مستعرض التخزين السحابي)
// --------------------------------------------------
function renderExplorerItems(items, options = {}) {
  const listContainer = document.getElementById("explorerItemsList");
  listContainer.innerHTML = "";

  // Dynamic Homework filter tab checker (only check at root course folder)
  if (AppState.explorerFolderPath.length === 0 && AppState.activeCategory === "all" && !options.indexView && !options.categoryView) {
    checkHomeworksTabVisibility(items);
  }

  const renderList = [...items];

  if (renderList.length === 0) {
    if (options.loading) {
      showLoadingInExplorer(options.loadingText);
      return;
    }
    showEmptyState(options.emptyTitle, options.emptySubtitle);
    return;
  }

  // Sort: folders first, then files
  if (!options.preserveOrder) {
    renderList.sort((a, b) => {
      const isFolderA = a.mimeType === FOLDER_MIME;
      const isFolderB = b.mimeType === FOLDER_MIME;
      if (isFolderA && !isFolderB) return -1;
      if (!isFolderA && isFolderB) return 1;
      return a.name.localeCompare(b.name, "ar");
    });
  }

  const demo = isDemoMode();

  renderList.forEach(item => {
    const isFolder = item.mimeType === FOLDER_MIME;
    const fileMeta = getFileMetadata(item.name, item.mimeType);
    
    const row = document.createElement("div");
    row.className = "explorer-row-item";
    row.dataset.itemId = item.id;
    const downloadUrl = isFolder ? null : getDownloadUrl(item);

    if (!isFolder) {
      // الضغط على الملف نفسه يفتح المعاينة (كان الضغط على الاسم لا يفعل شيئاً)
      row.className += " clickable-file";
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.addEventListener("click", () => openPreviewModal(item.id, item.name, downloadUrl));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target === row) openPreviewModal(item.id, item.name, downloadUrl);
      });
    }

    if (isFolder) {
      row.className += " clickable-folder";
      row.addEventListener("click", () => {
        if (Array.isArray(item._path)) {
          // عنصر جاء من نتيجة بحث/فلتر: نبني المسار الكامل له
          AppState.explorerFolderPath = item._path.map(node => ({ id: node.id, name: node.name }));
          AppState.explorerFolderPath.push({ id: item.id, name: item.name });
        } else {
          AppState.explorerFolderPath.push({ id: item.id, name: item.name });
        }
        if (options.indexView) clearFileSearchInput();
        fetchFolderItems(item.id, item.name);
      });
    }

    // Name column details (بدون innerHTML حتى لا تُفسَّر أسماء الملفات كـ HTML)
    const nameCol = document.createElement("div");
    nameCol.className = "col-name";

    const iconBox = document.createElement("div");
    iconBox.className = `file-icon-box ${fileMeta.iconClass}`;
    const iconEl = document.createElement("i");
    iconEl.className = fileMeta.icon;
    iconBox.appendChild(iconEl);
    nameCol.appendChild(iconBox);

    const nameText = document.createElement("span");
    nameText.className = "item-name-text";
    nameText.title = item.name;
    nameText.textContent = item.name;

    const pathLabel = (options.showPath && Array.isArray(item._path)) ? item._path.map(node => node.name).join(" / ") : "";
    if (pathLabel) {
      const nameWrap = document.createElement("div");
      nameWrap.className = "item-name-wrap";
      nameWrap.appendChild(nameText);
      const pathEl = document.createElement("span");
      pathEl.className = "item-path";
      pathEl.title = pathLabel;
      pathEl.textContent = pathLabel;
      nameWrap.appendChild(pathEl);
      nameCol.appendChild(nameWrap);
    } else {
      nameCol.appendChild(nameText);
    }

    // Size column details
    const sizeCol = document.createElement("div");
    sizeCol.className = "col-size";
    sizeCol.textContent = isFolder ? "---" : formatBytes(item.size);

    // Type column details
    const typeCol = document.createElement("div");
    typeCol.className = "col-type";
    typeCol.textContent = fileMeta.typeName;

    // Actions column details
    const actionsCol = document.createElement("div");
    actionsCol.className = "col-actions";
    
    if (isFolder) {
      actionsCol.innerHTML = `
        <button class="action-circle-btn" title="فتح المجلد">
          <i class="fa-solid fa-arrow-left"></i>
        </button>
      `;
    } else {
      // File download and preview options
      
      const previewBtn = document.createElement("button");
      previewBtn.className = "action-circle-btn";
      previewBtn.innerHTML = '<i class="fa-solid fa-eye"></i>';
      previewBtn.title = "معاينة الملف";
      previewBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openPreviewModal(item.id, item.name, downloadUrl);
      });

      const downloadLink = document.createElement("a");
      downloadLink.className = "action-circle-btn";
      downloadLink.href = downloadUrl;
      downloadLink.title = "تحميل الملف";
      if (!demo) downloadLink.setAttribute("download", item.name);
      downloadLink.innerHTML = '<i class="fa-solid fa-download"></i>';
      
      if (demo) {
        downloadLink.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          alert(`محاكاة تحميل الملف: ${item.name}\n(لتفعيل الروابط الحقيقية، قم بربط حساب جوجل درايف الخاص بك)`);
        });
      } else {
        downloadLink.addEventListener("click", (e) => {
          e.stopPropagation(); // Avoid bubbling trigger row
          trackEvent("download_file");
        });
      }

      actionsCol.appendChild(previewBtn);
      actionsCol.appendChild(downloadLink);
    }

    row.appendChild(nameCol);
    row.appendChild(sizeCol);
    row.appendChild(typeCol);
    row.appendChild(actionsCol);
    listContainer.appendChild(row);
  });

  // أثناء فحص مجلدات المساق للبحث: سطر يوضح أن النتائج قد تزيد
  if (options.loading) {
    const progress = document.createElement("div");
    progress.className = "search-progress";
    progress.textContent = options.loadingText || "جاري فحص باقي المجلدات ...";
    listContainer.appendChild(progress);
  }
}

// --------------------------------------------------
//  (فرز الأيقونات وتعديل القياسات)
// --------------------------------------------------
function getFileMetadata(name, mimeType) {
  if (mimeType === "application/vnd.google-apps.folder") {
    return { icon: "fa-solid fa-folder", iconClass: "icon-folder", typeName: "مجلد ملفات" };
  }
  
  const ext = name.split(".").pop().toLowerCase();
  
  if (ext === "pdf" || mimeType === "application/pdf") {
    return { icon: "fa-solid fa-file-pdf", iconClass: "icon-pdf", typeName: "مستند PDF" };
  }
  if (["doc", "docx"].includes(ext) || mimeType.includes("word") || mimeType.includes("msword")) {
    return { icon: "fa-solid fa-file-word", iconClass: "icon-word", typeName: "مستند وورد" };
  }
  if (["ppt", "pptx"].includes(ext) || mimeType.includes("presentation") || mimeType.includes("powerpoint")) {
    return { icon: "fa-solid fa-file-powerpoint", iconClass: "icon-pptx", typeName: "عرض تقديمي" };
  }
  
  // Default files
  return { icon: "fa-solid fa-file-lines", iconClass: "icon-other", typeName: "ملف دراسة" };
}

function formatBytes(bytes) {
  const value = Number(bytes);
  if (!value || value < 0) return "---";
  const k = 1024;
  const dm = 1;
  const sizes = ["بايت", "ك.ب", "م.ب", "ج.ب"];
  const i = Math.min(Math.floor(Math.log(value) / Math.log(k)), sizes.length - 1);
  return parseFloat((value / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

// --------------------------------------------------
// (عرض شاشات التحميل والأخطاء)
// --------------------------------------------------
function showLoadingInExplorer(message = "جاري تحضير الملفات  ...") {
  const listContainer = document.getElementById("explorerItemsList");
  listContainer.innerHTML = `
    <div class="loading-state">
      <div class="spinner"></div>
      <p>${escapeHTML(message)}</p>
    </div>
  `;
}

function showEmptyState(title = "المجلد فارغ", subtitle = "لا توجد ملفات متوفرة في هذا القسم حالياً.") {
  const listContainer = document.getElementById("explorerItemsList");
  listContainer.innerHTML = `
    <div class="empty-state">
      <i class="fa-solid fa-folder-open state-icon-huge"></i>
      <h4 class="state-title">${title}</h4>
      <p class="state-subtitle">${subtitle}</p>
    </div>
  `;
}

function renderErrorState(title, subtitle) {
  const listContainer = document.getElementById("explorerItemsList");
  listContainer.innerHTML = `
    <div class="error-state">
      <i class="fa-solid fa-circle-exclamation state-icon-huge"></i>
      <h4 class="state-title">${title}</h4>
      <p class="state-subtitle">${subtitle}</p>
      <button class="retry-action-btn" onclick="retryFetchCurrentFolder()">إعادة المحاولة <i class="fa-solid fa-rotate-right"></i></button>
    </div>
  `;
}

function retryFetchCurrentFolder() {
  const courseDetails = getCourseDetails(AppState.currentCourseCode);
  fetchFolderItems(AppState.currentFolderId, courseDetails.course.name);
}

// --------------------------------------------------
//(المعاين الذكي المنبثق)
// --------------------------------------------------
function openPreviewModal(fileId, fileName, downloadUrl) {
  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalFileName");
  const modalDownloadBtn = document.getElementById("modalDownloadBtn");
  const modalBody = document.getElementById("modalBody");

  trackEvent("preview_file");
  modalTitle.textContent = fileName;
  modalDownloadBtn.href = downloadUrl;
  
  if (isDemoMode()) {
    // Demo Modal display: simulated pdf view
    modalDownloadBtn.onclick = (e) => {
      e.preventDefault();
      alert(`محاكاة تحميل الملف: ${fileName}\n(لتفعيل الروابط الحقيقية، قم بربط حساب جوجل درايف الخاص بك)`);
    };
    
    modalBody.innerHTML = `
      <div class="iframe-placeholder" style="background-color: #1a1a24; color: #fff;">
        <i class="fa-solid fa-file-pdf" style="font-size: 4rem; color: #e74c3c; margin-bottom: 12px;"></i>
        <h4 style="font-size: 1.2rem; font-weight: 700;">معاينة تجريبية للمستند</h4>
        <p style="font-size: 0.9rem; opacity: 0.8; max-width: 500px; text-align: center; margin: 0 16px;">
          لقد قمت بفتح معاينة الملف: <strong style="color: var(--accent-primary);">${escapeHTML(fileName)}</strong>.
          <br>
          في الوضع الحقيقي، سيتم فتح محتويات الملف مباشرة من Google Drive لقراءته فوراً دون مغادرة الموقع.
        </p>
      </div>
    `;
  } else {
    // Real API Model: embed direct drive preview iframe
    modalDownloadBtn.onclick = null;
    const drivePreviewUrl = `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
    modalBody.innerHTML = `
      <iframe src="${drivePreviewUrl}" class="modal-iframe" allow="autoplay" loading="lazy"></iframe>
    `;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable body scroll
}

function closeModal() {
  const modal = document.getElementById("previewModal");
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Enable body scroll
  // Unload iframe
  document.getElementById("modalBody").innerHTML = "";
}

// Initial State
let subjects = JSON.parse(localStorage.getItem('studySubjects')) || [];
let theme = localStorage.getItem('studyPlannerTheme') || 'light';
let lang = localStorage.getItem('studyPlannerLang') || 'ar';
let globalHours = parseFloat(localStorage.getItem('studyPlannerGlobalHours')) || 4;
let globalStart = localStorage.getItem('studyPlannerGlobalStart') || '09:00';

// Translations
const translations = {
    en: {
        app_title: "Study Planner",
        nav_dashboard: "Dashboard",
        nav_study_plan: "Study Plan",
        nav_analytics: "Analytics",
        nav_progress: "Progress",
        dark_mode: "Dark Mode",
        light_mode: "Light Mode",
        welcome_msg: "Welcome back 👋",
        welcome_sub: "Let's make today productive!",
        stat_total_subjects: "Total Subjects",
        stat_total_hours: "Total Required",
        stat_completed: "Studied Total",
        stat_remaining: "Focus Today",
        today_settings: "Today's Settings",
        global_daily_hours: "Total Available Hours Today",
        global_hours_sub: "Enter once, divided smartly.",
        global_start_sub: "When will you start?",
        preferred_start_time: "Start Time",
        add_new_subject: "Add New Subject",
        subject_name: "Subject Name",
        subject_name_placeholder: "e.g. Physics",
        total_study_hours: "Required Hours for Subject",
        difficulty: "Difficulty",
        diff_easy: "Easy 🟢",
        diff_medium: "Medium 🟡",
        diff_hard: "Hard 🔴",
        add_subject_btn: "Add Subject",
        your_subjects: "Your Subjects",
        tbl_subject: "Subject",
        tbl_difficulty: "Difficulty",
        tbl_total_hours: "Required Hours",
        tbl_daily_target: "Allocated Today",
        tbl_progress: "Progress",
        tbl_action: "Action",
        empty_subjects: "No subjects added yet. Start by adding one above!",
        intelligent_study_plan: "Intelligent Study Plan",
        plan_description: "Generated automatically. Hard subjects get priority and optimal durations.",
        regenerate_btn: "Regenerate",
        pdf_btn: "PDF",
        empty_plan: "No plan available. Add subjects with daily hours first.",
        study_hours_chart: "Study Hours per Subject",
        difficulty_chart: "Difficulty Distribution",
        ai_insights: "AI Insights",
        empty_insights: "Add subjects to see personalized study insights here!",
        track_journey: "Track Your Journey",
        track_description: "Mark sessions as completed to see your progress bloom.",
        overall_completion: "Overall Completion",
        keep_pushing: "Keep pushing forward!",
        subject_progress_updates: "Subject Progress Updates",
        empty_progress: "Add subjects to start tracking your progress.",
        hour_abbr: "h",
        day_abbr: "/ day",
        add_one_hour: "Add 1 Hour",
        tip_hard: "Tip: Use Pomodoro technique. 25m study, 5m break.",
        tip_medium: "Tip: Stay hydrated and focus deeply.",
        chart_completed: "Completed Hours",
        chart_remaining: "Remaining Hours",
        chart_no_data: "No Data",
        insight_hard_subs: "You have many hard subjects. Make sure to take enough breaks!",
        insight_most_studied: "You focus most on <strong>{name}</strong> ({hours}h). Great job!",
        insight_start_studying: "Ready to start studying? Pick a subject and do your first hour!",
        insight_improve: "You might need to focus more on <strong>{name}</strong>.",
        mark_done: "Mark Done",
        completed: "Completed",
        break_time: "Break Time (10m)",
        break_desc: "Stretch, hydrate, and rest your eyes.",
        am: "AM",
        pm: "PM",
        overflow_warning: "Warning: Your subjects need more time than your daily availability ({h}h). Prioritizing hard subjects first.",
        voice_input_title: "Smart Voice Input",
        start_recording: "Start Voice Input",
        stop_recording: "Stop Recording",
        voice_stopped: "Stopped",
        voice_listening: "Listening 🎧",
        voice_recording: "Recording 🔴",
        dsp_warning: "Please speak louder",
        recognized_text: "Recognized Text:",
        voice_not_supported: "Your browser does not support Speech Recognition.",
        edit_subject: "Edit Subject",
        update_subject_btn: "Update Subject",
        save_settings: "Save Settings",
        settings_saved: "Saved!",
    },
    ar: {
        app_title: "خطة المذاكرة",
        nav_dashboard: "لوحة التحكم",
        nav_study_plan: "خطة الدراسة",
        nav_analytics: "التحليل",
        nav_progress: "التقدم",
        dark_mode: "الوضع المظلم",
        light_mode: "الوضع المضيء",
        welcome_msg: "مرحباً بعودتك 👋",
        welcome_sub: "لنجعل اليوم مثمراً!",
        stat_total_subjects: "إجمالي المواد",
        stat_total_hours: "المطلوب كليا",
        stat_completed: "تمت دراسته",
        stat_remaining: "تركيز اليوم",
        today_settings: "إعدادات اليوم",
        global_daily_hours: "إجمالي الساعات المتاحة اليوم",
        global_hours_sub: "اكتبها مرة واحدة وسنقوم بتقسيمها بذكاء.",
        global_start_sub: "متى ستبدأ دراستك اليوم؟",
        preferred_start_time: "وقت البدء المفضّل",
        add_new_subject: "إضافة مادة جديدة",
        subject_name: "اسم المادة",
        subject_name_placeholder: "مثال: فيزياء",
        total_study_hours: "عدد الساعات المطلوبة لمذاكرة المادة",
        difficulty: "مستوى الصعوبة",
        diff_easy: "سهل 🟢",
        diff_medium: "متوسط 🟡",
        diff_hard: "صعب 🔴",
        add_subject_btn: "إضافة مادة",
        your_subjects: "موادك",
        tbl_subject: "المادة",
        tbl_difficulty: "الصعوبة",
        tbl_total_hours: "الساعات المطلوبة للمادة",
        tbl_daily_target: "نصيب المادة اليوم",
        tbl_progress: "التقدم",
        tbl_action: "إجراء",
        empty_subjects: "لم تتم إضافة أي مواد بعد. ابدأ بإضافة واحدة بأعلى!",
        intelligent_study_plan: "خطة الدراسة الذكية",
        plan_description: "يتم إنشاؤها تلقائياً. تأخذ المواد الصعبة الأولوية في الجدولة.",
        regenerate_btn: "إعادة إنشاء",
        pdf_btn: "طباعة",
        empty_plan: "لا توجد خطة متاحة. أضف مواد أولاً.",
        study_hours_chart: "ساعات المذاكرة لكل مادة",
        difficulty_chart: "توزيع الصعوبة",
        ai_insights: "تحليلات الذكاء الاصطناعي",
        empty_insights: "أضف مواد لرؤية تحليلات دراستك المخصصة هنا!",
        track_journey: "تتبع رحلتك",
        track_description: "ضع علامة على الجلسات كمكتملة لترى تقدمك يزهر.",
        overall_completion: "التقدم الإجمالي",
        keep_pushing: "استمر في التقدم المذهل!",
        subject_progress_updates: "تحديثات تقدم المواد",
        empty_progress: "أضف مواد للبدء في تتبع تقدمك.",
        hour_abbr: "س",
        day_abbr: "/ يوم",
        add_one_hour: "إضافة 1 ساعة",
        tip_hard: "نصيحة: استخدم تقنية بومودورو. 25 دقيقة مذاكرة يقابلها 5 دقائق استراحة.",
        tip_medium: "نصيحة: ابق رطباً وركز بعمق.",
        chart_completed: "الساعات المنجزة",
        chart_remaining: "الساعات المتبقية",
        chart_no_data: "لا توجد بيانات",
        insight_hard_subs: "لديك العديد من المواد الصعبة. تأكد من أخذ فترات راحة كافية!",
        insight_most_studied: "أنت تركز أكثر على <strong>{name}</strong> ({hours}س). عمل رائع!",
        insight_start_studying: "مستعد للبدء؟ اختر مادة وأنجز أول ساعة لك!",
        insight_improve: "قد تحتاج إلى التركيز أكثر على <strong>{name}</strong>.",
        mark_done: "تم الإنجاز",
        completed: "مكتمل",
        break_time: "وقت مستقطع (10د)",
        break_desc: "تمدد، اشرب ماءً، وأرح عينيك.",
        am: "صباحاً",
        pm: "مساءً",
        overflow_warning: "تنبيه: الساعات المطلوبة لموادك أكبر من المتاح اليوم ({h}س). سيتم إعطاء الأولوية للمواد الصعبة أولاً.",
        voice_input_title: "الإدخال الصوتي الذكي",
        start_recording: "ابدأ الإدخال الصوتي",
        stop_recording: "إيقاف التسجيل",
        voice_stopped: "متوقف",
        voice_listening: "يستمع 🎧",
        voice_recording: "يسجل 🔴",
        dsp_warning: "يرجى التحدث بصوت أعلى",
        recognized_text: "النص المتعَرَّف عليه:",
        voice_not_supported: "متصفحك لا يدعم التعرف على الصوت.",
        edit_subject: "تعديل المادة",
        update_subject_btn: "تحديث المادة",
        save_settings: "حفظ الإعدادات",
        settings_saved: "تم الحفظ!",
    }
};

// DOM Elements
const sections = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-links a');
const themeBtn = document.getElementById('theme-btn');
const themeText = document.getElementById('theme-text');
const langBtn = document.getElementById('lang-btn');
const langText = document.getElementById('lang-text');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.querySelector('.sidebar');
const globalDailyHoursInp = document.getElementById('global-daily-hours');
const startHInp = document.getElementById('start-h');
const startMInp = document.getElementById('start-m');
const startPInp = document.getElementById('start-period');

let editingSubjectId = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    if(globalDailyHoursInp) globalDailyHoursInp.value = globalHours;
    
    // Init 12h inputs from 24h globalStart
    if(startHInp && startMInp && startPInp) {
        let [h, m] = globalStart.split(':').map(Number);
        const period = h >= 12 ? 'PM' : 'AM';
        let h12 = h % 12;
        if(h12 === 0) h12 = 12;
        startHInp.value = h12;
        // Round to nearest 5 mins for the select
        let mRounded = Math.round(m / 5) * 5;
        if(mRounded >= 60) mRounded = 55;
        startMInp.value = mRounded;
        startPInp.value = period;
    }

    const updateGlobalStart = () => {
        let h = parseInt(startHInp.value);
        let m = parseInt(startMInp.value);
        let p = startPInp.value;
        if(p === 'PM' && h < 12) h += 12;
        if(p === 'AM' && h === 12) h = 0;
        globalStart = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
        localStorage.setItem('studyPlannerGlobalStart', globalStart);
    };

    [startHInp, startMInp, startPInp].forEach(inp => {
        if(inp) inp.addEventListener('change', updateGlobalStart);
    });

    if(globalDailyHoursInp) {
        globalDailyHoursInp.addEventListener('change', (e) => {
            globalHours = parseFloat(e.target.value) || 0;
            localStorage.setItem('studyPlannerGlobalHours', globalHours);
        });
    }
    
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            if(globalDailyHoursInp) {
                globalHours = parseFloat(globalDailyHoursInp.value) || 0;
                localStorage.setItem('studyPlannerGlobalHours', globalHours);
            }
            updateGlobalStart();
            
            renderDashboard();
            renderStudyPlan();
            
            const btnText = document.getElementById('save-settings-text');
            const originalI18n = btnText ? btnText.getAttribute('data-i18n') : 'save_settings';
            const originalText = btnText ? btnText.innerText : t('save_settings');
            
            saveSettingsBtn.style.backgroundColor = 'var(--success)';
            saveSettingsBtn.style.color = 'white';
            saveSettingsBtn.innerHTML = `<i class="fa-solid fa-check-double"></i> <span id="save-settings-text">${t('settings_saved')}</span>`;
            
            setTimeout(() => {
                saveSettingsBtn.style.backgroundColor = '';
                saveSettingsBtn.style.color = '';
                saveSettingsBtn.innerHTML = `<i class="fa-solid fa-check"></i> <span id="save-settings-text" data-i18n="${originalI18n}">${originalText}</span>`;
            }, 2000);
        });
    }

    initLang();
    initTheme();
    setupRouting();
    renderDashboard();
    setupForms();
});

// --- Language Management ---
function updateI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });
}

function initLang() {
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.lang = 'ar';
        langText.innerText = 'English';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.lang = 'en';
        langText.innerText = 'عربي';
    }
    
    updateI18n();

    langBtn.addEventListener('click', () => {
        lang = lang === 'en' ? 'ar' : 'en';
        localStorage.setItem('studyPlannerLang', lang);
        
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.lang = 'ar';
            langText.innerText = 'English';
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.lang = 'en';
            langText.innerText = 'عربي';
        }
        
        updateI18n();
        renderDashboard();
        renderStudyPlan();
        renderProgress();
        renderCharts();
    });
}

function t(key) {
    return translations[lang][key] || key;
}

// --- Theme Management ---
function initTheme() {
    const updateThemeIcon = () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        const span = document.getElementById('theme-text');
        const icon = themeBtn.querySelector('i');
        
        if (isDark) {
            icon.className = 'fa-solid fa-sun';
            span.setAttribute('data-i18n', 'light_mode');
        } else {
            icon.className = 'fa-solid fa-moon';
            span.setAttribute('data-i18n', 'dark_mode');
        }
        updateI18n(); // Update only text from data-i18n
    };

    if (theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        updateThemeIcon();
    }
    
    themeBtn.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
            document.body.removeAttribute('data-theme');
            theme = 'light';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            theme = 'dark';
        }
        updateThemeIcon();
        localStorage.setItem('studyPlannerTheme', theme);
        renderCharts();
    });
}

// --- Routing Management ---
function setupRouting() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            sections.forEach(sec => sec.classList.add('d-none'));
            
            const targetId = link.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('d-none');
            
            if(window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }

            if(targetId === 'dashboard') renderDashboard();
            if(targetId === 'study-plan') renderStudyPlan();
            if(targetId === 'analytics') renderAnalytics();
            if(targetId === 'progress') renderProgress();
        });
    });

    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// --- Dashboard Logic ---
function setupForms() {
    document.getElementById('add-subject-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (editingSubjectId) {
            const sub = subjects.find(s => s.id === editingSubjectId);
            if (sub) {
                sub.name = document.getElementById('subject-name').value;
                sub.totalHours = parseFloat(document.getElementById('study-hours').value);
                sub.difficulty = document.getElementById('difficulty').value;
                
                // Cap completed hours if total hours was reduced below it
                if (sub.completedHours > sub.totalHours) {
                    sub.completedHours = sub.totalHours;
                }
            }
            editingSubjectId = null;
            
            const btnText = document.getElementById('submit-btn-text');
            const btnIcon = document.getElementById('submit-btn-icon');
            if(btnText) {
                btnText.setAttribute('data-i18n', 'add_subject_btn');
                btnText.innerText = t('add_subject_btn');
            }
            if(btnIcon) {
                btnIcon.className = 'fa-solid fa-plus';
            }
            
            // Re-enable the cancel button if any, actually we will just reset the form
        } else {
            const newSubject = {
                id: Date.now().toString(),
                name: document.getElementById('subject-name').value,
                totalHours: parseFloat(document.getElementById('study-hours').value),
                difficulty: document.getElementById('difficulty').value,
                completedHours: 0
            };
            subjects.push(newSubject);
        }

        saveData();
        e.target.reset();
        renderDashboard();
        renderStudyPlan();
        renderProgress();
        renderCharts();
    });

    document.getElementById('regenerate-plan-btn').addEventListener('click', renderStudyPlan);
}

function getDifficultyLabel(diff) {
    if(diff === 'easy') return t('diff_easy');
    if(diff === 'medium') return t('diff_medium');
    if(diff === 'hard') return t('diff_hard');
    return diff;
}

// Smart logic core
function getDistributedHours() {
    const pendingSubjects = subjects.filter(s => s.completedHours < s.totalHours);
    let distribution = {};
    if(pendingSubjects.length === 0 || globalHours <= 0) return distribution;
    
    // Sort by difficulty: Hard > Medium > Easy
    const sorted = [...pendingSubjects].sort((a,b) => {
        const weight = { hard: 3, medium: 2, easy: 1 };
        return weight[b.difficulty] - weight[a.difficulty];
    });

    let remainingBudget = globalHours;

    sorted.forEach(s => {
        if (remainingBudget <= 0) {
            distribution[s.id] = 0;
            return;
        }

        // Calculate how many hours we can give it today
        // By default, don't give a subject more than 3 hours to avoid monopoly of one subject
        let neededForSub = s.totalHours - s.completedHours;
        let capPerSubject = 3; 
        
        // Final allocation is the minimum of what's needed, what's remaining in budget, and the 3h cap
        let allocated = Math.min(neededForSub, remainingBudget, capPerSubject);
        
        allocated = Math.round(allocated * 2) / 2; // to nearest 0.5
        distribution[s.id] = allocated;
        remainingBudget -= allocated;
    });
    
    return distribution;
}

function renderDashboard() {
    const tbody = document.getElementById('subjects-tbody');
    const table = document.getElementById('subjects-table');
    const emptyState = document.getElementById('empty-state');
    
    tbody.innerHTML = '';
    
    const allocations = getDistributedHours();

    // Check for overflow warning
    let totalNeeded = 0;
    subjects.forEach(s => totalNeeded += (s.totalHours - s.completedHours));
    
    const settingsCard = document.querySelector('.summary-card');
    let warningEl = document.getElementById('overflow-alert');
    
    if (totalNeeded > globalHours && subjects.length > 0) {
        if (!warningEl) {
            warningEl = document.createElement('div');
            warningEl.id = 'overflow-alert';
            warningEl.className = 'alert-box warning';
            settingsCard.appendChild(warningEl);
        }
        warningEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ` + t('overflow_warning').replace('{h}', globalHours);
        warningEl.style.display = 'block';
    } else if (warningEl) {
        warningEl.style.display = 'none';
    }
    
    if (subjects.length === 0) {
        table.parentElement.classList.add('d-none');
        emptyState.classList.remove('d-none');
    } else {
        table.parentElement.classList.remove('d-none');
        emptyState.classList.add('d-none');
        
        subjects.forEach(sub => {
            const progressPercent = sub.totalHours > 0 ? (sub.completedHours / sub.totalHours) * 100 : 0;
            const diffClass = `badge-${sub.difficulty}`;
            const diffText = getDifficultyLabel(sub.difficulty).split(' ')[0]; 
            const allocated = allocations[sub.id] || 0;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td data-label="${t('tbl_subject')}"><strong>${sub.name}</strong></td>
                <td data-label="${t('tbl_difficulty')}"><span class="badge ${diffClass}">${diffText}</span></td>
                <td data-label="${t('tbl_total_hours')}">${sub.totalHours}${t('hour_abbr')}</td>
                <td data-label="${t('tbl_progress')}">
                    <div style="font-size:0.8rem">${sub.completedHours}${t('hour_abbr')} / ${sub.totalHours}${t('hour_abbr')}</div>
                    <div class="mini-progress-bar">
                        <div class="mini-progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                </td>
                <td data-label="${t('tbl_action')}">
                    <div class="action-btns">
                        <button class="btn-icon edit" onclick="editSubject('${sub.id}')" title="${t('edit_subject')}">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="btn-icon delete" onclick="deleteSubject('${sub.id}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                        <button class="btn-icon check" onclick="addProgress('${sub.id}', 1)" title="${t('add_one_hour')}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    updateStats();
}

function updateStats() {
    const totalSubs = subjects.length;
    let totalH = 0;
    let compH = 0;
    
    subjects.forEach(s => {
        totalH += s.totalHours;
        compH += s.completedHours;
    });

    const allocations = getDistributedHours();
    let totalAllocated = 0;
    Object.values(allocations).forEach(v => totalAllocated += v);

    document.getElementById('stat-total-subjects').innerText = totalSubs;
    document.getElementById('stat-total-hours').innerText = totalH + t('hour_abbr');
    document.getElementById('stat-completed-hours').innerText = compH + t('hour_abbr');
    // This now shows what's planned for today based on globalHours (e.g. 4h)
    document.getElementById('stat-remaining-hours').innerText = totalAllocated + t('hour_abbr');
}

// --- Data Management ---
window.deleteSubject = function(id) {
    subjects = subjects.filter(s => s.id !== id);
    saveData();
    renderDashboard();
    renderStudyPlan();
    renderProgress();
    renderCharts();
}

window.editSubject = function(id) {
    const sub = subjects.find(s => s.id === id);
    if(sub) {
        document.getElementById('subject-name').value = sub.name;
        document.getElementById('study-hours').value = sub.totalHours;
        document.getElementById('difficulty').value = sub.difficulty;
        
        editingSubjectId = id;
        
        const btnText = document.getElementById('submit-btn-text');
        const btnIcon = document.getElementById('submit-btn-icon');
        if(btnText) {
            btnText.setAttribute('data-i18n', 'update_subject_btn');
            btnText.innerText = t('update_subject_btn');
        }
        if(btnIcon) {
            btnIcon.className = 'fa-solid fa-check';
        }
        
        // Scroll to form smoothly
        document.getElementById('add-subject-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

window.addProgress = function(id, amount) {
    const sub = subjects.find(s => s.id === id);
    if(sub) {
        sub.completedHours += amount;
        if(sub.completedHours > sub.totalHours) sub.completedHours = sub.totalHours;
        saveData();
        renderDashboard();
    }
}

window.completeSession = function(btn, id, amount) {
    if(btn.disabled) return;
    addProgress(id, amount);
    btn.innerHTML = `<i class="fa-solid fa-check-double"></i> ` + t('completed');
    btn.disabled = true;
    btn.classList.remove('btn-outline');
    btn.classList.add('btn-primary');
    btn.closest('.timeline-item').style.opacity = '0.6';
}

function saveData() {
    localStorage.setItem('studySubjects', JSON.stringify(subjects));
}

// --- Study Plan Logic (Intelligent) ---
function renderStudyPlan() {
    const timeline = document.getElementById('plan-timeline');
    const emptyState = document.getElementById('plan-empty-state');
    
    timeline.innerHTML = '';
    
    const pendingSubjects = subjects.filter(s => s.completedHours < s.totalHours);
    const allocations = getDistributedHours();

    if (pendingSubjects.length === 0 || globalHours === 0) {
        timeline.classList.add('d-none');
        emptyState.classList.remove('d-none');
        return;
    }

    timeline.classList.remove('d-none');
    emptyState.classList.add('d-none');

    const sorted = [...pendingSubjects].sort((a, b) => {
        const weight = { hard: 3, medium: 2, easy: 1 };
        if(weight[b.difficulty] !== weight[a.difficulty]) {
            return weight[b.difficulty] - weight[a.difficulty]; // Hard first
        }
        return (allocations[b.id]||0) - (allocations[a.id]||0);
    });

    const formatTime12h = (timeStr) => {
        let [h, m] = timeStr.split(':').map(Number);
        const period = h >= 12 ? t('pm') : t('am');
        h = h % 12;
        if (h === 0) h = 12;
        const hStr = h.toString().padStart(2, '0');
        const mStr = m.toString().padStart(2, '0');
        // Always return AM/PM on the side consistent with language
        return lang === 'ar' ? `${hStr}:${mStr} ${period}` : `${hStr}:${mStr} ${period}`;
    };

    const addMinutesToTime = (timeStr, minutes) => {
        let [h, m] = timeStr.split(':').map(Number);
        const totalMins = h * 60 + m + Math.round(minutes);
        const newH = Math.floor(totalMins / 60) % 24;
        const newM = Math.floor(totalMins % 60);
        return `${newH.toString().padStart(2, '0')}:${newM.toString().padStart(2, '0')}`;
    };



    let currentTime = globalStart;

    sorted.forEach((sub, index) => {
        const sessionHours = allocations[sub.id] || 0;
        if(sessionHours <= 0) return;
        
        const sessionMins = sessionHours * 60;
        const endTimeRaw = addMinutesToTime(currentTime, sessionMins);
        
        const startTime12 = formatTime12h(currentTime);
        const endTime12 = formatTime12h(endTimeRaw);
        
        let tips = "";
        if(sub.difficulty === 'hard') tips = t('tip_hard');
        if(sub.difficulty === 'medium') tips = t('tip_medium');
        
        const diffText = getDifficultyLabel(sub.difficulty).split(' ')[0];

        // Ensure proper alignment depending on language
        const metaJustify = lang === 'ar' ? 'space-between' : 'space-between';
        
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-dot ${sub.difficulty}"></div>
            <div class="timeline-content">
                <h3>${sub.name} <span class="badge badge-${sub.difficulty}" style="margin:0 10px; font-size: 0.7rem;">${diffText}</span></h3>
                <div class="timeline-meta" dir="${lang==='ar'?'rtl':'ltr'}" style="justify-content: ${metaJustify}; align-items: center; width: 100%;">
                    <span><i class="fa-regular fa-clock"></i> ${startTime12} - ${endTime12} (${sessionHours}${t('hour_abbr')})</span>
                    <button class="btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.8rem; margin: 0 1rem;" onclick="completeSession(this, '${sub.id}', ${sessionHours})">
                        <i class="fa-solid fa-check"></i> <span>${t('mark_done')}</span>
                    </button>
                </div>
                <p class="text-muted" style="font-size:0.9rem;">${tips}</p>
            </div>
        `;
        timeline.appendChild(item);
        
        currentTime = endTimeRaw;
        
        // Add a 10-minute break if not the last item
        if (index < sorted.length - 1) {
            const breakEndRaw = addMinutesToTime(currentTime, 10);
            const breakStart12 = formatTime12h(currentTime);
            const breakEnd12 = formatTime12h(breakEndRaw);

            const breakItem = document.createElement('div');
            breakItem.className = 'timeline-item';
            breakItem.innerHTML = `
                <div class="timeline-dot" style="background-color: var(--info); border: 2px solid var(--primary-light);"></div>
                <div class="timeline-content" style="background-color: transparent; border: 1px dashed var(--info); box-shadow: none;">
                    <h3 style="color: var(--info);"><i class="fa-solid fa-mug-hot"></i> ${t('break_time')}</h3>
                    <div class="timeline-meta" dir="${lang==='ar'?'rtl':'ltr'}" style="justify-content: flex-end; width:100%;">
                        <span><i class="fa-regular fa-clock"></i> ${breakStart12} - ${breakEnd12} </span>
                    </div>
                    <p class="text-muted" style="font-size:0.8rem;">${t('break_desc')}</p>
                </div>
            `;
            timeline.appendChild(breakItem);
            currentTime = breakEndRaw;
        }
    });
}

// --- Analytics Logic ---
let hoursChartInstance = null;
let diffChartInstance = null;

function renderAnalytics() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f8fafc' : '#1e293b';
    const gridColor = isDark ? '#334155' : '#e2e8f0';

    Chart.defaults.color = textColor;

    const subjectNames = subjects.map(s => s.name);
    const completedData = subjects.map(s => s.completedHours);
    const remainingData = subjects.map(s => Math.max(0, s.totalHours - s.completedHours));

    const ctxHours = document.getElementById('hoursChart');
    if(!ctxHours) return;
    
    if(hoursChartInstance) hoursChartInstance.destroy();
    
    hoursChartInstance = new Chart(ctxHours.getContext('2d'), {
        type: 'bar',
        data: {
            labels: subjectNames.length ? subjectNames : [t('chart_no_data')],
            datasets: [
                {
                    label: t('chart_completed'),
                    data: completedData.length ? completedData : [0],
                    backgroundColor: '#10b981',
                    borderRadius: 4
                },
                {
                    label: t('chart_remaining'),
                    data: remainingData.length ? remainingData : [0],
                    backgroundColor: '#818cf8',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, grid: { color: gridColor } },
                y: { stacked: true, grid: { color: gridColor }, beginAtZero: true }
            }
        }
    });

    const diffCount = { easy: 0, medium: 0, hard: 0 };
    subjects.forEach(s => diffCount[s.difficulty]++);
    
    const ctxDiff = document.getElementById('difficultyChart');
    if(!ctxDiff) return;
    
    if(diffChartInstance) diffChartInstance.destroy();

    diffChartInstance = new Chart(ctxDiff.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: [t('diff_easy').split(' ')[0], t('diff_medium').split(' ')[0], t('diff_hard').split(' ')[0]],
            datasets: [{
                data: [diffCount.easy, diffCount.medium, diffCount.hard],
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });

    // Generate Insights
    const insightsContainer = document.getElementById('insights-container');
    insightsContainer.innerHTML = '';
    
    if(subjects.length === 0) {
        insightsContainer.innerHTML = `<div class="insight-item"><div class="insight-icon"><i class="fa-solid fa-circle-info"></i></div><div class="insight-text">${t('empty_insights')}</div></div>`;
        return;
    }

    let hardSubs = subjects.filter(s => s.difficulty === 'hard').length;
    if(hardSubs >= 2) {
        insightsContainer.innerHTML += `<div class="insight-item"><div class="insight-icon" style="color:var(--danger)"><i class="fa-solid fa-fire"></i></div><div class="insight-text">${t('insight_hard_subs')}</div></div>`;
    }

    let mostStudied = subjects.reduce((prev, current) => (prev.completedHours > current.completedHours) ? prev : current, subjects[0]);
    if(mostStudied && mostStudied.completedHours > 0) {
         let txt = t('insight_most_studied').replace('{name}', mostStudied.name).replace('{hours}', mostStudied.completedHours);
         insightsContainer.innerHTML += `<div class="insight-item"><div class="insight-icon"><i class="fa-solid fa-trophy"></i></div><div class="insight-text">${txt}</div></div>`;
    } else {
         insightsContainer.innerHTML += `<div class="insight-item"><div class="insight-icon"><i class="fa-solid fa-rocket"></i></div><div class="insight-text">${t('insight_start_studying')}</div></div>`;
    }

    const unfinished = subjects.filter(s => s.completedHours < s.totalHours);
    if(unfinished.length > 0) {
        unfinished.sort((a,b) => (a.completedHours/a.totalHours) - (b.completedHours/b.totalHours));
        let txt = t('insight_improve').replace('{name}', unfinished[0].name);
        insightsContainer.innerHTML += `<div class="insight-item"><div class="insight-icon" style="color:var(--warning)"><i class="fa-solid fa-triangle-exclamation"></i></div><div class="insight-text">${txt}</div></div>`;
    }
}

// --- Progress Logic ---
function renderProgress() {
    const progressList = document.getElementById('progress-list-container');
    const emptyState = document.getElementById('progress-empty-state');
    
    progressList.innerHTML = '';
    
    if(subjects.length === 0) {
        emptyState.classList.remove('d-none');
        document.getElementById('overall-percentage').innerText = "0%";
        document.getElementById('circular-progress').style.background = `conic-gradient(var(--success) 0deg, var(--bg-main) 0deg)`;
        return;
    }
    
    emptyState.classList.add('d-none');
    
    let totalH = 0;
    let compH = 0;

    subjects.forEach(sub => {
        totalH += sub.totalHours;
        compH += sub.completedHours;
        
        let percent = sub.totalHours > 0 ? (sub.completedHours / sub.totalHours) * 100 : 0;
        percent = percent > 100 ? 100 : percent;
        
        let fillClass = 'var(--primary)';
        if(percent === 100) fillClass = 'var(--success)';
        
        progressList.innerHTML += `
            <div class="progress-item">
                <div class="progress-header-item">
                    <span>${sub.name}</span>
                    <span dir="ltr">${Math.round(percent)}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percent}%; background-color: ${fillClass}"></div>
                </div>
            </div>
        `;
    });

    let overall = totalH > 0 ? (compH / totalH) * 100 : 0;
    overall = overall > 100 ? 100 : overall;
    const deg = overall * 3.6;
    
    document.getElementById('overall-percentage').innerHTML = `<span dir="ltr">${Math.round(overall)}%</span>`;
    
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const bgMain = isDark ? '#0f172a' : '#f4f6fb';
    const successColor = '#10b981';
    
    document.getElementById('circular-progress').style.background = `conic-gradient(${successColor} ${deg}deg, ${bgMain} 0deg)`;
}

// Expose renderCharts to window so theme toggle works gracefully
window.renderCharts = renderAnalytics;

// --- Voice Feature & DSP Logic ---
let isRecording = false;
let recognition = null;
let audioContext = null;
let analyser = null;
let microphone = null;
let visualizerAnimation = null;
let silenceTimeout = null;

function initVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.getElementById('mic-btn');
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported in this browser.");
        if(micBtn) micBtn.style.display = 'none';
        return;
    }
    
    recognition = new SpeechRecognition();
    recognition.lang = 'ar-EG'; 
    recognition.continuous = true;
    recognition.interimResults = true;
    
    recognition.onstart = () => {
        isRecording = true;
        const micBtn = document.getElementById('mic-btn');
        if(micBtn) {
            micBtn.classList.add('recording');
            micBtn.innerHTML = `<i class="fa-solid fa-stop"></i> <span id="mic-btn-text">${t('stop_recording')}</span>`;
        }
        updateVoiceStatus('recording', '🔴', t('voice_recording'));
        document.getElementById('recognized-text').innerHTML = '...';
        startDSP();
    };
    
    recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
                processVoiceCommand(event.results[i][0].transcript);
            } else {
                interimTranscript += event.results[i][0].transcript;
            }
        }
        
        const textBox = document.getElementById('recognized-text');
        if (finalTranscript) {
            textBox.innerHTML = `<strong>${finalTranscript}</strong>`;
        } else if (interimTranscript) {
            textBox.innerHTML = `<span class="text-muted">${interimTranscript}</span>`;
            updateVoiceStatus('listening', '🎧', t('voice_listening'));
            
            // Clear any previous timeout
            if(silenceTimeout) clearTimeout(silenceTimeout);
            silenceTimeout = setTimeout(() => {
                if(isRecording) updateVoiceStatus('recording', '🔴', t('voice_recording'));
            }, 1000);
        }
    };
    
    recognition.onerror = (event) => {
        console.error("Speech Recognition Error", event.error);
        if(event.error !== 'no-speech') {
            stopVoice();
        }
    };
    
    recognition.onend = () => {
        if(isRecording) {
            // Depending on browser, continuous might stop on its own after silence
            recognition.start();
        } else {
            stopVoice();
        }
    };

    if(micBtn) {
        micBtn.addEventListener('click', () => {
            if (isRecording) {
                stopVoice();
            } else {
                try {
                    recognition.start();
                } catch(e) {
                    // Ignore if already started
                }
            }
        });
    }
}

function stopVoice() {
    isRecording = false;
    if (recognition) recognition.stop();
    const micBtn = document.getElementById('mic-btn');
    if(micBtn) {
        micBtn.classList.remove('recording');
        micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i> <span id="mic-btn-text">${t('start_recording')}</span>`;
    }
    updateVoiceStatus('stopped', '⛔', t('voice_stopped'));
    stopDSP();
}

function updateVoiceStatus(stateClass, icon, text) {
    const badge = document.getElementById('voice-status-badge');
    const iconEl = document.getElementById('voice-status-icon');
    const textEl = document.getElementById('voice-status-text');
    if(!badge) return;
    
    badge.className = `voice-status ${stateClass}`;
    badge.style.background = 'var(--bg-main)';
    badge.style.padding = '0.4rem 0.8rem';
    badge.style.borderRadius = 'var(--radius-full)';
    badge.style.display = 'flex';
    badge.style.alignItems = 'center';
    badge.style.gap = '0.5rem';
    
    if(iconEl) iconEl.innerText = icon;
    if(textEl) textEl.innerText = text;
}

// --- DSP Audio processing ---
async function startDSP() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        microphone = audioContext.createMediaStreamSource(stream);
        microphone.connect(analyser);
        
        visualize();
    } catch (err) {
        console.error("DSP Error: Cannot access microphone", err);
    }
}

function stopDSP() {
    if (visualizerAnimation) cancelAnimationFrame(visualizerAnimation);
    if (microphone) microphone.disconnect();
    if (audioContext && audioContext.state !== 'closed') audioContext.close();
    
    const canvas = document.getElementById('audio-visualizer');
    const canvasCtx = canvas ? canvas.getContext('2d') : null;
    if (canvasCtx && canvas) {
        canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    }
    const dspWarning = document.getElementById('dsp-warning');
    if (dspWarning) dspWarning.classList.add('d-none');
}

function visualize() {
    const canvas = document.getElementById('audio-visualizer');
    if(!canvas) return;
    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx || !analyser) return;
    
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
        if (!isRecording) return;
        visualizerAnimation = requestAnimationFrame(draw);
        
        analyser.getByteFrequencyData(dataArray);
        
        // Signal Energy Detection
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
            sum += dataArray[i];
        }
        let average = sum / bufferLength;
        
        const dspWarning = document.getElementById('dsp-warning');
        // Noise Floor / Low Energy Warning (only show if it's very quiet)
        // Also don't show it immediately to avoid blinking
        if (average < 15 && average > 1) { 
            if(dspWarning) dspWarning.classList.remove('d-none');
        } else {
            if(dspWarning) dspWarning.classList.add('d-none');
        }
        
        // Clear canvas
        canvasCtx.fillStyle = document.body.getAttribute('data-theme') === 'dark' ? '#1e293b' : '#f4f6fb';
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw volume bars
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            barHeight = dataArray[i] / 2;
            
            // Modern gradient-like color based on energy
            let r = barHeight + 99;
            let g = 102;
            let b = 241;
            canvasCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            
            x += barWidth + 1;
        }
    };
    draw();
}

// --- Smart NLP Parsing (Mixed Language) ---
function processVoiceCommand(text) {
    // Split by common conjunctions (and, و, ثم), avoiding splitting on fractions or difficulty keywords
    const parts = text.split(/\s+(?:و|and|ثم)\s+(?!(?:نصف|نص|ربع|ثلث|سهل|متوسط|صعب|مستوى|مستوي|ساعات|ساعة|ساعه|hours|hour|h)(?:\s|$))/i);
    
    parts.forEach(part => {
        if (!part) return;
        part = part.trim();
        if (!part) return;
        
        let duration = 1; // Default duration
        let name = part;
        let difficulty = 'medium'; // Default difficulty
        
        // Extract Difficulty (matches: مستوى صعب, مستوى المادة صعب, بمستوى متوسط)
        const difficultyRegex = /(?:و\s*|ب\s*)?(?:مستوي|مستوى)(?:\s+(?:المادة|الماده|المواد))?\s*(سهل|متوسط|صعب|easy|medium|hard)/i;
        const diffMatch = name.match(difficultyRegex);
        if (diffMatch) {
            const diffWord = diffMatch[1].toLowerCase();
            if (['صعب', 'hard'].includes(diffWord)) difficulty = 'hard';
            else if (['سهل', 'easy'].includes(diffWord)) difficulty = 'easy';
            
            // Remove difficulty text from name
            name = name.replace(diffMatch[0], '').trim();
        }

        const numberMap = {
            'نصف': 0.5, 'نص': 0.5,
            'ساعة': 1, 'ساعه': 1, 'واحد': 1, 'واحدة': 1, 'واحده': 1,
            'ساعتين': 2, 'ساعتان': 2, 'اثنين': 2, 'اثنتين': 2, 'اتنين': 2,
            'ثلاث': 3, 'ثلاثة': 3, 'تلات': 3, 'تلاته': 3,
            'اربع': 4, 'اربعة': 4, 'أربع': 4, 'أربعة': 4,
            'خمس': 5, 'خمسة': 5,
            'ست': 6, 'ستة': 6,
            'سبع': 7, 'سبعة': 7,
            'ثمان': 8, 'ثمانية': 8, 'تمان': 8, 'تمانية': 8,
            'تسع': 9, 'تسعة': 9,
            'عشر': 10, 'عشرة': 10
        };

        // Regex to extract duration including numbers in Arabic text
        const durationRegex = /(?:لمدة\s+|لمده\s+)?(?:(\d+|[\u0660-\u0669]+)|(ساعتين|ساعتان|ساعة|ساعه|نصف|نص|واحد|واحدة|واحده|اثنين|اثنتين|اتنين|ثلاث|ثلاثة|تلات|تلاته|اربع|اربعة|أربع|أربعة|خمس|خمسة|ست|ستة|سبع|سبعة|ثمان|ثمانية|تمان|تمانية|تسع|تسعة|عشر|عشرة))\s*(?:ساعات|ساعة|ساعه|hours|hour|h)?\s*(?:و\s*(نصف|نص|ربع|ثلث|half))?\s*(?:فيما\s*فوق|فاكثر|فأكثر|أو\s*أكثر|او\s*اكثر)?/i;
        
        const durMatch = name.match(durationRegex);
        
        if (durMatch) {
            let baseDuration = 0;
            if (durMatch[1]) {
                let numStr = durMatch[1].replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 0x0660);
                baseDuration = parseFloat(numStr);
            } else if (durMatch[2]) {
                const word = durMatch[2].toLowerCase();
                baseDuration = numberMap[word] || 0;
            }
            
            let fraction = 0;
            if (durMatch[3]) {
                const fracWord = durMatch[3].toLowerCase();
                if (['نصف', 'نص', 'half'].includes(fracWord)) fraction = 0.5;
                else if (fracWord === 'ربع') fraction = 0.25;
                else if (fracWord === 'ثلث') fraction = 0.33;
            }
            
            if (baseDuration > 0 || fraction > 0) {
                duration = baseDuration + fraction;
            }
            
            // Remove duration text to extract pure subject name
            name = name.replace(durMatch[0], '').trim();
        } else {
             // Fallback for isolated phrases if any
             const simpleRegex = /(?:ساعتين|ساعتان)/i;
             const simpleMatch = name.match(simpleRegex);
             if(simpleMatch) {
                  duration = 2;
                  name = name.replace(simpleMatch[0], '').trim();
             }
        }
        
        // Aggressive cleanup for remaining unneeded words anywhere in the text
        name = name.replace(/(?:ذاكر|study|راجع|review|مراجعة|مراجعه|حل|solve|مذاكرة|مذاكره)\s*/gi, ' ').trim();
        name = name.replace(/(?:مادة|ماده)\s*/gi, ' ').trim();
        name = name.replace(/(?:لمدة|لمده)\s*/gi, ' ').trim();
        name = name.replace(/\s*(?:ساعات|ساعة|ساعه|hours|hour|h)\s*(?:فيما\s*فوق|فاكثر|فأكثر|أو\s*أكثر|او\s*اكثر)?\s*/gi, ' ').trim();
        name = name.replace(/\s*(?:فيما\s*فوق|فاكثر|فأكثر|أو\s*أكثر|او\s*اكثر)\s*/gi, ' ').trim();
        name = name.replace(/\s*و\s*(?:نصف|نص|ربع|ثلث)\s*/gi, ' ').trim();
        
        // Remove leading or trailing 'و' and punctuation
        name = name.replace(/^(?:و\s+|،\s*|,\s*)+/i, '').replace(/(?:\s+و|\s+،|\s*,)+$/i, '').trim();
        
        // Convert multiple spaces to a single space
        name = name.replace(/\s+/g, ' ').trim();
        
        if (name) {
            const newSubject = {
                id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
                name: name,
                totalHours: duration,
                difficulty: difficulty,
                completedHours: 0
            };
            subjects.push(newSubject);
        }
    });
    
    if (parts.length > 0) {
        saveData();
        renderDashboard();
        if(typeof renderStudyPlan === 'function') renderStudyPlan();
        if(typeof renderProgress === 'function') renderProgress();
        if(typeof renderCharts === 'function') renderCharts();
    }
}

// Init Voice on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initVoice, 500);
});


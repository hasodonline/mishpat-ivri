// nav.js — Shared sidebar navigation generator
// Single source of truth for all chapter links

const CHAPTERS = [
    { id: '01', file: 'chapter01.html', title: 'שיעור 1 — מבוא למשפט העברי' },
    // יח"מ 01-04: מושגי יסוד — לפני שיעור 2
    { type: 'unit', id: 'u01', file: 'unit01.html', title: 'יח"מ 01 — מושגי יסוד חלק א' },
    { type: 'unit', id: 'u02', file: 'unit02.html', title: 'יח"מ 02 — מושגי יסוד חלק ב' },
    { type: 'unit', id: 'u03', file: 'unit03.html', title: 'יח"מ 03 — מושגי יסוד חלק ג' },
    { type: 'unit', id: 'u04', file: 'unit04.html', title: 'יח"מ 04 — מושגי יסוד חלק ד' },
    { id: '02', file: 'chapter02.html', title: 'שיעור 2 — אבני דרך במקורות' },
    // יח"מ 05: אמוראים — לפני שיעור 3
    { type: 'unit', id: 'u05', file: 'unit05.html', title: 'יח"מ 05 — תקופת האמוראים' },
    { id: '03', file: 'chapter03.html', title: 'שיעור 3 — ממדרשי ההלכה אל הרמב"ם' },
    // יח"מ 06-09: ספרות הפוסקים — לפני שיעור 4
    { type: 'unit', id: 'u06', file: 'unit06.html', title: 'יח"מ 06 — ספרות הפוסקים חלק א' },
    { type: 'unit', id: 'u07', file: 'unit07.html', title: 'יח"מ 07 — ספרות הפוסקים חלק ב' },
    { type: 'unit', id: 'u08', file: 'unit08.html', title: 'יח"מ 08 — ספרות הפוסקים חלק ג' },
    { type: 'unit', id: 'u09', file: 'unit09.html', title: 'יח"מ 09 — ספרות הפוסקים חלק ד' },
    { id: '04', file: 'chapter04.html', title: 'שיעור 4 — מהרמב"ם אל השולחן ערוך' },
    { id: '05', file: 'chapter05.html', title: 'שיעור 5 — פדיון שבויים' },
    { id: '06', file: 'chapter06.html', title: 'שיעור 6 — שבויי מלחמה ופורמליזם' },
    // יח"מ 10-11: פורמליזם וגמישות — לפני שיעור 7
    { type: 'unit', id: 'u10', file: 'unit10.html', title: 'יח"מ 10 — שיטות משפט פורמאליסטיות וגמישות' },
    { type: 'unit', id: 'u11', file: 'unit11.html', title: 'יח"מ 11 — פורמאליזם במקרי גבול ואמות מידה גמישות' },
    { id: '07', file: 'chapter07.html', title: 'שיעור 7 — פורמליזם וגמישות' },
    // יח"מ 12-13: דיני יושר — לפני שיעור 8
    { type: 'unit', id: 'u12', file: 'unit12.html', title: 'יח"מ 12 — מבוא דיני היושר' },
    { type: 'unit', id: 'u13', file: 'unit13.html', title: 'יח"מ 13 — כפיית דיני היושר' },
    { id: '08', file: 'chapter08.html', title: 'שיעור 8 — דיני יושר' },
    { id: '09', file: 'chapter09.html', title: 'שיעור 9 — לפני משורת הדין' },
    { id: '10', file: 'chapter10.html', title: 'שיעור 10 — נורמות יושר והערמה' },
    // יח"מ 14: מחלוקות חכמים — לפני שיעור 11
    { type: 'unit', id: 'u14', file: 'unit14.html', title: 'יח"מ 14 — מחלוקות חכמים' },
    { id: '11', file: 'chapter11.html', title: 'שיעור 11 — סמכות חכמים ומחלוקת' },
    // יח"מ 15: משפט עברי ומשפט ישראלי — לפני שיעור 12
    { type: 'unit', id: 'u15', file: 'unit15.html', title: 'יח"מ 15 — משפט עברי ומשפט ישראלי' },
    { id: '12', file: 'chapter12.html', title: 'שיעור 12 — הכרעת מחלוקות וסיכום' },
    // מבחנים
    { type: 'exam', id: 'e01', file: 'exam01.html', title: 'מבחן 1 — מבוא ומקורות' },
    { type: 'exam', id: 'e02', file: 'exam02.html', title: 'מבחן 2 — מהרמב"ם אל פדיון שבויים' },
    { type: 'exam', id: 'e03', file: 'exam03.html', title: 'מבחן 3 — פורמליזם ודיני יושר' },
    { type: 'exam', id: 'e04', file: 'exam04.html', title: 'מבחן 4 — סמכות חכמים ומחלוקות' },
    // סיכום לבחינה
    { type: 'exam', id: 'summary', file: 'study-summary.html', title: 'סיכום לבחינה — כל החומר' },
];

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    var overlay = document.getElementById('sidebar-overlay');
    if (overlay) overlay.classList.toggle('active');
}

function buildSidebar() {
    var nav = document.querySelector('.sidebar-nav');
    if (!nav) return;

    var currentChapter = document.body.getAttribute('data-chapter') || '';
    var sectionLinks = nav.innerHTML.trim();

    var html = '';

    CHAPTERS.forEach(function(ch) {
        var isActive = (ch.id || '') === currentChapter;
        var cls = ch.type === 'unit' ? 'nav-unit' : ch.type === 'exam' ? 'nav-exam' : 'nav-chapter';
        html += '<a href="' + ch.file + '" class="' + cls + (isActive ? ' active' : '') + '">' + ch.title + '</a>\n';
        if (isActive && sectionLinks) {
            html += sectionLinks + '\n';
        }
    });

    nav.innerHTML = html;

    // Close sidebar on link click (mobile)
    nav.querySelectorAll('a').forEach(function(a) {
        a.addEventListener('click', function() {
            document.getElementById('sidebar').classList.remove('open');
            var overlay = document.getElementById('sidebar-overlay');
            if (overlay) overlay.classList.remove('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', buildSidebar);

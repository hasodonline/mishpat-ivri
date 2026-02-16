// nav.js — Shared sidebar navigation generator
// Single source of truth for all chapter links

const CHAPTERS = [
    { id: '01', file: 'chapter01.html', title: 'שיעור 1 — מבוא למשפט העברי' },
    { id: '02', file: 'chapter02.html', title: 'שיעור 2 — אבני דרך במקורות' },
    { id: '03', file: 'chapter03.html', title: 'שיעור 3 — ממדרשי ההלכה אל הרמב"ם' },
    { id: '04', file: 'chapter04.html', title: 'שיעור 4 — מהרמב"ם אל השולחן ערוך' },
    { id: '05', file: 'chapter05.html', title: 'שיעור 5 — פדיון שבויים' },
    { id: '06', file: 'chapter06.html', title: 'שיעור 6 — שבויי מלחמה ופורמליזם' },
    { id: '07', file: 'chapter07.html', title: 'שיעור 7 — פורמליזם וגמישות' },
    { id: '08', file: 'chapter08.html', title: 'שיעור 8 — דיני יושר' },
    { id: '09', file: 'chapter09.html', title: 'שיעור 9 — לפני משורת הדין' },
    { id: '10', file: 'chapter10.html', title: 'שיעור 10 — נורמות יושר והערמה' },
    { id: '11', file: 'chapter11.html', title: 'שיעור 11 — סמכות חכמים ומחלוקת' },
    { id: '12', file: 'chapter12.html', title: 'שיעור 12 — הכרעת מחלוקות וסיכום' },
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
        var isActive = ch.id === currentChapter;
        html += '<a href="' + ch.file + '" class="nav-chapter' + (isActive ? ' active' : '') + '">' + ch.title + '</a>\n';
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

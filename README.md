# חוברת לימוד — מבוא למשפט עברי

## Overview

This is a modular HTML/CSS study booklet created from lecture transcriptions of the course "מבוא למשפט עברי" (Introduction to Hebrew Law) taught by Dr. Tila Alon at the Academic Center for Law and Business.

## File Structure

```
חוברת לימוד/
├── README.md          ← This file
├── styles.css         ← Shared CSS (all chapters link to this)
├── index.html         ← Main landing page with links to all chapters
├── chapter01.html     ← שיעור 1 — מבוא למשפט העברי
├── chapter02.html     ← שיעור 2 — אבני דרך במקורות הרשומיים
├── chapter03.html     ← שיעור 3 — ממדרשי ההלכה אל הרמב"ם
└── ...
```

## Source Files

Lecture transcriptions are located at:
```
שיעורים מוקלטים - מבוא למשפט עברי/
├── שיעור 01 - transcription.json
├── שיעור 07 - transcription.json
├── שיעור 08 - transcription.json
├── שיעור 09 - transcription.json
├── שיעור 10 - transcription.json
└── ... (mp3 files for all lessons)
```

Each transcription JSON has the structure:
```json
{
  "text": "full transcription text...",
  "segments": [...],
  "language": "he"
}
```

## How to Create a New Chapter

### Step 1: Extract the transcription text

The JSON files are very large (single-line, ~80-90K characters). Extract the text field:

```bash
python3 -c "
import json
with open('שיעורים מוקלטים - מבוא למשפט עברי/שיעור XX - transcription.json', 'r') as f:
    data = json.load(f)
text = data['text']
with open('שיעורים מוקלטים - מבוא למשפט עברי/שיעור XX - text.txt', 'w') as f:
    f.write(text)
print(f'Total characters: {len(text)}')
"
```

### Step 2: Read the full text

The text file will be ~80K+ characters. Read it in chunks using Bash:

```bash
python3 -c "
with open('path/to/text.txt', 'r') as f:
    text = f.read()
# Read in 15K char chunks
for i in range(0, len(text), 15000):
    print(text[i:i+15000])
    print('---CHUNK---')
"
```

You MUST read ALL chunks — no information can be skipped.

### Step 3: Structure the content

Organize the lecture into sections. Typical structure of a lecture:

1. **Opening / Admin** — any course logistics mentioned
2. **Main topics** — the substantive content, broken into logical sections
3. **Examples and case studies** — legal cases, historical events
4. **Discussions** — Q&A from students (include the substance, not the chatter)
5. **Summary** — what was covered, what's next

### Step 4: Create the chapter HTML file

Copy the structure from `chapter01.html`. Key rules:

#### ABSOLUTE RULES
- **NO information may be omitted.** Every concept, example, case, quote, person, date, and argument from the lecture must appear.
- Filter out only: filler words, "um"s, technical issues ("the projector isn't working"), attendance-taking logistics, and pure noise from transcription errors.
- Classroom discussions: include the **substance** (the legal point being made), omit the back-and-forth ("who said that?" "wait let me check").

#### HTML Template

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>שיעור X — TITLE | חוברת לימוד</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>

<button class="menu-toggle" onclick="toggleSidebar()" aria-label="תפריט">☰</button>

<div class="app-container">
    <nav class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <h1>מבוא למשפט עברי</h1>
            <div class="subtitle">חוברת לימוד • ד"ר תילה אלון</div>
        </div>
        <div class="sidebar-nav">
            <!-- Link to ALL chapters, mark current one as active -->
            <a href="chapter01.html" class="nav-chapter">שיעור 1 — מבוא למשפט העברי</a>
            <a href="chapterXX.html" class="nav-chapter active">שיעור X — TITLE</a>
            <!-- Section links for current chapter -->
            <a href="#section-id" class="nav-section">Section Name</a>
        </div>
    </nav>

    <main class="main-content">
        <div class="chapter-header">
            <div class="chapter-number">שיעור X</div>
            <h2>CHAPTER TITLE</h2>
            <div class="chapter-meta">תאריך: DD.MM.YYYY • מרצה: ד"ר תילה אלון</div>
        </div>

        <!-- Sections go here -->

        <!-- Standard JS at bottom -->
        <script>
        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('open');
        }
        document.querySelectorAll('.sidebar-nav a').forEach(a => {
            a.addEventListener('click', () => {
                document.getElementById('sidebar').classList.remove('open');
            });
        });
        </script>
    </main>
</div>
</body>
</html>
```

### Step 5: Update index.html and all chapter sidebars

After creating a new chapter:
1. Add a link to it in `index.html`
2. Update the sidebar `<nav>` in **ALL** existing chapter files to include the new chapter link

## Available CSS Components

Use these inside `<div class="section" id="unique-id">` blocks:

### Section with heading
```html
<div class="section" id="section-id">
    <h3>Section Title</h3>
    <p>Content...</p>
</div>
```

### Key Concept (yellow) — for critical rules, principles, key takeaways
```html
<div class="key-concept">
    <div class="label">מושג מפתח / חשוב לזכור / כלל מרכזי / נקודה קריטית</div>
    <p>Content...</p>
</div>
```

### Definition (blue) — for formal definitions of terms
```html
<div class="definition">
    <div class="label">הגדרה</div>
    <p><span class="term">Term</span> = definition...</p>
</div>
```

### Example (green) — for practical examples and illustrations
```html
<div class="example">
    <div class="label">דוגמה</div>
    <p>Content...</p>
</div>
```

### Warning (red) — for common mistakes, important caveats
```html
<div class="warning">
    <div class="label">אזהרה / שימו לב / דיוק חשוב</div>
    <p>Content...</p>
</div>
```

### Quote (purple) — for citations from sources, scholars, court decisions
```html
<div class="quote-box">
    <div class="label">ציטוט / מתוך פסק דין</div>
    <p>"Quoted text..."</p>
    <div class="source">— Attribution</div>
</div>
```

### Person Box (orange) — for introducing key figures
```html
<div class="person-box">
    <div class="label">אישיות מפתח</div>
    <p><strong>Name</strong> — description...</p>
</div>
```

### Timeline — for historical sequences
```html
<div class="timeline">
    <div class="timeline-item">
        <div class="date">Date/Period</div>
        <div class="event">What happened...</div>
    </div>
</div>
```

### Table
```html
<table class="info-table">
    <tr><th>Header 1</th><th>Header 2</th></tr>
    <tr><td>Data</td><td>Data</td></tr>
</table>
```

### Term highlighting (inline)
```html
<span class="term">מונח חשוב</span>
```

### Chapter Summary (dark blue block, at end of chapter)
```html
<div class="chapter-summary" id="summary">
    <h3>סיכום השיעור</h3>
    <ul>
        <li>Point 1</li>
        <li>Point 2</li>
    </ul>
    <div class="next-lesson">
        <strong>לקראת השיעור הבא:</strong> Instructions...
    </div>
</div>
```

### Review Box (light purple, for key terms recap)
```html
<div class="review-box">
    <h4>נקודות מפתח לחזרה</h4>
    <ul>
        <li><span class="term">Term</span> — explanation</li>
    </ul>
</div>
```

## Design Principles

1. **RTL Hebrew** — everything is right-to-left
2. **Responsive** — sidebar collapses on mobile (<900px), hamburger menu appears
3. **Print-friendly** — Ctrl+P produces clean A4 output (sidebar hidden, colors adjusted)
4. **Fonts** — Heebo (body), Frank Ruhl Libre (headings) from Google Fonts
5. **Color scheme** — Primary blue (#1a3a5c), Gold accent (#c0963c), Red accent (#8b2332)

## Viewing

Just open any HTML file in a browser:
```bash
open "חוברת לימוד/chapter01.html"
```

## Printing

1. Open the chapter in a browser
2. Press Ctrl+P (or Cmd+P on Mac)
3. The print stylesheet automatically: hides sidebar, removes backgrounds, adjusts for A4

## Lecture Dates Reference

| # | Date | Transcription Available |
|---|------|------------------------|
| 01 | 21-11-2025 | Yes |
| 02 | 28-11-2025 | Yes |
| 03 | 05-12-2025 | Yes |
| 04 | 12-12-2025 | No |
| 05 | 26-12-2025 | No |
| 06 | 02-01-2026 | No |
| 07 | 09-01-2026 | Yes |
| 08 | 16-01-2026 | Yes |
| 09 | 23-01-2026 | Yes |
| 10 | 30-01-2026 | Yes |
| 11 | 06-02-2026 | Yes |
| 12 | 13-02-2026 | No |

## Generating Transcriptions

For lectures that don't have transcription JSONs yet, you'll need to transcribe the MP3 files first (using Whisper or similar) and save as JSON with the same structure:
```json
{"text": "...", "segments": [...], "language": "he"}
```

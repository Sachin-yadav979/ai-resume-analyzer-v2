# ResumeIQ Lab V2 — AI Resume Analyzer

A completely redesigned AI Resume Analyzer with a dark violet, lime,
cyan, and magenta colour combination. This version does **not use any
cartoon character or character image**. The resume scanning visual is
made only with HTML and CSS.

**Built by:** Sachin Yadav, B.E. Computer Science Engineering,
Gnanamani College of Technology

**Live Demo:** https://sachin-yadav979.github.io/ai-resume-analyzer-v2/

## New Features in V2

- Animated ATS score ring with counting number
- Six-part score breakdown:
  - Skill match
  - Job-description keywords
  - Resume sections
  - Contact and links
  - Writing quality
  - Impact and metrics
- Eight target roles:
  Full Stack, Java, Frontend, Python, AI/ML, Data Analyst, DevOps,
  Cybersecurity
- Job-description paste and keyword-match percentage
- Matched and missing skill chips
- Click missing skill to get a 7-day learning roadmap
- Resume section checklist
- Contact and social-link checklist
- Writing intelligence:
  word count, bullets, average sentence, action verbs, numbers/metrics
- Top keyword frequency chart
- Priority improvement plan with checkboxes and progress bar
- Bullet Point Improver
- Cover Letter Generator
- Interview Question Generator
- Score history chart and latest score change
- Download report, copy summary, print report
- Drag-and-drop PDF/TXT resume upload
- Sample resume and sample job description
- Dark/light mode
- Animations: floating orbs, resume scan line, floating chips, gradient
  heading, moving marquee, button shine, scroll reveal, animated score
  ring, animated bars, and history chart
- Social media icons in the footer in one row — Instagram, Facebook,
  LinkedIn, YouTube, and GitHub — with icon name above on hover
- Fully mobile responsive
- Resume stays in the browser; nothing is uploaded to a server
- No cartoon character and no image files

## How Scoring Works

| Check | Marks |
|---|---:|
| Skill match | 35 |
| JD keywords | 15 |
| Resume sections | 20 |
| Contact & links | 10 |
| Writing quality | 10 |
| Impact & metrics | 10 |
| **Total** | **100** |

## How to Run

### Easy way
1. Extract the ZIP file.
2. Open the `ai-resume-analyzer-v2` folder.
3. Double-click `index.html`.
4. Click **Load sample**, then **Analyze resume**.

PDF upload needs internet once for PDF.js. Paste text and sample resume
work offline.

### With VS Code
1. Open the folder in VS Code.
2. Install the **Live Server** extension (one time).
3. Right-click `index.html` → **Open with Live Server**.

### Put it online free (GitHub Pages)
1. Create a GitHub repository, e.g. `ai-resume-analyzer-v2`.
2. Upload the files **inside** this folder to the top level.
3. Go to **Settings → Pages**, select branch `main`, folder `/ (root)`.
4. Click **Save** and wait 2–5 minutes.
5. Live link: `https://sachin-yadav979.github.io/ai-resume-analyzer-v2/`

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **PDF reading:** PDF.js
- **Design:** Dark violet/lime/cyan glassmorphism, CSS resume scanner
- **Logic:** Skill dictionary, role matching, JD keyword extraction,
  regex contact checks, writing metrics, roadmap and career generators
- **Storage:** Browser localStorage for score history and theme
- **Future scope:** Python/Flask backend, NLP with spaCy, transformer-based
  semantic matching, real ATS parser, AI rewrite suggestions

## Project Structure

```
ai-resume-analyzer-v2/
├── index.html      Analyzer, results, career tools, history, footer
├── style.css       Dark violet/lime design, animations, responsive
├── script.js       Scoring engine, PDF reading, generators, history
├── README.md
└── VIVA_QUESTIONS.md
```

## Difference from Version 1

Version 1 used a simpler blue design and basic score. Version 2 uses a
dark violet/lime animated lab design, no character, JD keyword matching,
six-part score, roadmap, bullet improver, cover-letter generator,
interview questions, history chart, report actions, and footer social media.

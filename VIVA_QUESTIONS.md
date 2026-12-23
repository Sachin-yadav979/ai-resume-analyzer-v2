# Viva Questions & Answers — ResumeIQ Lab V2

Learn these answers in simple words. Speak slowly and confidently.

**Q1. What is your project?**
My project is ResumeIQ Lab, an AI resume analyzer. It checks resume score,
skill match, job-description keywords, sections, contact links, writing
quality, and impact. It also gives improvement tasks, bullet suggestions,
cover letter, and interview questions.

**Q2. What is new in Version 2?**
Version 2 has a dark violet and lime animated design without any cartoon
character. New features are JD keyword match, six-part score, missing-skill
roadmap, writing intelligence, keyword chart, improvement plan, bullet
improver, cover-letter generator, interview questions, and history chart.

**Q3. Which technologies did you use?**
HTML5, CSS3, JavaScript, and PDF.js for reading PDF resumes in the browser.
Score history and theme are saved in localStorage.

**Q4. How is the ATS score calculated?**
Skill match is 35 marks, JD keywords 15, sections 20, contact links 10,
writing quality 10, and impact metrics 10. Total score is 100.

**Q5. How does skill matching work?**
The project has a skill dictionary and role-wise required skills. JavaScript
searches the resume text for each required skill. Found skills become matched
skills and not-found skills become missing skills.

**Q6. How does job-description matching work?**
The system extracts known skills from the job description, checks which of
those skills are present in the resume, and calculates keyword-match score
and percentage.

**Q7. How do you check contact information?**
Regular expressions check email and phone patterns. Text search checks
LinkedIn, GitHub, and portfolio or website links.

**Q8. What is writing intelligence?**
It counts words, bullet points, average sentence length, action verbs,
numbers, and metrics. Strong resumes use action verbs and measurable results.

**Q9. How does the bullet improver work?**
It takes a weak project line and main technology, then generates stronger
resume bullets using action verbs, features, quality, deployment, and demo
presentation language.

**Q10. How does the cover-letter generator work?**
It uses candidate name, company name, target role, and matched skills from
the latest analysis to create a short internship application letter.

**Q11. Is the resume uploaded to a server?**
No. PDF and text are processed in the browser. This improves privacy and
makes the demo easy to run without a backend.

**Q12. What animations did you add?**
Floating orbs, resume scan line, floating chips, gradient heading, moving
marquee, button shine, scroll reveal, animated score ring, animated bars,
and history chart. Social icons are in the footer with names above on hover.

**Q13. What is the future scope?**
Python and Flask backend, NLP with spaCy, semantic matching using
transformer embeddings, real ATS parsing, and AI-based resume rewriting.

## Demo Script (2 minutes)

1. Open the website. Show dark violet/lime design and animated resume scanner.
2. Click **Load sample**. Show sample resume and job description.
3. Click **Analyze resume**. Show animated score ring and breakdown.
4. Show matched skills, missing skills, and click one missing skill for roadmap.
5. Show section checklist, contact checklist, writing metrics, keyword chart.
6. Tick one improvement task and show progress bar.
7. Generate strong bullets, cover letter, and interview questions.
8. Show score history chart.
9. Scroll to footer and hover social icons to show names above icons.
10. Show light mode and mobile view.

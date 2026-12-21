# State Shift

Run `npm install` on a fresh checkout with Node 24. For the optional AI tutor, copy
`.env.example` to `.env.local` if needed and put your NVIDIA key after
`NVIDIA_API_KEY=`. Keep this file private.

Run `npm run dev` and open http://127.0.0.1:8765. Next.js serves both the course
and the Node tutor endpoint. Use the same address and browser to keep local progress.
Open **Course map & labs** for seven units, 30 concept walkthroughs and 32 lab
activities. Search covers the authored workbook. The course works without loading
the reference images or text index. **Ask AI** sends the current activity text,
submitted question and recent context to NVIDIA. It cannot see the page images.

The Next.js version includes 18 course documents as 324 zoomable WebP pages
and a text index in `public/course`. Deploying makes those files public.
Only publish where you have permission to share the course materials.
The original PDFs are unnecessary at runtime. To regenerate after a source change,
install PyMuPDF and Pillow, clear the generated WebP assets and run
`python tools/course_assets.py` from the project root. Review the page mappings
in `course/study.js` and `course/workbook.js` if pagination changes.
The worked examples and exercises live in `course/topics.js` and `course/labs.js`.

Page notes, answer drafts and completion marks are local to your browser.
The corner chat history lasts until cleared or the page is reloaded.
Stop with Ctrl+C. The offline HTML still works without the tutor.

`npm test` checks the Node tutor with simulated responses. For production use
`npm run build` followed by `npm start`. The legacy Python launcher is independent
and occupies the same port, so leave it closed when using Next.js.

# State Shift

Run `npm install` on a fresh checkout with Node 24. For the optional AI tutor, copy
`.env.example` to `.env.local` if needed and put your NVIDIA key after
`NVIDIA_API_KEY=`. Keep this file private.

Run `npm run dev` and open http://127.0.0.1:8765. Next.js serves both the course
and the Node tutor endpoint. Use the same address and browser to keep local progress.
Stop with Ctrl+C. The offline HTML still works without the tutor.

`npm test` checks the Node tutor with simulated responses. For production use
`npm run build` followed by `npm start`. The legacy Python launcher is independent
and occupies the same port, so leave it closed when using Next.js.

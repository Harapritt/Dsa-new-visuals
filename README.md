# DSA Forge — deliberate practice, not question hoarding

A deployable Next.js static app for high-signal DSA preparation. It includes a curated pattern-first roadmap, searchable problems, Python and Java reference implementations, sample outputs, complexity notes, a mastery loop, and interactive visualizers.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js framework and deploy. `vercel.json` and `next.config.js` are already included.

You can also install the Vercel CLI and run `vercel` from this directory.

## Learning philosophy
Do not measure progress by solved-count. For each pattern:
1. **Recognize** the invariant and the trigger conditions.
2. **Derive** the approach from brute force; explain why it improves.
3. **Implement** without looking, then test boundaries.
4. **Prove** correctness with an invariant / exchange argument / induction.
5. **Stress** against edge cases and adversarial inputs.
6. **Reconstruct** after a delay and solve a variation.

Mark a problem mastered only when you can explain, implement, prove, analyze, and adapt it. The included catalog is a high-signal foundation, not a guarantee of passing any particular company's interview. Expand it with company-specific and contest practice as you progress.

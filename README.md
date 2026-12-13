# Sharan GK — 3D AI/ML Portfolio

An interactive portfolio for **Sharan GK, AI/ML Student & Deep Learning/Generative AI Developer**. The page combines a scrollable résumé and project gallery with a 3D portrait: scrolling moves the camera through an animation embedded in the GLB model, so the portrait follows the portfolio timeline.

[Open the GitHub repository](https://github.com/gksharan/3d-portfolio)

## What this project does

- Shows Sharan's introduction, résumé timeline, social profiles, and selected AI/ML projects.
- Loads a custom portrait from `web/public/models/me.glb`, with career stickers and the camera animation used by the scrolling page.
- Moves the 3D camera between timeline focus points as each résumé entry comes into view.
- Adds desktop eye-follow-cursor movement when the GLB includes named eye meshes.
- Displays project details in an interactive works gallery, including a live demo link for the PDF RAG project.
- Uses a Poly Haven HDR environment map, soft shadows, antialiasing, and post-processing to finish the portrait render.

## Sharan-specific changes

- Replaced the original profile content with Sharan's English introduction, AI/ML student role, résumé, education, project descriptions, and social links.
- Added Sharan's portrait GLB and career sticker artwork while retaining the GLB camera animation and focus anchors needed by the scroll sequence.
- Reworked the works section around two projects: **Face Deblurring and Detection using Conditional GAN** and **Multimodal RAG – Conversational AI for PDF Understanding**.
- Added the Reddit, Snapchat, X, GitHub, and LinkedIn links with matching social icons.
- Removed original personal display assets and unused original branding from the visible portfolio.
- Tuned the scene lighting, soft shadows, antialiasing, and portrait rendering. The current model and environment assets are in `web/public/`.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/gksharan/3d-portfolio.git
cd 3d-portfolio/web
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173/`.

Useful commands, run from `web/`:

```bash
npm run typecheck  # TypeScript check
npm run build      # Type check and create web/dist/
npm run preview    # Preview the production build
npm run lint       # ESLint
```

The portfolio is a static front-end app. It has no backend and needs no API key to run.

## Where to edit the portfolio

All front-end paths below are relative to `web/`.

| Content | File or folder |
| --- | --- |
| Hero title, role, and About paragraphs | `src/App.tsx` |
| Résumé timeline and social profile URLs | `src/ui/Resume.tsx` |
| Project names, descriptions, tags, and links | `src/data/works.ts` |
| Project detail copy | `src/content/works/*.md` |
| Timeline-to-camera focus point names | `src/data/focusPoints.ts` |
| 3D portrait, stickers, camera animation, and focus anchors | `public/models/me.glb` |
| HDR environment background and lighting asset | `public/textures/env.hdr` |
| Scene lighting, camera interaction, and render effects | `src/scene/Scene.tsx` |

The timeline currently has five résumé entries and five corresponding focus points. If you add or remove a résumé entry, update `FOCUS_POINTS` and the entry list together; the GLB must contain matching `focus-1`, `focus-2`, and subsequent anchor nodes. Preserve the `CameraAction` animation when replacing the model if you want the scroll camera movement to keep working.

## Deploy

Build from the `web/` directory:

```bash
npm run build
```

The production site is written to `web/dist/`. The repository also includes a GitHub Pages workflow in `.github/workflows/deploy.yml` that builds and deploys when changes are pushed to `main` (after GitHub Pages is enabled for the repository).

## Source, license, and asset credits

This portfolio is based on the open-source [sen-3d-resume project](https://github.com/dayinji/sen-3d-resume). The application code is covered by the [MIT License](LICENSE). The [NOTICE](NOTICE) explains that original personal content is outside the MIT license; original personal display assets have been removed from this fork, while attribution and license files are retained. Review the NOTICE and the original terms for third-party assets before redistributing them.

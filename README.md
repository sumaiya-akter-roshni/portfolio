# Portfolio

My personal portfolio: https://sumaiya-akter-roshni.vercel.app

Built with Next.js, React and TypeScript. Styling is plain CSS with CSS Modules, and there are no UI libraries.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Run `npm run typecheck` and `npm run build` before pushing.

## Setting

`NEXT_PUBLIC_CONTACT_EMAIL` is the address shown in the contact section. Set it in `.env.local` for local work and in
the Vercel project's environment variables for the live site. Without it, the contact section shows LinkedIn and GitHub only.

## Where things are

| Path | What it holds |
|---|---|
| `content/profile.ts` | All text: skills, projects, education, research. Edit this to update the site |
| `components/` | One component per section, plus shared pieces |
| `app/globals.css` | Design tokens for the light and dark themes |
| `public/assets/` | The resume that the download button serves |

# MD. Sazzad Hossain Adib: portfolio

The personal site of an AI engineer and researcher: research papers with interactive figures, project
case studies, experience, a skills index, a contact form and an assistant that answers questions about
the work.

Live at [sazzadadib.vercel.app](https://sazzadadib.vercel.app).

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Getting started

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build, also checks types
npm start        # serves that build
```

### Environment variables

Put these in a `.env` file. The site runs without them; only the feature named here stays off.

| Variable | Used for |
| --- | --- |
| `GROQ_API_KEY` | The assistant (`app/api/chat`) |
| `RESEND_API_KEY` | Sending mail from the contact form (`app/api/contact`) |
| `CONTACT_TO_EMAIL` | Where that mail goes |
| `NEXT_PUBLIC_SITE_URL` | Address used in canonical links, the sitemap and share images. Defaults to the live address |

`.env` holds secrets. It is listed in `.gitignore`; keep it out of any repository.

## Changing the content

All content lives in `lib/data`. Pages, the time axes, the skills index, search engine data, the sitemap
and the assistant's knowledge are all built from it, so a change shows up everywhere at once.

| To change | Edit |
| --- | --- |
| Name, headline, email, links, what he is open to | `lib/config/site.ts` |
| Biography, education, principles | `lib/data/profile.ts` |
| Roles | `lib/data/experience.ts` |
| Papers and their results | `lib/data/publications.ts` |
| Research questions, topics, partner institutions | `lib/data/research.ts` |
| Projects | `lib/data/projects.ts` |
| Competition results | `lib/data/recognition.ts` |
| Skills | `lib/data/skills.ts` |
| CV | Replace `public/sazzad.pdf` |

**Roles.** Leave out `end` while a role is ongoing. It then runs to "now" on every time axis.

**Projects.**

1. Add an entry to `lib/data/projects.ts`. Its page appears at `/projects/<id>`.
2. Put screenshots in `public/projects/<id>/`. Any file name works, and they are shown in natural order.
3. Optional: in `lib/data/projectMedia.ts`, choose the cover, the part of it to focus on, and a caption
   for each image. Captions double as alternative text.

Set `githubPrivate: true` when a repository cannot be opened by the public. The page then says that the
code is not public instead of showing a dead link.

**Papers.** Set `posted` to the day the paper went online; that places it on the time axis. Use the status
`accepted` until the proceedings are out. To give a paper an interactive figure, add a component to
`components/figures` and register it in `app/publications/page.tsx`.

**Skills.** Projects and roles are matched to skills through their `technologies` lists. `match` adds other
spellings, and `also` adds places that use a skill without listing it.

## How it is organized

```
app/                  Routes, metadata, share images, sitemap
  api/chat            Streams answers from the assistant
  api/contact         Sends the contact form
components/
  layout/             Header, menu, chapter bar, hero, footer
  timeline/           Career axes
  figures/            Interactive research figures
  home, projects, publications, skills, contact, chat, sections, ui
lib/
  config/site.ts      Site-wide settings and navigation
  data/               All content
  assistant.ts        What the assistant knows and how it answers
```

## Design notes

The design comes from the research. Online action localization marks when things start and end while a
video is still running, and the site treats a career the same way:

- **One accent, one meaning.** Marigold marks what is current: roles that are still running, the page you
  are on, the line you are dragging. It is always a fill with dark text on it, never a text colour.
- **Finished things stop, current things run on.** Bars with an end date are neutral and end. The others
  run into the marigold field, which stands for the present.
- **One split line** at 56% of the width is shared by the hero, the navigation and every two-column section.
- **Two typefaces.** Anek (Latin and Bangla) for the interface, Source Serif for passages meant to be read.

Colours, type sizes and shared utilities are defined in `app/globals.css`. Adding the class `deep` or
`field` to an element switches everything inside it to the dark or the marigold surface.

All motion is turned off for visitors who ask their system for reduced motion.

## Deployment

The site is made for Vercel: import the repository and add the environment variables above. Any host that
runs Next.js works as well.

## License

This portfolio template is open source and available for personal use. The Anek Latin font files in
`assets/fonts` are under the SIL Open Font License (see `assets/fonts/OFL.txt`).

## Contact

- Email: sazzad.adib@northsouth.edu
- GitHub: [sazzadadib](https://github.com/sazzadadib)
- LinkedIn: [sazzadadib](https://linkedin.com/in/sazzadadib)

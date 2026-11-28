![Social Card][social-card-url]

![Vercel Status](https://img.shields.io/github/deployments/sprioleau/sprioleau.dev/production?label=vercel&logo=vercel&style=for-the-badge)

# Personal Website of San'Quan Prioleau

San'Quan Prioleau is a Staff AI Product Engineer building production AI agents and human/agent collaboration, with a background in visual design.

## 🔗 Links

- 🚀 Deployed at [sprioleau.dev][deployed-url]

## Screenshots

![Homepage Screenshot][homepage-screenshot-url]

## 💿 Installation

Clone this repo

```bash
git clone https://github.com/sprioleau/sprioleau.dev.git
```

Install with the pinned pnpm version

```bash
corepack pnpm install
```

Run the development server

```bash
corepack pnpm dev
```

## Content and verification

- Sanity supplies the manually maintained hero, headshot, project order and content, contact details, and earlier career highlights.
- `src/portfolio/profile.ts` is the versioned public biography, capability, education, Mailchimp accomplishment, and employment-date source. HTML and Markdown consume the same content. Changes here do not mutate the live CMS.
- `src/portfolio/routes.ts` and `src/seo/` supply page metadata and structured data. Keep professional summaries consistent with the Sanity hero.
- `/llms.txt`, `/llms-full.txt`, `.md` aliases, and Markdown content negotiation are generated at request time. Do not edit generated responses.
- The July 2026 resume remains unchanged for the separate resume update.

For an optimized local preview:

```bash
corepack pnpm build
corepack pnpm start --port 3100
```

Open [localhost:3100](http://localhost:3100). Check with `corepack pnpm lint` and `corepack pnpm exec tsc --noEmit`. There is no existing automated unit-test suite or test script. Browser and benchmark results are recorded in [the portfolio validation report](docs/portfolio-update-validation.md).

## 🛠 Built With

| Technology         | Used For                           |
| :----------------- | :--------------------------------- |
| JavaScript         | -                                  |
| Next.js            | Static site generation             |
| Cloudflare Workers | Security, data storage             |
| Vercel             | Hosting                            |
| Apollo             | Client for GraphQL queries         |
| Sanity             | Headless content management system |

## ⬆️ Future Updates

- [ ] How I built this website page

## 👨🏾‍💻 Author

**San'Quan Prioleau**

- [Profile][github-url]
- [Website][website]
- [LinkedIn][linkedin]

## 🎗 Support

Issues, and feature requests are welcome!

Give a ⭐️ if you like this project!

## Acknowledgements

- Inspired by [Brittany Chiang](https://github.com/bchiang7/v4)

<!-- Author Details -->

[github-url]: https://github.com/spriolau "San'Quan Prioleau on Github"
[website]: https://sprioleau.dev "San'Quan Prioleau's personal website"
[headshot_url]: https://avatars.githubusercontent.com/u/49278940?v=4 "San'Quan Prioleau headshot"
[linkedin]: https://www.linkedin.com/in/sanquanprioleau/

<!-- Project Details -->

[deployed-url]: https://sprioleau.dev
[social-card-url]: https://sprioleau.dev/images/sprioleau-social-card-2026-07.png "Social Card"
[homepage-screenshot-url]: https://sprioleau.dev/images/homepage.png "Homepage Screenshot"

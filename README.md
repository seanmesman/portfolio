# Portfolio — Sean Mesman

My personal website: a one-page site that presents who I am, my projects, my background and a way to contact me, for recruiters and schools.

**Live site: https://seanmesman.github.io/portfolio/**

![Home page](docs/screenshot.png)

## Features

- Home section with a short introduction and my main technologies
- Project cards for JobAggregator, CodeWash, NextBuy, Alice-AI, E-todo and Antidote, each with its tech tags and a link to the code or the Steam page
- Background timeline (education and experience)
- Contact form that opens the visitor's mail client with the message pre-filled, plus direct email and GitHub links
- Fixed navigation bar with anchor links to each section

## Tech stack

React 19 · TypeScript · Vite · CSS

## Run locally

```bash
git clone https://github.com/seanmesman/portfolio.git
cd portfolio/portfolio
npm ci
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages with [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Context

Personal project, designed and built by me.

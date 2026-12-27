# Open Source Paradise

A website for discovering and downloading free Unity projects. Built with React, TypeScript, Tailwind CSS and Vite. There is no backend or database.

Live site: https://monkeypeypey0-stack.github.io

## 1. Run it on your computer

Install [Node.js](https://nodejs.org) 22.12 or newer, open a terminal in this folder, then run:

```
npm install
npm run dev
```

Open the address it prints. The page updates as you save changes.

## 2. Add a Unity project

Open `src/config/projects.ts` and add an entry to the list:

```ts
{
  id: 'my-project',
  name: 'My Project',
  category: 'VR',
  downloadUrl: 'https://drive.google.com/file/d/...',
  thumbnail: 'my-project.png',
},
```

Search and category filters pick it up automatically. You can also add `description`, `unityVersion`, `creator` and `license`; the details window only shows what you fill in. In Google Drive, set the file to "Anyone with the link" so visitors can download it.

## 3. Change a thumbnail

Put an image in `public/thumbnails` and set its file name as `thumbnail` in `src/config/projects.ts`. Landscape images around 1200 x 750 fit best. If an image is missing, the logo is shown instead.

## 4. Change the Discord invite

Edit `discordUrl` in `src/config/site.ts`. Every Discord button uses it. `contactUrl` and `reportUrl` in the same file set the footer links; set any of them to `''` to hide it.

## 5. Replace the logo

- Header, footer and image fallback: replace `public/logo.svg`, or add another file to `public` and set `logo` in `src/config/site.ts`. Use a light logo with a transparent background.
- Browser tab icon: `public/favicon.svg`
- Phone home screen icon: `public/apple-touch-icon.png` (180 x 180)
- Link preview image: `public/og-image.png` (1200 x 630)

## 6. Deploy to Cloudflare Pages

1. Put this folder in a GitHub repository.
2. In the Cloudflare dashboard, create a Pages project and connect the repository.
3. Use build command `npm run build` and output directory `dist`.
4. Add an environment variable `VITE_SITE_URL` with your site address, such as `https://your-site.pages.dev`, with no slash at the end. Link previews use it.
5. Deploy. Every push to the repository updates the site.

To upload by hand instead, run `npm run build` and upload the `dist` folder.

## GitHub Pages

This repository already publishes to GitHub Pages: every push to `main` runs `.github/workflows/deploy.yml`.

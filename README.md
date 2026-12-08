Home to [The Hacker Tools](https://tools.thehacker.recipes) project :v:, a sibling of [The Hacker Recipes](https://thehacker.recipes)

Source files in [docs/src](/docs/src)

## Local development

```bash
npm install
npm run docs:dev      # live-reload dev server on http://localhost:5173
npm run docs:build    # production build in docs/.vitepress/dist (fails on dead links)
npm run docs:preview  # serve the production build
```

Pages are added to the navigation panel in the `sidebar` array of [docs/.vitepress/config.mts](/docs/.vitepress/config.mts).

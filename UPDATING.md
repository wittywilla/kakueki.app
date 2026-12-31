# Updating the site

Every push to `main` builds the site, checks it, and puts the result on the `live` branch. Hostinger publishes `live`. It also rebuilds every hour, so a new Kakueki release shows up by itself.

## First-time setup

1. **GitHub:** in this repository, go to **Settings > Actions > General > Workflow permissions**, choose **Read and write permissions**, and save.
2. **Wait for the first build** under **Actions**. When it's done, there's a branch called `live`.
3. **Hostinger:** in hPanel, go to **Websites > Add Website** and choose **Node.js web app**. If `kakueki.app` is already a website on your plan, look at what's on it before you remove it to make room.
4. Choose the domain `kakueki.app`, then **Connect with GitHub**. Allow Hostinger to see only the `kakueki.app` repository.
5. Pick the repository and use these settings:

   | Setting | Value |
   |---|---|
   | Branch | `live` |
   | Framework preset | Other |
   | Build command | `npm run build` |
   | Root directory | `./` |
   | Output directory | Leave empty |
   | Entry file | Leave empty |

6. Choose **Deploy**. Later changes go online by themselves.

## Changing the site

The words and layout are in `src/page.mjs`, and the styles in `src/site.css`. Run `node build.mjs --preview` to see your changes and run the checks. Never edit `live` by hand, because the next build replaces it.

## Updating the demo

```bash
node tools/sync-app.mjs ../Kakueki
```

Give it the folder with the version of Kakueki you want. It stops with a message if the app has changed in a way the demo needs to know about.

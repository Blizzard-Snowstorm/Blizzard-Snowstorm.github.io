# Blizzard — Creator Hub

A clean, blue-accented creator landing page for Twitch, YouTube and Discord. It is designed to work as a static website on GitHub Pages.

## 1. Add your links

Open `config.js` and replace the example values:

- `twitchUrl`: your Twitch channel URL
- `youtubeUrl`: your YouTube channel URL
- `discordUrl`: your Discord invite URL
- `youtubeChannelId`: your public YouTube channel ID (starts with `UC`); a full `/channel/UC...` URL also works

The YouTube channel ID is different from your `@handle`. You can usually find it in YouTube Studio → Settings → Channel → Advanced settings.

## 2. Publish with GitHub Pages

1. Sign in to GitHub and create a repository named `YOUR_GITHUB_USERNAME.github.io`.
2. Upload all website files (`index.html`, `styles.css`, `config.js`, `script.js`, `blizzard-logo.webp`) and this README.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. After GitHub finishes publishing, visit `https://YOUR_GITHUB_USERNAME.github.io`.

You can also use any repository name and enable Pages, but the resulting URL will include that repository name.

## 3. Latest YouTube videos

When `youtubeChannelId` is set, the page tries to load the latest public uploads from the YouTube RSS feed. This uses a public CORS proxy because browser requests to the feed may be blocked. For a production-grade setup, replace the proxy with your own small serverless endpoint.

## Customize

- Change text in `index.html`.
- Change the blue accent in `styles.css` by editing `--blue` and `--blue-dark`.
- Replace the letter avatar with your own logo or profile image if you prefer.

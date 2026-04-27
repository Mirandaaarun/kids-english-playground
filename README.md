# Kids English Playground

A small Android-friendly Expo app for teaching basic English to elementary-school kids.

## What it includes

- 102 starter words across animals, food, school, home, actions, and feelings
- Real-photo vocabulary cards from a free no-key image endpoint
- Example sentences for every word
- Tap-to-hear English pronunciation
- Kid-friendly sentence matching quiz
- Interactive Build the Sentence activity
- Real-photo sentence practice
- Sentence frames like `This is a cat.`, `I see a cat.`, and `I like cats.`
- Stars and encouraging feedback
- Bright, simple screens designed for ages 9-10

## Run it

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npm run android
   ```

3. Open it on an Android phone with Expo Go, or use an Android emulator.

If you only want to preview in a browser:

```bash
npm run web
```

You can also run a simple Mac preview without an Android phone:

```bash
npm run build:web
npm run preview:web
```

Then open:

```text
http://localhost:4173
```

This is the easiest option if you do not have an Android phone yet. It lets you test the screens, quiz flow, and tap interactions on the Mac. The speech feature uses the browser/device speech system, so audio behavior can differ a little between Mac browser, Android emulator, and a real Android device.

The Photo Sentence activity lets kids choose or take a photo, tap a matching English word, and hear a sentence such as `This is a cat.`

The built-in vocabulary photos use LoremFlickr keyword URLs, which return real Creative Commons Flickr photos. This keeps the MVP free and no-key. Unsplash and Pexels can be added later with API keys if you want more control over image quality and attribution.

If `npm run android` says it cannot find the Android SDK or `adb`, that means Android Studio and an Android emulator are not installed yet. Use the browser preview first.

## Share It With Kids

For an MVP, share it as a web app first.

1. Build the share-ready version:

   ```bash
   npm run build:web
   ```

2. Upload the `dist-web` folder to Netlify Drop, Cloudflare Pages, Vercel, or GitHub Pages.

3. Send the HTTPS link to the Android phone.

4. On Android Chrome, open the link, tap the menu, then tap **Add to Home screen**.

The build includes a web app manifest and icon, so it can be launched from the Android home screen like a small app.

## Publish With GitHub Pages

This repo includes a GitHub Actions workflow for GitHub Pages.

1. Create a GitHub repo, for example `kids-english-playground`.

2. Push this project to the repo.

3. In GitHub, open **Settings > Pages**.

4. Under **Build and deployment**, choose **GitHub Actions**.

5. Push to the `main` branch. GitHub will run the workflow and publish the app.

The final link will look like:

```text
https://YOUR-GITHUB-USERNAME.github.io/kids-english-playground/
```

On an Android phone, open that link in Chrome, tap the menu, then tap **Add to Home screen**.

## Troubleshooting

If Expo says `EMFILE: too many open files, watch`, install Watchman on the Mac and start the app again:

```bash
brew install watchman
npm run android
```

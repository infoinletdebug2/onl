This directory should contain the following image assets:

- icon.png (1024x1024) - App icon
- splash.png (1284x2778) - Splash screen
- adaptive-icon.png (1024x1024) - Android adaptive icon
- favicon.png (48x48) - Web favicon

You can generate these assets automatically using:
npx expo prebuild --clean

Or manually create them and place them in this directory.

For now, Expo will use default placeholders if these files are missing.
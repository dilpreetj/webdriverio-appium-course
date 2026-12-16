# webdriverio-appium-course
This repository is part of the [Mobile Automation with Appium &amp; WebdriverIO](https://sdetunicorns.com/course/mobile-automation-with-appium-2-0-and-webdriverio/) Course from SDET Unicorns.

The code uses WebdriverIO 10 and Appium 4.

## Setup
- **Node.js**: 24.22.1 or newer (or 22.23.4 or newer)
- **Install packages**: `npm install`
- **Setup emulator / simulator**: Watch course videos to see how to do that
- **iOS apps**: unzip the app from `app/ios` into the same folder (for example `UIKitCatalog.app`)
- **BrowserStack**: copy `.env.example` to `.env` and add your own username and access key. Never commit `.env`.

## Run test
`npx wdio {config} --spec {filename}`

## Lint
`npm run lint`

import { config } from './wdio.shared.conf.js';

config.user = process.env.BROWSERSTACK_USERNAME;
config.key = process.env.BROWSERSTACK_ACCESS_KEY;

config.specs = ['../test/specs/android/add-note-screen*.js'];

config.capabilities = [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Samsung Galaxy S24',
    'appium:platformVersion': '14.0',
    'appium:autoGrantPermissions': true,
    'appium:app': 'bs://2ae82ecbc8f7939ea51994a3e11d3e4687173892',
    'bstack:options': {
        projectName: 'Mobile course',
        buildName: 'Android BrowserStack',
        debug: true,
    },
}];

config.services = ['browserstack'];

export { config };

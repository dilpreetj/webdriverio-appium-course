import path from 'path';
import { config } from './wdio.shared.conf.js';

config.port = 4723;
config.specs = ['../test/specs/android/webview*.js'];
config.capabilities = [{
    platformName: 'Android',
    'appium:deviceName': 'Pixel 7',
    'appium:automationName': 'UiAutomator2',
    'appium:autoGrantPermissions': true,
    'appium:app': path.join(process.cwd(), 'app/android/ColorNote Notepad.apk'),
}];

config.services = [['appium', {
    args: {
        address: '127.0.0.1',
        port: 4723,
        relaxedSecurity: true,
    },
    logPath: './',
}]];

export { config };

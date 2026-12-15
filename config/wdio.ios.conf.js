import path from 'path';
import { config } from './wdio.shared.conf.js';

config.port = 4723;
config.specs = ['../test/specs/ios/webview*.js'];
config.capabilities = [{
    platformName: 'iOS',
    'appium:platformVersion': '26.2',
    'appium:deviceName': 'iPhone 17',
    'appium:automationName': 'XCUITest',
    'appium:app': path.join(process.cwd(), 'app/ios/wdioNativeDemoApp.app'),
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

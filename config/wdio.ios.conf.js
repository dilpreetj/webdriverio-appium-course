import path from 'path';
import { config } from './wdio.shared.conf.js';

config.port = 4723;
config.specs = ['../test/specs/ios/ios-todo-item-screen*.js'];
config.capabilities = [{
    platformName: 'iOS',
    'appium:platformVersion': '26.2',
    'appium:deviceName': 'iPhone 17',
    'appium:automationName': 'XCUITest',
    'appium:app': path.join(process.cwd(), 'app/ios/MVCTodo.app'),
}];

export { config };

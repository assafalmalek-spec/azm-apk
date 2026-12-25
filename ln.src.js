import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';
import { registerPlugin } from '@capacitor/core';
window.LN = LocalNotifications;
window.CapApp = App;
window.Widget = registerPlugin('Widget');

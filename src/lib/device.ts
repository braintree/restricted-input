// server side rendering check
const UA = (typeof window !== "undefined" &&
  window.navigator &&
  window.navigator.userAgent) as string;

/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-ignore
import isAndroid from "@braintree/browser-detection/is-android";
// @ts-ignore
import isChromeOs from "@braintree/browser-detection/is-chrome-os";
// @ts-ignore
import isChrome from "@braintree/browser-detection/is-chrome";
// @ts-ignore
import isIos from "@braintree/browser-detection/is-ios";
// @ts-ignore
import isIE9 from "@braintree/browser-detection/is-ie9";
/* eslint-enable @typescript-eslint/ban-ts-comment */

// Old Android Webviews used specific versions of Chrome with 0.0.0 as their version suffix
// https://developer.chrome.com/multidevice/user-agent#webview_user_agent
const KITKAT_WEBVIEW_REGEX = /Version\/\d\.\d* Chrome\/\d*\.0\.0\.0/;

// Chrome's user-agent reduction (https://www.chromium.org/updates/ua-reduction/)
// reports every modern Chrome as Chrome/NNN.0.0.0, which also matches the regex above.
// Reduced user agents always report a newer Android version, so also require
// Android 4.4 to identify actual KitKat webviews.
const KITKAT_REGEX = /Android 4\.4/;

function isOldSamsungBrowserOrSamsungWebview(ua: string): boolean {
  return !isChrome(ua) && ua.indexOf("Samsung") > -1;
}

export function isKitKatWebview(ua: string = UA): boolean {
  return (
    isAndroid(ua) && KITKAT_REGEX.test(ua) && KITKAT_WEBVIEW_REGEX.test(ua)
  );
}

export function isAndroidChrome(ua: string = UA): boolean {
  return (isAndroid(ua) || isChromeOs(ua)) && isChrome(ua);
}

export function isSamsungBrowser(ua: string = UA): boolean {
  return /SamsungBrowser/.test(ua) || isOldSamsungBrowserOrSamsungWebview(ua);
}

export { isIE9, isIos };

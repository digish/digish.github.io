/**
 * Store URLs for Hands-free Japa.
 * Keep in sync with jaap_auto SupportLinks when IDs change.
 */
(function (global) {
  'use strict';

  var IOS_APP_ID = '6850649405';
  var IOS_APP_SLUG = 'hands-free-japa';
  var ANDROID_PACKAGE = 'com.jaapauto.jaap_auto';
  /** Set true when the App Store listing is public. */
  var IOS_STORE_LIVE = true;
  /** Set true when the Play listing is public. */
  var ANDROID_PLAY_LIVE = true;

  var iosStoreUrl =
    IOS_STORE_LIVE && IOS_APP_ID
      ? 'https://apps.apple.com/us/app/' + IOS_APP_SLUG + '/id' + IOS_APP_ID
      : '';

  var androidStoreUrlHttps = ANDROID_PLAY_LIVE
    ? 'https://play.google.com/store/apps/details?id=' +
      ANDROID_PACKAGE +
      '&hl=en_IN'
    : '';

  var androidStoreUrlMarket = ANDROID_PLAY_LIVE
    ? 'market://details?id=' + ANDROID_PACKAGE
    : '';

  /** Chrome / Samsung Internet: opens Play Store app from in-app browsers. */
  var androidStoreUrlIntent = ANDROID_PLAY_LIVE
    ? 'intent://details?id=' +
      ANDROID_PACKAGE +
      '#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' +
      encodeURIComponent(androidStoreUrlHttps) +
      ';end'
    : '';

  global.HandsFreeJapaStore = {
    iosAppId: IOS_APP_ID,
    iosStoreLive: IOS_STORE_LIVE,
    iosStoreUrl: iosStoreUrl,
    androidPackage: ANDROID_PACKAGE,
    androidPlayLive: ANDROID_PLAY_LIVE,
  /** @deprecated use androidStoreUrlHttps */
    androidStoreUrl: androidStoreUrlHttps,
    androidStoreUrlHttps: androidStoreUrlHttps,
    androidStoreUrlMarket: androidStoreUrlMarket,
    androidStoreUrlIntent: androidStoreUrlIntent,
    marketingUrl: 'https://digish.github.io/project/handsfreejapa/',
    appDownloadPage: 'https://digish.github.io/project/handsfreejapa.html',
  };
})(typeof window !== 'undefined' ? window : globalThis);
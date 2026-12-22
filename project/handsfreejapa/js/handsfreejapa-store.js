/**
 * Store URLs for Hands-free Japa.
 * Fill IOS_APP_ID and flip the live flags when each listing is public.
 */
(function (global) {
  'use strict';

  var IOS_APP_ID = '';
  var IOS_APP_SLUG = 'hands-free-japa';
  var ANDROID_PACKAGE = 'com.jaapauto.jaap_auto';
  /** Set true when the App Store listing is public. */
  var IOS_STORE_LIVE = false;
  /** Set true when the Play listing is public. */
  var ANDROID_PLAY_LIVE = false;

  var iosStoreUrl =
    IOS_STORE_LIVE && IOS_APP_ID
      ? 'https://apps.apple.com/us/app/' + IOS_APP_SLUG + '/id' + IOS_APP_ID
      : '';
  var androidStoreUrl = ANDROID_PLAY_LIVE
    ? 'https://play.google.com/store/apps/details?id=' + ANDROID_PACKAGE
    : '';

  global.HandsFreeJapaStore = {
    iosAppId: IOS_APP_ID,
    iosStoreLive: IOS_STORE_LIVE,
    iosStoreUrl: iosStoreUrl,
    androidPackage: ANDROID_PACKAGE,
    androidPlayLive: ANDROID_PLAY_LIVE,
    androidStoreUrl: androidStoreUrl,
    marketingUrl: 'https://digish.github.io/project/handsfreejapa/',
    appDownloadPage: 'https://digish.github.io/project/handsfreejapa.html',
  };
})(typeof window !== 'undefined' ? window : globalThis);

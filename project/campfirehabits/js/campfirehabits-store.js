/**
 * Store URLs — keep in sync with habit_ninja `.env` APP_STORE_ID when it changes.
 */
(function (global) {
  'use strict';

  var IOS_APP_ID = '6842404133';
  var IOS_APP_SLUG = 'campfire-habits';
  var ANDROID_PACKAGE = 'com.campfirehabits.app';
  /** Set true when the Play listing is public. */
  var ANDROID_PLAY_LIVE = true;

  var iosStoreUrl =
    'https://apps.apple.com/us/app/' + IOS_APP_SLUG + '/id' + IOS_APP_ID;
  var androidStoreUrl = ANDROID_PLAY_LIVE
    ? 'https://play.google.com/store/apps/details?id=' + ANDROID_PACKAGE
    : '';

  global.CampfireHabitsStore = {
    iosAppId: IOS_APP_ID,
    iosStoreUrl: iosStoreUrl,
    androidPackage: ANDROID_PACKAGE,
    androidPlayLive: ANDROID_PLAY_LIVE,
    androidStoreUrl: androidStoreUrl,
    marketingUrl: 'https://digish.github.io/project/campfirehabits/',
    appDownloadPage: 'https://digish.github.io/project/campfirehabits.html',
  };
})(typeof window !== 'undefined' ? window : globalThis);
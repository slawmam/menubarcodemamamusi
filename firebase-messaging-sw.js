// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBk4Jwz54RPSPE1UHy1xdxrymVo-5k7nWA",
  authDomain: "menubarcode-29e06.firebaseapp.com",
  projectId: "menubarcode-29e06",
  messagingSenderId: "944382904555",
  appId: "1:944382904555:web:a563bf55abe84d8c5016ae"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = payload.notification && payload.notification.title ? payload.notification.title : 'Panggilan Pelayan';
  const body = payload.notification && payload.notification.body ? payload.notification.body : 'Ada panggilan baru';
  const options = {
    body,
    icon: '/logo.png'
  };
  self.registration.showNotification(title, options);
});

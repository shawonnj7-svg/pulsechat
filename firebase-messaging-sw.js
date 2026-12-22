importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAr1GTR7S8wJ3KrQyVKYidOFASpJUjMYuY",
  authDomain: "pluschat-db71d.firebaseapp.com",
  databaseURL: "https://pluschat-db71d-default-rtdb.firebaseio.com",
  projectId: "pluschat-db71d",
  storageBucket: "pluschat-db71d.firebasestorage.app",
  messagingSenderId: "898447714371",
  appId: "1:898447714371:web:50be048e4b9b2a53374cf6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const title = data.title || "PulseChat";
  const body = data.body || "নতুন নোটিফিকেশন";
  const isCall = data.type === "call";

  const options = {
    body: body,
    icon: "/icon.svg",
    badge: "/icon.svg",
    tag: isCall ? "incoming-call" : "new-message",
    renotify: true,
    requireInteraction: isCall,
    vibrate: isCall ? [500, 200, 500, 200, 500] : [200, 100, 200],
    data: { url: "/" }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/");
    })
  );
});

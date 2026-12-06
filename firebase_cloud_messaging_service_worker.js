// Import Firebase Scripts untuk Service Worker (Compat)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Konfigurasi Firebase User
firebase.initializeApp({
    apiKey: "AIzaSyBJCsaJB06WfKLBadc6yYwTmrafBLWzpzo",
    authDomain: "mie-jebew-teh-encuy.firebaseapp.com",
    projectId: "mie-jebew-teh-encuy",
    storageBucket: "mie-jebew-teh-encuy.firebasestorage.app",
    messagingSenderId: "289526106684",
    appId: "1:289526106684:web:adb3cbab312ca5f6d8d139",
    measurementId: "G-VW7H2NEQW6"
});

const messaging = firebase.messaging();

// Menangani notifikasi saat browser/tab ditutup (Background Message)
messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification?.title || 'WA HABZ - Pesan Baru';
    const notificationOptions = {
        body: payload.notification?.body || 'Anda mendapatkan pesan baru di WA HABZ.',
        icon: payload.notification?.icon || 'https://ui-avatars.com/api/?name=WA+Habz&background=25D366&color=fff&size=192',
        badge: 'https://ui-avatars.com/api/?name=WA&background=128C7E&color=fff&size=96',
        vibrate: [200, 100, 200],
        data: {
            url: self.location.origin
        }
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});

// Buka kembali aplikasi WA HABZ ketika notifikasi diklik
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('./index.html');
            }
        })
    );
});
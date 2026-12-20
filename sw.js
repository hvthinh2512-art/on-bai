/* Để trình duyệt cho phép "Thêm vào màn hình chính". Không lưu tạm gì: luôn lấy bản mới qua mạng. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.mode === 'navigate') e.respondWith(fetch(e.request)); });

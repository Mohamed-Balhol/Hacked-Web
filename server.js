const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('اتصال جديد رُصد...');

    // استقبال الأوامر من لابتوب الطلاب وإرسالها للجوالات
socket.on('admin-command', (data) => {
    // إرسال البيانات لكل الجوالات المتصلة
    io.emit('execute-command', data); 
});
    // استقبال بث الكاميرا من الجوال وعرضه في صفحة التحكم
    socket.on('camera-stream', (frame) => {
        socket.broadcast.emit('display-stream', frame);
    });
});
io.on('connection', (socket) => {
    // إرسال تحديث للكل بعدد المتصلين
    io.emit('update-count', io.engine.clientsCount);

    socket.on('disconnect', () => {
        io.emit('update-count', io.engine.clientsCount);
    });
});

const PORT = 3000;
http.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Is Runing Now Go to Browser http://localhost:${PORT}/admin.html`);
});
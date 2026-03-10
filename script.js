const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const cameraBtn = document.getElementById('cameraBtn');

cameraBtn.addEventListener('click', async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.createElement('video');
    video.srcObject = stream;
    video.play();
    video.onloadedmetadata = () => { drawLoop(video); };
});

function drawLoop(video) {
    // 1. Рисуем чистый кадр с камеры
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // 2. Получаем доступ к данным всех пикселей
    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let data = imageData.data;

    // 3. ПРОВЕРЯЕМ СОСТОЯНИЕ КНОПОК
    if (document.getElementById('rgbSplit').checked) {
        // Пример эффекта: сдвиг каналов
        for (let i = 0; i < data.length; i += 4) {
            data[i] = data[i + 20]; // Сдвигаем красный
        }
    }
    
    if (document.getElementById('vhsNoise').checked) {
        // Пример эффекта: шум
        for (let i = 0; i < data.length; i += 4) {
            let noise = (Math.random() - 0.5) * 50;
            data[i] += noise;
        }
    }

    // 4. Отрисовываем обработанные пиксели обратно
    ctx.putImageData(imageData, 0, 0);
    requestAnimationFrame(() => drawLoop(video));
}

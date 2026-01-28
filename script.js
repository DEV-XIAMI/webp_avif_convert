// 获取 DOM 元素
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const imagesSection = document.getElementById('imagesSection');
const imagesGrid = document.getElementById('imagesGrid');
const optionsSection = document.getElementById('optionsSection');
const formatSelect = document.getElementById('formatSelect');
const qualityInput = document.getElementById('qualityInput');
const qualityValue = document.getElementById('qualityValue');
const convertBtn = document.getElementById('convertBtn');
const autoDownload = document.getElementById('autoDownload');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resultsSection = document.getElementById('resultsSection');
const resultsGrid = document.getElementById('resultsGrid');
const resetBtn = document.getElementById('resetBtn');

// 存储图片数据
let images = [];

// 上传区域事件
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

// 处理文件上传
function handleFiles(files) {
    for (let file of files) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                images.push({
                    file: file,
                    data: e.target.result,
                    name: file.name,
                    type: file.type,
                    size: file.size
                });
                displayImages();
            };
            reader.readAsDataURL(file);
        }
    }
}

// 显示上传的图片
function displayImages() {
    imagesGrid.innerHTML = '';
    images.forEach((img, index) => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.innerHTML = `
            <img src="${img.data}" alt="${img.name}" class="image-preview">
            <div class="image-info">
                <div class="image-name" title="${img.name}">${img.name}</div>
                <div class="image-size">${(img.size / 1024).toFixed(2)} KB</div>
                <div class="image-actions">
                    <button class="btn-small btn-delete" onclick="deleteImage(${index})">删除</button>
                </div>
            </div>
        `;
        imagesGrid.appendChild(card);
    });

    // 显示选项和按钮
    if (images.length > 0) {
        imagesSection.style.display = 'block';
        optionsSection.style.display = 'block';
    } else {
        imagesSection.style.display = 'none';
        optionsSection.style.display = 'none';
    }
}

// 删除图片
function deleteImage(index) {
    images.splice(index, 1);
    displayImages();
}

// 质量滑块事件
qualityInput.addEventListener('input', (e) => {
    qualityValue.textContent = e.target.value;
});

// 转换图片
convertBtn.addEventListener('click', convertImages);

async function convertImages() {
    if (images.length === 0) {
        alert('请先上传图片');
        return;
    }

    const format = formatSelect.value;
    const quality = parseInt(qualityInput.value) / 100;

    // 显示进度条
    progressSection.style.display = 'block';
    resultsSection.style.display = 'none';
    convertBtn.disabled = true;

    const results = [];

    for (let i = 0; i < images.length; i++) {
        const img = images[i];
        
        // 更新进度
        const progress = Math.round(((i + 1) / images.length) * 100);
        progressFill.style.width = progress + '%';
        progressText.textContent = `正在转换... ${i + 1}/${images.length}`;

        try {
            // 使用 canvas 转换图片
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const image = new Image();
            
            image.onload = () => {
                canvas.width = image.width;
                canvas.height = image.height;
                ctx.drawImage(image, 0, 0);

                // 转换格式
                const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
                const convertedData = canvas.toDataURL(mimeType, quality);
                
                // 生成新的文件名
                const originalName = img.name.substring(0, img.name.lastIndexOf('.'));
                const newFileName = `${originalName}.${format}`;

                results.push({
                    name: newFileName,
                    data: convertedData,
                    originalSize: img.size,
                    format: format
                });

                // 最后一张图片完成
                if (results.length === images.length) {
                    displayResults(results, format);
                    convertBtn.disabled = false;
                }
            };

            image.src = img.data;
        } catch (error) {
            console.error('转换失败:', error);
            alert(`转换 ${img.name} 失败: ${error.message}`);
            convertBtn.disabled = false;
            return;
        }
    }
}

// 显示转换结果
function displayResults(results, format) {
    progressSection.style.display = 'none';
    resultsSection.style.display = 'block';
    resultsGrid.innerHTML = '';

    results.forEach((result, index) => {
        const card = document.createElement('div');
        card.className = 'result-card';
        
        // 计算新的文件大小（估算）
        const newSize = Math.round(result.data.length * 3 / 4 / 1024);

        card.innerHTML = `
            <img src="${result.data}" alt="${result.name}" class="result-preview">
            <div class="result-info">
                <div class="result-name" title="${result.name}">${result.name}</div>
                <div class="result-details">
                    原大小: ${(result.originalSize / 1024).toFixed(2)} KB<br>
                    转换后: ${newSize} KB<br>
                    格式: ${format.toUpperCase()}
                </div>
                <div class="result-success">已转换</div>
                <button class="result-download-btn" onclick="downloadImage('${result.name}', '${result.data}')">
                    下载
                </button>
            </div>
        `;
        resultsGrid.appendChild(card);

        // 自动下载
        if (autoDownload.checked) {
            downloadImage(result.name, result.data);
        }
    });
}

// 下载图片
function downloadImage(filename, dataUrl) {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 重置
resetBtn.addEventListener('click', () => {
    images = [];
    imagesGrid.innerHTML = '';
    resultsGrid.innerHTML = '';
    imagesSection.style.display = 'none';
    optionsSection.style.display = 'none';
    resultsSection.style.display = 'none';
    progressSection.style.display = 'none';
    fileInput.value = '';
    dropZone.classList.remove('dragover');
});

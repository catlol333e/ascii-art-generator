const textInput = document.getElementById('text-input');
const generateBtn = document.getElementById('generate-btn');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copy-btn');
const langSelect = document.getElementById('lang');

// Переводы
const translations = {
    ru: {
        title: 'ASCII Art Generator',
        subtitle: 'Введите текст — получите ASCII-арт (поддерживает все языки)',
        placeholder: 'Введите слово...',
        generate: 'Сгенерировать',
        copy: 'Скопировать'
    },
    en: {
        title: 'ASCII Art Generator',
        subtitle: 'Enter text — get ASCII art (supports all languages)',
        placeholder: 'Enter a word...',
        generate: 'Generate',
        copy: 'Copy'
    },
    es: {
        title: 'Generador de Arte ASCII',
        subtitle: 'Introduce texto — obtén arte ASCII (soporta todos los idiomas)',
        placeholder: 'Introduce una palabra...',
        generate: 'Generar',
        copy: 'Copiar'
    }
};

let currentLang = localStorage.getItem('lang') || 'ru';

function t(key) {
    return translations[currentLang][key] || key;
}

function applyLang() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (el.tagName === 'TITLE') document.title = t(key);
        else el.textContent = t(key);
    });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = t(el.dataset.i18nPlaceholder);
        });
        langSelect.value = currentLang;
}

langSelect.addEventListener('change', () => {
    currentLang = langSelect.value;
    localStorage.setItem('lang', currentLang);
    applyLang();
});

// ---- Генерация через canvas ----
function generate() {
    const text = textInput.value.trim();
    if (!text) {
        output.textContent = '';
        copyBtn.classList.add('hidden');
        return;
    }

    // Параметры рендера
    const fontSize = 16;
    const fontFamily = 'Arial, Noto Sans, sans-serif'; // системный шрифт с поддержкой многих языков
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.font = `${fontSize}px ${fontFamily}`;

    // Измеряем ширину текста
    const metrics = ctx.measureText(text);
    const width = Math.ceil(metrics.width) + 4;
    const height = fontSize + 6;
    canvas.width = width;
    canvas.height = height;

    // Рисуем текст (белым на чёрном)
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#fff';
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.textBaseline = 'top';
    ctx.fillText(text, 2, 2);

    // Читаем пиксели
    const imageData = ctx.getImageData(0, 0, width, height).data;

    // Преобразуем в ASCII
    const rows = [];
    for (let y = 0; y < height; y++) {
        let row = '';
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const brightness = (imageData[idx] + imageData[idx + 1] + imageData[idx + 2]) / 3;
            row += brightness > 128 ? '#' : ' ';
        }
        rows.push(row);
    }

    output.textContent = rows.join('\n');
    copyBtn.classList.remove('hidden');
}

generateBtn.addEventListener('click', generate);
textInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generate();
});

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(output.textContent);
    const old = copyBtn.textContent;
    copyBtn.textContent = t('copy') + ' ✓';
    setTimeout(() => copyBtn.textContent = old, 1000);
});

// Старт
applyLang();

const pName = document.getElementById('pName');
const pTitle = document.getElementById('pTitle');
const pBio = document.getElementById('pBio');
const pTheme = document.getElementById('pTheme');
const previewFrame = document.getElementById('previewFrame');
const downloadBtn = document.getElementById('downloadBtn');

document.addEventListener('DOMContentLoaded', () => {
    [pName, pTitle, pBio, pTheme].forEach(el => el.addEventListener('input', updatePreview));
    downloadBtn.addEventListener('click', downloadHTML);
    updatePreview();
});

function getThemeStyles(theme) {
    if (theme === 'indigo') {
        return { bg: '#f1f5f9', primary: '#3b82f6', text: '#1e293b', font: 'sans-serif' };
    } else if (theme === 'cyber') {
        return { bg: '#0b0f19', primary: '#f97316', text: '#f3f4f6', font: 'monospace' };
    } else {
        return { bg: '#fafaf9', primary: '#10b981', text: '#292524', font: 'sans-serif' };
    }
}

function generateHTML() {
    const t = getThemeStyles(pTheme.value);
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\${pName.value} - Portfolio</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { background-color: \${t.bg}; color: \${t.text}; font-family: \${t.font}; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .hero-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(0,0,0,0.1); border-radius: 20px; box-shadow: 0 8px 30px rgba(0,0,0,0.05); padding: 40px; text-align: center; max-width: 500px; }
        .primary-color { color: \${t.primary}; }
        .btn-custom { background-color: \${t.primary}; border: none; color: white; border-radius: 8px; padding: 8px 20px; }
    </style>
</head>
<body>
    <div class="hero-card">
        <h1 class="fw-bold mb-2 primary-color">\${pName.value}</h1>
        <h4 class="mb-4">\${pTitle.value}</h4>
        <p class="text-secondary leading-relaxed mb-4">\${pBio.value}</p>
        <button class="btn-custom">Get In Touch</button>
    </div>
</body>
</html>`;
}

function updatePreview() {
    const srcDoc = generateHTML();
    previewFrame.srcdoc = srcDoc;
}

function downloadHTML() {
    const blob = new Blob([generateHTML()], { type: 'text/html;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `index.html`;
    link.click();
}
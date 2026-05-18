const root = document.documentElement;

const codeSnippet = document.getElementById('code-snippet');
const btnCopy = document.getElementById('btn-copy-code');
const btnRandom = document.getElementById('btn-randomize');
const ambientGlow = document.getElementById('ambient-glow');

const sliders = {
  blur: document.getElementById('input-blur'),
  opacity: document.getElementById('input-opacity'),
  shadow: document.getElementById('input-shadow'),
  shadowOpacity: document.getElementById('input-shadow-op'),
  border: document.getElementById('input-border')
};

const labels = {
  blur: document.getElementById('val-blur'),
  opacity: document.getElementById('val-opacity'),
  shadow: document.getElementById('val-shadow'),
  shadowOpacity: document.getElementById('val-shadow-op'),
  border: document.getElementById('val-border')
};

function updateStyles() {
  const blur = sliders.blur.value;
  const opacity = (sliders.opacity.value / 100).toFixed(2);
  const shadow = sliders.shadow.value;
  const shadowOpacity = (sliders.shadowOpacity.value / 100).toFixed(2);
  const border = (sliders.border.value / 100).toFixed(2);

  root.style.setProperty('--glass-blur', `${blur}px`);
  root.style.setProperty('--glass-opacity', opacity);
  root.style.setProperty('--shadow-blur', `${shadow}px`);
  root.style.setProperty('--shadow-opacity', shadowOpacity);
  root.style.setProperty('--border-opacity', border);

  labels.blur.textContent = `${blur}px`;
  labels.opacity.textContent = opacity;
  labels.shadow.textContent = `${shadow}px`;
  labels.shadowOpacity.textContent = shadowOpacity;
  labels.border.textContent = border;

  const generatedCSS = `
background: rgba(255, 255, 255, ${opacity});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: 1px solid rgba(255, 255, 255, ${border});
box-shadow: 0 8px ${shadow}px rgba(0, 0, 0, ${shadowOpacity});
  `.trim();

  codeSnippet.innerHTML = generatedCSS
    .replaceAll('background:', '<span class="css-property">background:</span>')
    .replaceAll('backdrop-filter:', '<span class="css-property">backdrop-filter:</span>')
    .replaceAll('-webkit-backdrop-filter:', '<span class="css-property">-webkit-backdrop-filter:</span>')
    .replaceAll('border:', '<span class="css-property">border:</span>')
    .replaceAll('box-shadow:', '<span class="css-property">box-shadow:</span>')
    .replaceAll(
      /rgba\([^\)]*\)|blur\([^\)]*\)|\d+px/g,
      match => `<span class="css-value">${match}</span>`
    );
}

Object.values(sliders).forEach(slider => {
  slider.addEventListener('input', updateStyles);
});

btnCopy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(codeSnippet.innerText);

    const originalText = btnCopy.textContent;

    btnCopy.textContent = 'Copied!';
    btnCopy.style.background = '#22c55e';

    setTimeout(() => {
      btnCopy.textContent = originalText;
      btnCopy.style.background = 'var(--accent)';
    }, 1400);

  } catch (error) {
    console.error('Clipboard error:', error);
  }
});

btnRandom.addEventListener('click', () => {
  sliders.blur.value = random(5, 40);
  sliders.opacity.value = random(10, 40);
  sliders.shadow.value = random(10, 60);
  sliders.shadowOpacity.value = random(10, 50);
  sliders.border.value = random(10, 50);

  updateStyles();
});

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.addEventListener('mousemove', event => {
  ambientGlow.style.left = `${event.clientX}px`;
  ambientGlow.style.top = `${event.clientY}px`;
});

updateStyles();
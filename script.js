const introScreen = document.getElementById('introScreen');
const mainScreen = document.getElementById('mainScreen');
const startBtn = document.getElementById('startBtn');

startBtn.addEventListener('click', () => {
  introScreen.classList.add('hide');
  mainScreen.classList.remove('hide');
  document.getElementById('peso').focus();
});

function calcularIMC(peso, altura){
  peso = Number(String(peso).replace(",", "."));
  altura = Number(String(altura).replace(",", "."));
  if (!peso || !altura) return NaN;
  const imc = peso / (altura * altura);
  return Math.round(imc * 10) / 10;
}

function interpretar(imc) {
  if (isNaN(imc)) return { cat: '-', color: 'rgba(255,255,255,0.5)', pct: 0 };

  if (imc < 18.5) return { cat: 'Abaixo do peso', color: '#60A5FA', pct: 15 };
  if (imc < 25) return { cat: 'Peso normal', color: '#10B981', pct: 35 };
  if (imc < 30) return { cat: 'Sobrepeso', color: '#F59E0B', pct: 55 };
  if (imc < 35) return { cat: 'Obesidade grau I', color: '#F97316', pct: 70 };
  if (imc < 40) return { cat: 'Obesidade grau II', color: '#DC2626', pct: 85 };
  return { cat: 'Obesidade grau III', color: '#7F1D1D', pct: 100 };
}


const pesoEl = document.getElementById('peso');
const alturaEl = document.getElementById('altura');
const calcBtn = document.getElementById('calcBtn');
const resetBtn = document.getElementById('resetBtn');
const resultEl = document.getElementById('result');
const bmiValueEl = document.getElementById('bmiValue');
const bmiCatEl = document.getElementById('bmiCat');
const fillEl = document.getElementById('fill');

calcBtn.addEventListener('click', () => {
  const peso = pesoEl.value;
  const altura = alturaEl.value;
  const imc = calcularIMC(peso, altura);
  if (isNaN(imc)) {
    alert('Por favor, insira peso e altura válidos.');
    return;
  }
  const info = interpretar(imc);
  bmiValueEl.textContent = imc.toFixed(1);
  bmiCatEl.textContent = info.cat;
  fillEl.style.width = info.pct + '%';
  fillEl.style.background = 'linear-gradient(90deg,'+info.color+', #3b82f6)';
  resultEl.style.display = 'block';
});

resetBtn.addEventListener('click', () => {
  pesoEl.value = '';
  alturaEl.value = '';
  resultEl.style.display = 'none';
  fillEl.style.width = '0%';
  pesoEl.focus();
});

// Enter para navegar
pesoEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    alturaEl.focus();
  }
});

alturaEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    calcBtn.click();
  }
});

// Auto ponto e vírgula no campo de altura
alturaEl.addEventListener('input', function (e) {
  let valor = e.target.value;

  if (valor.length === 1 && !valor.includes(".")) {
    e.target.value = valor + ".";
    valor = e.target.value;
  }

  if (valor.includes(",")) {
    e.target.value = valor.replace(",", ".");
  }
});

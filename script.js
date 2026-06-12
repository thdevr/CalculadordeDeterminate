function switchTab(type) {
    document.querySelectorAll('.matrix-container').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('resultBox').style.display = 'none';

    if(type === 2) {
        document.getElementById('m2x2').classList.add('active');
        document.getElementById('btnTab2').classList.add('active');
    } else {
        document.getElementById('m3x3').classList.add('active');
        document.getElementById('btnTab3').classList.add('active');
    }
}

function exibirResultado(det) {
    const resultBox = document.getElementById('resultBox');
    const resDet = document.getElementById('resDet');
    const resStatus = document.getElementById('resStatus');

    resultBox.style.display = 'block';
    resDet.innerText = `Determinante = ${det}`;

    if (det === 0) {
        resStatus.innerText = "Sistema Possível Indeterminado (SPI) ou Impossível (SI).";
        resStatus.className = "result-status status-spi-si";
    } else {
        resStatus.innerText = "Sistema Possível Determinado (SPD).";
        resStatus.className = "result-status status-spd";
    }
}

function calcular2x2() {
    const a = parseFloat(document.getElementById('m2_a').value) || 0;
    const b = parseFloat(document.getElementById('m2_b').value) || 0;
    const c = parseFloat(document.getElementById('m2_c').value) || 0;
    const d = parseFloat(document.getElementById('m2_d').value) || 0;

    const determinante = (a * d) - (b * c);
    exibirResultado(determinante);
}

function calcular3x3() {
    const a = parseFloat(document.getElementById('m3_a').value) || 0;
    const b = parseFloat(document.getElementById('m3_b').value) || 0;
    const c = parseFloat(document.getElementById('m3_c').value) || 0;
    const d = parseFloat(document.getElementById('m3_d').value) || 0;
    const e = parseFloat(document.getElementById('m3_e').value) || 0;
    const f = parseFloat(document.getElementById('m3_f').value) || 0;
    const g = parseFloat(document.getElementById('m3_g').value) || 0;
    const h = parseFloat(document.getElementById('m3_h').value) || 0;
    const i = parseFloat(document.getElementById('m3_i').value) || 0;

    const determinante = (
        (a * e * i) + 
        (b * f * g) + 
        (c * d * h) - 
        (c * e * g) - 
        (a * f * h) - 
        (b * d * i)
    );
    exibirResultado(determinante);
}

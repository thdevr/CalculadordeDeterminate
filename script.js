function gerarMatriz() {
    const size = parseInt(document.getElementById("matrixSize").value);
    const container = document.getElementById("matrixContainer");

    container.innerHTML = "";
    
    // Configura o grid para ter: colunas de coeficientes + barra divisória + coluna extra
    container.style.gridTemplateColumns = `repeat(${size}, 1fr) auto 1fr`;

    for (let i = 0; i < size; i++) {
        // 1. Inputs para os coeficientes das incógnitas
        for (let j = 0; j < size; j++) {
            const input = document.createElement("input");
            input.type = "number";
            input.className = "matrix-cell coef-cell";
            input.placeholder = "0";
            input.step = "any";
            container.appendChild(input);
        }

        // 2. Elemento visual divisor da igualdade (=)
        const divider = document.createElement("div");
        divider.className = "matrix-divider";
        divider.innerText = "|";
        container.appendChild(divider);

        // 3. Input para a coluna extra (Termo Independente)
        const termInput = document.createElement("input");
        termInput.type = "number";
        termInput.className = "matrix-cell term-cell";
        termInput.placeholder = "=";
        termInput.step = "any";
        container.appendChild(termInput);
    }
}

// Captura e separa a Matriz A (coeficientes) e o Vetor B (termos independentes)
function getDadosSistema() {
    const size = parseInt(document.getElementById("matrixSize").value);
    const coefInputs = document.querySelectorAll(".coef-cell");
    const termInputs = document.querySelectorAll(".term-cell");

    const matrixA = [];
    const vectorB = [];

    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            row.push(parseFloat(coefInputs[i * size + j].value) || 0);
        }
        matrixA.push(row);
        vectorB.push(parseFloat(termInputs[i].value) || 0);
    }

    return { matrixA, vectorB };
}

// Algoritmo de Eliminação de Gauss para resolver A * X = B
function resolverSistema(A, B) {
    const n = B.length;

    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) { maxRow = k; }
        }

        // Troca de linhas para evitar divisão por zero
        let temp = A[i]; A[i] = A[maxRow]; A[maxRow] = temp;
        let t = B[i]; B[i] = B[maxRow]; B[maxRow] = t;

        // Se o pivô for zero, o determinante é zero (sistema sem solução única)
        if (Math.abs(A[i][i]) < 1e-12) return null;

        for (let k = i + 1; k < n; k++) {
            let factor = A[k][i] / A[i][i];
            B[k] -= factor * B[i];
            for (let j = i; j < n; j++) { A[k][j] -= factor * A[i][j]; }
        }
    }

    // Substituição para trás
    const X = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let sum = 0;
        for (let j = i + 1; j < n; j++) { sum += A[i][j] * X[j]; }
        X[i] = (B[i] - sum) / A[i][i];
    }
    return X;
}

function calcular() {
    const { matrixA, vectorB } = getDadosSistema();
    const solucao = resolverSistema(matrixA, vectorB);
    exibirResultado(solucao);
}

function exibirResultado(solucao) {
    const resultBox = document.getElementById("resultBox");
    const resDet = document.getElementById("resDet");
    const resStatus = document.getElementById("resStatus");

    resultBox.style.display = "block";

    if (!solucao) {
        resDet.innerText = "Sem Solução Única";
        resStatus.innerText = "O sistema não possui solução (Determinante = 0 ou Impossível)";
        resStatus.style.background = "#e67e22";
    } else {
        // Formata as saídas X1, X2, X3...
        let htmlResult = "";
        solucao.forEach((val, idx) => {
            htmlResult += `X<sub>${idx + 1}</sub> = ${val.toFixed(4)}<br>`;
        });
        
        resDet.innerHTML = htmlResult;
        resStatus.innerText = "Sistema Resolvido com Sucesso!";
        resStatus.style.background = "#2ecc71";
    }
}

window.onload = gerarMatriz;

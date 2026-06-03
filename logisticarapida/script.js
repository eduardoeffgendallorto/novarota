const formCotacao = document.getElementById('form-cotacao');

if (formCotacao) {
    formCotacao.addEventListener('submit', function (event) {
        event.preventDefault();
        const peso = parseFloat(document.getElementById('peso').value);
        const distancia = parseFloat(document.getElementById('distancia').value);
        const taxaFixa = 50.00;
        const valorTotal = taxaFixa + (peso * 1.50) + (distancia * 0.80);
        const divResultado = document.getElementById('resultado-cotacao');
        const textoValor = document.getElementById('valor-final');
        const valorFormatado = valorTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        textoValor.innerText = `Valor Estimado: ${valorFormatado}`;
        divResultado.style.display = 'block';
    });
}

const btnTema = document.getElementById('btn-tema');
const htmlElement = document.documentElement;


const secoesLight = document.querySelectorAll('.bg-light');
const caixasWhite = document.querySelectorAll('.bg-white');

if (btnTema) {
    btnTema.addEventListener('click', function () {
        const temaAtual = htmlElement.getAttribute('data-bs-theme');

        if (temaAtual === 'dark') {
            htmlElement.removeAttribute('data-bs-theme');
            btnTema.innerHTML = '🌙 Tema Escuro';

            secoesLight.forEach(secao => {
                secao.classList.remove('bg-dark', 'text-white', 'border-secondary');
                secao.classList.add('bg-light');
            });
            caixasWhite.forEach(caixa => {
                caixa.classList.remove('bg-dark', 'text-white', 'border-secondary');
                caixa.classList.add('bg-white');
            });

        } else {

            htmlElement.setAttribute('data-bs-theme', 'dark');
            btnTema.innerHTML = '☀️ Tema Claro';

            secoesLight.forEach(secao => {
                secao.classList.remove('bg-light');
                secao.classList.add('bg-dark', 'text-white', 'border-secondary');
            });
            caixasWhite.forEach(caixa => {
                caixa.classList.remove('bg-white');
                caixa.classList.add('bg-dark', 'text-white', 'border-secondary');
            });
        }
    });
}
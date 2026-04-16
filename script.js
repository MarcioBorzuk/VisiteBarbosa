// Função para atualizar o contador de visitas
function atualizarContador() {
    // Busca o valor atual no armazenamento local do navegador
    let visitas = localStorage.getItem('visitas_colegio');

    if (visitas) {
        // Se já existe, soma +1
        visitas = parseInt(visitas) + 1;
    } else {
        // Se é a primeira vez, começa em 1
        visitas = 1;
    }

    // Salva o novo valor
    localStorage.setItem('visitas_colegio', visitas);

    // Exibe no HTML
    document.getElementById('contador').innerText = visitas;
}

// Executa a função assim que a página carrega
window.onload = atualizarContador;
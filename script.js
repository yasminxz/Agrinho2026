function mostrarInfo(tecnologia) {
    // Seleciona o elemento de texto no HTML
    const textoPainel = document.getElementById("texto-info");
    
    // Objeto contendo as informações de cada tecnologia
    const informacoes = {
        drones: "<strong>Drones e Satélites:</strong> Monitoram a saúde das plantações do alto, identificando pragas, falhas no plantio e áreas secas em tempo real.",
        ia: "<strong>Inteligência Artificial:</strong> Analisa bilhões de dados sobre o clima e o solo para prever a melhor época de plantar e colher, evitando desperdícios.",
        iot: "<strong>Sensores IoT (Internet das Coisas):</strong> Instalados no solo ou nas máquinas, medem a umidade e os nutrientes da terra, ligando a irrigação só quando necessário."
    };

    // Altera o texto baseado na tecnologia clicada
    if (informacoes[tecnologia]) {
        textoPainel.innerHTML = informacoes[tecnologia];
    } else {
        textoPainel.innerHTML = "Selecione uma tecnologia acima para ver os detalhes.";
    }
}
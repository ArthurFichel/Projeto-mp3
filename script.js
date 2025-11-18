// Função para alternar a visualização das telas
function mostrarEcopontos() {
    document.getElementById('lista-ecopontos').classList.remove('hidden');
    document.getElementById('form-coleta').classList.add('hidden');
}

function mostrarFormulario() {
    document.getElementById('form-coleta').classList.remove('hidden');
    document.getElementById('lista-ecopontos').classList.add('hidden');
}

// Lógica de envio do formulário de agendamento
document.getElementById('formAgendamento').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita recarregar a página

    // Captura os dados digitados pelo morador
    let nomeUsuario = document.getElementById('nome').value;
    let tipoLixo = document.getElementById('lixo').value;

    // Simulação de envio para o banco de dados do MP3
    console.log("Novo agendamento recebido:");
    console.log("Morador:", nomeUsuario);
    console.log("Resíduo:", tipoLixo);

    // Feedback visual para o usuário (Humanização)
    alert("Obrigado, " + nomeUsuario + "! O MP3 recebeu seu pedido. Em breve passaremos aí.");
    
    // Limpa o formulário
    this.reset();
});
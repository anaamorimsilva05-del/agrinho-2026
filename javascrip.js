// 1. ROLAGEM SUAVE AO CLICAR NOS LINKS DO MENU
document.querySelectorAll('.nav-links a, #btn-conhecer').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Impede o pulo seco tradicional
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Faz a tela deslizar suavemente até a seção desejada
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 2. INTERAÇÃO DOS BOTÕES DE PLANOS (CHAMADA DIRETA PARA O WHATSAPP DA ANA)
document.querySelectorAll('.btn-card').forEach(botao => {
    botao.addEventListener('click', function(e) {
        e.preventDefault(); // Impede que a página recarregue
        
        const nomeDoPlano = this.getAttribute('data-plano');
        const seuNumero = "554499871544"; // Seu número configurado
        
        // Texto automático baseado no plano clicado
        const mensagem = encodeURIComponent(`Olá Ana! Gostaria de saber mais informações sobre o ${nomeDoPlano} do site Agro Forte e Sustentável.`);
        
        // Abre o link do WhatsApp com a mensagem pronta
        window.open(`https://wa.me{seuNumero}?text=${mensagem}`, '_blank');
    });
});

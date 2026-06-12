// Aguarda o carregamento completo do DOM para iniciar as funções
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efeito de scroll no cabeçalho (Header muda de cor ao rolar)
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('rolamento');
        } else {
            header.classList.remove('rolamento');
        }
    });

    // 2. Animação de surgimento dos Cards (Intersection Observer)
    const cards = document.querySelectorAll('.pilar-card');
    
    const opçõesObserver = {
        root: null, // usa a viewport do navegador
        threshold: 0.1, // dispara quando 10% do card aparece na tela
        rootMargin: "0px 0px -50px 0px"
    };

    const aparecerAoRolar = new IntersectionObserver((entradas, aparecerAoRolar) => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) {
                return;
            } else {
                entrada.target.classList.add('visivel');
                aparecerAoRolar.unobserve(entrada.target); // Para de observar após animar
            }
        });
    }, opçõesObserver);

    cards.forEach(card => {
        aparecerAoRolar.observe(card);
    });

    // 3. Link Ativo no Menu de acordo com a seção visível
    const secoes = document.querySelectorAll('section, main');
    const linksNav = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let atual = '';
        
        secoes.forEach(secao => {
            const secaoTop = secao.offsetTop;
            const secaoHeight = secao.clientHeight;
            if (pageYOffset >= (secaoTop - 150)) {
                atual = secao.getAttribute('id');
            }
        });

        linksNav.forEach(link => {
            link.classList.remove('ativo');
            if (link.getAttribute('href').includes(atual)) {
                link.classList.add('ativo');
            }
        });
    });
});
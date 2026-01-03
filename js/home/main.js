document.addEventListener('DOMContentLoaded', () => {
    
    // === 1. MENU MOBILE (ABRIR/FECHAR + ANIMAÇÃO DO BOTÃO) ===
    const mobileBtn = document.querySelector('.mobile-btn');
    const navWrapper = document.querySelector('.nav-wrapper');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Alterna o estado do menu (Aparecer/Sumir)
            navWrapper.classList.toggle('active');
            
            // Alterna o estado do botão (Faz a animação das barrinhas virarem X)
            mobileBtn.classList.toggle('active');

            // Trava ou Destrava o scroll da página
            if (navWrapper.classList.contains('active')) {
                document.body.style.overflow = 'hidden'; 
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }

    // === 2. DROPDOWN MOBILE (EFEITO SANFONA) ===
    // Seleciona as setinhas dentro dos links
    const dropdownArrows = document.querySelectorAll('.nav-link .arrow');

    dropdownArrows.forEach(arrow => {
        // Pega o link pai da setinha
        const link = arrow.parentElement;
        
        link.addEventListener('click', (e) => {
            // Só ativa o clique se estiver em tela de celular/tablet
            if (window.innerWidth <= 992) {
                e.preventDefault(); // Impede o link de navegar
                
                // Pega o item da lista (li) e o menu dropdown
                const navItem = link.parentElement;
                const dropdown = navItem.querySelector('.dropdown');

                // Abre/Fecha o dropdown específico
                if (dropdown) {
                    dropdown.classList.toggle('show');
                    navItem.classList.toggle('dropdown-open'); // Para girar a setinha
                }
            }
        });
    });

    // === 3. FECHAR MENU AO CLICAR NOS BOTÕES ===
    // Função para resetar tudo ao original
    const closeMenu = () => {
        if (navWrapper && mobileBtn) {
            navWrapper.classList.remove('active');
            mobileBtn.classList.remove('active'); // O X volta a ser 3 risquinhos
            document.body.style.overflow = 'auto';
        }
    };

    // Aplica essa função nos botões de ação ("Área do Cliente", "Iniciar Projeto")
    const actionBtns = document.querySelectorAll('.header-actions .btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', closeMenu);
    });
});


 // Script simples para sincronizar o scroll do carrossel com as bolinhas
    const carousel = document.getElementById('statsCarousel');
    const dots = document.querySelectorAll('.carousel-indicators .dot');

    if(carousel){
        carousel.addEventListener('scroll', () => {
            const scrollLeft = carousel.scrollLeft;
            const cardWidth = carousel.querySelector('.perf-stat-card').offsetWidth + 16; // Largura + Gap
            
            // Calcula qual card está mais visível (0, 1 ou 2)
            const activeIndex = Math.round(scrollLeft / cardWidth);

            dots.forEach((dot, index) => {
                if (index === activeIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        });
    }
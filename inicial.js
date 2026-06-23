

// ==========================================
// 6. MENU HAMBURGUER
// ==========================================

const btnHamburguer = document.getElementById('btn-hamburguer');
const menuLista     = document.getElementById('menu-lista');
const overlayMenu   = document.getElementById('overlay-menu');

function abrirMenuMobile() {
    menuLista.classList.add('menu-ativo');
    overlayMenu.classList.add('ativo');
    btnHamburguer.setAttribute('aria-expanded', 'true');
}

function fecharMenuMobile() {
    menuLista.classList.remove('menu-ativo');
    overlayMenu.classList.remove('ativo');
    btnHamburguer.setAttribute('aria-expanded', 'false');
}

btnHamburguer?.addEventListener('click', () => {
    const estaAberto = menuLista.classList.contains('menu-ativo');
    estaAberto ? fecharMenuMobile() : abrirMenuMobile();
});

// Fechar ao clicar no overlay (fundo escuro)
overlayMenu?.addEventListener('click', fecharMenuMobile);

// ==========================================
// 7. DROPDOWN MOBILE
// ==========================================

const btnMateriais  = document.getElementById('btn-materiais');
const menuDropdown  = document.querySelector('.menu-dropdown');

if (btnMateriais) {
    btnMateriais.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            menuDropdown.classList.toggle('aberto');
        }
    });
}

// ==========================================
// 7. MARCAR LINK ATIVO
// ==========================================

const links    = document.querySelectorAll("nav ul li a");
const urlAtual = window.location.pathname;

links.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href !== "/" && urlAtual.includes(href)) {
        link.classList.add("ativo");
    }
});

// ==========================================
// 9. BOTÃO DE JOGOS
// ==========================================

document.getElementById('btn-jogos')?.addEventListener('click', function () {
    window.location.href = '/HTML/jogos.html';
});




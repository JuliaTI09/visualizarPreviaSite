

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



let cidadeAtual = "";
let totalFotos = 0;
let indice = 1;

const modal =
document.getElementById("modal");

const imagem =
document.getElementById("imagemAtual");

const contador =
document.getElementById("contador");

const titulo =
document.getElementById("tituloCidade");


function abrirGaleria(cidade, quantidade){

    cidadeAtual = cidade;

    totalFotos = quantidade;

    indice = 1;

    atualizarImagem();

    titulo.innerText = cidade;

    modal.style.display = "flex";
}


function atualizarImagem(){

    imagem.src =
    `/IMG/${cidadeAtual}${indice}.png`;

    contador.innerText =
    `Foto ${indice} de ${totalFotos}`;
}


function mudarImagem(direcao){

    indice += direcao;

    if(indice < 1){

        indice = totalFotos;
    }

    if(indice > totalFotos){

        indice = 1;
    }

    atualizarImagem();
}


function fecharGaleria(){

    modal.style.display = "none";
}


modal.addEventListener("click", function(e){

    if(e.target === modal){

        fecharGaleria();
    }
});


document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        fecharGaleria();
    }

    if(e.key === "ArrowRight"){

        mudarImagem(1);
    }

    if(e.key === "ArrowLeft"){

        mudarImagem(-1);
    }
});
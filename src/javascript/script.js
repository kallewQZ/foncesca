document.getElementById('open_btn').addEventListener('click', function () {
    document.getElementById('sidebar').classList.toggle('open-sidebar');
});
// ==========================
// MODAL DE IMAGENS
// ==========================
function openModalFromCard(clickedImage) {
    const card = clickedImage.closest('.card');
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalMainImage");
    const thumbsContainer = document.getElementById("modalThumbs");
    const modalApresentacao = modal.querySelector('.apresentacao');

    // Mostra o modal
    modal.style.display = "flex";

    // Atualiza a imagem principal do modal
    modalImg.src = clickedImage.src;

    // Limpa miniaturas anteriores
    thumbsContainer.innerHTML = "";

    // Adiciona as miniaturas do carrossel do card
    const thumbs = card.querySelectorAll('.carousel img');
    thumbs.forEach(img => {
        const thumb = document.createElement("img");
        thumb.src = img.src;
        thumb.alt = "Miniatura Modal";
        thumb.addEventListener("click", () => {
            modalImg.src = img.src;
        });
        thumbsContainer.appendChild(thumb);
    });

    // Atualiza a apresentação com o conteúdo do card clicado
    const apresentacaoDoCard = card.querySelector('.apresentacao.escondida');
    if (apresentacaoDoCard) {
        // Copia o HTML da apresentação do card para dentro do modal
        modalApresentacao.innerHTML = apresentacaoDoCard.innerHTML;
    } else {
        // Se não tiver, pode colocar um texto padrão ou limpar
        modalApresentacao.innerHTML = "<p>Sem apresentação disponível.</p>";
    }
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}

// Fecha o modal se clicar fora da imagem
window.addEventListener("click", (e) => {
    const modal = document.getElementById("imageModal");
    if (e.target === modal) {
        closeModal();
    }
});

// ==========================
// MENU HAMBÚRGUER / SANDBAR
// ==========================
const sandbarToggle = document.getElementById('sandbar-toggle');
const nav = document.getElementById('main-nav');
const closeNav = document.getElementById('close-nav');

function abrirSandbar() {
    nav.classList.add('show');
    sandbarToggle.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function fecharSandbar() {
    nav.classList.remove('show');
    sandbarToggle.classList.remove('active');
    document.body.style.overflow = 'auto';
}

sandbarToggle?.addEventListener('click', () => {
    nav.classList.contains('show') ? fecharSandbar() : abrirSandbar();
});

closeNav?.addEventListener('click', () => fecharSandbar());

// Fecha o menu ao clicar em um link
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => fecharSandbar());
});

// ==========================
// FUNÇÕES OPCIONAIS (EXEMPLO)
// ==========================
document.addEventListener('DOMContentLoaded', () => {
    if (typeof carregarEstado === "function") carregarEstado();
    if (typeof calcularProgressoInicial === "function") {
        const progresso = calcularProgressoInicial();
        if (typeof desenharGrafico === "function") desenharGrafico(progresso);
        if (typeof atualizarBarraProgresso === "function") atualizarBarraProgresso();
    }
});


document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");
    const toggleButton = document.getElementById("toggleButton");

    // Esconde os dois últimos cards inicialmente
    for (let i = 3; i < cards.length; i++) {
        cards[i].classList.add("hidden");
    }

    let expanded = false;

    toggleButton.addEventListener("click", function () {
        expanded = !expanded;

        for (let i = 3; i < cards.length; i++) {
            if (expanded) {
                cards[i].classList.remove("hidden");
            } else {
                cards[i].classList.add("hidden");
            }
        }

        toggleButton.textContent = expanded ? "Mostrar menos" : "Mostrar mais";
    });
});


const track = document.querySelector('.carousell-track');
const items = document.querySelectorAll('.carousell-item');
const prevButton = document.querySelector('.carousell-prev');
const nextButton = document.querySelector('.carousell-next');
let currentIndex = 0;

function goToSlide(index) {
    if (index < 0) {
        currentIndex = items.length - 1;
    } else if (index >= items.length) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }
    const trackWidth = track.offsetWidth;
    track.style.transform = `translateX(-${currentIndex * trackWidth}px)`;
}

prevButton.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
});

nextButton.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
});


const form = document.getElementById('formContato');
const msgConfirmacao = document.getElementById('msgConfirmacao');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = new FormData(form);

    fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            msgConfirmacao.style.display = 'block';
            msgConfirmacao.style.color = 'green';
            msgConfirmacao.innerText = 'Recebemos sua mensagem, obrigado pelo contato. Assim que possível retornaremos sua mensagem.';
            form.reset();
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    msgConfirmacao.style.display = 'block';
                    msgConfirmacao.style.color = 'red';
                    msgConfirmacao.innerText = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    msgConfirmacao.style.display = 'block';
                    msgConfirmacao.style.color = 'red';
                    msgConfirmacao.innerText = 'Erro ao enviar mensagem. Por favor, tente novamente.';
                }
            });
        }
    }).catch(() => {
        msgConfirmacao.style.display = 'block';
        msgConfirmacao.style.color = 'red';
        msgConfirmacao.innerText = 'Erro ao enviar mensagem. Por favor, tente novamente.';
    });
});
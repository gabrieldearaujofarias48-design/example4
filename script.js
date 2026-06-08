// CONFIGURAÇÃO DO WHATSAPP DA SUA BARBEARIA
const numeroWhatsapp = "5511999999999"; 

// Catálogo com exatamente 20 produtos premium e curados de barbearia
const bancoProdutos = [
    { id: 1, categoria: "cabelo", nome: "Pomada Modeladora Matte Fiber", preco: "49,90", img: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=400" },
    { id: 2, categoria: "barba", nome: "Óleo Hidratante Sandalwood 30ml", preco: "42,00", img: "https://images.unsplash.com/photo-1626015713026-d8309ded97ba?w=400" },
    { id: 3, categoria: "barba", nome: "Shampoo de Barba Premium Ice", preco: "38,50", img: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400" },
    { id: 4, categoria: "barba", nome: "Balm Alinhador de Fios Forte", preco: "35,00", img: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400" },
    { id: 5, categoria: "kits", nome: "Kit Crescimento Absoluto Barba", preco: "129,90", img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400" },
    { id: 6, categoria: "barba", nome: "Cera de Bigode Moustache Wax", preco: "27,00", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400" },
    { id: 7, categoria: "barba", nome: "Shaving Gel Transparente Mentol", preco: "29,90", img: "https://images.unsplash.com/photo-1605497746444-ac9da5848af7?w=400" },
    { id: 8, categoria: "barba", nome: "Loção Pós-Barba Regeneradora", preco: "45,00", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
    { id: 9, categoria: "kits", nome: "Pente de Madeira Premium Pocket", preco: "22,00", img: "https://images.unsplash.com/photo-1590156546746-c58a70d6af29?w=400" },
    { id: 10, categoria: "kits", nome: "Navalhete de Aço Inox Stealth", preco: "65,00", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400" },
    { id: 11, categoria: "cabelo", nome: "Pomada Efeito Brilho Extremo", preco: "52,00", img: "https://images.unsplash.com/photo-1597354984706-fac992d9306f?w=400" },
    { id: 12, categoria: "cabelo", nome: "Shampoo Anticaspa Purificante", preco: "39,90", img: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400" },
    { id: 13, categoria: "cabelo", nome: "Tônico Antiqueda Fios Fortes", preco: "94,90", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
    { id: 14, categoria: "barba", nome: "Espuma de Barbear Sensitive Skin", preco: "34,00", img: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400" },
    { id: 15, categoria: "rosto", nome: "Máscara Facial Carvão Ativado", preco: "25,00", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400" },
    { id: 16, categoria: "cabelo", nome: "Hairspray Fixação Extra Forte", preco: "59,90", img: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=400" },
    { id: 17, categoria: "cabelo", nome: "Pó Texturizador Efeito Volumoso", preco: "45,00", img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400" },
    { id: 18, categoria: "kits", nome: "Escova de Degradê Premium Cerdas", preco: "18,00", img: "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=400" },
    { id: 19, categoria: "barba", nome: "Óleo Pré-Lâmina Amaciador", preco: "38,00", img: "https://images.unsplash.com/photo-1626015713026-d8309ded97ba?w=400" },
    { id: 20, categoria: "kits", nome: "Maleta Grooming Alpha Collection", preco: "210,00", img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400" }
];

let carrinhoCount = 0;

// Sistema Inteligente de Renderização da Vitrine
function carregarVitrine(produtosFiltrados) {
    const vitrine = document.getElementById("vitrine");
    vitrine.innerHTML = ""; 

    if(produtosFiltrados.length === 0) {
        vitrine.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#666;">Nenhum produto encontrado...</p>`;
        return;
    }

    produtosFiltrados.forEach(prod => {
        const mensagemWhats = `Olá! Vi no site e quero comprar o produto: *${prod.nome}* no valor de *R$ ${prod.preco}*. Como funciona o envio?`;
        const urlWhats = `https://api.whatsapp.com/send?phone=${numeroWhatsapp}&text=${encodeURIComponent(mensagemWhats)}`;

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <div>
                <div class="image-holder">
                    <img src="${prod.img}" alt="${prod.nome}" class="product-image" loading="lazy">
                </div>
                <div class="product-info-meta">${prod.categoria}</div>
                <h3 class="product-name">${prod.nome}</h3>
            </div>
            <div>
                <div class="product-price-row">
                    <span class="product-price">R$ ${prod.preco}</span>
                </div>
                <a href="${urlWhats}" target="_blank" class="btn-whatsapp" onclick="incrementarCarrinho()">Pedir via WhatsApp</a>
            </div>
        `;
        vitrine.appendChild(card);
    });
}

// Interações de Contador de Intenção de Compra (Simulação de Carrinho)
function incrementarCarrinho() {
    carrinhoCount++;
    document.getElementById("cartCount").innerText = carrinhoCount;
}

// Filtro de Categorias por Cliques
document.querySelectorAll('.filter-btn').forEach(botao => {
    botao.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        
        const cat = e.target.getAttribute('data-filter');
        const listaFiltrada = cat === "todos" ? bancoProdutos : bancoProdutos.filter(p => p.categoria === cat);
        carregarVitrine(listaFiltrada);
    });
});

// Barra de Pesquisa Funcional em Tempo Real
document.getElementById("searchInput").addEventListener("input", (e) => {
    const termo = e.target.value.toLowerCase();
    const resultadoBusca = bancoProdutos.filter(p => p.nome.toLowerCase().includes(termo));
    carregarVitrine(resultadoBusca);
});

/* ==========================================================================
   ENGINE GRÁFICA DE PARTÍCULAS EM CANVAS 2D
   ========================================================================== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let arrayParticulas = [];

function redimensionarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', redimensionarCanvas);
redimensionarCanvas();

class ParticulaElemento {
    constructor() {
        this.resetar();
    }
    resetar() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.tamanho = Math.random() * 1.8 + 0.4;
        this.velocidadeX = Math.random() * 0.4 - 0.2;
        this.velocidadeY = Math.random() * -0.3 - 0.1; // Sobe suavemente
        this.cor = Math.random() > 0.5 ? 'rgba(0, 240, 255, 0.25)' : 'rgba(255, 0, 127, 0.15)';
    }
    atualizar() {
        this.x += this.velocidadeX;
        this.y += this.velocidadeY;
        if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
            this.resetar();
            this.y = canvas.height;
        }
    }
    desenhar() {
        ctx.fillStyle = this.cor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.tamanho, 0, Math.PI * 2);
        ctx.fill();
    }
}

function fabricarParticulas() {
    arrayParticulas = [];
    const densidade = (canvas.width * canvas.height) / 8000;
    for (let i = 0; i < densidade; i++) {
        arrayParticulas.push(new ParticulaElemento());
    }
}

function loopAnimacao() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    arrayParticulas.forEach(p => {
        p.atualizar();
        p.desenhar();
    });
    requestAnimationFrame(loopAnimacao);
}

// Inicializador mestre da aplicação
window.onload = () => {
    carregarVitrine(bancoProdutos);
    fabricarParticulas();
    loopAnimacao();
};
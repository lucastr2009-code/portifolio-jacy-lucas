
// PORTFÓLIO ACADÊMICO - JACY LUCAS
// JavaScript: funcionalidades e interatividade

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // TEMA CLARO E ESCURO
    // ==========================================

    const botaoTema = document.getElementById("theme-toggle");

    const temaSalvo = localStorage.getItem("tema");

    function aplicarTema(tema) {

        const escuro = tema === "escuro";

        document.body.classList.toggle("dark-mode", escuro);

        if (botaoTema) {

            botaoTema.textContent = escuro ? "☀️" : "🌙";

            botaoTema.setAttribute(
                "aria-label",
                escuro ? "Ativar tema claro" : "Ativar tema escuro"
            );

            botaoTema.setAttribute("aria-pressed", String(escuro));

        }

    }

    aplicarTema(temaSalvo || "claro");

    if (botaoTema) {

        botaoTema.addEventListener("click", function () {

            const temaAtual = document.body.classList.contains("dark-mode");

            const novoTema = temaAtual ? "claro" : "escuro";

            aplicarTema(novoTema);

            localStorage.setItem("tema", novoTema);

        });

    }


    // ==========================================
    // MENU RESPONSIVO
    // ==========================================

    const botaoMenu = document.getElementById("menu-toggle");

    const menu = document.getElementById("menu");

    function fecharMenu() {

        if (menu && botaoMenu) {

            menu.classList.remove("ativo");

            botaoMenu.textContent = "☰";

            botaoMenu.setAttribute("aria-expanded", "false");

            botaoMenu.setAttribute("aria-label", "Abrir menu");

        }

    }

    if (botaoMenu && menu) {

        botaoMenu.addEventListener("click", function () {

            const aberto = menu.classList.toggle("ativo");

            botaoMenu.textContent = aberto ? "✕" : "☰";

            botaoMenu.setAttribute("aria-expanded", String(aberto));

            botaoMenu.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

        });

        const linksMenu = menu.querySelectorAll("a");

        linksMenu.forEach(function (link) {

            link.addEventListener("click", fecharMenu);

        });

        document.addEventListener("keydown", function (evento) {

            if (evento.key === "Escape") {

                fecharMenu();

            }

        });

    }


    // ==========================================
    // ATUALIZAÇÃO AUTOMÁTICA DO ANO
    // ==========================================

    const anoRodape = document.getElementById("ano");

    if (anoRodape) {

        anoRodape.textContent = new Date().getFullYear();

    }


    // ==========================================
    // CONFIRMAÇÃO DE CARREGAMENTO
    // ==========================================

    console.log("Portfólio de Jacy Lucas carregado com sucesso.");

});

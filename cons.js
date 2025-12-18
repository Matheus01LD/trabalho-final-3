const esquerda = document.querySelector(".esquerda");
const sections = document.querySelectorAll("section");
const itens = document.querySelectorAll(".direita p");

esquerda.addEventListener("scroll", () => {
    let atual = "";

    sections.forEach(section => {
        const topo = section.offsetTop;
        const altura = section.offsetHeight;

        if (esquerda.scrollTop >= topo - altura / 2) {
            atual = section.id;
        }
    });

    itens.forEach(item => {
        item.classList.remove("ativo");
        if (item.dataset.id === atual) {
            item.classList.add("ativo");
        }
    });
});

itens.forEach(item => {
    item.addEventListener("click", () => {
        const id = item.dataset.id;
        const section = document.getElementById(id);

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});
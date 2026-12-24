const views = {
  vendas: {
    title: "Acompanhe seus pedidos",
    description: "Consulte o andamento das vendas por canal e identifique pedidos que precisam de atenção.",
    items: ["Pedidos por marketplace", "Situação dos pedidos", "Histórico de vendas"],
  },
  estoque: {
    title: "Consulte a disponibilidade",
    description: "Veja os anúncios associados à conta e organize as informações de estoque por produto.",
    items: ["Catálogo de anúncios", "Disponibilidade por produto", "Variações de anúncios"],
  },
  analises: {
    title: "Entenda os indicadores",
    description: "Use análises e sugestões de IA para orientar a revisão humana de preços e resultados.",
    items: ["Indicadores da operação", "Análise de concorrência", "Sugestões para revisão"],
  },
};

const controls = document.querySelector(".preview-controls");
const buttons = [...controls.querySelectorAll("button[data-view]")];
const title = document.querySelector("#preview-title");
const description = document.querySelector("#preview-description");
const items = [1, 2, 3].map((number) => document.querySelector(`#preview-item-${number}`));

for (const button of buttons) {
  button.addEventListener("click", () => {
    const view = views[button.dataset.view];
    title.textContent = view.title;
    description.textContent = view.description;
    items.forEach((item, index) => { item.textContent = view.items[index]; });
    for (const option of buttons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
controls.hidden = false;

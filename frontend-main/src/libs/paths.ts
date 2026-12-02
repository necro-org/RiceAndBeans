export const paths = {
  login: () => "/",
  register: () => "/register",
  forgotPassword: () => "/forgot-password",
  painel: () => "/painel",
  loja: () => "/loja",
  perfil: () => "/perfil",
  categorias: () => "/categorias",
  categoriasOrdenar: () => "/categorias/ordenar",
  categoriasForm: (categoryId?: string) =>
    categoryId ? `/categorias/${categoryId}` : "/categorias/novo",
  ingredientes: () => "/ingredientes",
  ingredientesForm: (ingredientId?: string) =>
    ingredientId ? `/ingredientes/${ingredientId}` : "/ingredientes/novo",
  adicionais: () => "/adicionais",
  adicionaisForm: (optionGroupId?: string) =>
    optionGroupId ? `/adicionais/${optionGroupId}` : "/adicionais/novo",
  produtos: () => "/produtos",
  produtosOrdenar: () => "/produtos/ordenar",
  produtosForm: (productId?: string) =>
    productId ? `/produtos/${productId}` : "/produtos/novo",
  pedidos: () => "/pedidos",
  comandas: () => "/comandas",
  historico: () => "/historico",
  mesas: () => "/mesas",
  mesasOrdenar: () => "/mesas/ordenar",
  mesasForm: (tableId?: string) =>
    tableId ? `/mesas/${tableId}` : "/mesas/novo",
  qrCode: () => "/qrcode",
};

using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Cart
    {
        public static Error CartItemNotFound => Error.NotFound(
            code: "Cart.CartItemNotFound",
            description: "Não foi possível encontrar o item do carrinho.");

        public static Error CartIsEmpty => Error.Conflict(
            code: "Cart.CartIsEmpty",
            description: "O carrinho está vazio.");

        public static Error InvalidIngredientQuantity => Error.Validation(
            code: "Cart.InvalidIngredientQuantity",
            description: "Ingrediente inválido para o produto ou quantidade acima da padrão.");

        public static Error UnavailableProducts(IEnumerable<string> productNames) => Error.Conflict(
            code: "Cart.UnavailableProducts",
            description: $"Remova do carrinho os produtos indisponíveis no momento: {string.Join(", ", productNames)}.");
    }
}

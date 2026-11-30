using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Cart
    {
        public static Error CartItemNotFound => Error.NotFound(
            code: "Cart.CartItemNotFound",
            description: "Could not find cart item.");

        public static Error CartIsEmpty => Error.Conflict(
            code: "Cart.CartIsEmpty",
            description: "Cart is empty.");

        public static Error InvalidIngredientQuantity => Error.Validation(
            code: "Cart.InvalidIngredientQuantity",
            description: "Ingredient does not belong to the product or quantity exceeds the default.");
    }
}

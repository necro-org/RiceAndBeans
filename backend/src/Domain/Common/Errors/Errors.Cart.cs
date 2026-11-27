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
    }
}

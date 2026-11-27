using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Order
    {
        public static Error OrderNotFound => Error.NotFound(
            code: "Order.OrderNotFound",
            description: "Could not find order.");

        public static Error InvalidStatusTransition => Error.Conflict(
            code: "Order.InvalidStatusTransition",
            description: "Order status cannot be changed to the requested status.");

        public static Error CannotBeCanceledByCustomer => Error.Conflict(
            code: "Order.CannotBeCanceledByCustomer",
            description: "Only pending orders can be canceled.");
    }
}

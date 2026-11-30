using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Order
    {
        public static Error OrderNotFound => Error.NotFound(
            code: "Order.OrderNotFound",
            description: "Não foi possível encontrar o pedido.");

        public static Error InvalidStatusTransition => Error.Conflict(
            code: "Order.InvalidStatusTransition",
            description: "Não é possível alterar o pedido para esse status.");

        public static Error CannotBeCanceledByCustomer => Error.Conflict(
            code: "Order.CannotBeCanceledByCustomer",
            description: "Somente pedidos pendentes podem ser cancelados.");
    }
}

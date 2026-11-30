using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Tab
    {
        public static Error TabNotFound => Error.NotFound(
            code: "Tab.TabNotFound",
            description: "Não foi possível encontrar a comanda.");

        public static Error TabAlreadyClosed => Error.Conflict(
            code: "Tab.TabAlreadyClosed",
            description: "A comanda já está fechada.");

        public static Error TabHasActiveOrders => Error.Conflict(
            code: "Tab.TabHasActiveOrders",
            description: "A comanda possui pedidos pendentes ou em preparo.");
    }
}

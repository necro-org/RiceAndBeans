using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Customer
    {
        public static Error CustomerNotFound => Error.NotFound(
            code: "Customer.CustomerNotFound",
            description: "Não foi possível encontrar o cliente.");
    }
}

using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Company
    {
        public static Error CompanyNotFound => Error.NotFound(
            code: "Company.CompanyNotFound",
            description: "Não foi possível encontrar a loja.");

        public static Error StoreClosed => Error.Conflict(
            code: "Company.StoreClosed",
            description: "A loja está fechada no momento e não está recebendo pedidos.");

        public static Error DeliveryDisabled => Error.Conflict(
            code: "Company.DeliveryDisabled",
            description: "Ative a entrega ou retirada da loja para pausar ou retomar as vendas pelo site.");
    }
}

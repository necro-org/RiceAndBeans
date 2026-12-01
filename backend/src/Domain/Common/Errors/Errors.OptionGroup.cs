using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class OptionGroup
    {
        public static Error OptionGroupNotFound => Error.NotFound(
            code: "OptionGroup.OptionGroupNotFound",
            description: "Não foi possível encontrar o grupo de adicionais.");

        public static Error OptionGroupInUse => Error.Conflict(
            code: "OptionGroup.OptionGroupInUse",
            description: "Não é possível excluir o grupo de adicionais, pois ele está sendo usado em produtos.");
    }
}

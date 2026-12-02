using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Table
    {
        public static Error TableNotFound => Error.NotFound(
            code: "Table.TableNotFound",
            description: "Não foi possível encontrar a mesa.");

        public static Error TableNameAlreadyExists => Error.Conflict(
            code: "Table.TableNameAlreadyExists",
            description: "Já existe uma mesa com esse nome.");
    }
}

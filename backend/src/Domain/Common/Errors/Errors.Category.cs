using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Category
    {
        public static Error CategoryNotFound => Error.NotFound(
            code: "Category.CategoryNotFound",
            description: "Não foi possível encontrar a categoria.");

        public static Error CategoryInUse => Error.Conflict(
            code: "Category.CategoryInUse",
            description: "Não é possível excluir a categoria, pois ela está sendo usada em produtos.");
    }
}
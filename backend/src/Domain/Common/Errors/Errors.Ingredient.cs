using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Ingredient
    {
        public static Error IngredientNotFound => Error.NotFound(
            code: "Ingredient.IngredientNotFound",
            description: "Não foi possível encontrar o ingrediente.");

        public static Error IngredientInUse => Error.Conflict(
            code: "Ingredient.IngredientInUse",
            description: "Não é possível excluir o ingrediente, pois ele está sendo usado em produtos.");
    }
}

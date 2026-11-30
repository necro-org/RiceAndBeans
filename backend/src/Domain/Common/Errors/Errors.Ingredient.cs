using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Ingredient
    {
        public static Error IngredientNotFound => Error.NotFound(
            code: "Ingredient.IngredientNotFound",
            description: "Could not find ingredient.");
    }
}

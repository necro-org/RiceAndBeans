using Domain.Ingredients;

namespace Application.Ingredients.Common;

public record IngredientResponse(Guid Id, string Name)
{
    public static IngredientResponse From(Ingredient ingredient)
    {
        return new IngredientResponse(ingredient.Id, ingredient.Name);
    }
}

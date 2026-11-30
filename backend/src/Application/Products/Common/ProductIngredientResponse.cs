using Domain.Products;

namespace Application.Products.Common;

public record ProductIngredientResponse(Guid Id, string Name, int Quantity)
{
    public static ProductIngredientResponse From(ProductIngredient productIngredient)
    {
        return new ProductIngredientResponse(
            productIngredient.IngredientId,
            productIngredient.Ingredient!.Name,
            productIngredient.Quantity);
    }
}

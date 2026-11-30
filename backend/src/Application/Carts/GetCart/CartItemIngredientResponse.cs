using Domain.Carts;

namespace Application.Carts.GetCart;

public record CartItemIngredientResponse(string Name, int DefaultQuantity, int Quantity)
{
    public static CartItemIngredientResponse From(ReducedIngredient reducedIngredient)
    {
        return new CartItemIngredientResponse(
            reducedIngredient.Name,
            reducedIngredient.DefaultQuantity,
            reducedIngredient.Quantity);
    }
}

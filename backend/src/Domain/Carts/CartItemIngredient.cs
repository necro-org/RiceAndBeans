namespace Domain.Carts;

public class CartItemIngredient
{
    public Guid IngredientId { get; private set; }
    public int Quantity { get; private set; }

    public CartItemIngredient(Guid ingredientId, int quantity)
    {
        IngredientId = ingredientId;
        Quantity = quantity;
    }
}

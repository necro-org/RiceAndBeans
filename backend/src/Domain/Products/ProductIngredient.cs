using Domain.Common.Entities;
using Domain.Ingredients;

namespace Domain.Products;

public class ProductIngredient : Entity
{
    public Guid ProductId { get; private set; }
    public Guid IngredientId { get; private set; }
    public int Position { get; private set; }
    public int Quantity { get; private set; }
    public Product? Product { get; private set; }
    public Ingredient? Ingredient { get; private set; }

    protected ProductIngredient()
    {
    }

    public ProductIngredient(Guid productId, Guid ingredientId, int position, int quantity)
    {
        ProductId = productId;
        IngredientId = ingredientId;
        Update(position, quantity);
    }

    public void Update(int position, int quantity)
    {
        Position = position;
        Quantity = quantity;
    }
}

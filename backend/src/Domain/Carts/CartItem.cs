using Domain.Common.Entities;
using Domain.Customers;
using Domain.Products;

namespace Domain.Carts;

public class CartItem : Entity
{
    public Guid CustomerId { get; private set; }
    public Guid ProductId { get; private set; }
    public int Quantity { get; private set; }
    public string? Note { get; private set; }
    public List<CartItemIngredient> Ingredients { get; private set; } = [];
    public List<CartItemOption> Options { get; private set; } = [];
    public DateTime CreatedAt { get; private set; }
    public Customer? Customer { get; private set; }
    public Product? Product { get; private set; }

    protected CartItem()
    {
    }

    public CartItem(
        Guid customerId,
        Guid productId,
        int quantity,
        string? note,
        IEnumerable<CartItemIngredient> ingredients,
        IEnumerable<CartItemOption> options,
        DateTime createdAt)
    {
        CustomerId = customerId;
        ProductId = productId;
        Quantity = quantity;
        Note = note;
        Ingredients = ingredients.ToList();
        Options = options.ToList();
        CreatedAt = createdAt;
    }

    public bool HasSameCustomization(IEnumerable<CartItemIngredient> ingredients, IEnumerable<CartItemOption> options)
    {
        var hasSameIngredients = Ingredients
            .Select(x => (x.IngredientId, x.Quantity))
            .ToHashSet()
            .SetEquals(ingredients.Select(x => (x.IngredientId, x.Quantity)));

        var hasSameOptions = Options
            .Select(x => (x.OptionId, x.Quantity))
            .ToHashSet()
            .SetEquals(options.Select(x => (x.OptionId, x.Quantity)));

        return hasSameIngredients && hasSameOptions;
    }

    public bool HasValidOptions()
    {
        return Product!.AcceptsOptions(Options.Select(x => (x.OptionId, x.Quantity)).ToList());
    }

    public List<SelectedOption> GetSelectedOptions()
    {
        return Product!.OptionGroups
            .OrderBy(x => x.Position)
            .SelectMany(productOptionGroup => productOptionGroup.OptionGroup!.Options
                .OrderBy(x => x.Position)
                .Select(option => new
                {
                    option,
                    groupName = productOptionGroup.OptionGroup.Name,
                    chosen = Options.FirstOrDefault(x => x.OptionId == option.Id)
                }))
            .Where(x => x.chosen is not null)
            .Select(x => new SelectedOption(x.option.Id, x.groupName, x.option.Name, x.option.Price, x.chosen!.Quantity))
            .ToList();
    }

    public decimal GetUnitPrice()
    {
        return Product!.Price + GetSelectedOptions().Sum(x => x.UnitPrice * x.Quantity);
    }

    public List<ReducedIngredient> GetReducedIngredients()
    {
        return Product!.Ingredients
            .OrderBy(x => x.Position)
            .Select(productIngredient => new
            {
                productIngredient,
                chosen = Ingredients.FirstOrDefault(x => x.IngredientId == productIngredient.IngredientId)
            })
            .Where(x => x.chosen is not null && x.chosen.Quantity < x.productIngredient.Quantity)
            .Select(x => new ReducedIngredient(
                x.productIngredient.Ingredient!.Name,
                x.productIngredient.Quantity,
                Math.Max(0, x.chosen!.Quantity)))
            .ToList();
    }

    public void IncreaseQuantity(int quantity)
    {
        Quantity += quantity;
    }

    public void UpdateFormFields(int quantity, string? note)
    {
        Quantity = quantity;
        Note = note;
    }
}

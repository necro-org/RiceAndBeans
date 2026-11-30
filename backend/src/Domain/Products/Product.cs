using Domain.Categories;
using Domain.Common.Entities;
using Domain.Common.Positions;
using Domain.Companies;

namespace Domain.Products;

public class Product : Entity, IPositionable
{
    public Guid CompanyId { get; private set; }
    public Guid? CategoryId { get; private set; }
    public string Name { get; private set; }
    public string? Description { get; private set; }
    public int Position { get; private set; }
    public decimal Price { get; private set; }
    public Company? Company { get; private set; }
    public Category? Category { get; private set; }
    public List<ProductIngredient> Ingredients { get; private set; } = [];

    protected Product()
    {
    }

    public Product(Guid companyId, Guid? categoryId, string name, string? description, int position, decimal price)
    {
        CompanyId = companyId;
        CategoryId = categoryId;
        Name = name;
        Description = description;
        Price = price;
        ChangePosition(position);
    }

    public void UpdateFormFields(Guid? categoryId, string name, string? description, decimal price)
    {
        CategoryId = categoryId;
        Name = name;
        Description = description;
        Price = price;
    }

    public void ReplaceIngredients(IReadOnlyList<(Guid IngredientId, int Quantity)> ingredients)
    {
        Ingredients.RemoveAll(x => ingredients.All(i => i.IngredientId != x.IngredientId));

        for (var index = 0; index < ingredients.Count; index++)
        {
            var (ingredientId, quantity) = ingredients[index];
            var position = index + 1;
            var existing = Ingredients.FirstOrDefault(x => x.IngredientId == ingredientId);

            if (existing is not null)
            {
                existing.Update(position, quantity);
            }
            else
            {
                Ingredients.Add(new ProductIngredient(Id, ingredientId, position, quantity));
            }
        }
    }

    public bool AllowsIngredientQuantity(Guid ingredientId, int quantity)
    {
        var productIngredient = Ingredients.FirstOrDefault(x => x.IngredientId == ingredientId);

        return productIngredient is not null && quantity >= 0 && quantity <= productIngredient.Quantity;
    }

    public bool IsIngredientReduced(Guid ingredientId, int quantity)
    {
        return Ingredients.Any(x => x.IngredientId == ingredientId && quantity < x.Quantity);
    }

    public bool IsAvailableAt(DateTime localDateTime)
    {
        return Category is not null && Category.IsAvailableAt(localDateTime);
    }

    public void ChangePosition(int newPosition)
    {
        Position = newPosition;
    }
}
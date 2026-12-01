using Domain.Common.Entities;
using Domain.OptionGroups;

namespace Domain.Products;

public class ProductOptionGroup : Entity
{
    public Guid ProductId { get; private set; }
    public Guid OptionGroupId { get; private set; }
    public int Position { get; private set; }
    public Product? Product { get; private set; }
    public OptionGroup? OptionGroup { get; private set; }

    protected ProductOptionGroup()
    {
    }

    public ProductOptionGroup(Guid productId, Guid optionGroupId, int position)
    {
        ProductId = productId;
        OptionGroupId = optionGroupId;
        ChangePosition(position);
    }

    public void ChangePosition(int newPosition)
    {
        Position = newPosition;
    }
}

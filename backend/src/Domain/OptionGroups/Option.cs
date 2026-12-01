using Domain.Common.Entities;

namespace Domain.OptionGroups;

public class Option : Entity
{
    public Guid OptionGroupId { get; private set; }
    public string Name { get; private set; }
    public decimal Price { get; private set; }
    public int MaxQuantity { get; private set; }
    public int Position { get; private set; }
    public OptionGroup? OptionGroup { get; private set; }

    protected Option()
    {
    }

    public Option(Guid optionGroupId, string name, decimal price, int maxQuantity, int position)
    {
        OptionGroupId = optionGroupId;
        Update(name, price, maxQuantity, position);
    }

    public void Update(string name, decimal price, int maxQuantity, int position)
    {
        Name = name.Trim();
        Price = price;
        MaxQuantity = maxQuantity;
        Position = position;
    }
}

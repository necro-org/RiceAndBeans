namespace Domain.Orders;

public class OrderItemOption
{
    public Guid OptionId { get; private set; }
    public string GroupName { get; private set; }
    public string OptionName { get; private set; }
    public decimal UnitPrice { get; private set; }
    public int Quantity { get; private set; }

    public OrderItemOption(Guid optionId, string groupName, string optionName, decimal unitPrice, int quantity)
    {
        OptionId = optionId;
        GroupName = groupName;
        OptionName = optionName;
        UnitPrice = unitPrice;
        Quantity = quantity;
    }
}

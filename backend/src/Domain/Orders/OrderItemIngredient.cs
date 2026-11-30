namespace Domain.Orders;

public class OrderItemIngredient
{
    public string Name { get; private set; }
    public int DefaultQuantity { get; private set; }
    public int Quantity { get; private set; }

    public OrderItemIngredient(string name, int defaultQuantity, int quantity)
    {
        Name = name;
        DefaultQuantity = defaultQuantity;
        Quantity = quantity;
    }
}

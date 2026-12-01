using Domain.Common.Entities;
using Domain.Products;

namespace Domain.Orders;

public class OrderItem : Entity
{
    public Guid OrderId { get; private set; }
    public Guid? ProductId { get; private set; }
    public string ProductName { get; private set; }
    public decimal UnitPrice { get; private set; }
    public int Quantity { get; private set; }
    public string? Note { get; private set; }
    public List<OrderItemIngredient> Ingredients { get; private set; } = [];
    public List<OrderItemOption> Options { get; private set; } = [];
    public Order? Order { get; private set; }
    public Product? Product { get; private set; }

    protected OrderItem()
    {
    }

    public OrderItem(
        Guid orderId,
        Guid productId,
        string productName,
        decimal unitPrice,
        int quantity,
        string? note,
        IEnumerable<OrderItemIngredient> ingredients,
        IEnumerable<OrderItemOption> options)
    {
        OrderId = orderId;
        ProductId = productId;
        ProductName = productName;
        UnitPrice = unitPrice;
        Quantity = quantity;
        Note = note;
        Ingredients = ingredients.ToList();
        Options = options.ToList();
    }

    public decimal Subtotal => UnitPrice * Quantity;
}

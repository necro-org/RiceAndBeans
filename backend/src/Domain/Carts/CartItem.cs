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
    public DateTime CreatedAt { get; private set; }
    public Customer? Customer { get; private set; }
    public Product? Product { get; private set; }

    protected CartItem()
    {
    }

    public CartItem(Guid customerId, Guid productId, int quantity, string? note, DateTime createdAt)
    {
        CustomerId = customerId;
        ProductId = productId;
        Quantity = quantity;
        Note = note;
        CreatedAt = createdAt;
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

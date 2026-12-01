using Domain.Carts;
using Domain.Common.Entities;
using Domain.Common.Errors;
using Domain.Products;
using Domain.Tabs;
using ErrorOr;

namespace Domain.Orders;

public class Order : Entity
{
    public Guid TabId { get; private set; }
    public OrderStatus Status { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public Tab? Tab { get; private set; }
    public List<OrderItem> Items { get; private set; } = [];

    protected Order()
    {
    }

    public Order(Guid tabId, DateTime createdAt)
    {
        TabId = tabId;
        Status = OrderStatus.Pending;
        CreatedAt = createdAt;
    }

    public decimal Total => Items.Sum(x => x.Subtotal);

    public bool IsActive => Status is OrderStatus.Pending or OrderStatus.InPreparation;

    public void AddItem(
        Product product,
        int quantity,
        string? note,
        IEnumerable<ReducedIngredient> reducedIngredients,
        IReadOnlyCollection<SelectedOption> selectedOptions)
    {
        var ingredients = reducedIngredients
            .Select(x => new OrderItemIngredient(x.Name, x.DefaultQuantity, x.Quantity));

        var options = selectedOptions
            .Select(x => new OrderItemOption(x.OptionId, x.GroupName, x.OptionName, x.UnitPrice, x.Quantity));

        var unitPrice = product.Price + selectedOptions.Sum(x => x.UnitPrice * x.Quantity);

        Items.Add(new OrderItem(Id, product.Id, product.Name, unitPrice, quantity, note, ingredients, options));
    }

    public ErrorOr<Success> ChangeStatus(OrderStatus newStatus)
    {
        var isAllowed = (Status, newStatus) switch
        {
            (OrderStatus.Pending, OrderStatus.InPreparation) => true,
            (OrderStatus.Pending, OrderStatus.Canceled) => true,
            (OrderStatus.InPreparation, OrderStatus.Delivered) => true,
            (OrderStatus.InPreparation, OrderStatus.Canceled) => true,
            _ => false
        };

        if (!isAllowed) return Errors.Order.InvalidStatusTransition;

        Status = newStatus;

        return Result.Success;
    }

    public ErrorOr<Success> CancelByCustomer()
    {
        if (Status != OrderStatus.Pending) return Errors.Order.CannotBeCanceledByCustomer;

        Status = OrderStatus.Canceled;

        return Result.Success;
    }
}

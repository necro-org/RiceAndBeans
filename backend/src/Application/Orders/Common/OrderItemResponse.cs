using Domain.Orders;

namespace Application.Orders.Common;

public record OrderItemResponse(
    Guid Id,
    string ProductName,
    decimal UnitPrice,
    int Quantity,
    string? Note,
    IEnumerable<OrderItemIngredientResponse> Ingredients,
    IEnumerable<OrderItemOptionResponse> Options,
    decimal Subtotal)
{
    public static OrderItemResponse From(OrderItem item)
    {
        return new OrderItemResponse(
            item.Id,
            item.ProductName,
            item.UnitPrice,
            item.Quantity,
            item.Note,
            item.Ingredients.Select(OrderItemIngredientResponse.From),
            item.Options.Select(OrderItemOptionResponse.From),
            item.Subtotal);
    }
}

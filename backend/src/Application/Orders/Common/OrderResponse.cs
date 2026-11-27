using Domain.Orders;

namespace Application.Orders.Common;

public record OrderResponse(
    Guid Id,
    OrderStatus Status,
    DateTime CreatedAt,
    decimal Total,
    IEnumerable<OrderItemResponse> Items)
{
    public static OrderResponse From(Order order)
    {
        return new OrderResponse(
            order.Id,
            order.Status,
            order.CreatedAt,
            order.Total,
            order.Items.Select(OrderItemResponse.From));
    }
}

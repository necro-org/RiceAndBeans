using Domain.Orders;

namespace Application.Orders.ChangeOrderStatus;

public record ChangeOrderStatusRequest(Guid OrderId, OrderStatus Status);

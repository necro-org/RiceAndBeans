namespace Application.Orders.CancelOrder;

public record CancelOrderRequest(Guid CustomerId, Guid OrderId);

namespace Application.Carts.RemoveCartItem;

public record RemoveCartItemRequest(Guid CustomerId, Guid CartItemId);

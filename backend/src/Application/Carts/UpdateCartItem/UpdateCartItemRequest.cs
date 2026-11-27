namespace Application.Carts.UpdateCartItem;

public record UpdateCartItemRequest(Guid CustomerId, Guid CartItemId, int Quantity, string? Note);

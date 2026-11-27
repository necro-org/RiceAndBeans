namespace Application.Carts.GetCart;

public record CartResponse(IEnumerable<CartItemResponse> Items, decimal Total);

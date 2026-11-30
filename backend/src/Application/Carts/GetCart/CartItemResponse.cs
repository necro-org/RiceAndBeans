using Domain.Carts;

namespace Application.Carts.GetCart;

public record CartItemResponse(
    Guid Id,
    Guid ProductId,
    string ProductName,
    decimal UnitPrice,
    string? UrlImage,
    int Quantity,
    string? Note,
    IEnumerable<CartItemIngredientResponse> Ingredients,
    bool IsAvailable,
    decimal Subtotal)
{
    public static CartItemResponse From(CartItem cartItem, string? urlImage, bool isAvailable)
    {
        return new CartItemResponse(
            cartItem.Id,
            cartItem.ProductId,
            cartItem.Product!.Name,
            cartItem.Product.Price,
            urlImage,
            cartItem.Quantity,
            cartItem.Note,
            cartItem.GetReducedIngredients().Select(CartItemIngredientResponse.From),
            isAvailable,
            cartItem.Product.Price * cartItem.Quantity);
    }
}

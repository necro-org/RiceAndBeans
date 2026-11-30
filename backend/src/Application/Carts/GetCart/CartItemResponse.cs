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
    decimal Subtotal)
{
    public static CartItemResponse From(CartItem cartItem, string? urlImage)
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
            cartItem.Product.Price * cartItem.Quantity);
    }
}

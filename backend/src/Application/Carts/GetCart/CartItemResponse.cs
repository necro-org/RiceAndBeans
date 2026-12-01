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
    IEnumerable<CartItemOptionResponse> Options,
    bool IsAvailable,
    decimal Subtotal)
{
    public static CartItemResponse From(CartItem cartItem, string? urlImage, bool isAvailable)
    {
        var unitPrice = cartItem.GetUnitPrice();

        return new CartItemResponse(
            cartItem.Id,
            cartItem.ProductId,
            cartItem.Product!.Name,
            unitPrice,
            urlImage,
            cartItem.Quantity,
            cartItem.Note,
            cartItem.GetReducedIngredients().Select(CartItemIngredientResponse.From),
            cartItem.GetSelectedOptions().Select(CartItemOptionResponse.From),
            isAvailable,
            unitPrice * cartItem.Quantity);
    }
}

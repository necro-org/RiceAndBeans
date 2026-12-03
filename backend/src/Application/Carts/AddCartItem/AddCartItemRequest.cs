namespace Application.Carts.AddCartItem;

public record AddCartItemRequest(
    Guid CustomerId,
    Guid ProductId,
    int Quantity,
    string? Note,
    List<AddCartItemIngredientRequest>? Ingredients,
    List<AddCartItemOptionRequest>? Options,
    Guid? TableId);

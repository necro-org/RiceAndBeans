using Domain.Orders;

namespace Application.Orders.Common;

public record OrderItemIngredientResponse(string Name, int DefaultQuantity, int Quantity)
{
    public static OrderItemIngredientResponse From(OrderItemIngredient ingredient)
    {
        return new OrderItemIngredientResponse(ingredient.Name, ingredient.DefaultQuantity, ingredient.Quantity);
    }
}

using Domain.Carts;

namespace Application.Carts.GetCart;

public record CartItemOptionResponse(string GroupName, string OptionName, decimal UnitPrice, int Quantity)
{
    public static CartItemOptionResponse From(SelectedOption selectedOption)
    {
        return new CartItemOptionResponse(
            selectedOption.GroupName,
            selectedOption.OptionName,
            selectedOption.UnitPrice,
            selectedOption.Quantity);
    }
}

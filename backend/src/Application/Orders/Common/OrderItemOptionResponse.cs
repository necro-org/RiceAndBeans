using Domain.Orders;

namespace Application.Orders.Common;

public record OrderItemOptionResponse(string GroupName, string OptionName, decimal UnitPrice, int Quantity)
{
    public static OrderItemOptionResponse From(OrderItemOption option)
    {
        return new OrderItemOptionResponse(option.GroupName, option.OptionName, option.UnitPrice, option.Quantity);
    }
}

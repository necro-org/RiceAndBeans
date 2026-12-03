using Application.Orders.Common;
using Domain.Tabs;

namespace Application.Tabs.GetCurrentTab;

public record TabResponse(
    Guid Id,
    int Number,
    string? TableName,
    DateTime OpenedAt,
    decimal Total,
    IEnumerable<OrderResponse> Orders)
{
    public static TabResponse From(Tab tab)
    {
        return new TabResponse(
            tab.Id,
            tab.Number,
            tab.TableName,
            tab.OpenedAt,
            tab.Total,
            tab.Orders.Select(OrderResponse.From));
    }
}

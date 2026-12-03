using Application.Orders.Common;
using Domain.Tabs;

namespace Application.Tabs.ListOpenTabs;

public record OpenTabResponse(
    Guid Id,
    int Number,
    string? TableName,
    string CustomerName,
    string? CustomerPhone,
    DateTime OpenedAt,
    decimal Total,
    IEnumerable<OrderResponse> Orders)
{
    public static OpenTabResponse From(Tab tab)
    {
        return new OpenTabResponse(
            tab.Id,
            tab.Number,
            tab.TableName,
            tab.Customer!.Name,
            tab.Customer.Phone,
            tab.OpenedAt,
            tab.Total,
            tab.Orders.Select(OrderResponse.From));
    }
}

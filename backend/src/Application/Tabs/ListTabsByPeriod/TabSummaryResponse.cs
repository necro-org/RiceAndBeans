using Application.Orders.Common;
using Domain.Tabs;

namespace Application.Tabs.ListTabsByPeriod;

public record TabSummaryResponse(
    Guid Id,
    int Number,
    TabStatus Status,
    string? TableName,
    string CustomerName,
    string? CustomerPhone,
    DateTime OpenedAt,
    DateTime? ClosedAt,
    decimal Total,
    IEnumerable<OrderResponse> Orders)
{
    public static TabSummaryResponse From(Tab tab)
    {
        return new TabSummaryResponse(
            tab.Id,
            tab.Number,
            tab.Status,
            tab.TableName,
            tab.Customer!.Name,
            tab.Customer.Phone,
            tab.OpenedAt,
            tab.ClosedAt,
            tab.Total,
            tab.Orders.Select(OrderResponse.From));
    }
}

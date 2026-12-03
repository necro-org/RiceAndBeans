using Domain.Common.Entities;
using Domain.Common.Errors;
using Domain.Companies;
using Domain.Customers;
using Domain.Orders;
using Domain.Tables;
using ErrorOr;

namespace Domain.Tabs;

public class Tab : Entity
{
    public Guid CompanyId { get; private set; }
    public Guid CustomerId { get; private set; }
    public Guid? TableId { get; private set; }
    public string? TableName { get; private set; }
    public int Number { get; private set; }
    public TabStatus Status { get; private set; }
    public DateTime OpenedAt { get; private set; }
    public DateTime? ClosedAt { get; private set; }
    public Company? Company { get; private set; }
    public Customer? Customer { get; private set; }
    public Table? Table { get; private set; }
    public List<Order> Orders { get; private set; } = [];

    protected Tab()
    {
    }

    public Tab(Guid companyId, Guid customerId, int number, DateTime openedAt, Table? table)
    {
        CompanyId = companyId;
        CustomerId = customerId;
        Number = number;
        Status = TabStatus.Open;
        OpenedAt = openedAt;
        TableId = table?.Id;
        TableName = table?.Name;
    }

    public decimal Total => Orders.Where(x => x.Status != OrderStatus.Canceled).Sum(x => x.Total);

    public ErrorOr<Success> Close(DateTime closedAt)
    {
        if (Status == TabStatus.Closed) return Errors.Tab.TabAlreadyClosed;

        if (Orders.Any(x => x.IsActive)) return Errors.Tab.TabHasActiveOrders;

        Status = TabStatus.Closed;
        ClosedAt = closedAt;

        return Result.Success;
    }
}

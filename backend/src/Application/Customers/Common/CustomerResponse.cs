using Domain.Customers;

namespace Application.Customers.Common;

public record CustomerResponse(Guid Id, Guid CompanyId, string Name, string? Phone)
{
    public static CustomerResponse From(Customer customer)
    {
        return new CustomerResponse(customer.Id, customer.CompanyId, customer.Name, customer.Phone);
    }
}

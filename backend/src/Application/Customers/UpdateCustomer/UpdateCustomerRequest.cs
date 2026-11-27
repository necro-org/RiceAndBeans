namespace Application.Customers.UpdateCustomer;

public record UpdateCustomerRequest(Guid CustomerId, string Name, string? Phone);

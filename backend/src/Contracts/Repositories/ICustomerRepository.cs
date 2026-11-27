using Domain.Customers;

namespace Contracts.Repositories;

public interface ICustomerRepository
{
    Task Add(Customer customer);
    Task<Customer?> GetById(Guid customerId);
    Task<Customer?> GetByIdUntracked(Guid customerId);
}

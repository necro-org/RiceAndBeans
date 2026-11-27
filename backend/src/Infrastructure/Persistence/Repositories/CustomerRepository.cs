using Contracts.Repositories;
using Domain.Customers;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class CustomerRepository(ApplicationDbContext context) : ICustomerRepository
{
    public async Task Add(Customer customer)
    {
        await context.Customers.AddAsync(customer);
    }

    public async Task<Customer?> GetById(Guid customerId)
    {
        return await context.Customers.FirstOrDefaultAsync(x => x.Id == customerId);
    }

    public async Task<Customer?> GetByIdUntracked(Guid customerId)
    {
        return await context.Customers.AsNoTracking().FirstOrDefaultAsync(x => x.Id == customerId);
    }
}

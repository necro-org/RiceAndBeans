using Contracts.Repositories;
using Domain.Orders;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class OrderRepository(ApplicationDbContext context) : IOrderRepository
{
    public async Task Add(Order order)
    {
        await context.Orders.AddAsync(order);
    }

    public async Task<Order?> GetByIdAndCustomerId(Guid orderId, Guid customerId)
    {
        return await context.Orders
            .FirstOrDefaultAsync(x => x.Id == orderId && x.Tab!.CustomerId == customerId);
    }

    public async Task<Order?> GetByIdAndCompanyId(Guid orderId, Guid companyId)
    {
        return await context.Orders
            .FirstOrDefaultAsync(x => x.Id == orderId && x.Tab!.CompanyId == companyId);
    }
}

using Domain.Orders;

namespace Contracts.Repositories;

public interface IOrderRepository
{
    Task Add(Order order);
    Task<Order?> GetByIdAndCustomerId(Guid orderId, Guid customerId);
    Task<Order?> GetByIdAndCompanyId(Guid orderId, Guid companyId);
}

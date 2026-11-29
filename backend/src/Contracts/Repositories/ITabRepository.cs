using Domain.Tabs;

namespace Contracts.Repositories;

public interface ITabRepository
{
    Task Add(Tab tab);
    Task<int> GetLastNumberByCompanyIdUntracked(Guid companyId);
    Task<Tab?> GetOpenByCustomerIdUntracked(Guid customerId);
    Task<Tab?> GetOpenWithOrdersByCustomerIdUntracked(Guid customerId);
    Task<Tab?> GetWithOrdersByIdAndCompanyId(Guid tabId, Guid companyId);
    Task<List<Tab>> GetAllOpenWithCustomerAndOrdersByCompanyIdUntracked(Guid companyId);
    Task<List<Tab>> GetAllWithCustomerAndOrdersByCompanyIdAndPeriodUntracked(Guid companyId, DateTime startDate, DateTime endDate);
}

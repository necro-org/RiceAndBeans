using Domain.Tabs;

namespace Contracts.Repositories;

public interface ITabRepository
{
    Task Add(Tab tab);
    Task<int> GetLastNumberByCompanyIdUntracked(Guid companyId);
    Task<Tab?> GetOpenByCustomerIdAndTableIdUntracked(Guid customerId, Guid? tableId);
    Task<bool> ExistsOpenByTableId(Guid tableId);
    Task<Tab?> GetOpenWithOrdersByCustomerIdAndTableIdUntracked(Guid customerId, Guid? tableId);
    Task<Tab?> GetWithOrdersByIdAndCompanyId(Guid tabId, Guid companyId);
    Task<List<Tab>> GetAllOpenWithCustomerAndOrdersByCompanyIdUntracked(Guid companyId);
    Task<List<Tab>> GetAllWithCustomerAndOrdersByCompanyIdAndPeriodUntracked(Guid companyId, DateTime startDate, DateTime endDate);
}

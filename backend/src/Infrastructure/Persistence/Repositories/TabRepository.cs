using Contracts.Repositories;
using Domain.Tabs;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class TabRepository(ApplicationDbContext context) : ITabRepository
{
    public async Task Add(Tab tab)
    {
        await context.Tabs.AddAsync(tab);
    }

    public async Task<int> GetLastNumberByCompanyIdUntracked(Guid companyId)
    {
        return await context.Tabs
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .MaxAsync(x => (int?)x.Number) ?? 0;
    }

    public async Task<Tab?> GetOpenByCustomerIdAndTableIdUntracked(Guid customerId, Guid? tableId)
    {
        return await context.Tabs
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.CustomerId == customerId
                                      && x.TableId == tableId
                                      && x.Status == TabStatus.Open);
    }

    public async Task<bool> ExistsOpenByTableId(Guid tableId)
    {
        return await context.Tabs
            .AsNoTracking()
            .AnyAsync(x => x.TableId == tableId && x.Status == TabStatus.Open);
    }

    public async Task<Tab?> GetOpenWithOrdersByCustomerIdAndTableIdUntracked(Guid customerId, Guid? tableId)
    {
        return await context.Tabs
            .AsNoTracking()
            .Include(x => x.Orders.OrderBy(o => o.CreatedAt))
            .ThenInclude(x => x.Items)
            .FirstOrDefaultAsync(x => x.CustomerId == customerId
                                      && x.TableId == tableId
                                      && x.Status == TabStatus.Open);
    }

    public async Task<Tab?> GetWithOrdersByIdAndCompanyId(Guid tabId, Guid companyId)
    {
        return await context.Tabs
            .Include(x => x.Orders)
            .ThenInclude(x => x.Items)
            .FirstOrDefaultAsync(x => x.Id == tabId && x.CompanyId == companyId);
    }

    public async Task<List<Tab>> GetAllOpenWithCustomerAndOrdersByCompanyIdUntracked(Guid companyId)
    {
        return await context.Tabs
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId && x.Status == TabStatus.Open)
            .OrderBy(x => x.Number)
            .Include(x => x.Customer)
            .Include(x => x.Orders.OrderBy(o => o.CreatedAt))
            .ThenInclude(x => x.Items)
            .AsSplitQuery()
            .ToListAsync();
    }

    public async Task<List<Tab>> GetAllWithCustomerAndOrdersByCompanyIdAndPeriodUntracked(
        Guid companyId,
        DateTime startDate,
        DateTime endDate)
    {
        return await context.Tabs
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId && x.OpenedAt >= startDate && x.OpenedAt < endDate)
            .OrderByDescending(x => x.OpenedAt)
            .Include(x => x.Customer)
            .Include(x => x.Orders.OrderBy(o => o.CreatedAt))
            .ThenInclude(x => x.Items)
            .AsSplitQuery()
            .ToListAsync();
    }
}

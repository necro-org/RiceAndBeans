using Contracts.Repositories;
using Domain.Tables;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class TableRepository(ApplicationDbContext context) : ITableRepository
{
    public async Task Add(Table table)
    {
        await context.Tables.AddAsync(table);
    }

    public async Task<List<Table>> GetAllByCompanyIdUntracked(Guid companyId)
    {
        return await context.Tables
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .OrderBy(x => x.Position)
            .ToListAsync();
    }

    public async Task<Table?> GetByIdAndCompanyId(Guid tableId, Guid companyId)
    {
        return await context.Tables.FirstOrDefaultAsync(x => x.Id == tableId && x.CompanyId == companyId);
    }

    public async Task<Table?> GetByIdAndCompanyIdUntracked(Guid tableId, Guid companyId)
    {
        return await context.Tables
            .AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == tableId && x.CompanyId == companyId);
    }

    public async Task<bool> ExistsByIdAndCompanyId(Guid tableId, Guid companyId)
    {
        return await context.Tables
            .AsNoTracking()
            .AnyAsync(x => x.Id == tableId && x.CompanyId == companyId);
    }

    public async Task<List<Table>> GetAllByIdsAndCompanyId(IEnumerable<Guid> tableIds, Guid companyId)
    {
        return await context.Tables
            .Where(x => tableIds.Contains(x.Id) && x.CompanyId == companyId)
            .ToListAsync();
    }

    public async Task<bool> ExistsByNameAndCompanyId(string name, Guid companyId, Guid? exceptTableId = null)
    {
        var normalizedName = name.Trim().ToLower();

        return await context.Tables
            .AsNoTracking()
            .AnyAsync(x => x.CompanyId == companyId
                           && x.Name.ToLower() == normalizedName
                           && x.Id != exceptTableId);
    }

    public async Task<int> GetLastPositionByCompanyIdUntracked(Guid companyId)
    {
        return await context.Tables
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .MaxAsync(x => (int?)x.Position) ?? 0;
    }

    public void Remove(Table table)
    {
        context.Tables.Remove(table);
    }
}

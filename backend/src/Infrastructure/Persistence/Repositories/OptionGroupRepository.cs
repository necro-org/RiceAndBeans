using Contracts.Repositories;
using Domain.OptionGroups;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class OptionGroupRepository(ApplicationDbContext context) : IOptionGroupRepository
{
    public async Task Add(OptionGroup optionGroup)
    {
        await context.OptionGroups.AddAsync(optionGroup);
    }

    public async Task<List<OptionGroup>> GetAllWithOptionsByCompanyIdUntracked(Guid companyId)
    {
        return await context.OptionGroups
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .OrderBy(x => x.Name)
            .Include(x => x.Options.OrderBy(o => o.Position))
            .AsSplitQuery()
            .ToListAsync();
    }

    public async Task<OptionGroup?> GetWithOptionsByIdAndCompanyId(Guid optionGroupId, Guid companyId)
    {
        return await context.OptionGroups
            .Include(x => x.Options)
            .FirstOrDefaultAsync(x => x.Id == optionGroupId && x.CompanyId == companyId);
    }

    public async Task<int> CountByIdsAndCompanyId(IEnumerable<Guid> optionGroupIds, Guid companyId)
    {
        return await context.OptionGroups
            .AsNoTracking()
            .CountAsync(x => optionGroupIds.Contains(x.Id) && x.CompanyId == companyId);
    }

    public void Remove(OptionGroup optionGroup)
    {
        context.OptionGroups.Remove(optionGroup);
    }
}

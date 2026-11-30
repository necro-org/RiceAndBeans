using Contracts.Repositories;
using Domain.Ingredients;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class IngredientRepository(ApplicationDbContext context) : IIngredientRepository
{
    public async Task Add(Ingredient ingredient)
    {
        await context.Ingredients.AddAsync(ingredient);
    }

    public async Task<List<Ingredient>> GetAllByCompanyIdUntracked(Guid companyId)
    {
        return await context.Ingredients
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .OrderBy(x => x.Name)
            .ToListAsync();
    }

    public async Task<Ingredient?> GetByIdAndCompanyId(Guid ingredientId, Guid companyId)
    {
        return await context.Ingredients
            .FirstOrDefaultAsync(x => x.Id == ingredientId && x.CompanyId == companyId);
    }

    public async Task<int> CountByIdsAndCompanyId(IEnumerable<Guid> ingredientIds, Guid companyId)
    {
        return await context.Ingredients
            .AsNoTracking()
            .CountAsync(x => ingredientIds.Contains(x.Id) && x.CompanyId == companyId);
    }

    public void Remove(Ingredient ingredient)
    {
        context.Ingredients.Remove(ingredient);
    }
}

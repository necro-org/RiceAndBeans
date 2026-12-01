using Contracts.Repositories;
using Domain.Products;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class ProductRepository(ApplicationDbContext context) : IProductRepository
{
    public async Task<int> GetLastPositionByCompanyIdUntracked(Guid companyId)
    {
        return await context.Products
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .MaxAsync(c => (int?)c.Position) ?? 0;
    }

    public async Task Add(Product product)
    {
        await context.Products.AddAsync(product);
    }

    public async Task<List<Product>> GetAllByCompanyIdUntracked(Guid companyId)
    {
        return await context.Products
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .OrderBy(x => x.Category!.Position).ThenBy(x => x.Position)
            .Include(x => x.Category)
            .ToListAsync();
    }

    public async Task<List<Product>> GetAllWithCategoryRequiredByCompanyIdUntracked(Guid companyId)
    {
        return await context.Products
            .AsNoTracking()
            .Where(x => x.CompanyId == companyId)
            .Where(x => x.CategoryId != null)
            .OrderBy(x => x.Category!.Position).ThenBy(x => x.Position)
            .Include(x => x.Category)
            .Include(x => x.Ingredients.OrderBy(i => i.Position))
            .ThenInclude(x => x.Ingredient)
            .Include(x => x.OptionGroups.OrderBy(g => g.Position))
            .ThenInclude(x => x.OptionGroup)
            .ThenInclude(x => x!.Options.OrderBy(o => o.Position))
            .AsSplitQuery()
            .ToListAsync();
    }

    public async Task<Product?> GetById(Guid productId)
    {
        return await context.Products.FirstOrDefaultAsync(x => x.Id == productId);
    }

    public async Task<List<Product>> GetAllByIds(IEnumerable<Guid> productIds)
    {
        return await context.Products
            .Where(x => productIds.Contains(x.Id))
            .ToListAsync();
    }

    public void Remove(Product product)
    {
        context.Products.Remove(product);
    }

    public async Task<Product?> GetByIdUntracked(Guid productId)
    {
        return await context.Products.AsNoTracking().FirstOrDefaultAsync(x => x.Id == productId);
    }

    public async Task<Product?> GetWithDetailsById(Guid productId)
    {
        return await context.Products
            .Include(x => x.Ingredients)
            .Include(x => x.OptionGroups)
            .AsSplitQuery()
            .FirstOrDefaultAsync(x => x.Id == productId);
    }

    public async Task<Product?> GetWithDetailsByIdUntracked(Guid productId)
    {
        return await context.Products
            .AsNoTracking()
            .Include(x => x.Category)
            .Include(x => x.Ingredients.OrderBy(i => i.Position))
            .ThenInclude(x => x.Ingredient)
            .Include(x => x.OptionGroups.OrderBy(g => g.Position))
            .ThenInclude(x => x.OptionGroup)
            .ThenInclude(x => x!.Options.OrderBy(o => o.Position))
            .AsSplitQuery()
            .FirstOrDefaultAsync(x => x.Id == productId);
    }

    public async Task<bool> ExistsByOptionGroupId(Guid optionGroupId)
    {
        return await context.ProductOptionGroups
            .AsNoTracking()
            .AnyAsync(x => x.OptionGroupId == optionGroupId);
    }

    public async Task<bool> ExistsByCategoryId(Guid categoryId)
    {
        return await context.Products
            .AsNoTracking()
            .AnyAsync(x => x.CategoryId == categoryId);
    }

    public async Task<bool> ExistsByIngredientId(Guid ingredientId)
    {
        return await context.ProductIngredients
            .AsNoTracking()
            .AnyAsync(x => x.IngredientId == ingredientId);
    }
}
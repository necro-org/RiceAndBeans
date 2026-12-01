using Domain.Categories;

namespace Contracts.Repositories;

public interface ICategoryRepository
{
    Task Add(Category category);
    Task<IEnumerable<Category>> GetAllByCompanyIdUntracked(Guid companyId);
    Task<Category?> GetById(Guid categoryId);
    Task<List<Category>> GetAllByIds(IEnumerable<Guid> categoryIds);
    void Remove(Category category);
    Task<int> GetLastPositionByCompanyIdUntracked(Guid companyId);
}
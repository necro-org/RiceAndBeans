using Domain.Ingredients;

namespace Contracts.Repositories;

public interface IIngredientRepository
{
    Task Add(Ingredient ingredient);
    Task<List<Ingredient>> GetAllByCompanyIdUntracked(Guid companyId);
    Task<Ingredient?> GetByIdAndCompanyId(Guid ingredientId, Guid companyId);
    Task<int> CountByIdsAndCompanyId(IEnumerable<Guid> ingredientIds, Guid companyId);
    void Remove(Ingredient ingredient);
}

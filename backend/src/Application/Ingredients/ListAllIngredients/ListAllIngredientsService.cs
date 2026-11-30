using Application.Common.ServiceHandler;
using Application.Ingredients.Common;
using Contracts.Repositories;
using Contracts.Services.Authentication;

namespace Application.Ingredients.ListAllIngredients;

public class ListAllIngredientsService(
    IUserAuthenticated userAuthenticated,
    IIngredientRepository ingredientRepository)
    : IServiceHandler<Unit, IEnumerable<IngredientResponse>>
{
    public async Task<IEnumerable<IngredientResponse>> Handler(Unit _)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var ingredients = await ingredientRepository.GetAllByCompanyIdUntracked(companyId);

        return ingredients.Select(IngredientResponse.From);
    }
}

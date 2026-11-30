using Application.Common.ServiceHandler;
using Application.Ingredients.Common;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Ingredients;
using ErrorOr;

namespace Application.Ingredients.CreateIngredient;

public class CreateIngredientService(
    IUserAuthenticated userAuthenticated,
    IIngredientRepository ingredientRepository) : IServiceHandler<CreateIngredientRequest, ErrorOr<IngredientResponse>>
{
    public async Task<ErrorOr<IngredientResponse>> Handler(CreateIngredientRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var ingredient = new Ingredient(companyId, request.Name);

        await ingredientRepository.Add(ingredient);

        return IngredientResponse.From(ingredient);
    }
}

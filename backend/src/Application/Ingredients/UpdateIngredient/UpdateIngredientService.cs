using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Ingredients.UpdateIngredient;

public class UpdateIngredientService(
    IUserAuthenticated userAuthenticated,
    IIngredientRepository ingredientRepository) : IServiceHandler<UpdateIngredientRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateIngredientRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var ingredient = await ingredientRepository.GetByIdAndCompanyId(request.IngredientId, companyId);

        if (ingredient is null) return Errors.Ingredient.IngredientNotFound;

        ingredient.UpdateFormFields(request.Name);

        return Result.Success;
    }
}

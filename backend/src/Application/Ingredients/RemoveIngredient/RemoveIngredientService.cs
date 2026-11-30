using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Ingredients.RemoveIngredient;

public class RemoveIngredientService(
    IUserAuthenticated userAuthenticated,
    IIngredientRepository ingredientRepository,
    IProductRepository productRepository) : IServiceHandler<RemoveIngredientRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveIngredientRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var ingredient = await ingredientRepository.GetByIdAndCompanyId(request.IngredientId, companyId);

        if (ingredient is null) return Errors.Ingredient.IngredientNotFound;

        if (await productRepository.ExistsByIngredientId(ingredient.Id)) return Errors.Ingredient.IngredientInUse;

        ingredientRepository.Remove(ingredient);

        return Result.Success;
    }
}

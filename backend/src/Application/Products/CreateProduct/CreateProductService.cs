using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using Domain.Products;
using ErrorOr;

namespace Application.Products.CreateProduct;

public class CreateProductService(
    IUserAuthenticated userAuthenticated,
    IProductRepository productRepository,
    IIngredientRepository ingredientRepository) : IServiceHandler<CreateProductRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CreateProductRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var ingredientIds = request.Ingredients.Select(x => x.IngredientId).ToList();

        var foundIngredientsCount = await ingredientRepository.CountByIdsAndCompanyId(ingredientIds, companyId);

        if (foundIngredientsCount != ingredientIds.Count) return Errors.Ingredient.IngredientNotFound;

        var lastPosition = await productRepository.GetLastPositionByCompanyIdUntracked(companyId);

        var currentPosition = lastPosition + 1;

        var product = new Product(
            companyId,
            request.CategoryId,
            request.Name,
            request.Description,
            currentPosition,
            request.Price);

        product.ReplaceIngredients(request.Ingredients.Select(x => (x.IngredientId, x.Quantity)).ToList());

        await productRepository.Add(product);

        return Result.Success;
    }
}

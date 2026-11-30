using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Products.UpdateProduct;

public class UpdateProductService(
    IProductRepository productRepository,
    IIngredientRepository ingredientRepository) : IServiceHandler<UpdateProductRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateProductRequest request)
    {
        var product = await productRepository.GetWithIngredientsById(request.ProductId);

        if (product is null) return Errors.Product.ProductNotFound;

        var ingredientIds = request.Ingredients.Select(x => x.IngredientId).ToList();

        var foundIngredientsCount = await ingredientRepository.CountByIdsAndCompanyId(ingredientIds, product.CompanyId);

        if (foundIngredientsCount != ingredientIds.Count) return Errors.Ingredient.IngredientNotFound;

        product.UpdateFormFields(request.CategoryId, request.Name, request.Description, request.Price);
        product.ReplaceIngredients(request.Ingredients.Select(x => (x.IngredientId, x.Quantity)).ToList());

        return Result.Success;
    }
}

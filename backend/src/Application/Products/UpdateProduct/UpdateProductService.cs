using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Products.UpdateProduct;

public class UpdateProductService(
    IProductRepository productRepository,
    IIngredientRepository ingredientRepository,
    IOptionGroupRepository optionGroupRepository) : IServiceHandler<UpdateProductRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateProductRequest request)
    {
        var product = await productRepository.GetWithDetailsById(request.ProductId);

        if (product is null) return Errors.Product.ProductNotFound;

        var ingredientIds = request.Ingredients.Select(x => x.IngredientId).ToList();

        var foundIngredientsCount = await ingredientRepository.CountByIdsAndCompanyId(ingredientIds, product.CompanyId);

        if (foundIngredientsCount != ingredientIds.Count) return Errors.Ingredient.IngredientNotFound;

        var foundOptionGroupsCount = await optionGroupRepository.CountByIdsAndCompanyId(request.OptionGroupIds, product.CompanyId);

        if (foundOptionGroupsCount != request.OptionGroupIds.Count) return Errors.OptionGroup.OptionGroupNotFound;

        product.UpdateFormFields(request.CategoryId, request.Name, request.Description, request.Price);
        product.ReplaceIngredients(request.Ingredients.Select(x => (x.IngredientId, x.Quantity)).ToList());
        product.ReplaceOptionGroups(request.OptionGroupIds);

        return Result.Success;
    }
}

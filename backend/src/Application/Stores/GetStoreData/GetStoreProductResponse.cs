using Application.OptionGroups.Common;
using Application.Products.Common;
using Domain.Products;

namespace Application.Stores.GetStoreData;

public record GetStoreProductResponse(
    Guid Id,
    string Name,
    string? Description,
    string? UrlImage,
    decimal Price,
    string CategoryName,
    IEnumerable<ProductIngredientResponse> Ingredients,
    IEnumerable<OptionGroupResponse> OptionGroups)
{
    public static GetStoreProductResponse From(Product product, string? urlImage)
    {
        return new GetStoreProductResponse(
            product.Id,
            product.Name,
            product.Description,
            urlImage,
            product.Price,
            product.Category!.Name,
            product.Ingredients.Select(ProductIngredientResponse.From),
            product.OptionGroups.OrderBy(x => x.Position).Select(x => OptionGroupResponse.From(x.OptionGroup!)));
    }
}

using Application.Products.Common;
using Domain.Products;

namespace Application.Products.GetProduct;

public record GetProductResponse(
    Guid Id,
    string Name,
    string? Description,
    string? UrlImage,
    decimal Price,
    Guid? CategoryId,
    IEnumerable<ProductIngredientResponse> Ingredients)
{
    public static GetProductResponse From(Product product, string? urlImage)
    {
        return new GetProductResponse(
            product.Id,
            product.Name,
            product.Description,
            urlImage,
            product.Price,
            product.CategoryId,
            product.Ingredients.Select(ProductIngredientResponse.From));
    }
}

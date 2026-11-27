using Domain.Products;

namespace Application.Stores.GetStoreData;

public record GetStoreProductResponse(
    Guid Id,
    string Name,
    string? Description,
    string? UrlImage,
    decimal Price,
    string CategoryName)
{
    public static GetStoreProductResponse From(Product product, string? urlImage)
    {
        return new GetStoreProductResponse(
            product.Id,
            product.Name,
            product.Description,
            urlImage,
            product.Price,
            product.Category!.Name);
    }
}
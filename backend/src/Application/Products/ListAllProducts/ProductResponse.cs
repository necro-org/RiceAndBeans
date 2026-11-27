using Domain.Products;

namespace Application.Products.ListAllProducts;

public record ProductResponse(
    Guid Id,
    string Name,
    string? Description,
    decimal Price,
    string? CategoryName)
{
    public static ProductResponse From(Product product)
    {
        return new ProductResponse(
            product.Id,
            product.Name,
            product.Description,
            product.Price,
            product.Category?.Name);
    }
}
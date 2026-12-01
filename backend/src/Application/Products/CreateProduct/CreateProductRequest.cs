using Application.Products.Common;

namespace Application.Products.CreateProduct;

public record CreateProductRequest(
    Guid? CategoryId,
    string Name,
    string? Description,
    decimal Price,
    List<ProductIngredientRequest> Ingredients,
    List<Guid> OptionGroupIds);

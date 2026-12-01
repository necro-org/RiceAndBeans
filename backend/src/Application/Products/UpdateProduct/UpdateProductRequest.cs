using Application.Products.Common;

namespace Application.Products.UpdateProduct;

public record UpdateProductRequest(
    Guid ProductId,
    Guid? CategoryId,
    string Name,
    string? Description,
    decimal Price,
    List<ProductIngredientRequest> Ingredients,
    List<Guid> OptionGroupIds);

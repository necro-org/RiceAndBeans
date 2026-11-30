using FluentValidation;

namespace Application.Products.Common;

public class ProductIngredientRequestValidator : AbstractValidator<ProductIngredientRequest>
{
    public ProductIngredientRequestValidator()
    {
        RuleFor(x => x.IngredientId).NotEqual(Guid.Empty);
        RuleFor(x => x.Quantity).InclusiveBetween(1, 99);
    }
}

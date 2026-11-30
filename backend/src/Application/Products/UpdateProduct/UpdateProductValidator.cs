using Application.Products.Common;
using FluentValidation;

namespace Application.Products.UpdateProduct;

public class UpdateProductValidator : AbstractValidator<UpdateProductRequest>
{
    public UpdateProductValidator()
    {
        RuleFor(x => x.ProductId).NotEqual(Guid.Empty);
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.Ingredients)
            .NotNull()
            .Must(x => x.DistinctBy(i => i.IngredientId).Count() == x.Count)
            .WithMessage("Os ingredientes não podem se repetir.");
        RuleForEach(x => x.Ingredients).SetValidator(new ProductIngredientRequestValidator());
    }
}

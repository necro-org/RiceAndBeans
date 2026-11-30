using Application.Products.Common;
using FluentValidation;

namespace Application.Products.CreateProduct;

public class CreateProductValidator : AbstractValidator<CreateProductRequest>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.CategoryId);
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.Description);
        RuleFor(x => x.Price);
        RuleFor(x => x.Ingredients)
            .NotNull()
            .Must(x => x.DistinctBy(i => i.IngredientId).Count() == x.Count)
            .WithMessage("Os ingredientes não podem se repetir.");
        RuleForEach(x => x.Ingredients).SetValidator(new ProductIngredientRequestValidator());
    }
}

using FluentValidation;

namespace Application.Carts.AddCartItem;

public class AddCartItemValidator : AbstractValidator<AddCartItemRequest>
{
    public AddCartItemValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
        RuleFor(x => x.ProductId).NotEqual(Guid.Empty);
        RuleFor(x => x.Quantity).InclusiveBetween(1, 99);
        RuleFor(x => x.Note).MaximumLength(250);
        RuleFor(x => x.Ingredients)
            .Must(x => x is null || x.DistinctBy(i => i.IngredientId).Count() == x.Count)
            .WithMessage("Os ingredientes não podem se repetir.");
        RuleForEach(x => x.Ingredients).ChildRules(ingredient =>
        {
            ingredient.RuleFor(x => x.IngredientId).NotEqual(Guid.Empty);
            ingredient.RuleFor(x => x.Quantity).GreaterThanOrEqualTo(0);
        });
        RuleForEach(x => x.Options).ChildRules(option =>
        {
            option.RuleFor(x => x.OptionId).NotEqual(Guid.Empty);
            option.RuleFor(x => x.Quantity).GreaterThanOrEqualTo(1);
        });
    }
}

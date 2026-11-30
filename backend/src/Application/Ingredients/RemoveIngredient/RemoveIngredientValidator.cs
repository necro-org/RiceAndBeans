using FluentValidation;

namespace Application.Ingredients.RemoveIngredient;

public class RemoveIngredientValidator : AbstractValidator<RemoveIngredientRequest>
{
    public RemoveIngredientValidator()
    {
        RuleFor(x => x.IngredientId).NotEqual(Guid.Empty);
    }
}

using Application.Common.Positions;
using FluentValidation;

namespace Application.Categories.ChangeCategoriesPosition;

public class ChangeCategoriesPositionValidator : AbstractValidator<ChangeCategoriesPositionRequest>
{
    public ChangeCategoriesPositionValidator()
    {
        RuleFor(x => x.Positions).SetValidator(new PositionsValidator());
    }
}

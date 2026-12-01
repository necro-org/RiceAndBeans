using Application.Common.Positions;
using FluentValidation;

namespace Application.Products.ChangeProductsPosition;

public class ChangeProductsPositionValidator : AbstractValidator<ChangeProductsPositionRequest>
{
    public ChangeProductsPositionValidator()
    {
        RuleFor(x => x.Positions).SetValidator(new PositionsValidator());
    }
}

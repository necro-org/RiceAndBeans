using FluentValidation;

namespace Application.Common.Positions;

public class PositionRequestValidator : AbstractValidator<PositionRequest>
{
    public PositionRequestValidator()
    {
        RuleFor(x => x.Id).NotEqual(Guid.Empty);
        RuleFor(x => x.NewPosition).GreaterThan(0);
    }
}

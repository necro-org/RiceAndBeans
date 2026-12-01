using FluentValidation;

namespace Application.OptionGroups.Common;

public class OptionRequestValidator : AbstractValidator<OptionRequest>
{
    public OptionRequestValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Price).GreaterThanOrEqualTo(0);
        RuleFor(x => x.MaxQuantity).InclusiveBetween(1, 99);
    }
}

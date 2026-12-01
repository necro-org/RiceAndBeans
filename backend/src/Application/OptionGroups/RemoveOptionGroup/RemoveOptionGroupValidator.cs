using FluentValidation;

namespace Application.OptionGroups.RemoveOptionGroup;

public class RemoveOptionGroupValidator : AbstractValidator<RemoveOptionGroupRequest>
{
    public RemoveOptionGroupValidator()
    {
        RuleFor(x => x.OptionGroupId).NotEqual(Guid.Empty);
    }
}

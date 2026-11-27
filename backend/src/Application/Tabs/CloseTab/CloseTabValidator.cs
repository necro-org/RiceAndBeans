using FluentValidation;

namespace Application.Tabs.CloseTab;

public class CloseTabValidator : AbstractValidator<CloseTabRequest>
{
    public CloseTabValidator()
    {
        RuleFor(x => x.TabId).NotEqual(Guid.Empty);
    }
}

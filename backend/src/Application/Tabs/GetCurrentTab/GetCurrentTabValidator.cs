using FluentValidation;

namespace Application.Tabs.GetCurrentTab;

public class GetCurrentTabValidator : AbstractValidator<GetCurrentTabRequest>
{
    public GetCurrentTabValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
    }
}

using FluentValidation;

namespace Application.Tabs.ListTabsByPeriod;

public class ListTabsByPeriodValidator : AbstractValidator<ListTabsByPeriodRequest>
{
    private static readonly TimeSpan MaxPeriod = TimeSpan.FromDays(31);

    public ListTabsByPeriodValidator()
    {
        RuleFor(x => x.StartDate).NotEmpty();
        RuleFor(x => x.EndDate).NotEmpty().GreaterThan(x => x.StartDate);
        RuleFor(x => x)
            .Must(x => x.EndDate - x.StartDate <= MaxPeriod)
            .WithName("Period")
            .WithMessage("O período não pode ser maior que 31 dias.");
    }
}

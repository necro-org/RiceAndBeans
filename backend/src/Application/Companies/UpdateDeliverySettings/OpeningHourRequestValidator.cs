using FluentValidation;

namespace Application.Companies.UpdateDeliverySettings;

public class OpeningHourRequestValidator : AbstractValidator<OpeningHourRequest>
{
    public OpeningHourRequestValidator()
    {
        RuleFor(x => x.DayOfWeek).IsInEnum();
        RuleFor(x => x.ClosesAt)
            .NotEqual(x => x.OpensAt)
            .WithMessage("O horário de fechamento deve ser diferente do de abertura.");
    }
}

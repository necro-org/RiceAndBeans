using FluentValidation;

namespace Application.Companies.UpdateDeliverySettings;

public class UpdateDeliverySettingsValidator : AbstractValidator<UpdateDeliverySettingsRequest>
{
    public UpdateDeliverySettingsValidator()
    {
        RuleFor(x => x.DeliveryEstimate).MaximumLength(50);
        RuleFor(x => x.AcceptedPaymentMethods).NotNull();
        RuleForEach(x => x.AcceptedPaymentMethods).IsInEnum();
        RuleFor(x => x.OpeningHours).NotNull();
        RuleForEach(x => x.OpeningHours).SetValidator(new OpeningHourRequestValidator());

        When(x => x.DeliveryEnabled, () =>
        {
            RuleFor(x => x.DeliveryEstimate)
                .NotEmpty()
                .WithMessage("Informe o tempo estimado de entrega ou retirada.");
            RuleFor(x => x.AcceptedPaymentMethods)
                .NotEmpty()
                .WithMessage("Informe ao menos uma forma de pagamento aceita.");
            RuleFor(x => x.OpeningHours)
                .NotEmpty()
                .WithMessage("Informe ao menos um horário de funcionamento.");
        });
    }
}

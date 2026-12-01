using Application.OptionGroups.Common;
using FluentValidation;

namespace Application.OptionGroups.UpdateOptionGroup;

public class UpdateOptionGroupValidator : AbstractValidator<UpdateOptionGroupRequest>
{
    public UpdateOptionGroupValidator()
    {
        RuleFor(x => x.OptionGroupId).NotEqual(Guid.Empty);
        RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
        RuleFor(x => x.MinSelections).GreaterThanOrEqualTo(0);
        RuleFor(x => x.MaxSelections)
            .GreaterThanOrEqualTo(1)
            .GreaterThanOrEqualTo(x => x.MinSelections)
            .WithMessage("O máximo de escolhas deve ser maior ou igual ao mínimo.");
        RuleFor(x => x.Options).NotEmpty().WithMessage("Informe ao menos uma opção.");
        RuleForEach(x => x.Options).SetValidator(new OptionRequestValidator());
        RuleFor(x => x)
            .Must(x => x.Options is null || x.Options.Sum(o => o.MaxQuantity) >= x.MinSelections)
            .WithMessage("As opções não permitem atingir o mínimo de escolhas.");
    }
}

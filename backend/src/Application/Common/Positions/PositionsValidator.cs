using FluentValidation;

namespace Application.Common.Positions;

public class PositionsValidator : AbstractValidator<List<PositionRequest>>
{
    public PositionsValidator()
    {
        RuleForEach(list => list).SetValidator(new PositionRequestValidator());
        RuleFor(list => list)
            .Must(list => list.Count > 0).WithMessage("Informe a lista de registros.")
            .Must(list => list.Select(x => x.Id).Distinct().Count() == list.Count).WithMessage("Os registros não podem se repetir.")
            .Must(list => list.Select(x => x.NewPosition).Distinct().Count() == list.Count).WithMessage("As posições não podem se repetir.")
            .Must(list => list.All(x => x.NewPosition >= 1 && x.NewPosition <= list.Count)).WithMessage(list => $"A posição deve estar entre 1 e {list.Count}.");
    }
}

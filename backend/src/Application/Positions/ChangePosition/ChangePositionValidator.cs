using FluentValidation;

namespace Application.Positions.ChangePosition;

public class ChangePositionValidator : AbstractValidator<IEnumerable<ChangePositionRequest>>
{
    public ChangePositionValidator()
    {
        RuleForEach(list => list).SetValidator(new ChangePositionRequestValidator());
        RuleFor(list => list)
            .Must(list => list.Any()).WithMessage("Informe a lista de registros.")
            .Must(list => list.Select(x => x.NewPosition).Distinct().Count() == list.Count()).WithMessage("As posições não podem se repetir.")
            .Must(list => list.All(x => x.NewPosition >= 1 && x.NewPosition <= list.Count())).WithMessage(list => $"A posição deve estar entre 1 e {list.Count()}.");
    }
}
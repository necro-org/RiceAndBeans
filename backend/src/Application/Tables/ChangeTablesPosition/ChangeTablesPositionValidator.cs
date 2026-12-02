using Application.Common.Positions;
using FluentValidation;

namespace Application.Tables.ChangeTablesPosition;

public class ChangeTablesPositionValidator : AbstractValidator<ChangeTablesPositionRequest>
{
    public ChangeTablesPositionValidator()
    {
        RuleFor(x => x.Positions).SetValidator(new PositionsValidator());
    }
}

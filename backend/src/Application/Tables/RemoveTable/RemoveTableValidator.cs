using FluentValidation;

namespace Application.Tables.RemoveTable;

public class RemoveTableValidator : AbstractValidator<RemoveTableRequest>
{
    public RemoveTableValidator()
    {
        RuleFor(x => x.TableId).NotEqual(Guid.Empty);
    }
}

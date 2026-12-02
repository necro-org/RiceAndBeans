using FluentValidation;

namespace Application.Tables.UpdateTable;

public class UpdateTableValidator : AbstractValidator<UpdateTableRequest>
{
    public UpdateTableValidator()
    {
        RuleFor(x => x.TableId).NotEqual(Guid.Empty);
        RuleFor(x => x.Name).NotEmpty().MaximumLength(50);
    }
}

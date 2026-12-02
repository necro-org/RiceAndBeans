using FluentValidation;

namespace Application.Tables.CreateTable;

public class CreateTableValidator : AbstractValidator<CreateTableRequest>
{
    public CreateTableValidator()
    {
        RuleFor(x => x.Name).NotEmpty().MaximumLength(50);
    }
}

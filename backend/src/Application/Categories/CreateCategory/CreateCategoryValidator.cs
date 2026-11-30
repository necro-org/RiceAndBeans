using FluentValidation;

namespace Application.Categories.CreateCategory;

public class CreateCategoryValidator : AbstractValidator<CreateCategoryRequest>
{
    public CreateCategoryValidator()
    {
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.AvailableDays).NotNull();
        RuleForEach(x => x.AvailableDays).IsInEnum();
        RuleFor(x => x)
            .Must(x => x.AvailableFrom.HasValue == x.AvailableUntil.HasValue)
            .WithMessage("Informe o horário de início e de fim, ou deixe os dois em branco.");
        RuleFor(x => x)
            .Must(x => x.AvailableFrom is null || x.AvailableUntil is null || x.AvailableFrom < x.AvailableUntil)
            .WithMessage("O horário de fim deve ser maior que o de início.");
    }
}

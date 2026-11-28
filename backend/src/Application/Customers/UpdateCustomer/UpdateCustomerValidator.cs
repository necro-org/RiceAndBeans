using FluentValidation;

namespace Application.Customers.UpdateCustomer;

public class UpdateCustomerValidator : AbstractValidator<UpdateCustomerRequest>
{
    public UpdateCustomerValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
        RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Phone)
            .Matches(@"^\d{11}$")
            .When(x => !string.IsNullOrWhiteSpace(x.Phone));
    }
}

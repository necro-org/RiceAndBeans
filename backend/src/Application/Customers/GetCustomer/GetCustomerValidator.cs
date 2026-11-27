using FluentValidation;

namespace Application.Customers.GetCustomer;

public class GetCustomerValidator : AbstractValidator<GetCustomerRequest>
{
    public GetCustomerValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
    }
}

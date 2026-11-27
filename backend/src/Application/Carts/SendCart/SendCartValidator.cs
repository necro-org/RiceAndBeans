using FluentValidation;

namespace Application.Carts.SendCart;

public class SendCartValidator : AbstractValidator<SendCartRequest>
{
    public SendCartValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
    }
}

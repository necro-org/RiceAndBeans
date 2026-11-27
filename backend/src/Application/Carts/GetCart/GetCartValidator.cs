using FluentValidation;

namespace Application.Carts.GetCart;

public class GetCartValidator : AbstractValidator<GetCartRequest>
{
    public GetCartValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
    }
}

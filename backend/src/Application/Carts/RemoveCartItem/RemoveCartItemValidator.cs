using FluentValidation;

namespace Application.Carts.RemoveCartItem;

public class RemoveCartItemValidator : AbstractValidator<RemoveCartItemRequest>
{
    public RemoveCartItemValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
        RuleFor(x => x.CartItemId).NotEqual(Guid.Empty);
    }
}

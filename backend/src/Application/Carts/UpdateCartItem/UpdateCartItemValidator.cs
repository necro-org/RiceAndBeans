using FluentValidation;

namespace Application.Carts.UpdateCartItem;

public class UpdateCartItemValidator : AbstractValidator<UpdateCartItemRequest>
{
    public UpdateCartItemValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
        RuleFor(x => x.CartItemId).NotEqual(Guid.Empty);
        RuleFor(x => x.Quantity).InclusiveBetween(1, 99);
        RuleFor(x => x.Note).MaximumLength(250);
    }
}

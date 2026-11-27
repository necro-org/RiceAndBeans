using FluentValidation;

namespace Application.Orders.CancelOrder;

public class CancelOrderValidator : AbstractValidator<CancelOrderRequest>
{
    public CancelOrderValidator()
    {
        RuleFor(x => x.CustomerId).NotEqual(Guid.Empty);
        RuleFor(x => x.OrderId).NotEqual(Guid.Empty);
    }
}

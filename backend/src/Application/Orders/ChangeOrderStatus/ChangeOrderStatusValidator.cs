using FluentValidation;

namespace Application.Orders.ChangeOrderStatus;

public class ChangeOrderStatusValidator : AbstractValidator<ChangeOrderStatusRequest>
{
    public ChangeOrderStatusValidator()
    {
        RuleFor(x => x.OrderId).NotEqual(Guid.Empty);
        RuleFor(x => x.Status).IsInEnum();
    }
}

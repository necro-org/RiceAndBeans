using Application.Common.Extensions;
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Carts.UpdateCartItem;

public class UpdateCartItemService(
    ICartItemRepository cartItemRepository) : IServiceHandler<UpdateCartItemRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateCartItemRequest request)
    {
        var cartItem = await cartItemRepository.GetByIdAndCustomerId(request.CartItemId, request.CustomerId);

        if (cartItem is null) return Errors.Cart.CartItemNotFound;

        cartItem.UpdateFormFields(request.Quantity, request.Note.TrimToNull());

        return Result.Success;
    }
}

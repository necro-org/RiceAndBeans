using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Carts.RemoveCartItem;

public class RemoveCartItemService(
    ICartItemRepository cartItemRepository) : IServiceHandler<RemoveCartItemRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveCartItemRequest request)
    {
        var cartItem = await cartItemRepository.GetByIdAndCustomerId(request.CartItemId, request.CustomerId);

        if (cartItem is null) return Errors.Cart.CartItemNotFound;

        cartItemRepository.Remove(cartItem);

        return Result.Success;
    }
}

using Application.Common.ServiceHandler;
using Application.Picturies.GetPictureUrl;
using Contracts.Repositories;
using Contracts.Services.FileManager;
using Contracts.Services.Time;
using Domain.Common.Errors;
using Domain.Products;
using ErrorOr;

namespace Application.Carts.GetCart;

public class GetCartService(
    ICustomerRepository customerRepository,
    ICartItemRepository cartItemRepository,
    IGetPictureUrlService getPictureUrlService,
    IFileManagerSettings fileManagerSettings,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<GetCartRequest, ErrorOr<CartResponse>>
{
    public async Task<ErrorOr<CartResponse>> Handler(GetCartRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var cartItems = await cartItemRepository.GetAllWithProductByCustomerIdUntracked(customer.Id);

        var productsPictures = await getPictureUrlService.Handler(
            nameof(Product),
            cartItems.Select(x => x.ProductId).Distinct());

        var brasiliaNow = dateTimeProvider.BrasiliaNow;

        var items = cartItems
            .Select(cartItem => CartItemResponse.From(
                cartItem,
                productsPictures
                    .Where(x => x.EntityId == cartItem.ProductId)
                    .Select(x => x.GetUrl(fileManagerSettings.BaseUrl))
                    .FirstOrDefault(),
                cartItem.Product!.IsAvailableAt(brasiliaNow)))
            .ToList();

        return new CartResponse(items, items.Sum(x => x.Subtotal));
    }
}

using Application.Common.Extensions;
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Time;
using Domain.Carts;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Carts.AddCartItem;

public class AddCartItemService(
    ICustomerRepository customerRepository,
    IProductRepository productRepository,
    ICartItemRepository cartItemRepository,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<AddCartItemRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(AddCartItemRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var product = await productRepository.GetByIdUntracked(request.ProductId);

        if (product is null || product.CompanyId != customer.CompanyId) return Errors.Product.ProductNotFound;

        var note = request.Note.TrimToNull();

        var existingCartItem = await cartItemRepository.GetByCustomerIdProductIdAndNote(customer.Id, product.Id, note);

        if (existingCartItem is not null)
        {
            existingCartItem.IncreaseQuantity(request.Quantity);
        }
        else
        {
            await cartItemRepository.Add(new CartItem(
                customer.Id,
                product.Id,
                request.Quantity,
                note,
                dateTimeProvider.UtcNow));
        }

        return Result.Success;
    }
}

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
    ICompanyRepository companyRepository,
    IProductRepository productRepository,
    ICartItemRepository cartItemRepository,
    ITableRepository tableRepository,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<AddCartItemRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(AddCartItemRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var company = await companyRepository.GetByIdUntracked(customer.CompanyId);

        if (company is null) return Errors.Company.CompanyNotFound;

        var isAtTable = request.TableId is { } tableId
                        && await tableRepository.ExistsByIdAndCompanyId(tableId, customer.CompanyId);

        if (!isAtTable && !company.IsOpenAt(dateTimeProvider.BrasiliaNow)) return Errors.Company.StoreClosed;

        var product = await productRepository.GetWithDetailsByIdUntracked(request.ProductId);

        if (product is null || product.CompanyId != customer.CompanyId) return Errors.Product.ProductNotFound;

        if (!product.IsAvailableAt(dateTimeProvider.BrasiliaNow)) return Errors.Product.ProductUnavailable;

        var requestedIngredients = request.Ingredients ?? [];

        if (!requestedIngredients.All(x => product.AllowsIngredientQuantity(x.IngredientId, x.Quantity)))
            return Errors.Cart.InvalidIngredientQuantity;

        var reducedIngredients = requestedIngredients
            .Where(x => product.IsIngredientReduced(x.IngredientId, x.Quantity))
            .Select(x => new CartItemIngredient(x.IngredientId, x.Quantity))
            .ToList();

        var selectedOptions = (request.Options ?? [])
            .Select(x => new CartItemOption(x.OptionId, x.Quantity))
            .ToList();

        if (!product.AcceptsOptions(selectedOptions.Select(x => (x.OptionId, x.Quantity)).ToList()))
            return Errors.Cart.InvalidOptions;

        var note = request.Note.TrimToNull();

        var candidateCartItems = await cartItemRepository.GetAllByCustomerIdProductIdAndNote(customer.Id, product.Id, note);

        var existingCartItem = candidateCartItems.FirstOrDefault(x => x.HasSameCustomization(reducedIngredients, selectedOptions));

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
                reducedIngredients,
                selectedOptions,
                dateTimeProvider.UtcNow));
        }

        return Result.Success;
    }
}

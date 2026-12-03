using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Time;
using Domain.Common.Errors;
using Domain.Orders;
using Domain.Tabs;
using ErrorOr;

namespace Application.Carts.SendCart;

public class SendCartService(
    ICustomerRepository customerRepository,
    ICompanyRepository companyRepository,
    ICartItemRepository cartItemRepository,
    ITabRepository tabRepository,
    IOrderRepository orderRepository,
    ITableRepository tableRepository,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<SendCartRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(SendCartRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var company = await companyRepository.GetByIdUntracked(customer.CompanyId);

        if (company is null) return Errors.Company.CompanyNotFound;

        var table = request.TableId is { } tableId
            ? await tableRepository.GetByIdAndCompanyIdUntracked(tableId, customer.CompanyId)
            : null;

        var brasiliaNow = dateTimeProvider.BrasiliaNow;

        if (table is null && !company.IsOpenAt(brasiliaNow)) return Errors.Company.StoreClosed;

        var cartItems = await cartItemRepository.GetAllWithProductByCustomerId(customer.Id);

        if (cartItems.Count == 0) return Errors.Cart.CartIsEmpty;

        var unavailableProductNames = cartItems
            .Where(x => !x.Product!.IsAvailableAt(brasiliaNow))
            .Select(x => x.Product!.Name)
            .Distinct()
            .ToList();

        if (unavailableProductNames.Count > 0) return Errors.Cart.UnavailableProducts(unavailableProductNames);

        var productNamesWithInvalidOptions = cartItems
            .Where(x => !x.HasValidOptions())
            .Select(x => x.Product!.Name)
            .Distinct()
            .ToList();

        if (productNamesWithInvalidOptions.Count > 0)
            return Errors.Cart.ProductsWithInvalidOptions(productNamesWithInvalidOptions);

        var now = dateTimeProvider.UtcNow;

        var tab = await tabRepository.GetOpenByCustomerIdAndTableIdUntracked(customer.Id, table?.Id);

        if (tab is null)
        {
            var lastNumber = await tabRepository.GetLastNumberByCompanyIdUntracked(customer.CompanyId);

            tab = new Tab(customer.CompanyId, customer.Id, lastNumber + 1, now, table);

            await tabRepository.Add(tab);
        }

        var order = new Order(tab.Id, now);

        foreach (var cartItem in cartItems)
        {
            order.AddItem(
                cartItem.Product!,
                cartItem.Quantity,
                cartItem.Note,
                cartItem.GetReducedIngredients(),
                cartItem.GetSelectedOptions());
        }

        await orderRepository.Add(order);

        cartItemRepository.RemoveRange(cartItems);

        return Result.Success;
    }
}

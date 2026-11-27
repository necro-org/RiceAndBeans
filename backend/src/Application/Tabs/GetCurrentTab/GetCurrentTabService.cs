using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Tabs.GetCurrentTab;

public class GetCurrentTabService(
    ICustomerRepository customerRepository,
    ITabRepository tabRepository) : IServiceHandler<GetCurrentTabRequest, ErrorOr<CurrentTabResponse>>
{
    public async Task<ErrorOr<CurrentTabResponse>> Handler(GetCurrentTabRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var tab = await tabRepository.GetOpenWithOrdersByCustomerIdUntracked(customer.Id);

        if (tab is null) return new CurrentTabResponse(null);

        return new CurrentTabResponse(TabResponse.From(tab));
    }
}

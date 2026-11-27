using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;

namespace Application.Tabs.ListOpenTabs;

public class ListOpenTabsService(
    IUserAuthenticated userAuthenticated,
    ITabRepository tabRepository) : IServiceHandler<Unit, IEnumerable<OpenTabResponse>>
{
    public async Task<IEnumerable<OpenTabResponse>> Handler(Unit request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var tabs = await tabRepository.GetAllOpenWithCustomerAndOrdersByCompanyIdUntracked(companyId);

        return tabs.Select(OpenTabResponse.From);
    }
}

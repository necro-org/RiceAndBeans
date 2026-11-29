using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using ErrorOr;

namespace Application.Tabs.ListTabsByPeriod;

public class ListTabsByPeriodService(
    IUserAuthenticated userAuthenticated,
    ITabRepository tabRepository) : IServiceHandler<ListTabsByPeriodRequest, ErrorOr<List<TabSummaryResponse>>>
{
    public async Task<ErrorOr<List<TabSummaryResponse>>> Handler(ListTabsByPeriodRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var tabs = await tabRepository.GetAllWithCustomerAndOrdersByCompanyIdAndPeriodUntracked(
            companyId,
            request.StartDate.ToUniversalTime(),
            request.EndDate.ToUniversalTime());

        return tabs.Select(TabSummaryResponse.From).ToList();
    }
}

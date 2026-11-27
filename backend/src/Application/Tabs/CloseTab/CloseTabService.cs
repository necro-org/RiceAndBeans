using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Contracts.Services.Time;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Tabs.CloseTab;

public class CloseTabService(
    IUserAuthenticated userAuthenticated,
    ITabRepository tabRepository,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<CloseTabRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CloseTabRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var tab = await tabRepository.GetWithOrdersByIdAndCompanyId(request.TabId, companyId);

        if (tab is null) return Errors.Tab.TabNotFound;

        var result = tab.Close(dateTimeProvider.UtcNow);

        if (result.IsError) return result.Errors;

        return Result.Success;
    }
}

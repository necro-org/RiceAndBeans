using Application.Common.ServiceHandler;
using Application.OptionGroups.Common;
using Contracts.Repositories;
using Contracts.Services.Authentication;

namespace Application.OptionGroups.ListAllOptionGroups;

public class ListAllOptionGroupsService(
    IUserAuthenticated userAuthenticated,
    IOptionGroupRepository optionGroupRepository)
    : IServiceHandler<Unit, IEnumerable<OptionGroupResponse>>
{
    public async Task<IEnumerable<OptionGroupResponse>> Handler(Unit _)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var optionGroups = await optionGroupRepository.GetAllWithOptionsByCompanyIdUntracked(companyId);

        return optionGroups.Select(OptionGroupResponse.From);
    }
}

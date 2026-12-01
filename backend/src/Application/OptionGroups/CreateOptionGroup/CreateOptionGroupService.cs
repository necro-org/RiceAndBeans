using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.OptionGroups;
using ErrorOr;

namespace Application.OptionGroups.CreateOptionGroup;

public class CreateOptionGroupService(
    IUserAuthenticated userAuthenticated,
    IOptionGroupRepository optionGroupRepository) : IServiceHandler<CreateOptionGroupRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CreateOptionGroupRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var optionGroup = new OptionGroup(companyId, request.Name, request.MinSelections, request.MaxSelections);

        optionGroup.ReplaceOptions(request.Options
            .Select(x => ((Guid?)null, x.Name, x.Price, x.MaxQuantity))
            .ToList());

        await optionGroupRepository.Add(optionGroup);

        return Result.Success;
    }
}

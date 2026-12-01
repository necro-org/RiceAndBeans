using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.OptionGroups.UpdateOptionGroup;

public class UpdateOptionGroupService(
    IUserAuthenticated userAuthenticated,
    IOptionGroupRepository optionGroupRepository) : IServiceHandler<UpdateOptionGroupRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateOptionGroupRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var optionGroup = await optionGroupRepository.GetWithOptionsByIdAndCompanyId(request.OptionGroupId, companyId);

        if (optionGroup is null) return Errors.OptionGroup.OptionGroupNotFound;

        optionGroup.UpdateFormFields(request.Name, request.MinSelections, request.MaxSelections);
        optionGroup.ReplaceOptions(request.Options
            .Select(x => (x.Id, x.Name, x.Price, x.MaxQuantity))
            .ToList());

        return Result.Success;
    }
}

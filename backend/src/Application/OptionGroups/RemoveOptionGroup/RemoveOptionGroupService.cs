using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.OptionGroups.RemoveOptionGroup;

public class RemoveOptionGroupService(
    IUserAuthenticated userAuthenticated,
    IOptionGroupRepository optionGroupRepository,
    IProductRepository productRepository) : IServiceHandler<RemoveOptionGroupRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveOptionGroupRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var optionGroup = await optionGroupRepository.GetWithOptionsByIdAndCompanyId(request.OptionGroupId, companyId);

        if (optionGroup is null) return Errors.OptionGroup.OptionGroupNotFound;

        if (await productRepository.ExistsByOptionGroupId(optionGroup.Id)) return Errors.OptionGroup.OptionGroupInUse;

        optionGroupRepository.Remove(optionGroup);

        return Result.Success;
    }
}

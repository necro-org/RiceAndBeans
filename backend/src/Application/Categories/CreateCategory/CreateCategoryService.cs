using Application.Common.ServiceHandler;
using Contracts.Services.Authentication;
using Domain.Categories;
using Contracts.Repositories;
using ErrorOr;

namespace Application.Categories.CreateCategory;

public class CreateCategoryService(
    IUserAuthenticated userAuthenticated,
    ICategoryRepository categoryRepository) : IServiceHandler<CreateCategoryRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CreateCategoryRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var lastPosition = await categoryRepository.GetLastPositionByCompanyIdUntracked(companyId);

        var currentPosition = lastPosition + 1;

        var category = new Category(
            companyId,
            request.Name,
            currentPosition,
            request.AvailableDays,
            request.AvailableFrom,
            request.AvailableUntil);

        await categoryRepository.Add(category);

        return Result.Success;
    }
}
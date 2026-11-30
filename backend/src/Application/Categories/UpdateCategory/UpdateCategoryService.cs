using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Categories.UpdateCategory;

public class UpdateCategoryService(ICategoryRepository categoryRepository) : IServiceHandler<UpdateCategoryRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateCategoryRequest request)
    {
        var category = await categoryRepository.GetById(request.CategoryId);

        if (category is null) return Errors.Category.CategoryNotFound;

        category.UpdateFormFields(
            request.Name,
            request.AvailableDays,
            request.AvailableFrom,
            request.AvailableUntil);

        return Result.Success;
    }
}
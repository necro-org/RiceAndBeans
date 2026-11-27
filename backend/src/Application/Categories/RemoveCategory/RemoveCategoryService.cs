using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Categories.RemoveCategory;

public class RemoveCategoryService(
    ICategoryRepository categoryRepository) : IServiceHandler<RemoveCategoryRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveCategoryRequest request)
    {
        var category = await categoryRepository.GetById(request.CategoryId);

        if (category is null) return Errors.Category.CategoryNotFound;

        categoryRepository.Remove(category);

        return Result.Success;
    }
}
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Categories.RemoveCategory;

public class RemoveCategoryService(
    ICategoryRepository categoryRepository,
    IProductRepository productRepository) : IServiceHandler<RemoveCategoryRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveCategoryRequest request)
    {
        var category = await categoryRepository.GetById(request.CategoryId);

        if (category is null) return Errors.Category.CategoryNotFound;

        if (await productRepository.ExistsByCategoryId(category.Id)) return Errors.Category.CategoryInUse;

        categoryRepository.Remove(category);

        return Result.Success;
    }
}
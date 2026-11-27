using Domain.Categories;

namespace Application.Categories.ListAllCategories;

public record CategoryResponse(Guid Id, string Name)
{
    public static CategoryResponse From(Category category)
    {
        return new CategoryResponse(category.Id, category.Name);
    }
}
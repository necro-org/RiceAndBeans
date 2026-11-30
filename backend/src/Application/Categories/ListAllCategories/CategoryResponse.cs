using Domain.Categories;

namespace Application.Categories.ListAllCategories;

public record CategoryResponse(
    Guid Id,
    string Name,
    IEnumerable<DayOfWeek> AvailableDays,
    TimeOnly? AvailableFrom,
    TimeOnly? AvailableUntil)
{
    public static CategoryResponse From(Category category)
    {
        return new CategoryResponse(
            category.Id,
            category.Name,
            category.AvailableDays,
            category.AvailableFrom,
            category.AvailableUntil);
    }
}

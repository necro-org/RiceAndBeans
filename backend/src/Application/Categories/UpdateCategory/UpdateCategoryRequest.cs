namespace Application.Categories.UpdateCategory;

public record UpdateCategoryRequest(
    Guid CategoryId,
    string Name,
    List<DayOfWeek> AvailableDays,
    TimeOnly? AvailableFrom,
    TimeOnly? AvailableUntil);

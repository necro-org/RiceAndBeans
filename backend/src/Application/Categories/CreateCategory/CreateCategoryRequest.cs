namespace Application.Categories.CreateCategory;

public record CreateCategoryRequest(
    string Name,
    List<DayOfWeek> AvailableDays,
    TimeOnly? AvailableFrom,
    TimeOnly? AvailableUntil);

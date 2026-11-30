using Domain.Common.Entities;
using Domain.Common.Positions;
using Domain.Companies;

namespace Domain.Categories;

public class Category : Entity, IPositionable
{
    public Guid CompanyId { get; private set; }
    public string Name { get; private set; }
    public int Position { get; private set; }
    public List<DayOfWeek> AvailableDays { get; private set; } = [];
    public TimeOnly? AvailableFrom { get; private set; }
    public TimeOnly? AvailableUntil { get; private set; }
    public Company? Company { get; private set; }

    protected Category()
    {
    }

    public Category(
        Guid companyId,
        string name,
        int position,
        IEnumerable<DayOfWeek> availableDays,
        TimeOnly? availableFrom,
        TimeOnly? availableUntil)
    {
        CompanyId = companyId;
        UpdateFormFields(name, availableDays, availableFrom, availableUntil);
        ChangePosition(position);
    }

    public void UpdateFormFields(
        string name,
        IEnumerable<DayOfWeek> availableDays,
        TimeOnly? availableFrom,
        TimeOnly? availableUntil)
    {
        Name = name;
        AvailableDays = availableDays.Distinct().Order().ToList();
        AvailableFrom = availableFrom;
        AvailableUntil = availableUntil;
    }

    public bool IsAvailableAt(DateTime localDateTime)
    {
        var isAvailableOnDay = AvailableDays.Count == 0 || AvailableDays.Contains(localDateTime.DayOfWeek);

        if (!isAvailableOnDay) return false;

        if (AvailableFrom is null || AvailableUntil is null) return true;

        var time = TimeOnly.FromDateTime(localDateTime);

        return time >= AvailableFrom && time < AvailableUntil;
    }

    public void ChangePosition(int newPosition)
    {
        Position = newPosition;
    }
}

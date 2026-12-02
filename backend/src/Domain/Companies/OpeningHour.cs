using Domain.Common.Entities;

namespace Domain.Companies;

public class OpeningHour : Entity
{
    public Guid CompanyId { get; private set; }
    public DayOfWeek DayOfWeek { get; private set; }
    public TimeOnly OpensAt { get; private set; }
    public TimeOnly ClosesAt { get; private set; }

    protected OpeningHour()
    {
    }

    public OpeningHour(Guid companyId, DayOfWeek dayOfWeek, TimeOnly opensAt, TimeOnly closesAt)
    {
        CompanyId = companyId;
        DayOfWeek = dayOfWeek;
        OpensAt = opensAt;
        ClosesAt = closesAt;
    }

    public bool IsOpenAt(DateTime localDateTime)
    {
        var time = TimeOnly.FromDateTime(localDateTime);
        var day = localDateTime.DayOfWeek;

        if (OpensAt < ClosesAt) return day == DayOfWeek && time >= OpensAt && time < ClosesAt;

        var previousDay = (DayOfWeek)(((int)day + 6) % 7);

        var isOpenFromToday = day == DayOfWeek && time >= OpensAt;
        var isOpenFromPreviousDay = previousDay == DayOfWeek && time < ClosesAt;

        return isOpenFromToday || isOpenFromPreviousDay;
    }
}

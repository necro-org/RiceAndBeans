using Domain.Companies;

namespace Application.Companies.Common;

public record OpeningHourResponse(DayOfWeek DayOfWeek, TimeOnly OpensAt, TimeOnly ClosesAt)
{
    public static OpeningHourResponse From(OpeningHour openingHour)
    {
        return new OpeningHourResponse(openingHour.DayOfWeek, openingHour.OpensAt, openingHour.ClosesAt);
    }
}

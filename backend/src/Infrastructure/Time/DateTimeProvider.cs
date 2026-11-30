using Contracts.Services.Time;

namespace Infrastructure.Time;

public class DateTimeProvider : IDateTimeProvider
{
    private static readonly TimeZoneInfo BrasiliaTimeZone = TimeZoneInfo.FindSystemTimeZoneById("America/Sao_Paulo");

    public DateTime UtcNow => DateTime.UtcNow;

    public DateTime BrasiliaNow => TimeZoneInfo.ConvertTimeFromUtc(UtcNow, BrasiliaTimeZone);
}

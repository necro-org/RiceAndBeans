namespace Contracts.Services.Time;

public interface IDateTimeProvider
{
    DateTime UtcNow { get; }
    DateTime BrasiliaNow { get; }
}

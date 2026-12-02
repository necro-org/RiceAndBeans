namespace Application.Companies.UpdateDeliverySettings;

public record OpeningHourRequest(DayOfWeek DayOfWeek, TimeOnly OpensAt, TimeOnly ClosesAt);

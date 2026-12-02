using Domain.Companies;

namespace Application.Companies.UpdateDeliverySettings;

public record UpdateDeliverySettingsRequest(
    bool DeliveryEnabled,
    string? DeliveryEstimate,
    List<PaymentMethod> AcceptedPaymentMethods,
    List<OpeningHourRequest> OpeningHours);

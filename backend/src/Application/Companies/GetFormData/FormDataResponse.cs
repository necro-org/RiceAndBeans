using Application.Companies.Common;
using Domain.Companies;

namespace Application.Companies.GetFormData;

public record FormDataResponse(
    string Name,
    string? Description,
    string Path,
    string? UrlImage,
    bool DeliveryEnabled,
    string? DeliveryEstimate,
    IEnumerable<PaymentMethod> AcceptedPaymentMethods,
    bool OnlineSalesPaused,
    IEnumerable<OpeningHourResponse> OpeningHours)
{
    public static FormDataResponse From(Company company, string? urlImage)
    {
        return new FormDataResponse(
            company.Name,
            company.Description,
            company.Path,
            urlImage,
            company.DeliveryEnabled,
            company.DeliveryEstimate,
            company.AcceptedPaymentMethods,
            company.OnlineSalesPaused,
            company.OpeningHours
                .OrderBy(x => x.DayOfWeek)
                .ThenBy(x => x.OpensAt)
                .Select(OpeningHourResponse.From));
    }
}

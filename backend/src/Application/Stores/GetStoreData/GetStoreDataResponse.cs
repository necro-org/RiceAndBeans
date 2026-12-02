using Application.Companies.Common;
using Domain.Companies;

namespace Application.Stores.GetStoreData;

public record GetStoreDataResponse(
    Guid Id,
    string Name,
    string? Description,
    string? UrlImage,
    bool IsOpen,
    bool DeliveryEnabled,
    string? DeliveryEstimate,
    IEnumerable<PaymentMethod> AcceptedPaymentMethods,
    IEnumerable<OpeningHourResponse> OpeningHours,
    IEnumerable<GetStoreProductResponse> Products)
{
    public static GetStoreDataResponse From(
        Company company,
        string? urlImage,
        bool isOpen,
        IEnumerable<GetStoreProductResponse> products)
    {
        return new GetStoreDataResponse(
            company.Id,
            company.Name,
            company.Description,
            urlImage,
            isOpen,
            company.DeliveryEnabled,
            company.DeliveryEnabled ? company.DeliveryEstimate : null,
            company.DeliveryEnabled ? company.AcceptedPaymentMethods : [],
            company.DeliveryEnabled
                ? company.OpeningHours
                    .OrderBy(x => x.DayOfWeek)
                    .ThenBy(x => x.OpensAt)
                    .Select(OpeningHourResponse.From)
                : [],
            products);
    }
}

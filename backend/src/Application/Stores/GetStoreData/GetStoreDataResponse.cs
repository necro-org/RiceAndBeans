using Application.Companies.Common;
using Application.Tables.Common;
using Domain.Companies;
using Domain.Tables;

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
    TableResponse? Table,
    IEnumerable<GetStoreProductResponse> Products)
{
    public static GetStoreDataResponse From(
        Company company,
        string? urlImage,
        bool isOpen,
        Table? table,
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
            table is not null ? TableResponse.From(table) : null,
            products);
    }
}

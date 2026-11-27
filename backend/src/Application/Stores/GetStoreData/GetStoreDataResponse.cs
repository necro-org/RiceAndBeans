using Domain.Companies;

namespace Application.Stores.GetStoreData;

public record GetStoreDataResponse(
    Guid Id,
    string Name,
    string? Description,
    string? UrlImage,
    IEnumerable<GetStoreProductResponse> Products)
{
    public static GetStoreDataResponse From(
        Company company,
        string? urlImage,
        IEnumerable<GetStoreProductResponse> products)
    {
        return new GetStoreDataResponse(
            company.Id,
            company.Name,
            company.Description,
            urlImage,
            products);
    }
}
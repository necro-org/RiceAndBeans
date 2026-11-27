using Domain.Companies;

namespace Application.Stores.GetStores;

public record StoreData(
    Guid CompanyId,
    string CompanyName,
    string CompanyPath,
    string? CompanyUrlImage)
{
    public static StoreData From(Company company, string? urlImage)
    {
        return new StoreData(company.Id, company.Name, company.Path, urlImage);
    }
}
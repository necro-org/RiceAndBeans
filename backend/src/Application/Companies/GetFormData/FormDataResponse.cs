using Domain.Companies;

namespace Application.Companies.GetFormData;

public record FormDataResponse(string Name, string? Description, string Path, string? UrlImage)
{
    public static FormDataResponse From(Company company, string? urlImage)
    {
        return new FormDataResponse(company.Name, company.Description, company.Path, urlImage);
    }
}
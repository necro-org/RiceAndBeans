using Application.Common.ServiceHandler;
using Application.Picturies.GetPictureUrl;
using Contracts.Repositories;
using Contracts.Services.FileManager;
using Contracts.Services.Time;
using Domain.Common.Errors;
using Domain.Companies;
using Domain.Products;
using ErrorOr;

namespace Application.Stores.GetStoreData;

public class GetStoreDataService(
    ICompanyRepository companyRepository,
    IGetPictureUrlService getPictureUrlService,
    IProductRepository productRepository,
    ITableRepository tableRepository,
    IFileManagerSettings fileManagerSettings,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<GetStoreDataRequest, ErrorOr<GetStoreDataResponse>>
{
    public async Task<ErrorOr<GetStoreDataResponse>> Handler(GetStoreDataRequest request)
    {
        var company = await companyRepository.GetByPathUntracked(request.CompanyPath);

        if (company is null) return Errors.Company.CompanyNotFound;

        var brasiliaNow = dateTimeProvider.BrasiliaNow;

        var products = (await productRepository.GetAllWithCategoryRequiredByCompanyIdUntracked(company.Id))
            .Where(x => x.IsAvailableAt(brasiliaNow))
            .ToList();

        var productsPictures = await getPictureUrlService.Handler(nameof(Product), products.Select(x => x.Id));
        var urlImage = await getPictureUrlService.Handler(nameof(Company), company.Id);

        var productsResponse = new List<GetStoreProductResponse>();

        foreach (var product in products)
        {
            var productUrlImage = productsPictures
                .Where(x => x.EntityId == product.Id)
                .Select(x => x.GetUrl(fileManagerSettings.BaseUrl))
                .FirstOrDefault();

            productsResponse.Add(GetStoreProductResponse.From(product, productUrlImage));
        }

        var table = request.TableId is { } tableId
            ? await tableRepository.GetByIdAndCompanyIdUntracked(tableId, company.Id)
            : null;

        return GetStoreDataResponse.From(company, urlImage, company.IsOpenAt(brasiliaNow), table, productsResponse);
    }
}
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Companies.ChangeOnlineSalesStatus;

public class ChangeOnlineSalesStatusService(
    IUserAuthenticated userAuthenticated,
    ICompanyRepository companyRepository)
    : IServiceHandler<ChangeOnlineSalesStatusRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ChangeOnlineSalesStatusRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var company = await companyRepository.GetById(companyId);

        if (company is null) return Errors.Company.CompanyNotFound;

        if (!company.DeliveryEnabled) return Errors.Company.DeliveryDisabled;

        company.ChangeOnlineSalesPaused(request.Paused);

        return Result.Success;
    }
}

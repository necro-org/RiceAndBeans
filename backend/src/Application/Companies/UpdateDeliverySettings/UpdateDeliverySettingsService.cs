using Application.Common.Extensions;
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Companies.UpdateDeliverySettings;

public class UpdateDeliverySettingsService(
    IUserAuthenticated userAuthenticated,
    ICompanyRepository companyRepository)
    : IServiceHandler<UpdateDeliverySettingsRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateDeliverySettingsRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var company = await companyRepository.GetById(companyId);

        if (company is null) return Errors.Company.CompanyNotFound;

        company.UpdateDeliverySettings(
            request.DeliveryEnabled,
            request.DeliveryEstimate.TrimToNull(),
            request.AcceptedPaymentMethods,
            request.OpeningHours.Select(x => (x.DayOfWeek, x.OpensAt, x.ClosesAt)));

        return Result.Success;
    }
}

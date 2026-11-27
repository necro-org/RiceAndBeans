using Application.Common.ServiceHandler;
using Application.Customers.Common;
using Contracts.Repositories;
using Contracts.Services.Time;
using Domain.Common.Errors;
using Domain.Customers;
using ErrorOr;

namespace Application.Customers.CreateCustomer;

public class CreateCustomerService(
    ICompanyRepository companyRepository,
    ICustomerRepository customerRepository,
    IDateTimeProvider dateTimeProvider) : IServiceHandler<CreateCustomerRequest, ErrorOr<CustomerResponse>>
{
    public async Task<ErrorOr<CustomerResponse>> Handler(CreateCustomerRequest request)
    {
        var company = await companyRepository.GetByIdUntracked(request.CompanyId);

        if (company is null) return Errors.Company.CompanyNotFound;

        var customer = new Customer(company.Id, request.Name.Trim(), dateTimeProvider.UtcNow);

        await customerRepository.Add(customer);

        return CustomerResponse.From(customer);
    }
}

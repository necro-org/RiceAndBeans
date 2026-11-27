using Application.Common.ServiceHandler;
using Application.Customers.Common;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Customers.GetCustomer;

public class GetCustomerService(
    ICustomerRepository customerRepository) : IServiceHandler<GetCustomerRequest, ErrorOr<CustomerResponse>>
{
    public async Task<ErrorOr<CustomerResponse>> Handler(GetCustomerRequest request)
    {
        var customer = await customerRepository.GetByIdUntracked(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        return CustomerResponse.From(customer);
    }
}

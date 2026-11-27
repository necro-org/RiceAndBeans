using Application.Common.Extensions;
using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Customers.UpdateCustomer;

public class UpdateCustomerService(
    ICustomerRepository customerRepository) : IServiceHandler<UpdateCustomerRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateCustomerRequest request)
    {
        var customer = await customerRepository.GetById(request.CustomerId);

        if (customer is null) return Errors.Customer.CustomerNotFound;

        var phone = request.Phone.TrimToNull();

        customer.UpdateFormFields(request.Name.Trim(), phone);

        return Result.Success;
    }
}

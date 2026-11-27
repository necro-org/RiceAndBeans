using Api.Controllers.Common;
using Application.Common.ServiceHandler;
using Application.Customers.Common;
using Application.Customers.CreateCustomer;
using Application.Customers.GetCustomer;
using Application.Customers.UpdateCustomer;
using ErrorOr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[AllowAnonymous]
[Route("customers")]
public class CustomersController : ApiController
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(
        IServiceHandler<CreateCustomerRequest, ErrorOr<CustomerResponse>> service,
        CreateCustomerRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpGet("get")]
    public async Task<IActionResult> Get(
        IServiceHandler<GetCustomerRequest, ErrorOr<CustomerResponse>> service,
        Guid customerId)
    {
        var result = await service.Handler(new GetCustomerRequest(customerId));
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpPut("update")]
    public async Task<IActionResult> Update(
        IServiceHandler<UpdateCustomerRequest, ErrorOr<Success>> service,
        UpdateCustomerRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

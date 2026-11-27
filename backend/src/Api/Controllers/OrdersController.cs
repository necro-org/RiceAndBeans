using Api.Controllers.Common;
using Application.Common.ServiceHandler;
using Application.Orders.CancelOrder;
using Application.Orders.ChangeOrderStatus;
using ErrorOr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[Route("orders")]
public class OrdersController : ApiController
{
    [AllowAnonymous]
    [HttpPatch("cancel")]
    public async Task<IActionResult> Cancel(
        IServiceHandler<CancelOrderRequest, ErrorOr<Success>> service,
        CancelOrderRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPatch("change-status")]
    public async Task<IActionResult> ChangeStatus(
        IServiceHandler<ChangeOrderStatusRequest, ErrorOr<Success>> service,
        ChangeOrderStatusRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

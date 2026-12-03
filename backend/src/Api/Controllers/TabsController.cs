using Api.Controllers.Common;
using Application.Common.ServiceHandler;
using Application.Tabs.CloseTab;
using Application.Tabs.GetCurrentTab;
using Application.Tabs.ListOpenTabs;
using Application.Tabs.ListTabsByPeriod;
using ErrorOr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[Route("tabs")]
public class TabsController : ApiController
{
    [AllowAnonymous]
    [HttpGet("get-current")]
    public async Task<IActionResult> GetCurrent(
        IServiceHandler<GetCurrentTabRequest, ErrorOr<CurrentTabResponse>> service,
        Guid customerId,
        Guid? tableId)
    {
        var result = await service.Handler(new GetCurrentTabRequest(customerId, tableId));
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpGet("list-open")]
    public async Task<IActionResult> ListOpen(IServiceHandler<Unit, IEnumerable<OpenTabResponse>> service)
    {
        var result = await service.Handler(Unit.Value);
        return Ok(result);
    }

    [HttpGet("list-by-period")]
    public async Task<IActionResult> ListByPeriod(
        IServiceHandler<ListTabsByPeriodRequest, ErrorOr<List<TabSummaryResponse>>> service,
        DateTime startDate,
        DateTime endDate)
    {
        var result = await service.Handler(new ListTabsByPeriodRequest(startDate, endDate));
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpPatch("close")]
    public async Task<IActionResult> Close(
        IServiceHandler<CloseTabRequest, ErrorOr<Success>> service,
        CloseTabRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

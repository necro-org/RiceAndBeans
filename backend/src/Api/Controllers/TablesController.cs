using Api.Controllers.Common;
using Application.Common.Positions;
using Application.Common.ServiceHandler;
using Application.Tables.ChangeTablesPosition;
using Application.Tables.Common;
using Application.Tables.CreateTable;
using Application.Tables.RemoveTable;
using Application.Tables.UpdateTable;
using ErrorOr;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[Route("tables")]
public class TablesController : ApiController
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(
        IServiceHandler<CreateTableRequest, ErrorOr<Success>> service,
        CreateTableRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPut("update")]
    public async Task<IActionResult> Update(
        IServiceHandler<UpdateTableRequest, ErrorOr<Success>> service,
        UpdateTableRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpGet("list-all")]
    public async Task<IActionResult> ListAll(IServiceHandler<Unit, IEnumerable<TableResponse>> service)
    {
        var result = await service.Handler(Unit.Value);
        return Ok(result);
    }

    [HttpDelete("remove")]
    public async Task<IActionResult> Remove(
        IServiceHandler<RemoveTableRequest, ErrorOr<Success>> service,
        RemoveTableRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPatch("change-position")]
    public async Task<IActionResult> ChangePosition(
        IServiceHandler<ChangeTablesPositionRequest, ErrorOr<Success>> service,
        List<PositionRequest> request)
    {
        var result = await service.Handler(new ChangeTablesPositionRequest(request));
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

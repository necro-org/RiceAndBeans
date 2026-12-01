using Api.Controllers.Common;
using Application.Common.ServiceHandler;
using Application.OptionGroups.Common;
using Application.OptionGroups.CreateOptionGroup;
using Application.OptionGroups.RemoveOptionGroup;
using Application.OptionGroups.UpdateOptionGroup;
using ErrorOr;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[Route("option-groups")]
public class OptionGroupsController : ApiController
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(
        IServiceHandler<CreateOptionGroupRequest, ErrorOr<Success>> service,
        CreateOptionGroupRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPut("update")]
    public async Task<IActionResult> Update(
        IServiceHandler<UpdateOptionGroupRequest, ErrorOr<Success>> service,
        UpdateOptionGroupRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpGet("list-all")]
    public async Task<IActionResult> ListAll(IServiceHandler<Unit, IEnumerable<OptionGroupResponse>> service)
    {
        var result = await service.Handler(Unit.Value);
        return Ok(result);
    }

    [HttpDelete("remove")]
    public async Task<IActionResult> Remove(
        IServiceHandler<RemoveOptionGroupRequest, ErrorOr<Success>> service,
        RemoveOptionGroupRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

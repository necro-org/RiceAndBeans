using Api.Controllers.Common;
using Application.Common.ServiceHandler;
using Application.Ingredients.Common;
using Application.Ingredients.CreateIngredient;
using Application.Ingredients.RemoveIngredient;
using Application.Ingredients.UpdateIngredient;
using ErrorOr;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[Route("ingredients")]
public class IngredientsController : ApiController
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(
        IServiceHandler<CreateIngredientRequest, ErrorOr<IngredientResponse>> service,
        CreateIngredientRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpPut("update")]
    public async Task<IActionResult> Update(
        IServiceHandler<UpdateIngredientRequest, ErrorOr<Success>> service,
        UpdateIngredientRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpGet("list-all")]
    public async Task<IActionResult> ListAll(IServiceHandler<Unit, IEnumerable<IngredientResponse>> service)
    {
        var result = await service.Handler(Unit.Value);
        return Ok(result);
    }

    [HttpDelete("remove")]
    public async Task<IActionResult> Remove(
        IServiceHandler<RemoveIngredientRequest, ErrorOr<Success>> service,
        RemoveIngredientRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

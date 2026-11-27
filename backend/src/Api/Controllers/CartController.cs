using Api.Controllers.Common;
using Application.Carts.AddCartItem;
using Application.Carts.GetCart;
using Application.Carts.RemoveCartItem;
using Application.Carts.SendCart;
using Application.Carts.UpdateCartItem;
using Application.Common.ServiceHandler;
using ErrorOr;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[AllowAnonymous]
[Route("cart")]
public class CartController : ApiController
{
    [HttpGet("get")]
    public async Task<IActionResult> Get(
        IServiceHandler<GetCartRequest, ErrorOr<CartResponse>> service,
        Guid customerId)
    {
        var result = await service.Handler(new GetCartRequest(customerId));
        return result.Match(
            Ok,
            Problem
        );
    }

    [HttpPost("add-item")]
    public async Task<IActionResult> AddItem(
        IServiceHandler<AddCartItemRequest, ErrorOr<Success>> service,
        AddCartItemRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPut("update-item")]
    public async Task<IActionResult> UpdateItem(
        IServiceHandler<UpdateCartItemRequest, ErrorOr<Success>> service,
        UpdateCartItemRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpDelete("remove-item")]
    public async Task<IActionResult> RemoveItem(
        IServiceHandler<RemoveCartItemRequest, ErrorOr<Success>> service,
        RemoveCartItemRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }

    [HttpPost("send")]
    public async Task<IActionResult> Send(
        IServiceHandler<SendCartRequest, ErrorOr<Success>> service,
        SendCartRequest request)
    {
        var result = await service.Handler(request);
        return result.Match(
            _ => NoContent(),
            Problem
        );
    }
}

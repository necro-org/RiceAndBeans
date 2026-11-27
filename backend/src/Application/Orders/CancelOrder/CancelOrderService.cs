using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Orders.CancelOrder;

public class CancelOrderService(
    IOrderRepository orderRepository) : IServiceHandler<CancelOrderRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CancelOrderRequest request)
    {
        var order = await orderRepository.GetByIdAndCustomerId(request.OrderId, request.CustomerId);

        if (order is null) return Errors.Order.OrderNotFound;

        var result = order.CancelByCustomer();

        if (result.IsError) return result.Errors;

        return Result.Success;
    }
}

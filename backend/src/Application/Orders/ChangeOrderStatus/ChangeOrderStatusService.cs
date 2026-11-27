using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Orders.ChangeOrderStatus;

public class ChangeOrderStatusService(
    IUserAuthenticated userAuthenticated,
    IOrderRepository orderRepository) : IServiceHandler<ChangeOrderStatusRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ChangeOrderStatusRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var order = await orderRepository.GetByIdAndCompanyId(request.OrderId, companyId);

        if (order is null) return Errors.Order.OrderNotFound;

        var result = order.ChangeStatus(request.Status);

        if (result.IsError) return result.Errors;

        return Result.Success;
    }
}

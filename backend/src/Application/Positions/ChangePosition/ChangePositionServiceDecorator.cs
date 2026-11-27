using Contracts.Works;
using Domain.Common.Entities;
using Domain.Common.Positions;
using ErrorOr;

namespace Application.Positions.ChangePosition;

public class ChangePositionServiceDecorator<TEntityType>(
    IChangePositionService<TEntityType> inner,
    IUnitOfWork unitOfWork) : IChangePositionService<TEntityType>
    where TEntityType : class, IEntity, IPositionable
{
    public async Task<ErrorOr<Success>> Handler(IEnumerable<ChangePositionRequest> request)
    {
        var response = await inner.Handler(request);

        if (response.IsError) return response;

        await unitOfWork.SaveChangesAsync();

        return response;
    }
}

using Application.Common.ServiceHandler;
using Contracts.Repositories;
using ErrorOr;

namespace Application.Categories.ChangeCategoriesPosition;

public class ChangeCategoriesPositionService(
    ICategoryRepository categoryRepository) : IServiceHandler<ChangeCategoriesPositionRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ChangeCategoriesPositionRequest request)
    {
        var newPositionsById = request.Positions.ToDictionary(x => x.Id, x => x.NewPosition);
        var categories = await categoryRepository.GetAllByIds(newPositionsById.Keys);

        foreach (var category in categories)
        {
            category.ChangePosition(newPositionsById[category.Id]);
        }

        return Result.Success;
    }
}

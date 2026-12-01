using Application.Common.ServiceHandler;
using Contracts.Repositories;
using ErrorOr;

namespace Application.Products.ChangeProductsPosition;

public class ChangeProductsPositionService(
    IProductRepository productRepository) : IServiceHandler<ChangeProductsPositionRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ChangeProductsPositionRequest request)
    {
        var newPositionsById = request.Positions.ToDictionary(x => x.Id, x => x.NewPosition);
        var products = await productRepository.GetAllByIds(newPositionsById.Keys);

        foreach (var product in products)
        {
            product.ChangePosition(newPositionsById[product.Id]);
        }

        return Result.Success;
    }
}

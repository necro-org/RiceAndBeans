using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using ErrorOr;

namespace Application.Tables.ChangeTablesPosition;

public class ChangeTablesPositionService(
    IUserAuthenticated userAuthenticated,
    ITableRepository tableRepository) : IServiceHandler<ChangeTablesPositionRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ChangeTablesPositionRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var newPositionsById = request.Positions.ToDictionary(x => x.Id, x => x.NewPosition);
        var tables = await tableRepository.GetAllByIdsAndCompanyId(newPositionsById.Keys, companyId);

        foreach (var table in tables)
        {
            table.ChangePosition(newPositionsById[table.Id]);
        }

        return Result.Success;
    }
}

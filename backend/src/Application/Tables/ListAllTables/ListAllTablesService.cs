using Application.Common.ServiceHandler;
using Application.Tables.Common;
using Contracts.Repositories;
using Contracts.Services.Authentication;

namespace Application.Tables.ListAllTables;

public class ListAllTablesService(
    IUserAuthenticated userAuthenticated,
    ITableRepository tableRepository) : IServiceHandler<Unit, IEnumerable<TableResponse>>
{
    public async Task<IEnumerable<TableResponse>> Handler(Unit _)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var tables = await tableRepository.GetAllByCompanyIdUntracked(companyId);

        return tables.Select(TableResponse.From);
    }
}

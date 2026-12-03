using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Tables.RemoveTable;

public class RemoveTableService(
    IUserAuthenticated userAuthenticated,
    ITableRepository tableRepository,
    ITabRepository tabRepository) : IServiceHandler<RemoveTableRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveTableRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var table = await tableRepository.GetByIdAndCompanyId(request.TableId, companyId);

        if (table is null) return Errors.Table.TableNotFound;

        if (await tabRepository.ExistsOpenByTableId(table.Id)) return Errors.Table.TableHasOpenTab;

        tableRepository.Remove(table);

        return Result.Success;
    }
}

using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Tables.UpdateTable;

public class UpdateTableService(
    IUserAuthenticated userAuthenticated,
    ITableRepository tableRepository) : IServiceHandler<UpdateTableRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateTableRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        var table = await tableRepository.GetByIdAndCompanyId(request.TableId, companyId);

        if (table is null) return Errors.Table.TableNotFound;

        if (await tableRepository.ExistsByNameAndCompanyId(request.Name, companyId, table.Id))
            return Errors.Table.TableNameAlreadyExists;

        table.UpdateFormFields(request.Name);

        return Result.Success;
    }
}

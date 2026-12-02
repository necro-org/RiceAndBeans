using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using Domain.Tables;
using ErrorOr;

namespace Application.Tables.CreateTable;

public class CreateTableService(
    IUserAuthenticated userAuthenticated,
    ITableRepository tableRepository) : IServiceHandler<CreateTableRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(CreateTableRequest request)
    {
        var companyId = userAuthenticated.GetCompanyId();

        if (await tableRepository.ExistsByNameAndCompanyId(request.Name, companyId))
            return Errors.Table.TableNameAlreadyExists;

        var lastPosition = await tableRepository.GetLastPositionByCompanyIdUntracked(companyId);

        await tableRepository.Add(new Table(companyId, request.Name, lastPosition + 1));

        return Result.Success;
    }
}

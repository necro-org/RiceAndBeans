using Domain.Tables;

namespace Contracts.Repositories;

public interface ITableRepository
{
    Task Add(Table table);
    Task<List<Table>> GetAllByCompanyIdUntracked(Guid companyId);
    Task<Table?> GetByIdAndCompanyId(Guid tableId, Guid companyId);
    Task<Table?> GetByIdAndCompanyIdUntracked(Guid tableId, Guid companyId);
    Task<bool> ExistsByIdAndCompanyId(Guid tableId, Guid companyId);
    Task<List<Table>> GetAllByIdsAndCompanyId(IEnumerable<Guid> tableIds, Guid companyId);
    Task<bool> ExistsByNameAndCompanyId(string name, Guid companyId, Guid? exceptTableId = null);
    Task<int> GetLastPositionByCompanyIdUntracked(Guid companyId);
    void Remove(Table table);
}

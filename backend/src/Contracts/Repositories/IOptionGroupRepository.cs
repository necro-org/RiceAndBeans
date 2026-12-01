using Domain.OptionGroups;

namespace Contracts.Repositories;

public interface IOptionGroupRepository
{
    Task Add(OptionGroup optionGroup);
    Task<List<OptionGroup>> GetAllWithOptionsByCompanyIdUntracked(Guid companyId);
    Task<OptionGroup?> GetWithOptionsByIdAndCompanyId(Guid optionGroupId, Guid companyId);
    Task<int> CountByIdsAndCompanyId(IEnumerable<Guid> optionGroupIds, Guid companyId);
    void Remove(OptionGroup optionGroup);
}

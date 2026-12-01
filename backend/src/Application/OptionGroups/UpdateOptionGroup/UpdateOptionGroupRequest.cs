using Application.OptionGroups.Common;

namespace Application.OptionGroups.UpdateOptionGroup;

public record UpdateOptionGroupRequest(
    Guid OptionGroupId,
    string Name,
    int MinSelections,
    int MaxSelections,
    List<OptionRequest> Options);

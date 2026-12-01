using Application.OptionGroups.Common;

namespace Application.OptionGroups.CreateOptionGroup;

public record CreateOptionGroupRequest(
    string Name,
    int MinSelections,
    int MaxSelections,
    List<OptionRequest> Options);

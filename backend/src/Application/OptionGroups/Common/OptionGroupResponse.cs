using Domain.OptionGroups;

namespace Application.OptionGroups.Common;

public record OptionGroupResponse(
    Guid Id,
    string Name,
    int MinSelections,
    int MaxSelections,
    IEnumerable<OptionResponse> Options)
{
    public static OptionGroupResponse From(OptionGroup optionGroup)
    {
        return new OptionGroupResponse(
            optionGroup.Id,
            optionGroup.Name,
            optionGroup.MinSelections,
            optionGroup.MaxSelections,
            optionGroup.Options.OrderBy(x => x.Position).Select(OptionResponse.From));
    }
}

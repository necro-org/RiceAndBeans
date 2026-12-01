using Domain.OptionGroups;

namespace Application.OptionGroups.Common;

public record OptionResponse(Guid Id, string Name, decimal Price, int MaxQuantity)
{
    public static OptionResponse From(Option option)
    {
        return new OptionResponse(option.Id, option.Name, option.Price, option.MaxQuantity);
    }
}

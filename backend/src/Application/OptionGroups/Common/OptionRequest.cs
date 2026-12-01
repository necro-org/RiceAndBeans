namespace Application.OptionGroups.Common;

public record OptionRequest(Guid? Id, string Name, decimal Price, int MaxQuantity);

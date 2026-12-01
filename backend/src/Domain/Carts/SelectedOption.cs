namespace Domain.Carts;

public record SelectedOption(Guid OptionId, string GroupName, string OptionName, decimal UnitPrice, int Quantity);

namespace Domain.Carts;

public class CartItemOption
{
    public Guid OptionId { get; private set; }
    public int Quantity { get; private set; }

    public CartItemOption(Guid optionId, int quantity)
    {
        OptionId = optionId;
        Quantity = quantity;
    }
}

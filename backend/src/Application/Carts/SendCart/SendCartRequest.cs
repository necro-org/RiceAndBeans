namespace Application.Carts.SendCart;

public record SendCartRequest(Guid CustomerId, Guid? TableId);

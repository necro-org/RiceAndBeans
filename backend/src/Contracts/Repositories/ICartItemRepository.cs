using Domain.Carts;

namespace Contracts.Repositories;

public interface ICartItemRepository
{
    Task Add(CartItem cartItem);
    Task<CartItem?> GetByIdAndCustomerId(Guid cartItemId, Guid customerId);
    Task<List<CartItem>> GetAllByCustomerIdProductIdAndNote(Guid customerId, Guid productId, string? note);
    Task<List<CartItem>> GetAllWithProductByCustomerId(Guid customerId);
    Task<List<CartItem>> GetAllWithProductByCustomerIdUntracked(Guid customerId);
    void Remove(CartItem cartItem);
    void RemoveRange(IEnumerable<CartItem> cartItems);
}

using Contracts.Repositories;
using Domain.Carts;
using Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories;

public class CartItemRepository(ApplicationDbContext context) : ICartItemRepository
{
    public async Task Add(CartItem cartItem)
    {
        await context.CartItems.AddAsync(cartItem);
    }

    public async Task<CartItem?> GetByIdAndCustomerId(Guid cartItemId, Guid customerId)
    {
        return await context.CartItems
            .FirstOrDefaultAsync(x => x.Id == cartItemId && x.CustomerId == customerId);
    }

    public async Task<List<CartItem>> GetAllByCustomerIdProductIdAndNote(Guid customerId, Guid productId, string? note)
    {
        return await context.CartItems
            .Where(x => x.CustomerId == customerId && x.ProductId == productId && x.Note == note)
            .ToListAsync();
    }

    public async Task<List<CartItem>> GetAllWithProductByCustomerId(Guid customerId)
    {
        return await context.CartItems
            .Where(x => x.CustomerId == customerId)
            .OrderBy(x => x.CreatedAt)
            .Include(x => x.Product)
            .ThenInclude(x => x!.Category)
            .Include(x => x.Product)
            .ThenInclude(x => x!.Ingredients)
            .ThenInclude(x => x.Ingredient)
            .Include(x => x.Product)
            .ThenInclude(x => x!.OptionGroups)
            .ThenInclude(x => x.OptionGroup)
            .ThenInclude(x => x!.Options)
            .AsSplitQuery()
            .ToListAsync();
    }

    public async Task<List<CartItem>> GetAllWithProductByCustomerIdUntracked(Guid customerId)
    {
        return await context.CartItems
            .AsNoTracking()
            .Where(x => x.CustomerId == customerId)
            .OrderBy(x => x.CreatedAt)
            .Include(x => x.Product)
            .ThenInclude(x => x!.Category)
            .Include(x => x.Product)
            .ThenInclude(x => x!.Ingredients)
            .ThenInclude(x => x.Ingredient)
            .Include(x => x.Product)
            .ThenInclude(x => x!.OptionGroups)
            .ThenInclude(x => x.OptionGroup)
            .ThenInclude(x => x!.Options)
            .AsSplitQuery()
            .ToListAsync();
    }

    public void Remove(CartItem cartItem)
    {
        context.CartItems.Remove(cartItem);
    }

    public void RemoveRange(IEnumerable<CartItem> cartItems)
    {
        context.CartItems.RemoveRange(cartItems);
    }
}

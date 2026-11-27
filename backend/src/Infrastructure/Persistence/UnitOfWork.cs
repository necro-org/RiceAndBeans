using Contracts.Works;
using Infrastructure.Database;

namespace Infrastructure.Persistence;

public class UnitOfWork(ApplicationDbContext context) : IUnitOfWork
{
    public async Task SaveChangesAsync()
    {
        if (!context.ChangeTracker.HasChanges()) return;

        await context.SaveChangesAsync();
    }
}

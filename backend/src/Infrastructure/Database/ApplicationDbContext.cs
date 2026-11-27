using Domain.Carts;
using Domain.Categories;
using Domain.Companies;
using Domain.Customers;
using Domain.Orders;
using Domain.Picturies;
using Domain.Products;
using Domain.Tabs;
using Domain.Users;
using Microsoft.EntityFrameworkCore;
using Audit.EntityFramework;

namespace Infrastructure.Database;

public sealed class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
    : AuditDbContext(options)
{
    public DbSet<User> Users { get; set; }

    public DbSet<Company> Companies { get; set; }

    public DbSet<Category> Categories { get; set; }

    public DbSet<Product> Products { get; set; }

    public DbSet<Picture> Pictures { get; set; }

    public DbSet<Customer> Customers { get; set; }

    public DbSet<CartItem> CartItems { get; set; }

    public DbSet<Tab> Tabs { get; set; }

    public DbSet<Order> Orders { get; set; }

    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);

        modelBuilder.HasDefaultSchema(Schemas.Default);
    }

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        configurationBuilder.Properties<Enum>().HaveConversion<string>();
    }

    public async Task MigrateAsync()
    {
        await Database.MigrateAsync();
    }
}
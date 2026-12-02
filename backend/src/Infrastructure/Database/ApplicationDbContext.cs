using Domain.Carts;
using Domain.Categories;
using Domain.Common.Entities;
using Domain.Companies;
using Domain.Customers;
using Domain.Ingredients;
using Domain.OptionGroups;
using Domain.Orders;
using Domain.Picturies;
using Domain.Products;
using Domain.Tables;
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

    public DbSet<OpeningHour> OpeningHours { get; set; }

    public DbSet<Category> Categories { get; set; }

    public DbSet<Product> Products { get; set; }

    public DbSet<ProductIngredient> ProductIngredients { get; set; }

    public DbSet<Ingredient> Ingredients { get; set; }

    public DbSet<OptionGroup> OptionGroups { get; set; }

    public DbSet<Option> Options { get; set; }

    public DbSet<ProductOptionGroup> ProductOptionGroups { get; set; }

    public DbSet<Picture> Pictures { get; set; }

    public DbSet<Table> Tables { get; set; }

    public DbSet<Customer> Customers { get; set; }

    public DbSet<CartItem> CartItems { get; set; }

    public DbSet<Tab> Tabs { get; set; }

    public DbSet<Order> Orders { get; set; }

    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);

        modelBuilder.HasDefaultSchema(Schemas.Default);

        UseApplicationGeneratedIds(modelBuilder);
    }

    private static void UseApplicationGeneratedIds(ModelBuilder modelBuilder)
    {
        var entityTypes = modelBuilder.Model
            .GetEntityTypes()
            .Where(x => typeof(Entity).IsAssignableFrom(x.ClrType));

        foreach (var entityType in entityTypes)
        {
            modelBuilder.Entity(entityType.ClrType)
                .Property(nameof(Entity.Id))
                .ValueGeneratedNever();
        }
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
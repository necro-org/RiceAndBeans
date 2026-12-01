using Contracts.Repositories;
using Infrastructure.Persistence.Repositories;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure.Configurations;

public static class RepositoryConfiguration
{
    internal static IServiceCollection AddRepositories(this IServiceCollection services)
    {
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<ICompanyRepository, CompanyRepository>();
        services.AddScoped<ICategoryRepository, CategoryRepository>();
        services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<IIngredientRepository, IngredientRepository>();
        services.AddScoped<IOptionGroupRepository, OptionGroupRepository>();
        services.AddScoped(typeof(IChangePositionRepository<>), typeof(ChangePositionRepository<>));
        services.AddScoped<IPictureRepository, PictureRepository>();
        services.AddScoped<ICustomerRepository, CustomerRepository>();
        services.AddScoped<ICartItemRepository, CartItemRepository>();
        services.AddScoped<ITabRepository, TabRepository>();
        services.AddScoped<IOrderRepository, OrderRepository>();

        return services;
    }
}
using Domain.Orders;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Database.Configurations;

internal sealed class OrderItemConfiguration : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(EntityTypeBuilder<OrderItem> builder)
    {
        builder.HasKey(x => x.Id);

        builder.Property(x => x.ProductName).HasMaxLength(100);
        builder.Property(x => x.UnitPrice).HasColumnType("numeric(12,2)");
        builder.Property(x => x.Note).HasMaxLength(250);

        builder.OwnsMany(x => x.Ingredients, ingredient => ingredient.ToJson());
        builder.OwnsMany(x => x.Options, option => option.ToJson());

        builder.HasOne(x => x.Product).WithMany().HasForeignKey(x => x.ProductId).OnDelete(DeleteBehavior.SetNull);
    }
}

using Domain.Products;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Database.Configurations;

internal sealed class ProductOptionGroupConfiguration : IEntityTypeConfiguration<ProductOptionGroup>
{
    public void Configure(EntityTypeBuilder<ProductOptionGroup> builder)
    {
        builder.HasKey(x => x.Id);

        builder.HasIndex(x => new { x.ProductId, x.OptionGroupId }).IsUnique();

        builder.HasOne(x => x.Product)
            .WithMany(x => x.OptionGroups)
            .HasForeignKey(x => x.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.OptionGroup)
            .WithMany()
            .HasForeignKey(x => x.OptionGroupId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

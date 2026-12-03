using Domain.Tabs;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Database.Configurations;

internal sealed class TabConfiguration : IEntityTypeConfiguration<Tab>
{
    public void Configure(EntityTypeBuilder<Tab> builder)
    {
        builder.HasKey(x => x.Id);

        builder.HasIndex(x => new { x.CompanyId, x.Number }).IsUnique();

        builder.Property(x => x.TableName).HasMaxLength(50);

        builder.HasOne(x => x.Company).WithMany().HasForeignKey(x => x.CompanyId);
        builder.HasOne(x => x.Customer).WithMany().HasForeignKey(x => x.CustomerId);
        builder.HasOne(x => x.Table).WithMany().HasForeignKey(x => x.TableId).OnDelete(DeleteBehavior.SetNull);
        builder.HasMany(x => x.Orders).WithOne(x => x.Tab).HasForeignKey(x => x.TabId);
    }
}

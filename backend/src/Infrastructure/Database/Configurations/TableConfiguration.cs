using Domain.Tables;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Database.Configurations;

internal sealed class TableConfiguration : IEntityTypeConfiguration<Table>
{
    public void Configure(EntityTypeBuilder<Table> builder)
    {
        builder.HasKey(x => x.Id);

        builder.HasIndex(x => new { x.CompanyId, x.Name }).IsUnique();

        builder.Property(x => x.Name).HasMaxLength(50);

        builder.HasOne(x => x.Company).WithMany().HasForeignKey(x => x.CompanyId);
    }
}

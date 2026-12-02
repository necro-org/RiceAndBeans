using Domain.Tables;

namespace Application.Tables.Common;

public record TableResponse(Guid Id, string Name)
{
    public static TableResponse From(Table table)
    {
        return new TableResponse(table.Id, table.Name);
    }
}

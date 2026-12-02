using Domain.Common.Entities;
using Domain.Companies;

namespace Domain.Tables;

public class Table : Entity
{
    public Guid CompanyId { get; private set; }
    public string Name { get; private set; }
    public int Position { get; private set; }
    public Company? Company { get; private set; }

    protected Table()
    {
    }

    public Table(Guid companyId, string name, int position)
    {
        CompanyId = companyId;
        UpdateFormFields(name);
        ChangePosition(position);
    }

    public void UpdateFormFields(string name)
    {
        Name = name.Trim();
    }

    public void ChangePosition(int newPosition)
    {
        Position = newPosition;
    }
}

using Domain.Common.Entities;
using Domain.Companies;

namespace Domain.Ingredients;

public class Ingredient : Entity
{
    public Guid CompanyId { get; private set; }
    public string Name { get; private set; }
    public Company? Company { get; private set; }

    protected Ingredient()
    {
    }

    public Ingredient(Guid companyId, string name)
    {
        CompanyId = companyId;
        Name = name.Trim();
    }

    public void UpdateFormFields(string name)
    {
        Name = name.Trim();
    }
}

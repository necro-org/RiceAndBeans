using Domain.Common.Entities;
using Domain.Companies;

namespace Domain.OptionGroups;

public class OptionGroup : Entity
{
    public Guid CompanyId { get; private set; }
    public string Name { get; private set; }
    public int MinSelections { get; private set; }
    public int MaxSelections { get; private set; }
    public Company? Company { get; private set; }
    public List<Option> Options { get; private set; } = [];

    protected OptionGroup()
    {
    }

    public OptionGroup(Guid companyId, string name, int minSelections, int maxSelections)
    {
        CompanyId = companyId;
        UpdateFormFields(name, minSelections, maxSelections);
    }

    public void UpdateFormFields(string name, int minSelections, int maxSelections)
    {
        Name = name.Trim();
        MinSelections = minSelections;
        MaxSelections = maxSelections;
    }

    public void ReplaceOptions(IReadOnlyList<(Guid? Id, string Name, decimal Price, int MaxQuantity)> options)
    {
        Options.RemoveAll(x => options.All(o => o.Id != x.Id));

        for (var index = 0; index < options.Count; index++)
        {
            var (id, name, price, maxQuantity) = options[index];
            var position = index + 1;
            var existing = Options.FirstOrDefault(x => x.Id == id);

            if (existing is not null)
            {
                existing.Update(name, price, maxQuantity, position);
            }
            else
            {
                Options.Add(new Option(Id, name, price, maxQuantity, position));
            }
        }
    }

    public int GetSelectedQuantity(IEnumerable<(Guid OptionId, int Quantity)> selections)
    {
        return selections
            .Where(selection => Options.Any(x => x.Id == selection.OptionId))
            .Sum(selection => selection.Quantity);
    }
}

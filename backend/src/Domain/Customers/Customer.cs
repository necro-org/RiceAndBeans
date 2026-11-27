using Domain.Common.Entities;
using Domain.Companies;

namespace Domain.Customers;

public class Customer : Entity
{
    public Guid CompanyId { get; private set; }
    public string Name { get; private set; }
    public string? Phone { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public Company? Company { get; private set; }

    protected Customer()
    {
    }

    public Customer(Guid companyId, string name, DateTime createdAt)
    {
        CompanyId = companyId;
        Name = name;
        CreatedAt = createdAt;
    }

    public void UpdateFormFields(string name, string? phone)
    {
        Name = name;
        Phone = phone;
    }
}

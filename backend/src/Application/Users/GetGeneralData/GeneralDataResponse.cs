using Domain.Users;

namespace Application.Users.GetGeneralData;

public record GeneralDataResponse(string Name, string? UrlImage)
{
    public static GeneralDataResponse From(User user, string? urlImage)
    {
        return new GeneralDataResponse(user.Name, urlImage);
    }
}
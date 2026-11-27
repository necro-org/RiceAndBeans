using Domain.Users;

namespace Application.Authentication.Common;

public record AuthenticationResponse(
    Guid Id,
    string Name,
    string Email,
    string Token)
{
    public static AuthenticationResponse From(User user, string token)
    {
        return new AuthenticationResponse(user.Id, user.Name, user.Email, token);
    }
}
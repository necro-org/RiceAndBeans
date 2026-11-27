using Application.Common.ServiceHandler;
using Domain.Common.Errors;
using Contracts.Repositories;
using ErrorOr;

namespace Application.Authentication.ConfirmEmail;

public class ConfirmEmailService(
    IUserRepository userRepository)
    : IServiceHandler<ConfirmEmailRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ConfirmEmailRequest request)
    {
        var user = await userRepository.GetByTokenEmailConfirmation(request.Token);

        if (user is null)
            return Errors.ConfirmEmail.InvalidToken;

        user.ConfirmEmail();

        return Result.Success;
    }
}
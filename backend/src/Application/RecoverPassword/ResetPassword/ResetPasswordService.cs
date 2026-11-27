using Application.Common.ServiceHandler;
using Contracts.Services.Authentication;
using Domain.Common.Errors;
using Contracts.Repositories;
using ErrorOr;

namespace Application.RecoverPassword.ResetPassword;

public class ResetPasswordService(
    IUserRepository userRepository,
    IPasswordHasher passwordHasher)
    : IServiceHandler<ResetPasswordRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(ResetPasswordRequest request)
    {
        var user = await userRepository.GetByTokenRecoverPassword(request.Token);

        if (user is null)
            return Errors.RecoverPassword.InvalidToken;

        if (user.TokenRecoverPasswordExpire < DateTime.UtcNow)
            return Errors.RecoverPassword.ExpiredToken;

        var newPasswordHashed = passwordHasher.HashPassword(request.NewPassword);
        user.ResetRecoverPassword(newPasswordHashed);

        return Result.Success;
    }
}
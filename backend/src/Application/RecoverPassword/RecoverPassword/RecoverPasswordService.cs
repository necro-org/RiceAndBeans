using Application.Common.ServiceHandler;
using Contracts.Services.Email;
using Contracts.Services.Email.Templates;
using Contracts.Services.Frontend;
using Contracts.Repositories;
using ErrorOr;

namespace Application.RecoverPassword.RecoverPassword;

public class RecoverPasswordService(
    IEmailService emailService,
    IUserRepository userRepository,
    IFrontendSettings frontendSettings,
    IPasswordRecoveryEmailTemplate passwordRecoveryEmailTemplate)
    : IServiceHandler<RecoverPasswordRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RecoverPasswordRequest request)
    {
        var user = await userRepository.GetByEmail(request.Email);

        if (user is null)
        {
            return Result.Success;
        }

        user.StartRecoverPassword();

        var link = $"{frontendSettings.PasswordRecoveryUrl}?token={user.TokenRecoverPassword}";

        var body = passwordRecoveryEmailTemplate.Generate(link);

        await emailService.SendEmailAsync(request.Email, "Recuperação de senha", body);

        return Result.Success;
    }
}
using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Authentication
    {
        public static Error InvalidCredentials => Error.Validation(
            code: "Auth.InvalidCred",
            description: "E-mail ou senha inválidos.");

        public static Error EmailIsNotConfirmed => Error.Validation(
            code: "Auth.EmailIsNotConfirmed",
            description: "E-mail ainda não confirmado.");
    }
}
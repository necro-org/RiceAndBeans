using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class User
    {
        public static Error DuplicateEmail => Error.Conflict(
            code: "User.DuplicateEmail",
            description: "Este e-mail já está em uso.");

        public static Error UserNotFound => Error.NotFound(
            code: "User.UserNotFound",
            description: "Não foi possível encontrar o usuário.");
    }
}
using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class FileManager
    {
        public static Error BucketNotFound => Error.NotFound(
            code: "FileManager.BucketNotFound",
            description: "Não foi possível encontrar o local de armazenamento dos arquivos.");

        public static Error UnexpectedError => Error.Unexpected(
            code: "FileManager.UnexpectedError",
            description: "Não foi possível processar o arquivo.");
    }
}
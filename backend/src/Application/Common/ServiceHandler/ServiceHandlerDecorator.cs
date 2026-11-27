using Contracts.Works;
using ErrorOr;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace Application.Common.ServiceHandler;

public class ServiceHandlerDecorator<TRequest, TResponse> : IServiceHandler<TRequest, TResponse>
{
    private readonly IServiceHandler<TRequest, TResponse> _inner;
    private readonly IValidator<TRequest>? _validator;
    private readonly IUnitOfWork _unitOfWork;

    public ServiceHandlerDecorator(
        IServiceHandler<TRequest, TResponse> inner,
        IServiceProvider provider,
        IUnitOfWork unitOfWork)
    {
        _inner = inner;
        _validator = provider.GetService<IValidator<TRequest>>();
        _unitOfWork = unitOfWork;
    }

    public async Task<TResponse> Handler(TRequest request)
    {
        if (_validator is not null)
        {
            var validationResult = await _validator.ValidateAsync(request);

            if (!validationResult.IsValid)
            {
                var errors = validationResult.Errors
                    .ConvertAll(validationFailure =>
                        Error.Validation(
                            validationFailure.PropertyName,
                            validationFailure.ErrorMessage));

                return (dynamic)errors;
            }
        }

        var response = await _inner.Handler(request);

        if (response is IErrorOr { IsError: true }) return response;

        await _unitOfWork.SaveChangesAsync();

        return response;
    }
}

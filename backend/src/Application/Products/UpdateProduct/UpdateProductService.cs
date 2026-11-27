using Application.Common.ServiceHandler;
using Contracts.Repositories;
using Domain.Common.Errors;
using ErrorOr;

namespace Application.Products.UpdateProduct;

public class UpdateProductService(IProductRepository productRepository) : IServiceHandler<UpdateProductRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(UpdateProductRequest request)
    {
        var product = await productRepository.GetById(request.ProductId);

        if (product is null) return Errors.Product.ProductNotFound;

        product.UpdateFormFields(request.CategoryId, request.Name, request.Description, request.Price);

        return Result.Success;
    }
}
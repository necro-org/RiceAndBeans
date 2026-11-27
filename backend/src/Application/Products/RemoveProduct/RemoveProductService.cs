using Application.Common.ServiceHandler;
using Application.Picturies.RemovePicture;
using Contracts.Repositories;
using Domain.Common.Errors;
using Domain.Products;
using ErrorOr;

namespace Application.Products.RemoveProduct;

public class RemoveProductService(
    IProductRepository productRepository,
    IRemovePictureService removePictureService) : IServiceHandler<RemoveProductRequest, ErrorOr<Success>>
{
    public async Task<ErrorOr<Success>> Handler(RemoveProductRequest request)
    {
        var product = await productRepository.GetById(request.ProductId);

        if (product is null) return Errors.Product.ProductNotFound;

        var result = await removePictureService.Handler(nameof(Product), product.Id);

        if (result.IsError) return result.Errors;

        productRepository.Remove(product);

        return Result.Success;
    }
}
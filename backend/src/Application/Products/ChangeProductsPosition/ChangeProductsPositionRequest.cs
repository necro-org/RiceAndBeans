using Application.Common.Positions;

namespace Application.Products.ChangeProductsPosition;

public record ChangeProductsPositionRequest(List<PositionRequest> Positions);

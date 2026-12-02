using Application.Common.Positions;

namespace Application.Tables.ChangeTablesPosition;

public record ChangeTablesPositionRequest(List<PositionRequest> Positions);

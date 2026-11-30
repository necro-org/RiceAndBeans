using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Database.Migrations
{
    /// <inheritdoc />
    public partial class AddIngredientsAndProductComposition : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ingredients",
                schema: "public",
                table: "order_items",
                type: "jsonb",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ingredients",
                schema: "public",
                table: "cart_items",
                type: "jsonb",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "ingredients",
                schema: "public",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    company_id = table.Column<Guid>(type: "uuid", nullable: false),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_ingredients", x => x.id);
                    table.ForeignKey(
                        name: "fk_ingredients_companies_company_id",
                        column: x => x.company_id,
                        principalSchema: "public",
                        principalTable: "companies",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "product_ingredients",
                schema: "public",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    product_id = table.Column<Guid>(type: "uuid", nullable: false),
                    ingredient_id = table.Column<Guid>(type: "uuid", nullable: false),
                    position = table.Column<int>(type: "integer", nullable: false),
                    quantity = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_product_ingredients", x => x.id);
                    table.ForeignKey(
                        name: "fk_product_ingredients_ingredients_ingredient_id",
                        column: x => x.ingredient_id,
                        principalSchema: "public",
                        principalTable: "ingredients",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_product_ingredients_products_product_id",
                        column: x => x.product_id,
                        principalSchema: "public",
                        principalTable: "products",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_ingredients_company_id",
                schema: "public",
                table: "ingredients",
                column: "company_id");

            migrationBuilder.CreateIndex(
                name: "ix_product_ingredients_ingredient_id",
                schema: "public",
                table: "product_ingredients",
                column: "ingredient_id");

            migrationBuilder.CreateIndex(
                name: "ix_product_ingredients_product_id_ingredient_id",
                schema: "public",
                table: "product_ingredients",
                columns: new[] { "product_id", "ingredient_id" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "product_ingredients",
                schema: "public");

            migrationBuilder.DropTable(
                name: "ingredients",
                schema: "public");

            migrationBuilder.DropColumn(
                name: "ingredients",
                schema: "public",
                table: "order_items");

            migrationBuilder.DropColumn(
                name: "ingredients",
                schema: "public",
                table: "cart_items");
        }
    }
}

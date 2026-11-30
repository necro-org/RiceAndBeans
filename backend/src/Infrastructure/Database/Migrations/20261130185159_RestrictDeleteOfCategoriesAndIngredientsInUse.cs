using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Database.Migrations
{
    /// <inheritdoc />
    public partial class RestrictDeleteOfCategoriesAndIngredientsInUse : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_product_ingredients_ingredients_ingredient_id",
                schema: "public",
                table: "product_ingredients");

            migrationBuilder.DropForeignKey(
                name: "fk_products_categories_category_id",
                schema: "public",
                table: "products");

            migrationBuilder.AddForeignKey(
                name: "fk_product_ingredients_ingredients_ingredient_id",
                schema: "public",
                table: "product_ingredients",
                column: "ingredient_id",
                principalSchema: "public",
                principalTable: "ingredients",
                principalColumn: "id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "fk_products_categories_category_id",
                schema: "public",
                table: "products",
                column: "category_id",
                principalSchema: "public",
                principalTable: "categories",
                principalColumn: "id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_product_ingredients_ingredients_ingredient_id",
                schema: "public",
                table: "product_ingredients");

            migrationBuilder.DropForeignKey(
                name: "fk_products_categories_category_id",
                schema: "public",
                table: "products");

            migrationBuilder.AddForeignKey(
                name: "fk_product_ingredients_ingredients_ingredient_id",
                schema: "public",
                table: "product_ingredients",
                column: "ingredient_id",
                principalSchema: "public",
                principalTable: "ingredients",
                principalColumn: "id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "fk_products_categories_category_id",
                schema: "public",
                table: "products",
                column: "category_id",
                principalSchema: "public",
                principalTable: "categories",
                principalColumn: "id");
        }
    }
}

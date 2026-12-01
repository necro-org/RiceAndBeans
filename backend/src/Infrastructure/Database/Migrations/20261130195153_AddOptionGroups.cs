using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Database.Migrations
{
    /// <inheritdoc />
    public partial class AddOptionGroups : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "options",
                schema: "public",
                table: "order_items",
                type: "jsonb",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "options",
                schema: "public",
                table: "cart_items",
                type: "jsonb",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "option_groups",
                schema: "public",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    company_id = table.Column<Guid>(type: "uuid", nullable: false),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    min_selections = table.Column<int>(type: "integer", nullable: false),
                    max_selections = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_option_groups", x => x.id);
                    table.ForeignKey(
                        name: "fk_option_groups_companies_company_id",
                        column: x => x.company_id,
                        principalSchema: "public",
                        principalTable: "companies",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "options",
                schema: "public",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    option_group_id = table.Column<Guid>(type: "uuid", nullable: false),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    price = table.Column<decimal>(type: "numeric(12,2)", nullable: false),
                    max_quantity = table.Column<int>(type: "integer", nullable: false),
                    position = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_options", x => x.id);
                    table.ForeignKey(
                        name: "fk_options_option_groups_option_group_id",
                        column: x => x.option_group_id,
                        principalSchema: "public",
                        principalTable: "option_groups",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "product_option_groups",
                schema: "public",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    product_id = table.Column<Guid>(type: "uuid", nullable: false),
                    option_group_id = table.Column<Guid>(type: "uuid", nullable: false),
                    position = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_product_option_groups", x => x.id);
                    table.ForeignKey(
                        name: "fk_product_option_groups_option_groups_option_group_id",
                        column: x => x.option_group_id,
                        principalSchema: "public",
                        principalTable: "option_groups",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_product_option_groups_products_product_id",
                        column: x => x.product_id,
                        principalSchema: "public",
                        principalTable: "products",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_option_groups_company_id",
                schema: "public",
                table: "option_groups",
                column: "company_id");

            migrationBuilder.CreateIndex(
                name: "ix_options_option_group_id",
                schema: "public",
                table: "options",
                column: "option_group_id");

            migrationBuilder.CreateIndex(
                name: "ix_product_option_groups_option_group_id",
                schema: "public",
                table: "product_option_groups",
                column: "option_group_id");

            migrationBuilder.CreateIndex(
                name: "ix_product_option_groups_product_id_option_group_id",
                schema: "public",
                table: "product_option_groups",
                columns: new[] { "product_id", "option_group_id" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "options",
                schema: "public");

            migrationBuilder.DropTable(
                name: "product_option_groups",
                schema: "public");

            migrationBuilder.DropTable(
                name: "option_groups",
                schema: "public");

            migrationBuilder.DropColumn(
                name: "options",
                schema: "public",
                table: "order_items");

            migrationBuilder.DropColumn(
                name: "options",
                schema: "public",
                table: "cart_items");
        }
    }
}

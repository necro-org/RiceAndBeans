using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Database.Migrations
{
    /// <inheritdoc />
    public partial class AddAvailabilityToCategories : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int[]>(
                name: "available_days",
                schema: "public",
                table: "categories",
                type: "integer[]",
                nullable: false,
                defaultValue: new int[0]);

            migrationBuilder.AddColumn<TimeOnly>(
                name: "available_from",
                schema: "public",
                table: "categories",
                type: "time without time zone",
                nullable: true);

            migrationBuilder.AddColumn<TimeOnly>(
                name: "available_until",
                schema: "public",
                table: "categories",
                type: "time without time zone",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "available_days",
                schema: "public",
                table: "categories");

            migrationBuilder.DropColumn(
                name: "available_from",
                schema: "public",
                table: "categories");

            migrationBuilder.DropColumn(
                name: "available_until",
                schema: "public",
                table: "categories");
        }
    }
}

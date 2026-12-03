using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Infrastructure.Database.Migrations
{
    /// <inheritdoc />
    public partial class AddTableToTabs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "table_id",
                schema: "public",
                table: "tabs",
                type: "uuid",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "table_name",
                schema: "public",
                table: "tabs",
                type: "character varying(50)",
                maxLength: 50,
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "ix_tabs_table_id",
                schema: "public",
                table: "tabs",
                column: "table_id");

            migrationBuilder.AddForeignKey(
                name: "fk_tabs_tables_table_id",
                schema: "public",
                table: "tabs",
                column: "table_id",
                principalSchema: "public",
                principalTable: "tables",
                principalColumn: "id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_tabs_tables_table_id",
                schema: "public",
                table: "tabs");

            migrationBuilder.DropIndex(
                name: "ix_tabs_table_id",
                schema: "public",
                table: "tabs");

            migrationBuilder.DropColumn(
                name: "table_id",
                schema: "public",
                table: "tabs");

            migrationBuilder.DropColumn(
                name: "table_name",
                schema: "public",
                table: "tabs");
        }
    }
}

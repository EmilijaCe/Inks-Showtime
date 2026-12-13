using Inks_showtime.Auth;
using Inks_showtime.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Inks_showtime.Database;

public class AppDbContext : IdentityDbContext<AppUser>
{
    private readonly IConfiguration _configuration;
    public DbSet<Category> category { get; set; }
    public DbSet<Text> text { get; set; }
    public DbSet<Comment> comment { get; set; }
    public DbSet<Session> session { get; set; }
    public DbSet<Room> room { get; set; }
    // public DbSet<User> user { get; set; }
    // public DbSet<Room> room { get; set; }

    public AppDbContext(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseMySQL(_configuration.GetConnectionString("MySQL"));
    }
}
using Inks_showtime.Models;
using Microsoft.AspNetCore.Identity;

namespace Inks_showtime.Auth;

public class AppUser : IdentityUser
{
    public int? CurrentRoomId { get; set; }
    public Room? CurrentRoom { get; set; }
    public DateTime? Banned { get; set; }
    public DateTime? Muted { get; set; }
    public bool IsRoomAdmin { get; set; }
}
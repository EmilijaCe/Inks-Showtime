using System.ComponentModel.DataAnnotations;
using Inks_showtime.Auth;

namespace Inks_showtime.Models;

public class Session
{
    public Guid Id { get; set; }
    public string LastRefreshToken { get;  set; }
    public DateTimeOffset InitiatedAt { get;  set; }
    public DateTimeOffset ExpiresAt { get; set; }
    public bool IsRevoked { get; set; }
    [Required]
    public required string UserId { get; set; }
    public AppUser User { get; set; }
}
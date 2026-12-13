namespace Inks_showtime.Models;

public class Role
{
    public const string User = nameof(User);
    public const string Administrator = nameof(Administrator);
    public const string Room_Administrator = nameof(Room_Administrator);
    
    public static readonly IReadOnlyCollection<string> All = new[] { User, Administrator, Room_Administrator };
}
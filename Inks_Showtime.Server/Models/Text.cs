using System.ComponentModel.DataAnnotations;
using Inks_showtime.Auth;

namespace Inks_showtime.Models;


public class Text
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string text { get; set; }
    public required DateTime CreationDate { get; set; }
    public bool Editable { get; set; }
    public bool Deleted { get; set; }
    public required int CategoryId { get; set; }
    public Category Category { get; set; }
    public int? CurrentRoomId { get; set; }
    public Room? CurrentRoom { get; set; }
    
    [Required]
    public required string UserId { get; set; }
    public AppUser User { get; set; }

    public Text()
    {
        Editable = true;
    }
    
    public Endpoints.TextDto ToDto()
    {
        return new Endpoints.TextDto(Id, Title, text, CreationDate, CategoryId, UserId, CurrentRoomId);
    }
}


using System.ComponentModel.DataAnnotations;
using Inks_showtime.Auth;

namespace Inks_showtime.Models;

public class Comment
{
    public int Id { get; set; }
    public required string CommentText { get; set; }
    public required DateTime CreationDate { get; set; }
    public bool Edited { get; set; }
    public bool Deleted { get; set; }
    public required int TextId { get; set; }
    public Text Text { get; set; }
    [Required]
    public required string UserId { get; set; }
    public AppUser User { get; set; }
    
    public Endpoints.CommentDto ToDto()
    {
        return new Endpoints.CommentDto(Id, CommentText, CreationDate, TextId, UserId);
    }
}
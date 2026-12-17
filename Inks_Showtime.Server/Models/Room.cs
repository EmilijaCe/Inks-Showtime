
using Inks_showtime.Auth;
using System.ComponentModel.DataAnnotations;

namespace Inks_showtime.Models;

public class Room
{
    public int Id { get; set; }
    public required DateTime CreationDate { get; set; }
    public int MaxNumUsers { get; set; }
    public string? CurrentTopic { get; set; }
    public int TimeLimitMins { get; set; }
    public required string Status { get; set; }
    public required int CategoryId { get; set; }
    public Category Category { get; set; }

    public Endpoints.RoomDto ToDto()
    {
        return new Endpoints.RoomDto(Id, MaxNumUsers, TimeLimitMins, CreationDate, CurrentTopic, CategoryId, Status);
    }
}
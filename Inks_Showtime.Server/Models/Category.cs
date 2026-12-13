namespace Inks_showtime.Models;

public class Category
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string Description { get; set; }
    public required DateTime CreationDate { get; set; }
    public bool Deleted { get; set; }

    public Endpoints.CategoryDto ToDto()
    {
        return new Endpoints.CategoryDto(Id, Title, Description, CreationDate);
    }
}
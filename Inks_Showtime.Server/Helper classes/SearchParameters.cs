namespace Inks_showtime.Helper_classes;

public class SearchParameters
{
    private int pageNumber = 1;
    private int pageSize = 10;
    private const int maxPageSize = 20;

    public int? PageNumber
    {
        get => pageNumber;
        set => pageNumber = value is null or <= 0 ? pageNumber : value.Value;
    }

    public int? PageSize
    {
        get => pageSize > maxPageSize ? maxPageSize : pageSize;
        set => pageSize = value is null or <= 0 ? pageSize : value.Value;
    }
}
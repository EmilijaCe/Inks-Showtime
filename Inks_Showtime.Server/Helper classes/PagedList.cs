using Inks_showtime.Database;
using Microsoft.EntityFrameworkCore;

namespace Inks_showtime.Helper_classes;

public record PaginationMetadata(int totalCount, int pageSize, int currentPage, int totalPages, 
    string? previousLink, string? nextLink);

public class PagedList<T> : List<T>
{
    public int CurrentPage { get; set; }
    public int TotalPages { get; set; }
    public int PageSize { get; set; }
    public int TotalCount { get; set; }
    public bool HasPreviousPage => CurrentPage > 1;
    public bool HasNextPage => CurrentPage < TotalPages;

    public PagedList(List<T> items, int totalCount, int currentPage, int pageSize)
    {
        CurrentPage = currentPage;
        PageSize = pageSize;
        TotalCount = totalCount;
        TotalPages = (int)Math.Ceiling(totalCount / (double)pageSize);
        AddRange(items);
    }
    
    public string? GetPreviousPageLink(LinkGenerator linkGenerator, HttpContext httpContext, string endpointName)
    {
        return HasPreviousPage
            ? linkGenerator.GetUriByName(httpContext, endpointName,
                new { pageNumber = CurrentPage - 1, pageSize = PageSize })
            : null;
    }

    public string? GetNextPageLink(LinkGenerator linkGenerator, HttpContext httpContext, string endpointName)
    {
        Console.WriteLine(linkGenerator.GetUriByName(httpContext, endpointName,
            new { pageNumber = CurrentPage + 1, pageSize = PageSize }));
        return HasNextPage
            ? linkGenerator.GetUriByName(httpContext, endpointName,
                new { pageNumber = CurrentPage + 1, pageSize = PageSize })
            : null;
    }

    public PaginationMetadata CreatePaginationMetadata(LinkGenerator linkGenerator, HttpContext httpContext,
        string endpointName)
    {
        return new PaginationMetadata(TotalCount, PageSize, CurrentPage, TotalPages,
            GetPreviousPageLink(linkGenerator, httpContext, endpointName), 
            GetNextPageLink(linkGenerator, httpContext, endpointName));
    }

    public static async Task<PagedList<T>> CreateAsync(IQueryable<T> source, int pageNumber, int pageSize)
    {
        int count = await source.CountAsync();
        List<T> items = await source.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
        return new PagedList<T>(items, count, pageNumber, pageSize);
    }
}
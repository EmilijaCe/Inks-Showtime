using FluentValidation;
using Inks_showtime.Auth;
using Inks_showtime.Database;
using Inks_showtime.Helper_classes;
using Inks_showtime.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using SharpGrip.FluentValidation.AutoValidation.Endpoints.Extensions;
using System.Security.Claims;
using System.Text.Json;

namespace Inks_showtime;


public static class Endpoints
{
    public static void AddCategoryApi(this WebApplication app)
    {
        var categoryGroups = app.MapGroup("/api").AddFluentValidationAutoValidation();
    
        categoryGroups.MapGet("/categories", async ([AsParameters] SearchParameters searchParameters, 
            LinkGenerator linkGenerator, HttpContext httpContext, AppDbContext appDb) =>
        {
            IQueryable<Category> queryable = appDb.category.AsQueryable().Where(cat => cat.Deleted == false).OrderBy(cat => cat.CreationDate);
            // PagedList<Category> pagedList = await PagedList<Category>
            //     .CreateAsync(queryable, searchParameters.PageNumber!.Value, searchParameters.PageSize!.Value);
            // PaginationMetadata metadata =
            //     pagedList.CreatePaginationMetadata(linkGenerator, httpContext, "Get Categories");
            // httpContext.Response.Headers.Append("Pagination", JsonSerializer.Serialize(metadata));
            return TypedResults.Ok(queryable.Select(cat => cat.ToDto()));
        }).WithName("Get Categories");//.RequireCors("_myAllowSpecificOrigins");
    
        categoryGroups.MapGet("/categories/{categoryId}", async (int categoryId, AppDbContext appDb) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null || category.Deleted) return Results.NotFound();
            return TypedResults.Ok(category.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        categoryGroups.MapPost("/categories", [Authorize(Roles = Role.Administrator)] async (PostCategoryDto pc, 
            AppDbContext appDb, HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();
            
            var validationResult = new PostCategoryDtoValidator().Validate(pc);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            Category cat = new Category
            {
                Title = pc.title, Description = pc.description, CreationDate = DateTime.UtcNow
            };
            appDb.category.Add(cat);
            await appDb.SaveChangesAsync();
            return TypedResults.Created($"api/categories/{cat.Id}", cat.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        categoryGroups.MapPut("/categories/{categoryId}", [Authorize(Roles = Role.Administrator)] async (int categoryId, 
            PutCategoryDto pc, AppDbContext appDb, HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null || category.Deleted) return Results.NotFound();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();
            
            var validationResult = new PutCategoryDtoValidator().Validate(pc);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            category.Description = pc.description;
            appDb.category.Update(category);
            await appDb.SaveChangesAsync();
            return TypedResults.Ok(category.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        categoryGroups.MapDelete("/categories/{categoryId}", [Authorize(Roles = Role.Administrator)] async (int categoryId, 
            AppDbContext appDb, HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null || category.Deleted) return Results.NotFound();
            bool hasTexts = appDb.text.Any(text => text.CategoryId == categoryId);
            bool hasRooms = appDb.room.Any(room => room.CategoryId == categoryId);
            if (hasTexts || hasRooms) return Results.UnprocessableEntity();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            category.Deleted = true;
            appDb.category.Update(category);
            await appDb.SaveChangesAsync();
            return TypedResults.NoContent();
        });//.RequireCors("_myAllowSpecificOrigins");
    }
    
    
    
    public static void AddTextApi(this WebApplication app)
    {
        var textGroups = app.MapGroup("/api/categories/{categoryId}").AddFluentValidationAutoValidation();
    
        textGroups.MapGet("/texts", async (int categoryId, [AsParameters] SearchParameters searchParameters, 
            LinkGenerator linkGenerator, HttpContext httpContext, AppDbContext appDb) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null) return Results.NotFound();
            IQueryable<Text> queryable = appDb.text.AsQueryable().Where(text => text.CategoryId == categoryId && text.Deleted == false)
                .OrderBy(text => text.CreationDate);
            PagedList<Text> pagedList = await PagedList<Text>
                .CreateAsync(queryable, searchParameters.PageNumber!.Value, searchParameters.PageSize!.Value);
            PaginationMetadata metadata =
                pagedList.CreatePaginationMetadata(linkGenerator, httpContext, "Get Texts");
            httpContext.Response.Headers.Append("Pagination", JsonSerializer.Serialize(metadata));
            return TypedResults.Ok(pagedList.Select(text => text.ToDto()));
        });//.RequireCors("_myAllowSpecificOrigins").WithName("Get Texts");
    
        textGroups.MapGet("/texts/{textId}", async (int categoryId, int textId, AppDbContext appDb) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId || text.Deleted) return Results.NotFound();
            return TypedResults.Ok(text.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        textGroups.MapGet("/texts/comments", async (int categoryId, AppDbContext appDb, UserManager<AppUser> userManager) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null) return Results.NotFound();
            var comments = await appDb.comment.Where(comm => comm.Deleted == false).ToListAsync();
            var users = await userManager.Users.ToListAsync();
            var texts2 = (await appDb.text.ToListAsync()).Where(x => x.CategoryId == categoryId && x.Deleted == false);
            var texts = users.Join(texts2, user => user.Id, text => text.UserId, (user, text) => new { Id = text.Id, user.UserName, text.Title, Text = text.text, text.CurrentRoomId });
            return TypedResults.Ok(texts.GroupJoin(comments, text => text.Id, comment => comment.TextId,
                (text, comments) => new { textId = text.Id, Text = text.Text, Title = text.Title, Username = text.UserName, text.CurrentRoomId, Comments = comments.Select(comm => comm.ToDto()) }));
        });//.RequireCors("_myAllowSpecificOrigins");
    
        textGroups.MapPost("/texts", [Authorize] async (int categoryId, PostTextDto pt, AppDbContext appDb, 
            UserManager<AppUser> userManager, HttpContext httpContext, SessionService sessionService, JwtTokenService jwtTokenService) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            Room? room = await appDb.room.FindAsync(pt.currentRoomId);
            if (category == null || room == null) return Results.NotFound();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            if (await userManager.FindByIdAsync(userid) == null) return Results.NotFound();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();
            
            var validationResult = new PostTextDtoValidator().Validate(pt);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            Text text = new Text
            {
                Title = pt.title, text = pt.text, CreationDate = DateTime.UtcNow, 
                Category = category, CategoryId = categoryId, UserId = userid, CurrentRoomId = pt.currentRoomId, CurrentRoom = room
            };
            appDb.text.Add(text);
            await appDb.SaveChangesAsync();
            return TypedResults.Created($"/api/categories/{categoryId}/texts/{text.Id}", text.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        textGroups.MapPut("/texts/{textId}", [Authorize] async (int categoryId, int textId, PutTextDto pt, AppDbContext appDb,
            HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId || text.Deleted) return Results.NotFound();
            if (httpContext.User.FindFirstValue(JwtRegisteredClaimNames.Sub) != text.UserId) return Results.Forbid();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();
            
            var validationResult = new PutTextDtoValidator().Validate(pt);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            text.text = pt.text;
            text.Title = pt.title;
            text.CurrentRoomId = pt.currentRoomId;
            appDb.text.Update(text);
            await appDb.SaveChangesAsync();
            return TypedResults.Ok(text.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    
        textGroups.MapDelete("/texts/{textId}", [Authorize(Roles = Role.Administrator)] async (int categoryId,
            int textId, AppDbContext appDb, HttpContext httpContext, SessionService sessionService, JwtTokenService jwtTokenService) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId || text.Deleted) return Results.NotFound();
            bool hasComments = appDb.comment.Any(comm => comm.TextId == textId);
            if (hasComments) return Results.UnprocessableEntity();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();
    
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            text.Deleted = true;
            appDb.text.Update(text);
            await appDb.SaveChangesAsync();
            return TypedResults.NoContent();
        });//.RequireCors("_myAllowSpecificOrigins");

        textGroups.MapPut("/texts/{textId}/vote", [Authorize] async (int categoryId, int textId, AppDbContext appDb,
            HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService,
            UserManager<AppUser> userManager) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId || text.Deleted) return Results.NotFound();
            string? userid = httpContext.User.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (userid == null) return Results.NotFound();
            AppUser? user = await userManager.FindByIdAsync(userid);
            if (user == null) return Results.NotFound();
            if (!user.IsRoomAdmin) return Results.Forbid();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            text.CurrentRoomId = null;
            appDb.text.Update(text);
            await appDb.SaveChangesAsync();
            return TypedResults.Ok(text.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
    }



    public static void AddCommentApi(this WebApplication app)
    {
        var commentGroups = app.MapGroup("/api/categories/{categoryId}/texts/{textId}").AddFluentValidationAutoValidation();

        commentGroups.MapGet("/comments", async (int categoryId, int textId, [AsParameters] SearchParameters searchParameters,
            LinkGenerator linkGenerator, HttpContext httpContext, AppDbContext appDb) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            Category? category = await appDb.category.FindAsync(categoryId);
            if (text == null || category == null) return Results.NotFound();
            IQueryable<Comment> queryable = appDb.comment.AsQueryable().Where(comm => comm.TextId == textId && comm.Deleted == false)
                .OrderBy(text => text.CreationDate);
            PagedList<Comment> pagedList = await PagedList<Comment>
                .CreateAsync(queryable, searchParameters.PageNumber!.Value, searchParameters.PageSize!.Value);
            PaginationMetadata metadata =
                pagedList.CreatePaginationMetadata(linkGenerator, httpContext, "Get Comments");
            httpContext.Response.Headers.Append("Pagination", JsonSerializer.Serialize(metadata));
            return TypedResults.Ok(pagedList.Select(comm => comm.ToDto()));
        });//.RequireCors("_myAllowSpecificOrigins").WithName("Get Comments");

        commentGroups.MapGet("/comments/{commentId}", async (int categoryId, int textId, int commentId, AppDbContext appDb) =>
        {
            Comment? comment = await appDb.comment.FindAsync(commentId);
            if (comment == null || comment.TextId != textId || comment.Deleted) return Results.NotFound();
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId) return Results.NotFound();
            return TypedResults.Ok(comment.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");

        commentGroups.MapPost("/comments", [Authorize] async (int categoryId, int textId, PostCommentDto pt,
            AppDbContext appDb, UserManager<AppUser> userManager, HttpContext httpContext, SessionService sessionService,
            JwtTokenService jwtTokenService) =>
        {
            Text? text = await appDb.text.FindAsync(textId);
            //AppUser? user = await userManager.FindByNameAsync(pt.authorUser);
            if (text == null || text.CategoryId != categoryId) return Results.NotFound();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            if (await userManager.FindByIdAsync(userid) == null) return Results.NotFound();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            var validationResult = new PostCommentDtoValidator().Validate(pt);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            Comment comment = new Comment
            {
                CommentText = pt.commentText,
                CreationDate = DateTime.UtcNow,
                TextId = textId,
                Text = text,
                UserId = userid
            };
            appDb.comment.Add(comment);
            await appDb.SaveChangesAsync();
            return TypedResults.Created($"/api/categories/{categoryId}/texts/{textId}/comments/{comment.Id}", comment.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");

        commentGroups.MapPut("/comments/{commentId}", [Authorize] async (int categoryId, int textId, int commentId,
            PutCommentDto pt, AppDbContext appDb, HttpContext httpContext, SessionService sessionService, JwtTokenService jwtTokenService) =>
        {
            Comment? comment = await appDb.comment.FindAsync(commentId);
            if (comment == null || comment.TextId != textId || comment.Deleted) return Results.NotFound();
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId) return Results.NotFound();
            if (httpContext.User.FindFirstValue(JwtRegisteredClaimNames.Sub) != comment.UserId) return Results.Forbid();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            var validationResult = new PutCommentDtoValidator().Validate(pt);
            if (!validationResult.IsValid) return Results.UnprocessableEntity();
            comment.CommentText = pt.commentText;
            appDb.comment.Update(comment);
            await appDb.SaveChangesAsync();
            return TypedResults.Ok(comment.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");

        commentGroups.MapDelete("/comments/{commentId}", [Authorize(Roles = Role.Administrator)] async (int categoryId,
            int textId, int commentId, AppDbContext appDb, HttpContext httpContext, JwtTokenService jwtTokenService,
            SessionService sessionService) =>
        {
            Comment? comment = await appDb.comment.FindAsync(commentId);
            if (comment == null || comment.TextId != textId || comment.Deleted) return Results.NotFound();
            Text? text = await appDb.text.FindAsync(textId);
            if (text == null || text.CategoryId != categoryId) return Results.NotFound();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            comment.Deleted = true;
            appDb.comment.Update(comment);
            await appDb.SaveChangesAsync();
            return TypedResults.NoContent();
        });//.RequireCors("_myAllowSpecificOrigins");
    }




        public static void AddRoomApi(this WebApplication app)
    {
        var roomGroups = app.MapGroup("/api/categories/{categoryId}").AddFluentValidationAutoValidation();

        roomGroups.MapGet("/rooms", async (int categoryId, [AsParameters] SearchParameters searchParameters,
            LinkGenerator linkGenerator, HttpContext httpContext, AppDbContext appDb, UserManager<AppUser> userManager) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null) return Results.NotFound();
            IQueryable<Room> queryable = appDb.room.AsQueryable().Where(room => room.CategoryId == categoryId)
                .OrderBy(room => room.CreationDate);
            PagedList<Room> pagedList = await PagedList<Room>
                .CreateAsync(queryable, searchParameters.PageNumber!.Value, searchParameters.PageSize!.Value);
            PaginationMetadata metadata =
                pagedList.CreatePaginationMetadata(linkGenerator, httpContext, "Get Rooms");
            httpContext.Response.Headers.Append("Pagination", JsonSerializer.Serialize(metadata));
            var users = await userManager.Users.ToListAsync();
            return TypedResults.Ok(pagedList.GroupJoin(users, room => room.Id, user => user.CurrentRoomId, 
                (room, user) => new { Id = room.Id, MaxNumUsers = room.MaxNumUsers, TimeLimitMins = room.TimeLimitMins, CreationDate = room.CreationDate, Status = room.Status,
                Users = user.Select(usr => new { Id = usr.Id, UserName = usr.UserName, Role = userManager.GetRolesAsync(usr).Result.First() })}));
        });//.RequireCors("_myAllowSpecificOrigins").WithName("Get Rooms");

        roomGroups.MapGet("/rooms/{roomId}", async (int categoryId, int roomId, AppDbContext appDb) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);
            if (room == null || room.CategoryId != categoryId) return Results.NotFound();
            return TypedResults.Ok(room.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");
        
        roomGroups.MapGet("/rooms/{roomId}/texts", async (int categoryId, int roomId, AppDbContext appDb, UserManager<AppUser> userManager) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);
            if (room == null || room.CategoryId != categoryId) return Results.NotFound();
            IQueryable<Text> texts = appDb.text.AsQueryable()
                .Where(text => text.CategoryId == categoryId && text.CurrentRoomId == roomId && text.Deleted == false);
            var users = await userManager.Users.ToListAsync();
            return TypedResults.Ok(users.Join(texts, user => user.Id, text => text.UserId, (user, text) => new { text.Id, user.UserName, text.Title, Text = text.text, text.CurrentRoomId }));
        });//.RequireCors("_myAllowSpecificOrigins");
        
        roomGroups.MapGet("/rooms/{roomId}/admin", [Authorize] async (int categoryId, int roomId, HttpContext httpContext, 
            AppDbContext appDb, UserManager<AppUser> userManager, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);
            if (room == null || room.CategoryId != categoryId) return Results.NotFound();
            
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();
            
            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            AppUser? user = await userManager.FindByIdAsync(userid);
            if (user == null) return Results.NotFound();
            return TypedResults.Ok(user.IsRoomAdmin);
        });//.RequireCors("_myAllowSpecificOrigins");

        roomGroups.MapPost("/rooms", [Authorize] async (int categoryId, AppDbContext appDb,
            UserManager<AppUser> userManager, HttpContext httpContext, SessionService sessionService, JwtTokenService jwtTokenService) =>
        {
            Category? category = await appDb.category.FindAsync(categoryId);
            if (category == null) return Results.NotFound();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            AppUser? user = await userManager.FindByIdAsync(userid);
            if (user == null) return Results.NotFound();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            Room room = new Room
            {
                MaxNumUsers = 10,
                TimeLimitMins = 10,
                CreationDate = DateTime.UtcNow,
                Category = category,
                CategoryId = categoryId,
                Status = "Waiting",
                CurrentTopic = ""
            };
            appDb.room.Add(room);
            await appDb.SaveChangesAsync();
            user.IsRoomAdmin = true;
            user.CurrentRoomId = room.Id;
            await userManager.UpdateAsync(user);
            return TypedResults.Created($"/api/categories/{categoryId}/rooms/{room.Id}", room.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");

        roomGroups.MapPut("/rooms/{roomId}", [Authorize] async (int categoryId, int roomId, PutRoomDto pt, AppDbContext appDb,
            HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);

            if (room == null || room.CategoryId != categoryId) return Results.NotFound();
            //if (httpContext.User.FindFirstValue(JwtRegisteredClaimNames.Sub) != room.UserId) return Results.Forbid();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            var validationResult = new PutRoomDtoValidator().Validate(pt);
            //if (!validationResult.IsValid) return Results.UnprocessableEntity();
            room.MaxNumUsers = pt.maxNumUsers;
            room.TimeLimitMins = pt.timeLimitMins;
            room.CurrentTopic = pt.currentTopic;
            room.Status = pt.status;
            appDb.room.Update(room);
            await appDb.SaveChangesAsync();
            return TypedResults.Ok(room.ToDto());
        });//.RequireCors("_myAllowSpecificOrigins");

        roomGroups.MapDelete("/rooms/{roomId}", [Authorize(Roles = Role.Administrator)] async (int categoryId,
            int roomId, AppDbContext appDb, HttpContext httpContext, SessionService sessionService, JwtTokenService jwtTokenService,
            UserManager<AppUser> userManager) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);
            if (room == null || room.CategoryId != categoryId) return Results.NotFound();
            bool hasTexts = appDb.text.Any(text => text.CurrentRoomId == roomId);
            if (hasTexts) return Results.UnprocessableEntity();

            IList<AppUser> users = await userManager.GetUsersInRoleAsync(Role.User);
            bool hasUsers = users.Any(user => user.CurrentRoomId == roomId);
            if (hasUsers) return Results.UnprocessableEntity();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            appDb.room.Remove(room);
            await appDb.SaveChangesAsync();
            return TypedResults.NoContent();
        });//.RequireCors("_myAllowSpecificOrigins");

        roomGroups.MapPut("/rooms/{roomId}/enter", [Authorize] async (int categoryId, int roomId, AppDbContext appDb,
            HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService, UserManager<AppUser> userManager) =>
        {
            Room? room = await appDb.room.FindAsync(roomId);

            if (room == null || room.CategoryId != categoryId) return Results.NotFound();

            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            AppUser? user = await userManager.FindByIdAsync(userid);
            if (user == null) return Results.NotFound();
            user.CurrentRoomId = roomId;
            await userManager.UpdateAsync(user);
            return TypedResults.Ok();
        });//.RequireCors("_myAllowSpecificOrigins");

        roomGroups.MapPut("/rooms/leave", [Authorize] async (int categoryId, AppDbContext appDb,
            HttpContext httpContext, JwtTokenService jwtTokenService, SessionService sessionService, UserManager<AppUser> userManager) =>
        {
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();

            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims))
                return Results.UnprocessableEntity();

            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            if (!await sessionService.IsSessionValidAsync(sessionIdAsGuid, refreshToken))
                return Results.UnprocessableEntity();

            string? userid = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            if (string.IsNullOrWhiteSpace(userid)) return Results.NotFound();
            AppUser? user = await userManager.FindByIdAsync(userid);
            if (user == null) return Results.NotFound();
            
            if (user.CurrentRoomId != null && user.IsRoomAdmin)
            {
                AppUser? nextRoomAdmin = await userManager.Users.Where(usr => usr.CurrentRoomId == user.CurrentRoomId && usr.Id != userid).FirstOrDefaultAsync();
                if (nextRoomAdmin != null)
                {
                    nextRoomAdmin.IsRoomAdmin = true;
                    await userManager.UpdateAsync(nextRoomAdmin);
                }
            }
            user.CurrentRoomId = null;
            user.IsRoomAdmin = false;
            await userManager.UpdateAsync(user);
            return TypedResults.Ok();
        });//.RequireCors("_myAllowSpecificOrigins");
    }


    
    public record CategoryDto(int id, string title, string description, DateTime creationDate);

    public record PostCategoryDto(string title, string description);
    public record PutCategoryDto(string description);

    public record TextDto(int id, string title, string text, DateTime creationDate, int categoryId, string user, int? currentRoomId);
    public record PostTextDto(string title, string text, int? currentRoomId);
    public record PutTextDto(string title, string text, int? currentRoomId);
    
    public record CommentDto(int id, string commentText, DateTime creationDate, int textId, string authorUser);
    public record PostCommentDto(string commentText);
    public record PutCommentDto(string commentText);

    public record RoomDto(int id, int maxNumUsers, int timeLimitMins, DateTime creationDate, string? currentTopic, int categoryId, string status);
    public record PutRoomDto(int maxNumUsers, int timeLimitMins, string status, string? currentTopic);


    class PostCategoryDtoValidator : AbstractValidator<PostCategoryDto>
    {
        public PostCategoryDtoValidator()
        {
            RuleFor(cat => cat.title).NotEmpty().Length(1, 200);
            RuleFor(cat => cat.description).NotNull().Length(0, 800);
        }
    }

    class PutCategoryDtoValidator : AbstractValidator<PutCategoryDto>
    {
        public PutCategoryDtoValidator()
        {
            RuleFor(cat => cat.description).NotNull().Length(0, 800);
        }
    }
    
    class PostTextDtoValidator : AbstractValidator<PostTextDto>
    {
        public PostTextDtoValidator()
        {
            RuleFor(text => text.title).NotNull().Length(0, 200);
            RuleFor(text => text.text).NotEmpty().Length(1, 10000);
        }
    }
    
    class PutTextDtoValidator : AbstractValidator<PutTextDto>
    {
        public PutTextDtoValidator()
        {
            RuleFor(text => text.title).NotNull().Length(0, 200);
            RuleFor(text => text.text).NotEmpty().Length(1, 10000);
        }
    }
    
    class PostCommentDtoValidator : AbstractValidator<PostCommentDto>
    {
        public PostCommentDtoValidator()
        {
            RuleFor(comment => comment.commentText).NotEmpty().Length(1, 1000);
        }
    }
    
    class PutCommentDtoValidator : AbstractValidator<PutCommentDto>
    {
        public PutCommentDtoValidator()
        {
            RuleFor(comment => comment.commentText).NotEmpty().Length(1, 1000);
        }
    }

    class PutRoomDtoValidator : AbstractValidator<PutRoomDto>
    {
        public PutRoomDtoValidator()
        {
            RuleFor(room => room.maxNumUsers).GreaterThanOrEqualTo(2).LessThanOrEqualTo(100);
            RuleFor(room => room.timeLimitMins).GreaterThanOrEqualTo(1).LessThanOrEqualTo(120);
            RuleFor(room => room.currentTopic).MaximumLength(200);
        }
    }
}
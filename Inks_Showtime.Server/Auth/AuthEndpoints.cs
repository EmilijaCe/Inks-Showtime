using System.Security.Claims;
using Inks_showtime.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.JsonWebTokens;

namespace Inks_showtime.Auth;

public static class AuthEndpoints
{
    public static void AddAuthApi(this WebApplication app)
    {
        //register
        app.MapPost("api/register", async (UserManager<AppUser> userManager, UserDto dto) =>
        {
            var user = await userManager.FindByNameAsync(dto.username);
            if (user != null) return Results.UnprocessableEntity("Username already taken");
            var newUser = new AppUser() { UserName = dto.username };
            var createUserResult = await userManager.CreateAsync(newUser, dto.password);
            if (!createUserResult.Succeeded) return Results.UnprocessableEntity(createUserResult.Errors.First().Description);
            await userManager.AddToRoleAsync(newUser, Role.User);
            return Results.Created();
        });//.RequireCors("_myAllowSpecificOrigins");
        
        app.MapPost("api/login", async (UserManager<AppUser> userManager, LoginDto dto, 
            JwtTokenService jwtTokenService, HttpContext httpContext, SessionService sessionService) =>
        {
            AppUser? user = await userManager.FindByNameAsync(dto.userName);
            if (user == null) return Results.NotFound("User does not exist");
            
            bool isPasswordValid = await userManager.CheckPasswordAsync(user, dto.password);
            if (!isPasswordValid) return Results.UnprocessableEntity("Username or password is incorrect");
            
            Guid sessionId = Guid.NewGuid();
            IList<string> roles = await userManager.GetRolesAsync(user);
            DateTime expiresAt = DateTime.UtcNow.AddDays(3);
            string accessToken = jwtTokenService.CreateAccessToken(user.Id, user.UserName, roles);
            string refreshToken = jwtTokenService.CreateRefreshToken(sessionId, user.Id, expiresAt);
            
            await sessionService.CreateSessionAsync(sessionId, user.Id, refreshToken, expiresAt);
            
            CookieOptions cookieOptions = new CookieOptions()
            {
                HttpOnly = true,
                SameSite = SameSiteMode.Lax,
                Expires = expiresAt
            };
            httpContext.Response.Cookies.Append("RefreshToken", refreshToken, cookieOptions);
            
            return Results.Ok(new SuccessfulLoginDto(accessToken));
        });//.RequireCors("_myAllowSpecificOrigins");
        
        app.MapPost("api/refresh", async (UserManager<AppUser> userManager, JwtTokenService jwtTokenService, 
            HttpContext httpContext, SessionService sessionService) =>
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
            
            string userId = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            AppUser? user = await userManager.FindByIdAsync(userId);
            if (user == null) return Results.UnprocessableEntity();
            
            IList<string> roles = await userManager.GetRolesAsync(user);
            DateTime expiresAt = DateTime.UtcNow.AddDays(3);
            string accessToken = jwtTokenService.CreateAccessToken(user.Id, user.UserName, roles);
            string newRefreshToken = jwtTokenService.CreateRefreshToken(sessionIdAsGuid, user.Id, expiresAt);
            
            CookieOptions cookieOptions = new CookieOptions()
            {
                HttpOnly = true,
                SameSite = SameSiteMode.Lax,
                Expires = expiresAt
            };
            httpContext.Response.Cookies.Append("RefreshToken", newRefreshToken, cookieOptions);
            await sessionService.ExtendSessionAsync(sessionIdAsGuid, newRefreshToken, expiresAt);
            
            return Results.Ok(new SuccessfulLoginDto(accessToken));
        });//.RequireCors("_myAllowSpecificOrigins");
        
        app.MapPost("api/logout", async (UserManager<AppUser> userManager, JwtTokenService jwtTokenService, 
            HttpContext httpContext, SessionService sessionService) =>
        {
            if (!httpContext.Request.Cookies.TryGetValue("RefreshToken", out var refreshToken))
                return Results.UnprocessableEntity();
            
            if (!jwtTokenService.TryParseRefreshToken(refreshToken, out var claims)) return Results.UnprocessableEntity();
            
            string? sessionId = claims.FindFirstValue("SessionId");
            if (string.IsNullOrWhiteSpace(sessionId)) return Results.UnprocessableEntity();
            Guid sessionIdAsGuid = Guid.Parse(sessionId);
            
            string userId = claims.FindFirstValue(JwtRegisteredClaimNames.Sub);
            AppUser? user = await userManager.FindByIdAsync(userId);
            if (user == null) return Results.UnprocessableEntity();
            
            await sessionService.InvalidateSessionAsync(sessionIdAsGuid);
            httpContext.Response.Cookies.Delete("RefreshToken");
            
            return Results.Ok();
        });//.RequireCors("_myAllowSpecificOrigins");

    }
    
    public record UserDto(string username, string password);
    public record LoginDto(string userName, string password);
    public record SuccessfulLoginDto(string AccessToken);
}
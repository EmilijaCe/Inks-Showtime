using Inks_showtime.Database;
using Inks_showtime.Helper_classes;
using Inks_showtime.Models;
using Microsoft.EntityFrameworkCore;

namespace Inks_showtime.Auth;

public class SessionService(AppDbContext dbContext)
{
    public async Task CreateSessionAsync(Guid sessionId, string userId, string refreshToken, DateTime expiresAt)
    {
        dbContext.session.Add(new Session
        {
            Id = sessionId,
            UserId = userId,
            InitiatedAt = DateTimeOffset.UtcNow,
            ExpiresAt = expiresAt,
            LastRefreshToken = refreshToken.ToSHA256()
        });
        
        await dbContext.SaveChangesAsync();
    }

    public async Task ExtendSessionAsync(Guid sessionId, string refreshToken, DateTime expiresAt)
    {
        var session = await dbContext.session.FindAsync(sessionId);
        session.ExpiresAt = expiresAt;
        session.LastRefreshToken = refreshToken.ToSHA256();
        await dbContext.SaveChangesAsync();
    }

    public async Task InvalidateSessionAsync(Guid sessionId)
    {
        var session = await dbContext.session.FindAsync(sessionId);
        if (session is null) return;
        session.IsRevoked = true;
        await dbContext.SaveChangesAsync();
    }

    public async Task<bool> IsSessionValidAsync(Guid sessionId, string refreshToken)
    {
        var session = await dbContext.session.FindAsync(sessionId);
        return session is not null && session.ExpiresAt > DateTimeOffset.UtcNow && !session.IsRevoked &&
               session.LastRefreshToken == refreshToken.ToSHA256();
    }
}
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
//using Org.BouncyCastle.Pkcs;

namespace Inks_showtime.Auth;

public class JwtTokenService
{
    private readonly SymmetricSecurityKey _authSigningKey;
    private readonly string? _issuer;
    private readonly string? _audience;

    public JwtTokenService(IConfiguration configuration)
    {
        _authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["Jwt:Secret"]));
        _issuer = configuration["Jwt:ValidUser"];
        _audience = configuration["Jwt:ValidAudience"];
    }

    public string CreateAccessToken(string userId, string userName, IEnumerable<string> roles)
    {
        List<Claim> authClaims = new List<Claim>
        {
            new(ClaimTypes.Name, userName),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new Claim(JwtRegisteredClaimNames.Sub, userId)
        };
        authClaims.AddRange(roles.Select(role => new Claim(ClaimTypes.Role, role)));
        JwtSecurityToken token = new JwtSecurityToken(
            issuer: _issuer,
            audience: _audience,
            expires: DateTime.Now.AddMinutes(25),
            claims: authClaims,
            signingCredentials: new SigningCredentials(_authSigningKey, SecurityAlgorithms.HmacSha256)
            );
        return new JwtSecurityTokenHandler().WriteToken(token);
    }
    
    public bool ValidateAccessToken(HttpContext httpContext)
    {
        try
        {
            var token = httpContext.Request.Headers["Authorization"];
            string accessToken = token.ToString().Substring("Bearer ".Length).Trim();
            var tokenHanler = new JwtSecurityTokenHandler() { MapInboundClaims = false };
            var validationParameters = new TokenValidationParameters()
            {
                ValidIssuer = _issuer,
                ValidAudience = _audience,
                IssuerSigningKey = _authSigningKey,
                ValidateLifetime = true
            };
            tokenHanler.ValidateToken(accessToken, validationParameters, out _);
            return true;
        }
        catch (Exception e)
        {
            throw;
        }

    }
    
    public string CreateRefreshToken(Guid sessionId, string userId, DateTime expires)
    {
        List<Claim> authClaims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new Claim(JwtRegisteredClaimNames.Sub, userId),
            new Claim("SessionId", sessionId.ToString())
        };

        JwtSecurityToken token = new JwtSecurityToken(
            issuer: _issuer,
            audience: _audience,
            expires: expires,
            claims: authClaims,
            signingCredentials: new SigningCredentials(_authSigningKey, SecurityAlgorithms.HmacSha256)
        );
        return new JwtSecurityTokenHandler().WriteToken(token);
    }
    
    

    public bool TryParseRefreshToken(string refreshToken, out ClaimsPrincipal? claims)
    {
        try
        {
            var tokenHanler = new JwtSecurityTokenHandler() { MapInboundClaims = false };
            var validationParameters = new TokenValidationParameters()
            {
                ValidIssuer = _issuer,
                ValidAudience = _audience,
                IssuerSigningKey = _authSigningKey,
                ValidateLifetime = true
            };
            claims = tokenHanler.ValidateToken(refreshToken, validationParameters, out _);
            return true;
        }
        catch
        {
            Console.WriteLine("Nepavyko 'TryParseRefreshToken'");
            throw;
            return false;
        }
    }
}
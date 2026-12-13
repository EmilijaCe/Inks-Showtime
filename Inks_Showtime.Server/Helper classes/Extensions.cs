using System.Security.Cryptography;
using System.Text;

namespace Inks_showtime.Helper_classes;

public static class Extensions
{
    public static string ToSHA256(this string input)
    {
        using var sha256 = SHA256.Create();
        byte[] bytes = Encoding.UTF8.GetBytes(input);
        byte[] hashbytes = sha256.ComputeHash(bytes);
        return Convert.ToBase64String(hashbytes);
    }
}
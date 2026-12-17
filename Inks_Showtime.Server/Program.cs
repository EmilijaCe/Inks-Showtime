//var builder = WebApplication.CreateBuilder(args);

//// Add services to the container.

//builder.Services.AddControllers();
//// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
//builder.Services.AddOpenApi();

//var app = builder.Build();

//app.UseDefaultFiles();
//app.MapStaticAssets();

//// Configure the HTTP request pipeline.
//if (app.Environment.IsDevelopment())
//{
//    app.MapOpenApi();
//}

//app.UseHttpsRedirection();

//app.UseAuthorization();

//app.MapControllers();

//app.MapFallbackToFile("/index.html");

//app.Run();
using FluentValidation;
using Inks_showtime;
using Inks_showtime.Auth;
using Inks_showtime.Database;
using Inks_showtime.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SharpGrip.FluentValidation.AutoValidation.Endpoints.Extensions;
using System.Net;
using System.Text;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();
builder.Services.AddOpenApi();
builder.Services.AddDbContext<AppDbContext>();
builder.Services.AddValidatorsFromAssemblyContaining<Program>();
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddResponseCaching();
builder.Services.AddTransient<JwtTokenService>();
builder.Services.AddTransient<SessionService>();
builder.Services.AddIdentity<AppUser, IdentityRole>().AddEntityFrameworkStores<AppDbContext>().AddDefaultTokenProviders();
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.MapInboundClaims = false;
    options.TokenValidationParameters.ValidAudience = builder.Configuration["Jwt:ValidAudience"];
    options.TokenValidationParameters.ValidIssuer = builder.Configuration["Jwt:ValidUser"];
    options.TokenValidationParameters.IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Secret"]));
});


// builder.Services.AddCors(options =>
// {
//     options.AddPolicy(name: "_myAllowSpecificOrigins",
//                       policy =>
//                       {
//                           // policy.WithOrigins("https://localhost:61636");
//                           // policy.WithHeaders("Content-Type", "Authorization");
//                           // policy.AllowCredentials();
//                           // policy.AllowAnyMethod();
//                       });
// });
builder.Services.AddAuthorization();

var app = builder.Build();

using var scope = app.Services.CreateScope();
// var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();

app.AddCategoryApi();
app.AddTextApi();
app.AddCommentApi();
app.AddRoomApi();
app.AddAuthApi();
app.UseDefaultFiles();
app.UseStaticFiles();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
// app.UseCors("_myAllowSpecificOrigins");

app.UseAuthentication();
app.UseAuthorization();
app.UseHttpsRedirection();
app.MapFallbackToFile("/index.html");


app.Run();


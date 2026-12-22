using Microsoft.AspNetCore.DataProtection;
using supercloudserver.Services;

var builder = WebApplication.CreateBuilder(args);

// Configure Data Protection to use a local App_Data folder in workspace
var keysFolder = Path.Combine(builder.Environment.ContentRootPath, "App_Data", "DataProtection-Keys");
Directory.CreateDirectory(keysFolder);
builder.Services.AddDataProtection()
    .PersistKeysToFileSystem(new DirectoryInfo(keysFolder))
    .SetApplicationName("SuperCloudServer");

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddSingleton<ICloudDataService, CloudDataService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseStaticFiles();
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "linux-cloud-server",
    pattern: "cloud-servers/linux",
    defaults: new { controller = "Home", action = "LinuxCloudServer" });

app.MapControllerRoute(
    name: "windows-cloud-server",
    pattern: "cloud-servers/windows",
    defaults: new { controller = "Home", action = "WindowsCloudServer" });

app.MapControllerRoute(
    name: "server-management",
    pattern: "server-management",
    defaults: new { controller = "Home", action = "ServerManagement" });

app.MapControllerRoute(
    name: "server-migration",
    pattern: "server-migration",
    defaults: new { controller = "Home", action = "ServerMigration" });

app.MapControllerRoute(
    name: "contact",
    pattern: "contact",
    defaults: new { controller = "Home", action = "Contact" });

app.MapControllerRoute(
    name: "privacy",
    pattern: "privacy",
    defaults: new { controller = "Home", action = "Privacy" });

app.MapControllerRoute(
    name: "terms",
    pattern: "terms",
    defaults: new { controller = "Home", action = "Terms" });

app.MapControllerRoute(
    name: "terms-and-conditions",
    pattern: "terms-and-conditions",
    defaults: new { controller = "Home", action = "Terms" });

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();

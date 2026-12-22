using System.ComponentModel.DataAnnotations;

namespace supercloudserver.Models;

public class ServerManagementViewModel
{
    [Required(ErrorMessage = "Please enter your full name.")]
    [Display(Name = "Full Name")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 100 characters.")]
    public string FullName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your email address.")]
    [EmailAddress(ErrorMessage = "Please provide a valid email address.")]
    [Display(Name = "Email Address")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your phone number.")]
    [Phone(ErrorMessage = "Please provide a valid phone number.")]
    [Display(Name = "Phone Number")]
    public string Phone { get; set; } = string.Empty;

    [Display(Name = "Company")]
    public string? Company { get; set; }

    [Display(Name = "Server Type")]
    public string? ServerType { get; set; } = "Cloud Server";

    [Required(ErrorMessage = "Please indicate where your server is hosted.")]
    [Display(Name = "Where is your server hosted?")]
    public string HostedWhere { get; set; } = "SuperCloudServer";

    [Display(Name = "Provider Name")]
    public string? ProviderName { get; set; }

    [Display(Name = "Support Level")]
    public string? SupportLevel { get; set; } = "Business";

    [Display(Name = "Services Needed")]
    public List<string> ServicesNeeded { get; set; } = new();

    [Display(Name = "What do you need help with?")]
    public string? HelpNeeded { get; set; }

    [Display(Name = "I would like to be contacted about my enquiry, and to receive offers and promotions from SuperCloudServers by email and WhatsApp.")]
    public bool Consent { get; set; }
}
using System.ComponentModel.DataAnnotations;

namespace supercloudserver.Models;

public class ServerMigrationViewModel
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

    [Display(Name = "Current host or provider")]
    public string? CurrentHostProvider { get; set; }

    [Required(ErrorMessage = "Please select your current server type.")]
    [Display(Name = "Current server type")]
    public string CurrentServerType { get; set; } = "Shared hosting";

    [Required(ErrorMessage = "Please select a platform (Linux or Windows).")]
    [Display(Name = "Platform")]
    public string Platform { get; set; } = "Linux";

    [Display(Name = "Number of websites")]
    [Range(1, 1000, ErrorMessage = "Please enter a valid number of websites (1 - 1000).")]
    public int? NumberOfWebsites { get; set; }

    [Display(Name = "Approximate data size (GB)")]
    [Range(1, 100000, ErrorMessage = "Please enter a valid approximate size in GB.")]
    public int? ApproximateDataSizeGb { get; set; }

    [Required(ErrorMessage = "Please indicate whether you need email accounts moved.")]
    [Display(Name = "Do you also need email moved?")]
    public string NeedEmailMoved { get; set; } = "Yes";

    [Display(Name = "Preferred switch date")]
    public string? PreferredSwitchDate { get; set; }

    [Display(Name = "Anything we should know?")]
    public string? Message { get; set; }

    [Display(Name = "I would like to be contacted about my enquiry, and to receive offers and promotions from SuperCloudServers by email and WhatsApp.")]
    public bool Consent { get; set; }
}

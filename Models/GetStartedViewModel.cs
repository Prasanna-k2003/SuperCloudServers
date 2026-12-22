using System.ComponentModel.DataAnnotations;

namespace supercloudserver.Models;

public class GetStartedViewModel
{
    [Required(ErrorMessage = "Please enter your full name.")]
    [Display(Name = "Full Name")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 100 characters.")]
    public string FullName { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your email address.")]
    [EmailAddress(ErrorMessage = "Please provide a valid email address.")]
    [Display(Name = "Email")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your phone number.")]
    [Phone(ErrorMessage = "Please provide a valid phone number.")]
    [Display(Name = "Phone Number")]
    public string Phone { get; set; } = string.Empty;

    [Display(Name = "Company Name")]
    public string? Company { get; set; }

    [Display(Name = "Platform")]
    public string? Platform { get; set; } = "Linux";

    [Display(Name = "Plan")]
    public string? Plan { get; set; } = "20 GB (₹500/month)";

    [Display(Name = "Domain Name")]
    public string? DomainName { get; set; }

    [Display(Name = "Message")]
    public string? Message { get; set; }

    [Display(Name = "I would like to be contacted about my enquiry, and to receive offers and promotions from SuperCloudServers by email and WhatsApp.")]
    public bool Consent { get; set; }
}
